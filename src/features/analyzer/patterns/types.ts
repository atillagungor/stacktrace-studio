import type { Confidence, Severity, Technology } from "../../../types/analysis";

/**
 * One known error. Adding an error = adding a record here + a realistic `sample`.
 * Text fields may use {1}, {2}... placeholders, filled from the capture groups
 * of the first regex in `match` that matches.
 */
export interface ErrorPattern {
  id: string;
  /** Related technologies. Empty = technology-agnostic (e.g. HTTP status). */
  technologies: Technology[];
  /** Any regex matching means this pattern applies. Order: most specific first. */
  match: RegExp[];
  title: string;
  category: string;
  severity: Severity;
  /** Defaults to "high". Use "medium" when the match is generic. */
  confidence?: Confidence;
  summary: string;
  possibleCauses: string[];
  solutions: string[];
  prevention: string[];
  /** Realistic input that must match this pattern. Checked by tests. */
  sample: string;
}
