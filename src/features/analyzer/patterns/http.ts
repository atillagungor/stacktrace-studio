import type { ErrorPattern } from "./types";

export const httpPatterns: ErrorPattern[] = [
  {
    id: "http-404",
    technologies: [],
    match: [
      /status code 404/i,
      /HTTP\/\d(?:\.\d)? 404/,
      /\b404 \(Not Found\)/i,
      /\b404\b[^\n]{0,30}Not Found/i,
      /Not Found[^\n]{0,30}\b404\b/i,
      /status:? 404\b/i,
    ],
    title: "HTTP 404 Not Found",
    category: "HTTP error",
    severity: "warning",
    confidence: "medium",
    summary: "The server answered 404: it is reachable, but it has nothing at the requested URL.",
    possibleCauses: [
      "The URL or route path is wrong (typo, wrong base URL, missing `/api` prefix).",
      "The route is not registered on the server, or the server version is older.",
      "The resource (for example an id) does not exist.",
      "A static file or build output is missing at that path.",
      "A proxy or rewrite rule sends the request to the wrong place.",
    ],
    solutions: [
      "Copy the exact request URL and open it in a browser or test it with curl or Postman.",
      "Compare it with the routes defined on the server.",
      "Check the base URL in your environment config.",
      "If the id may not exist, handle the 404 case in your UI.",
    ],
    prevention: ["Keep API base URLs in one config place.", "Handle 404 responses explicitly in client code."],
    sample: `AxiosError: Request failed with status code 404
    at settle (node_modules/axios/lib/core/settle.js:19:12)
    at XMLHttpRequest.onloadend (src/api/client.js:55:7)`,
  },
  {
    id: "http-500",
    technologies: [],
    match: [
      /status code 500/i,
      /HTTP\/\d(?:\.\d)? 500/,
      /\b500 \(Internal Server Error\)/i,
      /\b500\b[^\n]{0,30}Internal Server Error/i,
      /Internal Server Error[^\n]{0,30}\b500\b/i,
      /status:? 500\b/i,
    ],
    title: "HTTP 500 Internal Server Error",
    category: "HTTP error",
    severity: "error",
    confidence: "medium",
    summary:
      "The server received the request but failed while handling it. The real cause is in the server's own logs, not in this message.",
    possibleCauses: [
      "An unhandled exception in the server code.",
      "A database or external service call failed on the server.",
      "Invalid or unexpected request data that the server did not validate.",
      "Server misconfiguration (missing environment variable, wrong permissions).",
    ],
    solutions: [
      "Open the server logs at the time of the request; they contain the actual exception.",
      "Reproduce the request with the same body and headers (curl or Postman).",
      "Check recent deployments and configuration changes.",
      "If you own the server, add error logging and return a clear error body.",
    ],
    prevention: ["Validate input on the server and return 4xx for bad requests.", "Add structured logging and monitoring."],
    sample: `Failed to load resource: the server responded with a status of 500 (Internal Server Error)
POST https://api.example.com/orders 500 (Internal Server Error)`,
  },
];
