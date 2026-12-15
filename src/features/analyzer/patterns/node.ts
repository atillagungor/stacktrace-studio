import type { ErrorPattern } from "./types";

export const nodePatterns: ErrorPattern[] = [
  {
    id: "node-econnrefused",
    technologies: ["Node.js"],
    match: [/ECONNREFUSED\s+([\w.:\-\[\]]+)/, /ECONNREFUSED/],
    title: "ECONNREFUSED: connection refused",
    category: "Network error",
    severity: "error",
    summary:
      "The connection to {1} was actively refused. Nothing was listening on that address and port, or something blocked it.",
    possibleCauses: [
      "The target service (database, API, cache) is not running.",
      "The host or port in your configuration is wrong.",
      "The service listens on a different interface (for example IPv6 `::1` vs IPv4 `127.0.0.1`).",
      "Inside Docker, `localhost` points to the container itself, not to your machine or another container.",
      "A firewall blocks the port.",
    ],
    solutions: [
      "Check that the service is running (for example `docker ps`, or the service status).",
      "Verify host and port in your environment variables or config file.",
      "Try reaching it manually (`curl`, `telnet`, or a database client) with the same host and port.",
      "In Docker Compose use the service name as the host instead of `localhost`.",
      "Start the dependency before your app, or add a retry on startup.",
    ],
    prevention: ["Keep connection settings in environment variables.", "Add retry/backoff on startup connections.", "Document how to start required services."],
    sample: `Error: connect ECONNREFUSED 127.0.0.1:5432
    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:1595:16) {
  errno: -111,
  code: 'ECONNREFUSED'
}`,
  },
  {
    id: "node-enoent",
    technologies: ["Node.js"],
    match: [/ENOENT:[^\n]*?'([^']+)'/, /\bENOENT\b/],
    title: "ENOENT: no such file or directory",
    category: "File system error",
    severity: "error",
    summary: "Node.js tried to access the path '{1}', but no file or directory exists there.",
    possibleCauses: [
      "The path is wrong or misspelled, or the casing differs.",
      "A relative path is resolved against the current working directory, not the file's folder.",
      "The file was not created, copied or built yet (for example missing `dist` folder).",
      "A parent directory does not exist when writing a file.",
    ],
    solutions: [
      "Print `process.cwd()` and the full resolved path (`path.resolve(...)`) to see what is really being opened.",
      "Use `path.join(__dirname, ...)` for paths relative to the source file.",
      "Check that the file exists with the exact name and casing.",
      "When writing, create the folder first with `fs.mkdir(dir, { recursive: true })`.",
    ],
    prevention: ["Avoid relative paths that depend on where the process was started.", "Check file existence before reading optional files."],
    sample: `Error: ENOENT: no such file or directory, open '/app/config/settings.json'
    at Object.openSync (node:fs:601:3)
    at readConfig (/app/src/config.js:9:18) {
  errno: -2,
  code: 'ENOENT'
}`,
  },
  {
    id: "node-eaddrinuse",
    technologies: ["Node.js"],
    match: [/EADDRINUSE[^\n]*?:(\d+)/, /EADDRINUSE/],
    title: "EADDRINUSE: port already in use",
    category: "Network error",
    severity: "error",
    summary: "The server could not start because port {1} is already used by another process.",
    possibleCauses: [
      "Another instance of your app is still running (often a previous dev server).",
      "A different program uses the same port.",
      "A crashed process did not release the port yet.",
    ],
    solutions: [
      "Find the process using the port (Windows: `netstat -ano | findstr :PORT`; macOS/Linux: `lsof -i :PORT`).",
      "Stop that process, or start your app on a different port.",
      "Make the port configurable with an environment variable.",
    ],
    prevention: ["Read the port from `process.env.PORT`.", "Stop dev servers cleanly before restarting."],
    sample: `Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1740:16)`,
  },
];
