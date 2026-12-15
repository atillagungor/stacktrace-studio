import { describe, expect, it } from "vitest";
import { EXAMPLES } from "../examples/examples";
import { analyze } from "./analyze";
import { ENGINE_TEXT } from "./locale/engine";
import { PATTERNS } from "./patterns";
import { detectTechnologies } from "./technology";

describe("pattern registry", () => {
  it("has unique ids", () => {
    const ids = PATTERNS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  // Catches ordering problems: a broader pattern shadowing a specific one.
  it.each(PATTERNS.map((p) => [p.id, p] as const))("%s matches its own sample", (_id, pattern) => {
    const result = analyze(pattern.sample);
    expect(result.matchedPatternId).toBe(pattern.id);
    expect(result.summary).not.toMatch(/\{\d+\}/); // no unfilled placeholders
    expect(result.solutions.length).toBeGreaterThan(0);
  });
});

describe("example errors", () => {
  const expected: Record<string, { pattern: string; tech: string }> = {
    csharp: { pattern: "dotnet-null-reference", tech: "C#" },
    javascript: { pattern: "js-cannot-read-properties", tech: "JavaScript" },
    python: { pattern: "py-module-not-found", tech: "Python" },
    node: { pattern: "node-econnrefused", tech: "Node.js" },
    java: { pattern: "java-null-pointer", tech: "Java" },
  };
  it.each(EXAMPLES.map((e) => [e.id, e] as const))("%s example is recognized", (id, example) => {
    const result = analyze(example.text);
    expect(result.matchedPatternId).toBe(expected[id].pattern);
    expect(result.technology).toBe(expected[id].tech);
    expect(result.confidence).toBe("high");
  });
});

describe("analyze", () => {
  it("fills placeholders from the input", () => {
    const r = analyze("ModuleNotFoundError: No module named 'flask'");
    expect(r.summary).toContain("'flask'");
    expect(r.solutions.join(" ")).toContain("pip install flask");
  });

  it("reports facts taken from the input", () => {
    const r = analyze("Program.cs(7,9): error CS0246: The type or namespace name 'Foo' could not be found");
    expect(r.facts).toContainEqual({ kind: "errorCode", value: "CS0246" });
    expect(r.summary).toContain("'Foo'");
  });

  it("does not invent an explanation for unknown errors", () => {
    const r = analyze("Something weird happened: flux capacitor overload");
    expect(r.matchedPatternId).toBeNull();
    expect(r.confidence).toBe("low");
    expect(r.summary).toBe(ENGINE_TEXT.en.unknownSummary);
    expect(analyze("flux capacitor overload", "tr").summary).toBe("Bu hata henüz tanımlı hata desenleri arasında bulunamadı.");
    expect(r.possibleCauses).toEqual([]);
    expect(r.solutions.length).toBeGreaterThan(0);
    expect(r.technology).toBe("General / Unknown");
  });

  it("keeps the original input untouched", () => {
    const input = "TypeError: x is not a function\r\n  at a (b.js:1:1)";
    expect(analyze(input).originalInput).toBe(input);
  });

  it("handles CRLF line endings", () => {
    const r = analyze("Traceback (most recent call last):\r\n  File \"a.py\", line 1, in <module>\r\nNameError: name 'x' is not defined");
    expect(r.matchedPatternId).toBe("py-name-error");
  });

  it("recognizes HTTP errors with medium confidence", () => {
    expect(analyze("Request failed with status code 404").confidence).toBe("medium");
    expect(analyze("GET /api/users 500 (Internal Server Error)").matchedPatternId).toBe("http-500");
  });

  it("does not report HTTP 404 for unrelated numbers", () => {
    expect(analyze("Processed 1404 items without problems").matchedPatternId).toBeNull();
  });

  it("does not crash on empty or very odd input", () => {
    expect(analyze("").matchedPatternId).toBeNull();
    expect(analyze("\u0000\u0001 ¯\\_(ツ)_/¯ ".repeat(100)).matchedPatternId).toBeNull();
  });
});

describe("detectTechnologies", () => {
  it("detects several technologies in one output", () => {
    const d = detectTechnologies(
      "TypeError: Cannot read properties of undefined (reading 'x')\n    at App (src/App.tsx:10:5)\n    at node_modules/react-dom/cjs/react-dom.development.js:100:1",
    );
    expect(d.technologies).toEqual(expect.arrayContaining(["JavaScript", "TypeScript", "React", "Node.js"]));
    expect(d.certain).toBe(true);
  });

  it("returns nothing for unrelated text", () => {
    const d = detectTechnologies("hello world");
    expect(d.technologies).toEqual([]);
    expect(d.certain).toBe(false);
  });

  it("is not certain when evidence is weak", () => {
    expect(detectTechnologies("TypeError: boom").certain).toBe(false);
  });
});

describe("analyze performance", () => {
  const MAX = 20_000;
  const inputs: Record<string, string> = {
    "20k of stack frames": ("    at fn (/app/src/file.js:10:5)\n").repeat(Math.ceil(MAX / 32)).slice(0, MAX),
    "20k of one repeated char": "a".repeat(MAX),
    "20k of mixed error words": "TypeError: x is not a function Exception NullPointerException ".repeat(Math.ceil(MAX / 60)).slice(0, MAX),
    "20k of spaces and newlines": " \n".repeat(MAX / 2),
  };
  for (const [name, text] of Object.entries(inputs)) {
    it(`finishes quickly on ${name}`, () => {
      const start = performance.now();
      analyze(text, "en");
      analyze(text, "tr");
      expect(performance.now() - start).toBeLessThan(1000);
    });
  }
});

describe("C# compiler errors in different output styles", () => {
  const id = (s: string) => analyze(s).matchedPatternId;

  it("recognizes Mono-style quotes (`string' to `int')", () => {
    const r = analyze("prog.cs(9,17): error CS0029: Cannot implicitly convert type `string' to `int'");
    expect(r.matchedPatternId).toBe("cs-0029-implicit-conversion");
    expect(r.summary).toContain("'string'");
    expect(r.summary).toContain("'int'");
    expect(r.technology).toBe("C#");
  });

  it("recognizes old Visual Studio output without an error code", () => {
    const r = analyze(
      "[1ST:Error 1 Invalid token '(' in class, struct, or interface member declaration C:\\Users\\Alan\\Local\\Temporary Projects\\ConsoleApplication1\\Program.cs 10 23 ConsoleApplication",
    );
    expect(r.matchedPatternId).toBe("cs-1519-invalid-token");
    expect(r.summary).toContain("'('");
  });

  it("recognizes messages without any code", () => {
    expect(id("Cannot implicitly convert type 'string' to 'int'")).toBe("cs-0029-implicit-conversion");
    expect(id("Use of unassigned local variable 'x'")).toBe("cs-0165-unassigned-variable");
  });

  it("recognizes codes without the message", () => {
    expect(id("error CS1503")).toBe("cs-1503-argument-type");
    expect(id("error CS0161")).toBe("cs-0161-not-all-paths-return");
  });

  it("picks the more specific pattern when two could match", () => {
    expect(id("error CS0266: Cannot implicitly convert type 'double' to 'int'. An explicit conversion exists (are you missing a cast?)")).toBe(
      "cs-0266-explicit-conversion",
    );
    expect(id("error CS1061: 'string' does not contain a definition for 'Foo' and no accessible extension method 'Foo' accepting a first argument of type 'string' could be found")).toBe(
      "cs-1061-no-member",
    );
    expect(id("error CS0117: 'Console' does not contain a definition for 'Foo'")).toBe("cs-0117-no-member-static");
  });

  it("still says unknown for a compiler code that is not in the patterns", () => {
    const r = analyze("Program.cs(3,1): error CS9999: Something nobody has a rule for");
    expect(r.matchedPatternId).toBeNull();
    expect(r.facts.some((f) => f.kind === "errorCode" && f.value === "CS9999")).toBe(true);
  });
});
