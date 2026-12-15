import type { Technology } from "../../types/analysis";

interface Signature {
  tech: Technology;
  re: RegExp;
  weight: number;
}

// Evidence-based: each signature adds weight for a technology. Several can match.
const SIGNATURES: Signature[] = [
  // C# / .NET
  { tech: "C#", re: /\bCS\d{4}\b/, weight: 3 },
  { tech: "C#", re: /\.cs(?::line \d+|\(\d+,\d+\))/, weight: 3 },
  { tech: "C#", re: /\b(NullReferenceException|InvalidOperationException|IndexOutOfRangeException|ArgumentNullException)\b/, weight: 2 },
  { tech: ".NET", re: /\bSystem\.[A-Z]\w*(?:\.\w+)*Exception\b/, weight: 3 },
  { tech: ".NET", re: /\bMicrosoft\.(?:AspNetCore|Extensions|EntityFrameworkCore)\b|\bdotnet\b|\bNuGet\b/, weight: 2 },
  { tech: ".NET", re: /\b(NullReferenceException|InvalidOperationException|IndexOutOfRangeException)\b/, weight: 1 },

  // JavaScript
  { tech: "JavaScript", re: /\b(?:TypeError|ReferenceError|RangeError)\b/, weight: 2 },
  { tech: "JavaScript", re: /\bSyntaxError: Unexpected\b|\bUncaught\b/, weight: 2 },
  { tech: "JavaScript", re: /\.(?:js|mjs|cjs|jsx):\d+/, weight: 3 },
  { tech: "JavaScript", re: /\bCannot read propert(?:y|ies) of\b/, weight: 2 },

  // TypeScript
  { tech: "TypeScript", re: /\.(?:ts|tsx):\d+/, weight: 3 },
  { tech: "TypeScript", re: /\bTS\d{4}\b/, weight: 3 },

  // Node.js
  { tech: "Node.js", re: /\bnode:(?:internal|net|fs|events)\b|\bnode_modules\b/, weight: 3 },
  { tech: "Node.js", re: /\b(?:ECONNREFUSED|ECONNRESET|ENOENT|EADDRINUSE|EACCES|ETIMEDOUT|ENOTFOUND)\b/, weight: 3 },
  { tech: "Node.js", re: /Cannot find module '|Require stack:|\bModule\._resolveFilename\b/, weight: 3 },
  { tech: "Node.js", re: /\bat (?:Object|Module|Function)\.\w+ \(/, weight: 1 },

  // React
  { tech: "React", re: /\breact-dom\b|\bInvalid hook call\b|Objects are not valid as a React child|Each child in a list should have/, weight: 3 },
  { tech: "React", re: /\.(?:jsx|tsx):\d+/, weight: 1 },
  { tech: "React", re: /\bHydration failed\b/, weight: 2 },

  // Python
  { tech: "Python", re: /Traceback \(most recent call last\)/, weight: 4 },
  { tech: "Python", re: /^\s*File "[^"]+", line \d+/m, weight: 3 },
  { tech: "Python", re: /\b(?:ModuleNotFoundError|ImportError|IndentationError|TabError|NameError|AttributeError: 'NoneType'|KeyError|IndexError)\b/, weight: 3 },

  // Java
  { tech: "Java", re: /\bat [\w.$]+\([\w$]+\.java:\d+\)/, weight: 4 },
  { tech: "Java", re: /\bException in thread\b|\bjava\.(?:lang|util|io|sql)\./, weight: 3 },
  { tech: "Java", re: /\b(?:NullPointerException|ClassNotFoundException|NoClassDefFoundError|ArrayIndexOutOfBoundsException)\b/, weight: 3 },

  // PHP
  { tech: "PHP", re: /\bPHP (?:Fatal error|Parse error|Warning|Notice)\b|\bParse error: syntax error\b/, weight: 4 },
  { tech: "PHP", re: /\.php(?: on line \d+|:\d+|\(\d+\))/, weight: 3 },
  { tech: "PHP", re: /Call to (?:undefined function|a member function)/, weight: 2 },

  // SQL
  { tech: "SQL", re: /\bSQLSTATE\b|You have an error in your SQL syntax|Incorrect syntax near|syntax error at or near|\bORA-\d{5}\b/, weight: 4 },
  { tech: "SQL", re: /Access denied for user|Login failed for user|password authentication failed|duplicate key value|Duplicate entry|UNIQUE constraint failed|Violation of (?:PRIMARY|UNIQUE) KEY/, weight: 3 },
  { tech: "SQL", re: /\bSQL(?:Exception|ite)\b|\bMsg \d+, Level \d+/, weight: 3 },
];

export interface TechnologyDetection {
  /** Detected technologies, strongest first. Empty when nothing matched. */
  technologies: Technology[];
  /** True only when the evidence is strong. Otherwise the result is a best guess. */
  certain: boolean;
}

export function detectTechnologies(text: string): TechnologyDetection {
  const scores = new Map<Technology, number>();
  for (const s of SIGNATURES) {
    if (s.re.test(text)) scores.set(s.tech, (scores.get(s.tech) ?? 0) + s.weight);
  }
  const ranked = [...scores.entries()].sort((a, b) => b[1] - a[1]);
  if (ranked.length === 0) return { technologies: [], certain: false };
  return {
    technologies: ranked.map(([t]) => t),
    certain: ranked[0][1] >= 3,
  };
}
