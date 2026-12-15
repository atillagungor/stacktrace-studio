import { describe, expect, it } from "vitest";
import { EXAMPLES } from "../../examples/examples";
import { PATTERNS } from "../patterns";
import { analyze } from "../analyze";
import { firstUserFrame, formatLocation, parseStackFrames } from "./parseStackFrames";

describe("JavaScript / Node (V8)", () => {
  it("parses named frames with line and column", () => {
    const [f] = parseStackFrames("    at getUser (src/services/user.ts:24:15)");
    expect(f).toMatchObject({ functionName: "getUser", filePath: "src/services/user.ts", line: 24, column: 15, isLibrary: false });
  });

  it("parses anonymous and async frames", () => {
    const frames = parseStackFrames("    at /app/src/server.js:30:5\n    at async handler (/app/src/h.js:2:9)");
    expect(frames[0]).toMatchObject({ filePath: "/app/src/server.js", line: 30, column: 5 });
    expect(frames[0].functionName).toBeUndefined();
    expect(frames[1]).toMatchObject({ functionName: "handler", line: 2 });
  });

  it("handles Windows paths and URLs", () => {
    const [a, b] = parseStackFrames(
      "    at run (C:\\proj\\src\\a.js:10:3)\n    at App (http://localhost:5173/src/App.tsx?t=123:8:11)",
    );
    expect(a).toMatchObject({ filePath: "C:\\proj\\src\\a.js", line: 10, column: 3 });
    expect(b).toMatchObject({ functionName: "App", line: 8, column: 11 });
  });

  it("keeps method aliases and marks node internals and node_modules as library", () => {
    const frames = parseStackFrames(
      "    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:1595:16)\n    at Layer.handle (/app/node_modules/express/lib/router/layer.js:95:5)",
    );
    expect(frames[0].functionName).toBe("TCPConnectWrap.afterConnect [as oncomplete]");
    expect(frames.every((f) => f.isLibrary)).toBe(true);
  });

  it("parses the last frame when Node appends the error object (' {')", () => {
    const [f] = parseStackFrames("    at Object.connect (/app/src/db/client.js:12:9) {");
    expect(f).toMatchObject({ functionName: "Object.connect", line: 12, column: 9 });
  });

  it("keeps <anonymous> frames as library without a line", () => {
    const [f] = parseStackFrames("    at JSON.parse (<anonymous>)");
    expect(f).toMatchObject({ functionName: "JSON.parse", filePath: "<anonymous>", isLibrary: true });
    expect(f.line).toBeUndefined();
  });

  it("parses Firefox/Safari style", () => {
    const [f] = parseStackFrames("getUser@http://localhost:5173/src/user.js:10:5");
    expect(f).toMatchObject({ functionName: "getUser", line: 10, column: 5 });
  });

  it("does not treat ordinary sentences as frames", () => {
    expect(parseStackFrames("The server was started at noon (UTC) and stopped at 5")).toEqual([]);
    expect(parseStackFrames("at least one item (required)")).toEqual([]);
  });
});

describe("Python", () => {
  it("parses File lines", () => {
    const frames = parseStackFrames(
      'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    import requests\n  File "/usr/lib/python3.11/site.py", line 9, in run',
    );
    expect(frames).toHaveLength(2);
    expect(frames[0]).toMatchObject({ filePath: "main.py", line: 3, functionName: "<module>", isLibrary: false });
    expect(frames[1].isLibrary).toBe(true);
  });

  it("handles a File line without a function (syntax errors)", () => {
    const [f] = parseStackFrames('  File "main.py", line 4');
    expect(f).toMatchObject({ filePath: "main.py", line: 4 });
    expect(f.functionName).toBeUndefined();
  });
});

describe("Java", () => {
  it("parses frames with file and line", () => {
    const [f] = parseStackFrames("\tat com.example.app.UserService.validate(UserService.java:35)");
    expect(f).toMatchObject({ functionName: "com.example.app.UserService.validate", filePath: "UserService.java", line: 35, isLibrary: false });
  });

  it("handles Native Method, module prefixes and JDK frames", () => {
    const frames = parseStackFrames(
      "\tat java.base/jdk.internal.loader.BuiltinClassLoader.loadClass(BuiltinClassLoader.java:641)\n\tat java.lang.reflect.Method.invoke(Native Method)",
    );
    expect(frames).toHaveLength(2);
    expect(frames.every((f) => f.isLibrary)).toBe(true);
    expect(frames[1].line).toBeUndefined();
  });
});

