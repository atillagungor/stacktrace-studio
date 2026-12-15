import type { ErrorPattern } from "./types";

export const reactPatterns: ErrorPattern[] = [
  {
    id: "react-invalid-hook-call",
    technologies: ["React", "JavaScript"],
    match: [/Invalid hook call/],
    title: "React: Invalid hook call",
    category: "React error",
    severity: "error",
    summary: "A React hook (useState, useEffect...) was called somewhere React does not allow it.",
    possibleCauses: [
      "The hook is called outside a function component or a custom hook (for example in a plain function or class).",
      "The hook is called conditionally, inside a loop, or after an early return.",
      "Two copies of React are installed (duplicate `react` in node_modules, or a linked package).",
      "`react` and `react-dom` have different versions.",
    ],
    solutions: [
      "Make sure the hook is called at the top level of a component or of a function named `useSomething`.",
      "Move conditions inside the hook, not around it.",
      "Run `npm ls react react-dom` and make sure there is only one version of each.",
      "If you use a linked/local package, point it to the app's React copy.",
    ],
    prevention: ["Enable `eslint-plugin-react-hooks`; it flags these problems while typing."],
    sample: `Error: Invalid hook call. Hooks can only be called inside of the body of a function component.
    at resolveDispatcher (node_modules/react/cjs/react.development.js:1476:13)
    at useState (node_modules/react/cjs/react.development.js:1509:20)`,
  },
  {
    id: "react-object-child",
    technologies: ["React", "JavaScript"],
    match: [/Objects are not valid as a React child(?: \(found: ([^)]+)\))?/],
    title: "React: Objects are not valid as a React child",
    category: "React error",
    severity: "error",
    summary:
      "A plain object (found: {1}) was placed directly in JSX. React can render strings, numbers, elements and arrays of them, but not objects.",
    possibleCauses: [
      "`{user}` is rendered instead of `{user.name}`.",
      "A Date object or a Promise is rendered directly.",
      "An async function result is rendered without awaiting it.",
    ],
    solutions: [
      "Find the `{value}` in the JSX of the component in the stack that is an object.",
      "Render a specific field (`{user.name}`) or convert the value (`date.toLocaleString()`).",
      "To debug, render `{JSON.stringify(value)}` temporarily.",
    ],
    prevention: ["Use TypeScript so rendering objects is caught at compile time."],
    sample: `Error: Objects are not valid as a React child (found: object with keys {id, name}). If you meant to render a collection of children, use an array instead.
    at throwOnInvalidObjectType (node_modules/react-dom/cjs/react-dom.development.js:13413:9)`,
  },
  {
    id: "react-missing-key",
    technologies: ["React", "JavaScript"],
    match: [/Each child in a list should have a unique "key" prop/],
    title: "React: missing key prop",
    category: "React warning",
    severity: "warning",
    summary: "Items rendered from a list need a stable, unique `key` so React can update the list correctly.",
    possibleCauses: [
      "`.map()` returns elements without a `key`.",
      "The key is not unique (duplicate ids) or is missing from the data.",
      "The array index is used as key for a list that can be reordered.",
    ],
    solutions: [
      "Add `key={item.id}` to the outermost element returned inside `.map()`.",
      "Use a stable id from your data. Use the index only for static lists.",
      "Check for duplicate ids in the data.",
    ],
    prevention: ["Enable the `react/jsx-key` ESLint rule."],
    sample: `Warning: Each child in a list should have a unique "key" prop.

Check the render method of \`TodoList\`.
    at TodoList (src/components/TodoList.jsx:12:5)`,
  },
  {
    id: "react-hydration",
    technologies: ["React", "JavaScript"],
    match: [/Hydration failed because[^\n]*/, /Text content does not match server-rendered HTML/, /did not match\. Server:/],
    title: "React: hydration mismatch",
    category: "React error",
    severity: "error",
    summary:
      "The HTML rendered on the server is different from what React rendered in the browser on first load.",
    possibleCauses: [
      "Code uses values that differ between server and client (`Date.now()`, `Math.random()`, `window`, `localStorage`).",
      "Invalid HTML nesting (for example a `<div>` inside a `<p>`).",
      "A browser extension modified the HTML before React loaded.",
    ],
    solutions: [
      "Move client-only values into `useEffect` so the first render matches the server.",
      "Check the HTML nesting rules for the elements in the component named in the message.",
      "Try in a private window without extensions.",
    ],
    prevention: ["Keep first-render output deterministic; do client-only work after mount."],
    sample: `Error: Hydration failed because the initial UI does not match what was rendered on the server.
    at throwOnHydrationMismatch (node_modules/react-dom/cjs/react-dom-client.development.js:4421:9)`,
  },
];
