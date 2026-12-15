import type { ErrorPattern } from "./types";

export const javascriptPatterns: ErrorPattern[] = [
  {
    id: "js-cannot-read-properties",
    technologies: ["JavaScript", "TypeScript"],
    match: [
      /Cannot (read|set) propert(?:y|ies) of (undefined|null)(?: \((?:reading|setting) '([^']*)'\))?/,
      /()(undefined|null) is not an object \(evaluating '(?:[^']*\.)?([^'.]*)'\)/, // empty group 1 keeps group numbers aligned with the first regex
    ],
    title: "TypeError: Cannot access a property of undefined/null",
    category: "Type error",
    severity: "error",
    summary:
      "The code tried to access the property '{3}' of a value that is {2}. Only objects have properties, so the engine threw.",
    possibleCauses: [
      "Data has not arrived yet (async fetch, state not initialized) when the code runs.",
      "An API response has a different shape than expected, so a nested field is missing.",
      "A function returned nothing (undefined) and its result was used.",
      "An array lookup such as `find()` or `arr[i]` returned undefined.",
      "A wrong variable name or a misspelled property led to an undefined value.",
    ],
    solutions: [
      "Open the first stack frame that points to your own file and go to that line.",
      "Find which value before the `.` is undefined/null; log it with console.log.",
      "Trace where that value should have been set, and fix the source (initialization, response handling).",
      "If it may legitimately be missing, use optional chaining (`user?.name`) and a fallback (`?? 'default'`).",
      "For async data, render only after it is loaded (loading state or early return).",
    ],
    prevention: [
      "Enable TypeScript `strict` mode so possibly-undefined values are flagged at compile time.",
      "Validate API responses before using them.",
      "Give state sensible initial values.",
    ],
    sample: `Uncaught TypeError: Cannot read properties of undefined (reading 'name')
    at getUserName (src/services/user.ts:24:15)
    at processRequest (src/app.ts:42:8)`,
  },
  {
    id: "js-not-a-function",
    technologies: ["JavaScript", "TypeScript"],
    match: [/TypeError:\s*([^\n]*?) is not a function/],
    title: "TypeError: value is not a function",
    category: "Type error",
    severity: "error",
    confidence: "medium",
    summary: "The code tried to call '{1}' like a function, but at runtime it is not a function.",
    possibleCauses: [
      "The method name is misspelled or does not exist on that object.",
      "The value is undefined because an import or export is wrong (default vs named import).",
      "An array method was called on something that is not an array (for example an object or a string).",
      "A library was updated and the method was renamed or removed.",
    ],
    solutions: [
      "Log `typeof` the value right before the call to see what it really is.",
      "Check the import: default import (`import x from`) vs named import (`import { x } from`).",
      "Verify the method name against the library or object documentation.",
      "If the value comes from an API, confirm its actual shape.",
    ],
    prevention: ["Use TypeScript so wrong calls fail at compile time.", "Pin library versions and read changelogs when upgrading."],
    sample: `TypeError: user.getName is not a function
    at greet (/app/src/greet.js:8:22)`,
  },
  {
    id: "js-reference-error",
    technologies: ["JavaScript", "TypeScript"],
    match: [/ReferenceError:\s*(\S+) is not defined/],
    title: "ReferenceError: variable is not defined",
    category: "Reference error",
    severity: "error",
    summary: "The code uses the name '{1}', but no variable, function or import with that name exists in scope.",
    possibleCauses: [
      "The name is misspelled or has the wrong casing.",
      "An import is missing.",
      "The variable is declared in a different scope (inside a block or another function).",
      "Browser-only globals (`window`, `document`) used in Node.js, or Node-only globals (`process`, `require`) used in the browser.",
    ],
    solutions: [
      "Check spelling and casing of '{1}'.",
      "Add the missing import or declaration.",
      "Make sure the declaration is in an enclosing scope and runs before the use.",
      "If the code runs on the server, guard browser-only code with `typeof window !== 'undefined'`.",
    ],
    prevention: ["Use ESLint (`no-undef`) or TypeScript to catch these before running."],
    sample: `ReferenceError: config is not defined
    at start (/app/src/server.js:5:3)`,
  },
  {
    id: "js-json-parse",
    technologies: ["JavaScript"],
    match: [
      /Unexpected token .{1,20} in JSON at position \d+/,
      /is not valid JSON/,
      /JSON\.parse: [^\n]+/,
      /Unexpected end of JSON input/,
    ],
    title: "SyntaxError: invalid JSON",
    category: "Parsing error",
    severity: "error",
    summary:
      "Code tried to parse text as JSON, but the text is not valid JSON. A very common cause is receiving an HTML error page instead of JSON.",
    possibleCauses: [
      "The server returned HTML (for example a 404 or 500 page, starting with `<`) instead of JSON.",
      "The response body was empty.",
      "The JSON is malformed (trailing comma, single quotes, unescaped characters).",
      "The wrong URL or content type was requested.",
    ],
    solutions: [
      "Log the raw response text before parsing it.",
      "Check the request URL, status code and `Content-Type` header in the browser network tab.",
      "If the text starts with `<`, the server sent HTML; fix the endpoint or the server error.",
      "Handle empty responses before calling `JSON.parse` or `response.json()`.",
    ],
    prevention: ["Check `response.ok` before parsing.", "Wrap parsing in try/catch and report the raw text on failure."],
    sample: `Uncaught SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
    at JSON.parse (<anonymous>)
    at fetchUsers (src/api.js:14:22)`,
  },
  {
    id: "js-syntax-error",
    technologies: ["JavaScript"],
    match: [
      /SyntaxError:\s*(Unexpected token[^\n]*|Unexpected end of[^\n]*|Invalid or unexpected token|Unexpected identifier[^\n]*|Unexpected string|Unexpected number|Missing[^\n]*)/,
    ],
    title: "SyntaxError: invalid JavaScript syntax",
    category: "Syntax error",
    severity: "error",
    summary: "The JavaScript parser found code it cannot understand: \"{1}\". The code is not run at all.",
    possibleCauses: [
      "A missing or extra bracket, parenthesis, brace or quote.",
      "A missing comma between items in an object or array.",
      "Modern syntax (ESM `import`, optional chaining) used in an environment that does not support it.",
      "A file that is not JavaScript (for example JSX or TypeScript) loaded without a transpiler.",
    ],
    solutions: [
      "Open the file and line shown above the error and look just before it; the real mistake is often earlier.",
      "Check that every bracket, parenthesis and quote is closed.",
      "Format the file with your editor or Prettier; mismatched blocks become obvious.",
      "For `import` errors in Node, use `.mjs` or set `\"type\": \"module\"` in package.json.",
    ],
    prevention: ["Use an editor with syntax highlighting and ESLint.", "Run Prettier on save."],
    sample: `/app/src/index.js:10
  const user = { name: 'Ada' age: 30 };
                          ^^^
SyntaxError: Unexpected identifier 'age'`,
  },
  {
    id: "js-module-not-found",
    technologies: ["JavaScript", "TypeScript", "Node.js"],
    match: [
      /Cannot find module '([^']+)'/,
      /Module not found: (?:Error: )?Can't resolve '([^']+)'/,
      /Failed to resolve import "([^"]+)"/,
      /TS2307[^\n]*?'([^']+)'/,
    ],
    title: "Module not found",
    category: "Dependency error",
    severity: "error",
    summary: "The module '{1}' could not be resolved. It is not installed, or the import path is wrong.",
    possibleCauses: [
      "The package is not installed (missing `npm install`).",
      "The import path is wrong: a relative path typo, wrong folder, or wrong file extension.",
      "The package is in `devDependencies` but needed at runtime.",
      "File name casing differs (works on Windows, fails on Linux).",
    ],
    solutions: [
      "If '{1}' is a package name, run `npm install {1}`.",
      "If it is a relative path (starts with `.`), check that the file exists and the casing matches exactly.",
      "Delete `node_modules` and the lockfile cache issue by running `npm install` again.",
      "For TypeScript, check `paths` and `baseUrl` in tsconfig.json.",
    ],
    prevention: ["Commit the lockfile.", "Run CI on Linux to catch casing problems early."],
    sample: `Error: Cannot find module 'express'
Require stack:
- /app/server.js
    at Module._resolveFilename (node:internal/modules/cjs/loader:1140:15)`,
  },
];
