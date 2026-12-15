// Shared data model for analysis results.

export type Severity = "info" | "warning" | "error";
export type Confidence = "high" | "medium" | "low";

export const TECHNOLOGIES = [
  "C#",
  ".NET",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Python",
  "Java",
  "PHP",
  "SQL",
  "React",
  "General / Unknown",
] as const;

export type Technology = (typeof TECHNOLOGIES)[number];

export interface StackFrame {
  functionName?: string;
  filePath?: string;
  line?: number;
  column?: number;
  /** True for runtime, framework or dependency frames (node_modules, System.*, java.*, site-packages...). */
  isLibrary: boolean;
  /** The raw line this frame was parsed from. */
  raw: string;
}

/** A verified fact read directly from the input. Language-neutral; the UI supplies the label. */
export interface Fact {
  kind: "firstLine" | "errorType" | "errorCode" | "matched" | "frames" | "firstUserFrame";
  value: string;
  /** frames: number of non-library frames. firstUserFrame: function name. */
  detail?: string;
}

export interface ErrorAnalysis {
  title: string;
  category: string;
  /** Primary technology. */
  technology: Technology;
  /** All related technologies, primary first. */
  technologies: Technology[];
  /** False when the technology is a best guess. The UI must say so. */
  technologyCertain: boolean;
  severity: Severity;
  confidence: Confidence;
  summary: string;
  /** Facts read directly from the input (error type, code, matched text). Verified. */
  facts: Fact[];
  /** Hypotheses, not verified facts. The UI must label them as such. */
  possibleCauses: string[];
  solutions: string[];
  prevention: string[];
  stackFrames: StackFrame[];
  originalInput: string;
  /** Id of the matched pattern, or null when the error is not in the known patterns. */
  matchedPatternId: string | null;
}
