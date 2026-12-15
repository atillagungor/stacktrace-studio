import type { Lang } from "../../i18n";
import type { Confidence, ErrorAnalysis, Fact, StackFrame, Technology } from "../../types/analysis";
import { ENGINE_TEXT, patternText } from "./locale/engine";
import { PATTERNS, type ErrorPattern } from "./patterns";
import { firstUserFrame, formatLocation, parseStackFrames } from "./stack/parseStackFrames";
import { detectTechnologies } from "./technology";

function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}

function truncate(s: string, max = 140): string {
  const one = s.replace(/\s+/g, " ").trim();
  return one.length > max ? one.slice(0, max - 1) + "…" : one;
}

/** Facts that are read directly from the input; nothing is inferred here. */
function extractFacts(text: string, matchedText: string | null, frames: StackFrame[]): Fact[] {
  const facts: Fact[] = [];
  const firstLine = text.split("\n").find((l) => l.trim().length > 0);
  if (firstLine) facts.push({ kind: "firstLine", value: truncate(firstLine) });

  const type = text.match(/\b([A-Z][A-Za-z0-9_.]*(?:Exception|Error))\b/);
  if (type) facts.push({ kind: "errorType", value: type[1] });

  const code = text.match(
    /\b(CS\d{4}|TS\d{4}|ORA-\d{5}|SQLSTATE\[\w+\]|E(?:CONNREFUSED|CONNRESET|NOENT|ADDRINUSE|ACCES|TIMEDOUT|NOTFOUND|PERM|EXIST))\b/,
  );
  if (code) facts.push({ kind: "errorCode", value: code[1] });

  if (matchedText) facts.push({ kind: "matched", value: truncate(matchedText, 100) });

  if (frames.length > 0) {
    facts.push({ kind: "frames", value: String(frames.length), detail: String(frames.filter((f) => !f.isLibrary).length) });
    const first = firstUserFrame(frames);
    if (first) facts.push({ kind: "firstUserFrame", value: formatLocation(first), detail: first.functionName });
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

/**
 * Single entry point of the rule-based engine. Pure; no network, no storage.
 * The error text itself is always English; `lang` only selects the language of the explanation.
 * Deterministic, so the UI simply re-runs it when the language changes.
 */
export function analyze(input: string, lang: Lang = "en"): ErrorAnalysis {
  const text = input.replace(/\r\n?/g, "\n");
  const detection = detectTechnologies(text);
  const found = findPattern(text);
  const stackFrames = parseStackFrames(text);

  if (!found) {
    const e = ENGINE_TEXT[lang];
    const technologies: Technology[] = detection.technologies.length ? detection.technologies : ["General / Unknown"];
    return {
      title: e.unknownTitle,
      category: e.unknownCategory,
      technology: technologies[0],
      technologies,
      technologyCertain: detection.certain,
      severity: "info",
      confidence: "low",
      summary: e.unknownSummary,
      facts: extractFacts(text, null, stackFrames),
      possibleCauses: [],
      solutions: e.genericSolutions,
      prevention: [],
      stackFrames,
      originalInput: input,
      matchedPatternId: null,
    };
  }

  const { pattern, matchedText, groups } = found;
  const content = patternText(pattern, lang);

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
    title: content.title,
    category: content.category,
    technology: primary,
    technologies,
    technologyCertain: detection.certain,
    severity: pattern.severity,
    confidence,
    summary: fill(content.summary, groups),
    facts: extractFacts(text, matchedText, stackFrames),
    possibleCauses: content.possibleCauses.map((s) => fill(s, groups)),
    solutions: content.solutions.map((s) => fill(s, groups)),
    prevention: content.prevention.map((s) => fill(s, groups)),
    stackFrames,
    originalInput: input,
    matchedPatternId: pattern.id,
  };
}
