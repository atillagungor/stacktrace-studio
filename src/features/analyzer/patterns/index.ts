import { csharpCompilerPatterns } from "./csharp-compiler";
import { dotnetPatterns } from "./dotnet";
import { httpPatterns } from "./http";
import { javaPatterns } from "./java";
import { javascriptPatterns } from "./javascript";
import { nodePatterns } from "./node";
import { phpPatterns } from "./php";
import { pythonPatterns } from "./python";
import { reactPatterns } from "./react";
import { sqlPatterns } from "./sql";
import type { ErrorPattern } from "./types";

/**
 * Evaluation order matters: the first pattern that matches wins.
 * Specific (framework / tool) patterns come before generic ones; HTTP is last.
 */
export const PATTERNS: ErrorPattern[] = [
  ...reactPatterns,
  ...dotnetPatterns,
  ...csharpCompilerPatterns,
  ...nodePatterns,
  ...javascriptPatterns,
  ...pythonPatterns,
  ...javaPatterns,
  ...phpPatterns,
  ...sqlPatterns,
  ...httpPatterns,
];

export type { ErrorPattern } from "./types";
