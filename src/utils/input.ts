/** Hard limit for the input. Longer pastes are blocked from analysis. */
export const MAX_CHARS = 20_000;
/** Above this length the user gets a soft warning. */
export const WARN_CHARS = 15_000;

export type InputStatus = "empty" | "ok" | "near-limit" | "too-long";

export function getInputStatus(text: string): InputStatus {
  if (text.trim().length === 0) return "empty";
  if (text.length > MAX_CHARS) return "too-long";
  if (text.length > WARN_CHARS) return "near-limit";
  return "ok";
}
