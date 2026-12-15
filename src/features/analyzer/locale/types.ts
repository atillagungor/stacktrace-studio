/** Translatable parts of an ErrorPattern. Same array lengths and same {n} placeholders as the English original. */
export interface PatternText {
  title: string;
  category: string;
  summary: string;
  possibleCauses: string[];
  solutions: string[];
  prevention: string[];
}

export type PatternTexts = Record<string, PatternText>;
