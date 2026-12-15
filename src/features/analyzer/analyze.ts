import type { Confidence, ErrorAnalysis, StackFrame, Technology } from "../../types/analysis";
import { PATTERNS, type ErrorPattern } from "./patterns";
import { firstUserFrame, formatLocation, parseStackFrames } from "./stack/parseStackFrames";
import { detectTechnologies } from "./technology";

/** Shown when no known pattern matches. The first sentence is required wording. */
export const UNKNOWN_SUMMARY =
  "Bu hata henüz tanımlı hata desenleri arasında bulunamadı. (This error is not among the known error patterns yet.)";

const GENERIC_SOLUTIONS = [
  "Read the first line of the error. It usually names the error type and the message.",
  "Find the first stack frame that points to your own code (not node_modules, a library or the framework) and open that line.",
  "Search for the exact error message in quotes, without paths or ids that are specific to your machine.",
  "Reduce the problem: reproduce it with the smallest possible code or input.",
  "Check what changed recently (code, dependencies, configuration, environment).",
];

function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}

function truncate(s: string, max = 140): string {
  const one = s.replace(/\s+/g, " ").trim();
  return one.length > max ? one.slice(0, max - 1) + "…" : one;
}

/** Facts that are read directly from the input; nothing is inferred here. */
function extractFacts(text: string, matchedText: string | null, frames: StackFrame[]): string[] {
  const facts: string[] = [];
  const firstLine = text.split("\n").find((l) => l.trim().length > 0);
  if (firstLine) facts.push(`First line: ${truncate(firstLine)}`);

  const type = text.match(/\b([A-Z][A-Za-z0-9_.]*(?:Exception|Error))\b/);
  if (type) facts.push(`Error type: ${type[1]}`);

  const code = text.match(
    /\b(CS\d{4}|TS\d{4}|ORA-\d{5}|SQLSTATE\[\w+\]|E(?:CONNREFUSED|CONNRESET|NOENT|ADDRINUSE|ACCES|TIMEDOUT|NOTFOUND|PERM|EXIST))\b/,
  );
  if (code) facts.push(`Error code: ${code[1]}`);

  if (matchedText) facts.push(`Matched text: "${truncate(matchedText, 100)}"`);

  if (frames.length > 0) {
    facts.push(`Stack frames found: ${frames.length} (${frames.filter((f) => !f.isLibrary).length} in non-library code)`);
    const first = firstUserFrame(frames);
    if (first) {
      facts.push(`First non-library frame: ${formatLocation(first)}${first.functionName ? ` in ${first.functionName}` : ""}`);
    }
  }
  return facts;
}

function fill(template: string, groups: string[]): string {
  return template.replace(/\{(\d+)\}/g, (_, n: string) => groups[Number(n)] || "…");
}

interface PatternMatch {
  pattern: ErrorPattern;
  matchedText: string;
  groups: string[];
}

function findPattern(text: string): PatternMatch | null {
  for (const pattern of PATTERNS) {
    for (const re of pattern.match) {
      const m = text.match(re);
      if (m) return { pattern, matchedText: m[0], groups: m.slice(0) };
    }
  }
  return null;
}

/** Single entry point of the rule-based engine. Pure; no network, no storage. */
export function analyze(input: string): ErrorAnalysis {
  const text = input.replace(/\r\n?/g, "\n");
  const detection = detectTechnologies(text);
  const found = findPattern(text);
  const stackFrames = parseStackFrames(text);

  if (!found) {
    const technologies: Technology[] = detection.technologies.length
      ? detection.technologies
      : ["General / Unknown"];
    return {
      title: "Unrecognized error",
      category: "Unknown",
      technology: technologies[0],
      technologies,
      technologyCertain: detection.certain,
      severity: "info",
      confidence: "low",
      summary: UNKNOWN_SUMMARY,
      facts: extractFacts(text, null, stackFrames),
      possibleCauses: [],
      solutions: GENERIC_SOLUTIONS,
      prevention: [],
      stackFrames,
      originalInput: input,
      matchedPatternId: null,
    };
  }

  const { pattern, matchedText, groups } = found;

  // Primary technology: the pattern's technology that was also detected, else the pattern's first,
  // else the strongest detected one (technology-agnostic patterns such as HTTP).
  const primary: Technology =
    pattern.technologies.find((t) => detection.technologies.includes(t)) ??
    pattern.technologies[0] ??
    detection.technologies[0] ??
    "General / Unknown";
  const technologies = unique<Technology>([primary, ...pattern.technologies, ...detection.technologies]);

  // The pattern itself is specific evidence. Lower the confidence if the rest of the text
  // points to a different technology than the pattern's.
  let confidence: Confidence = pattern.confidence ?? "high";
  const contradicts =
    detection.technologies.length > 0 &&
    pattern.technologies.length > 0 &&
    !pattern.technologies.some((t) => detection.technologies.includes(t));
  if (contradicts && confidence === "high") confidence = "medium";

  return {
    title: pattern.title,
    category: pattern.category,
    technology: primary,
    technologies,
    technologyCertain: detection.certain,
    severity: pattern.severity,
    confidence,
    summary: fill(pattern.summary, groups),
    facts: extractFacts(text, matchedText, stackFrames),
    possibleCauses: pattern.possibleCauses.map((s) => fill(s, groups)),
    solutions: pattern.solutions.map((s) => fill(s, groups)),
    prevention: pattern.prevention.map((s) => fill(s, groups)),
    stackFrames,
    originalInput: input,
    matchedPatternId: pattern.id,
  };
}
