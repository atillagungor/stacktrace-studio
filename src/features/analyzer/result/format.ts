import type { Key } from "../../../i18n/en";
import type { ErrorAnalysis, Fact } from "../../../types/analysis";
import { formatLocation } from "../stack/parseStackFrames";

export type T = (key: Key, params?: Record<string, string | number>) => string;

const FACT_LABEL: Record<Fact["kind"], Key> = {
  firstLine: "fact.firstLine",
  errorType: "fact.errorType",
  errorCode: "fact.errorCode",
  matched: "fact.matched",
  frames: "fact.frames",
  firstUserFrame: "fact.firstUserFrame",
};

export function factLabel(f: Fact, t: T): string {
  return t(FACT_LABEL[f.kind]);
}

export function factValue(f: Fact, t: T): string {
  if (f.kind === "frames") return t("fact.framesValue", { n: f.value, m: f.detail ?? "0" });
  if (f.kind === "firstUserFrame" && f.detail) return t("fact.firstUserFrameValue", { loc: f.value, fn: f.detail });
  return f.value;
}

const numbered = (items: string[]) => items.map((s, i) => `${i + 1}. ${s}`).join("\n");
const bullets = (items: string[]) => items.map((s) => `- ${s}`).join("\n");

/** Plain-text version of a section, for the per-section copy buttons. */
export const solutionsText = (a: ErrorAnalysis) => numbered(a.solutions);
export const bulletsText = (items: string[]) => bullets(items);
export const stackText = (a: ErrorAnalysis) => a.stackFrames.map((f) => f.raw).join("\n");

/** Whole analysis as Markdown, ready to paste into an issue, PR or chat. */
export function toMarkdown(a: ErrorAnalysis, t: T): string {
  const out: string[] = [];
  out.push(`## ${a.title}`, "", `**${a.technologies.join(" · ")}** · ${t(`conf.${a.confidence}` as Key)}`, "", a.summary, "");
  out.push(`### ${t(a.matchedPatternId ? "result.solutions" : "result.whereToStart")}`, "", numbered(a.solutions), "");
  if (a.possibleCauses.length) out.push(`### ${t("result.causes")} (${t("result.unverified")})`, "", bullets(a.possibleCauses), "");
  if (a.prevention.length) out.push(`### ${t("result.prevention")}`, "", bullets(a.prevention), "");
  if (a.stackFrames.length) {
    out.push(`### ${t("result.stack")}`, "", "```text");
    for (const f of a.stackFrames) out.push(`${f.functionName ?? t("result.anonymous")}  ${formatLocation(f)}`);
    out.push("```", "");
  }
  out.push(`### ${t("result.original")}`, "", "```text", a.originalInput.trim(), "```");
  return out.join("\n");
}
