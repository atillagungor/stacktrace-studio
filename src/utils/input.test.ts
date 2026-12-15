import { describe, expect, it } from "vitest";
import { MAX_CHARS, WARN_CHARS, getInputStatus } from "./input";
import { EXAMPLES } from "../features/examples/examples";

describe("getInputStatus", () => {
  it("treats blank input as empty", () => {
    expect(getInputStatus("")).toBe("empty");
    expect(getInputStatus("  \n\t ")).toBe("empty");
  });
  it("accepts normal input", () => {
    expect(getInputStatus("TypeError: x is undefined")).toBe("ok");
  });
  it("warns near the limit and blocks above it", () => {
    expect(getInputStatus("a".repeat(WARN_CHARS + 1))).toBe("near-limit");
    expect(getInputStatus("a".repeat(MAX_CHARS + 1))).toBe("too-long");
  });
});

describe("EXAMPLES", () => {
  it("has unique ids and non-empty text within the limit", () => {
    const ids = new Set(EXAMPLES.map((e) => e.id));
    expect(ids.size).toBe(EXAMPLES.length);
    for (const e of EXAMPLES) {
      expect(getInputStatus(e.text)).toBe("ok");
    }
  });
});
