// Shared data model for analysis results. The engine itself arrives in Phase 2.

export type Severity = "info" | "warning" | "error";
export type Confidence = "high" | "medium" | "low";

export interface StackFrame {
  functionName?: string;
  filePath?: string;
  line?: number;
  column?: number;
  /** The raw line this frame was parsed from. */
  raw: string;
}

export interface ErrorAnalysis {
  title: string;
  category: string;
  technology: string;
  severity: Severity;
  confidence: Confidence;
  summary: string;
  /** Hypotheses, not verified facts. The UI must label them as such. */
  possibleCauses: string[];
  solutions: string[];
  stackFrames: StackFrame[];
  originalInput: string;
}