describe(".NET", () => {
  it("parses frames with source info (Windows and Linux paths)", () => {
    const [a, b] = parseStackFrames(
      "   at MyApp.Services.OrderService.CalculateTotal(Order order) in C:\\src\\Services\\OrderService.cs:line 42\n   at MyApp.Program.Main() in /app/Program.cs:line 7",
    );
    expect(a).toMatchObject({ functionName: "MyApp.Services.OrderService.CalculateTotal", filePath: "C:\\src\\Services\\OrderService.cs", line: 42, isLibrary: false });
    expect(b).toMatchObject({ filePath: "/app/Program.cs", line: 7 });
  });

  it("treats frames without source info as library", () => {
    const [f] = parseStackFrames(
      "   at Microsoft.AspNetCore.Mvc.Infrastructure.ActionMethodExecutor.Execute(IActionResultTypeMapper mapper, Object controller, Object[] arguments)",
    );
    expect(f.functionName).toBe("Microsoft.AspNetCore.Mvc.Infrastructure.ActionMethodExecutor.Execute");
    expect(f.filePath).toBeUndefined();
    expect(f.isLibrary).toBe(true);
  });

  it("parses compiler diagnostics", () => {
    const [f] = parseStackFrames("Program.cs(7,9): error CS0246: The type or namespace name 'X' could not be found");
    expect(f).toMatchObject({ filePath: "Program.cs", line: 7, column: 9 });
  });
});

describe("PHP", () => {
  it("parses numbered frames and the thrown-in line, skips {main}", () => {
    const frames = parseStackFrames(
      "PHP Fatal error:  Uncaught Error: Call to a member function getName() on null in /var/www/app/User.php:21\nStack trace:\n#0 /var/www/app/index.php(9): show()\n#1 {main}\n  thrown in /var/www/app/User.php on line 21",
    );
    expect(frames.map((f) => [f.filePath, f.line])).toEqual([
      ["/var/www/app/User.php", 21],
      ["/var/www/app/index.php", 9],
      ["/var/www/app/User.php", 21],
    ]);
    expect(frames[1].functionName).toBe("show()");
  });
});

describe("TypeScript diagnostics and misc", () => {
  it("parses tsc output", () => {
    const [f] = parseStackFrames("src/a.ts:10:5 - error TS2307: Cannot find module 'x'.");
    expect(f).toMatchObject({ filePath: "src/a.ts", line: 10, column: 5 });
  });

  it("parses the lone location line Node prints for syntax errors", () => {
    const [f] = parseStackFrames("/app/src/index.js:10\n  const x = ;");
    expect(f).toMatchObject({ filePath: "/app/src/index.js", line: 10 });
  });
});

describe("mixed and robust input", () => {
  it("extracts frames from mixed output and ignores the rest", () => {
    const frames = parseStackFrames(
      "Some log line\nTypeError: x\n    at a (a.js:1:1)\nrandom text\n    at b (b.js:2:2)\r\n",
    );
    expect(frames.map((f) => f.functionName)).toEqual(["a", "b"]);
  });

  it("returns an empty list for empty or non-trace input", () => {
    expect(parseStackFrames("")).toEqual([]);
    expect(parseStackFrames("hello world\nnothing here")).toEqual([]);
  });

  it("never throws on odd input", () => {
    expect(() => parseStackFrames("\u0000\ud800 at ( ) @ : File \"")).not.toThrow();
  });

  it("stays fast on a pathological long line", () => {
    const start = performance.now();
    parseStackFrames("at " + " (".repeat(9000));
    parseStackFrames("a@".repeat(9000));
    expect(performance.now() - start).toBeLessThan(500);
  });

  it("preserves the order of frames and the raw line", () => {
    const frames = parseStackFrames("  at a (a.js:1:1)\n  at b (b.js:2:2)");
    expect(frames.map((f) => f.raw)).toEqual(["at a (a.js:1:1)", "at b (b.js:2:2)"]);
  });
});

describe("helpers", () => {
  it("firstUserFrame skips library frames", () => {
    const frames = parseStackFrames(
      "    at Layer.handle (/app/node_modules/express/layer.js:95:5)\n    at handler (/app/src/h.js:2:9)",
    );
    expect(firstUserFrame(frames)?.functionName).toBe("handler");
  });

  it("formatLocation builds file:line:column", () => {
    expect(formatLocation({ filePath: "a.ts", line: 1, column: 2, isLibrary: false, raw: "" })).toBe("a.ts:1:2");
    expect(formatLocation({ filePath: "A.java", line: 3, isLibrary: false, raw: "" })).toBe("A.java:3");
  });
});

describe("integration with analyze()", () => {
  it("fills stackFrames and adds the first non-library frame as a fact", () => {
    const r = analyze(EXAMPLES.find((e) => e.id === "javascript")!.text);
    expect(r.stackFrames).toHaveLength(3);
    expect(r.facts).toContainEqual({ kind: "firstUserFrame", value: "src/services/user.ts:24:15", detail: "getUserName" });
    expect(r.facts).toContainEqual({ kind: "frames", value: "3", detail: "3" });
  });

  it("finds frames in every example", () => {
    for (const e of EXAMPLES) expect(analyze(e.text).stackFrames.length).toBeGreaterThan(0);
  });

  it("finds at least one frame in every pattern sample that contains a trace", () => {
    // Samples that are plain messages (no location) are allowed to have none.
    const withTrace = PATTERNS.filter((p) => /^\s*at \S+.*[(:]|File "|^#\d|\.\w+\(\d+,\d+\)/m.test(p.sample));
    expect(withTrace.length).toBeGreaterThan(10);
    for (const p of withTrace) {
      expect(parseStackFrames(p.sample).length, p.id).toBeGreaterThan(0);
    }
  });
});
