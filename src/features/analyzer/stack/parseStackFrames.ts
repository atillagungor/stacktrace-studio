import type { StackFrame } from "../../../types/analysis";

/**
 * Stack trace parser. Each format is one small function that turns one line into a frame or null.
 * Unknown lines are skipped; nothing here throws.
 */

type LineParser = (line: string) => Omit<StackFrame, "isLibrary" | "raw"> | null;

/** Longer lines are skipped: real frames are short, and this keeps the regexes cheap (no ReDoS on big pastes). */
const MAX_LINE_LENGTH = 1000;

const LIBRARY_FILE =
  /node_modules|^node:|^<anonymous>$|^native$|^<frozen |site-packages|dist-packages|[\\/]lib[\\/]python[\d.]+[\\/]|[\\/]vendor[\\/]/;
const LIBRARY_FUNCTION = /^(?:System|Microsoft|java|javax|jdk|sun|com\.sun)\./;

function toInt(s: string | undefined): number | undefined {
  return s === undefined ? undefined : Number.parseInt(s, 10);
}

/** Splits "path:12:5" or "path:12" from the right, so Windows drive letters and URLs stay intact. */
function splitLocation(loc: string): { filePath: string; line: number; column?: number } | null {
  const m = loc.match(/^(.*?):(\d+)(?::(\d+))?$/);
  if (!m || !m[1]) return null;
  return { filePath: m[1], line: Number(m[2]), column: toInt(m[3]) };
}

// Python:  File "main.py", line 3, in <module>
const python: LineParser = (line) => {
  const m = line.match(/^\s*File "(.+)", line (\d+)(?:, in (.+?))?\s*$/);
  if (!m) return null;
  return { filePath: m[1], line: Number(m[2]), functionName: m[3] };
};

// PHP:  #0 /var/www/app/index.php(9): show()
const php: LineParser = (line) => {
  const m = line.match(/^\s*#\d+ (.+?)\((\d+)\): (.+?)\s*$/);
  if (m) return { filePath: m[1], line: Number(m[2]), functionName: m[3] };
  // "... thrown in /var/www/html/index.php on line 7"  or  "... in /var/www/x.php:7"
  const t = line.match(/\b(?:in|at) (\S+\.php)(?: on line |:)(\d+)\s*$/);
  if (t) return { filePath: t[1], line: Number(t[2]) };
  return null;
};

// Java / Kotlin:  at com.example.Main.main(Main.java:12)   at x.y(Native Method)
const java: LineParser = (line) => {
  const m = line.match(/^\s*at ([^\s()]+)\(([\w$.\-]+\.\w+:\d+|Native Method|Unknown Source)\)\s*$/);
  if (!m) return null;
  const loc = m[2].match(/^(.+):(\d+)$/);
  return { functionName: m[1], filePath: loc?.[1], line: loc ? Number(loc[2]) : undefined };
};

// .NET:  at MyApp.Svc.Calc(Order order) in C:\src\Svc.cs:line 42
const dotnet: LineParser = (line) => {
  const m = line.match(/^\s*at ([^\s(]+)\((.*?)\)(?: in (.+?):line (\d+))?\s*$/);
  if (!m) return null;
  return { functionName: m[1], filePath: m[3], line: toInt(m[4]) };
};

// V8 (Chrome, Node, Edge):  at fn (file:1:2)   at async fn (file:1:2)   at file:1:2
const v8: LineParser = (rawLine) => {
  // Node prints the error object after the last frame, so that line can end with " {".
  const line = rawLine.replace(/\s*\{\s*$/, "");
  const named = line.match(/^\s*at (?:async )?(.+?) \((.+)\)\s*$/);
  if (named) {
    const loc = splitLocation(named[2]);
    if (loc) return { functionName: named[1], ...loc };
    if (/^(?:<anonymous>|native)$/.test(named[2])) return { functionName: named[1], filePath: named[2] };
    return null;
  }
  const bare = line.match(/^\s*at (?:async )?(\S.*)$/);
  if (bare) {
    const loc = splitLocation(bare[1]);
    if (loc) return loc;
  }
  return null;
};

// Firefox / Safari:  getUser@http://localhost/a.js:10:5
const gecko: LineParser = (line) => {
  const m = line.match(/^\s*([^\s@()]*)@(\S+)\s*$/);
  if (!m) return null;
  const loc = splitLocation(m[2]);
  return loc ? { functionName: m[1] || undefined, ...loc } : null;
};

// Compiler diagnostics:  Program.cs(7,9): error CS0246   |   src/a.ts:10:5 - error TS2307
const diagnostic: LineParser = (line) => {
  const a = line.match(/^\s*(.+?\.\w+)\((\d+),(\d+)\): (?:error|warning)\b/);
  if (a) return { filePath: a[1], line: Number(a[2]), column: Number(a[3]) };
  const b = line.match(/^\s*(.+?\.\w+):(\d+):(\d+) - (?:error|warning)\b/);
  if (b) return { filePath: b[1], line: Number(b[2]), column: Number(b[3]) };
  return null;
};

// Node prints the failing location alone on the first line of a syntax error:  /app/src/index.js:10
const lonePath: LineParser = (line) => {
  const m = line.match(/^\s*((?:[A-Za-z]:)?[\\/][^\s:]*\.\w+):(\d+)\s*$/);
  return m ? { filePath: m[1], line: Number(m[2]) } : null;
};

// Order matters. Java before .NET (both look like `at x(...)`), both before V8 (which needs a space before the parenthesis).
const PARSERS: LineParser[] = [python, php, java, dotnet, v8, gecko, diagnostic, lonePath];

export function isLibraryFrame(f: { filePath?: string; functionName?: string }): boolean {
  if (f.filePath === undefined && f.functionName !== undefined) return true; // e.g. .NET frame without source info
  return LIBRARY_FILE.test(f.filePath ?? "") || LIBRARY_FUNCTION.test(f.functionName ?? "");
}

export function parseStackFrames(text: string): StackFrame[] {
  const frames: StackFrame[] = [];
  for (const raw of text.split(/\r\n?|\n/)) {
    if (raw.length === 0 || raw.length > MAX_LINE_LENGTH) continue;
    for (const parse of PARSERS) {
      const parsed = parse(raw);
      if (parsed) {
        frames.push({ ...parsed, isLibrary: isLibraryFrame(parsed), raw: raw.trim() });
        break;
      }
    }
  }
  return frames;
}

/** First frame that is not runtime/library code and has a file and line. Usually the best place to start. */
export function firstUserFrame(frames: StackFrame[]): StackFrame | undefined {
  return frames.find((f) => !f.isLibrary && f.filePath !== undefined && f.line !== undefined);
}

export function formatLocation(f: StackFrame): string {
  if (!f.filePath) return f.functionName ?? f.raw;
  let s = f.filePath;
  if (f.line !== undefined) s += `:${f.line}`;
  if (f.column !== undefined) s += `:${f.column}`;
  return s;
}
