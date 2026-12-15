import type { ErrorPattern } from "./types";

export const sqlPatterns: ErrorPattern[] = [
  {
    id: "sql-syntax",
    technologies: ["SQL"],
    match: [
      /You have an error in your SQL syntax[^\n]*/,
      /Incorrect syntax near [^\n]+/,
      /syntax error at or near [^\n]+/,
      /near "[^"]+": syntax error/,
      /ORA-009(?:33|01|06|36)/,
    ],
    title: "SQL syntax error",
    category: "SQL error",
    severity: "error",
    summary:
      "The database could not parse the SQL statement. The text after 'near' in the message points to where parsing failed.",
    possibleCauses: [
      "A typo or missing keyword, comma, parenthesis or quote.",
      "A reserved word used as a table or column name without quoting.",
      "Syntax from a different SQL dialect (MySQL vs PostgreSQL vs SQL Server).",
      "A query string built by concatenation produced broken SQL (empty value, unescaped quote).",
    ],
    solutions: [
      "Log the final SQL text that is sent to the database and run it in a SQL client.",
      "Look at the position right before the quoted 'near' text; the mistake is usually just before it.",
      "Quote reserved words (`\"order\"`, `` `order` ``, `[order]` depending on the database).",
      "Check the syntax against your database's documentation.",
    ],
    prevention: [
      "Use parameterized queries instead of string concatenation (also prevents SQL injection).",
      "Test queries in a SQL client before embedding them.",
    ],
    sample: `ERROR 1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near 'FROM users WHERE' at line 1`,
  },
  {
    id: "sql-connection",
    technologies: ["SQL"],
    match: [
      /Access denied for user[^\n]*/,
      /Login failed for user[^\n]*/,
      /password authentication failed for user[^\n]*/,
      /Can't connect to (?:local )?MySQL server[^\n]*/,
      /could not connect to server[^\n]*/,
      /A network-related or instance-specific error[^\n]*/,
      /SQLSTATE\[HY000\] \[2002\][^\n]*/,
      /ORA-12(?:541|154|514)/,
    ],
    title: "Database connection error",
    category: "Database error",
    severity: "error",
    summary:
      "The application could not connect to the database, or the database rejected the login. The message tells which of the two happened.",
    possibleCauses: [
      "Wrong host, port, database name, username or password in the connection string.",
      "The database server is not running or not reachable from this machine.",
      "The user has no permission for that database or host.",
      "A firewall or network rule blocks the port.",
      "Inside Docker, `localhost` points to the container, not to the database host.",
    ],
    solutions: [
      "Check that the database server is running.",
      "Try connecting with a database client using exactly the same host, port and credentials.",
      "Re-check the connection string or environment variables for typos.",
      "If the login is rejected, verify the user's password and privileges.",
      "In Docker Compose use the database service name as the host.",
    ],
    prevention: ["Keep connection settings in environment variables.", "Add a health check for the database in your startup."],
    sample: `SQLSTATE[HY000] [1045] Access denied for user 'app'@'localhost' (using password: YES)`,
  },
  {
    id: "sql-unique-violation",
    technologies: ["SQL"],
    match: [
      /duplicate key value violates unique constraint[^\n]*/,
      /Duplicate entry '[^']*' for key[^\n]*/,
      /UNIQUE constraint failed[^\n]*/,
      /Violation of (?:PRIMARY|UNIQUE) KEY constraint[^\n]*/,
    ],
    title: "Unique constraint violation",
    category: "Database error",
    severity: "error",
    summary: "An insert or update would create a duplicate value in a column or index that must be unique.",
    possibleCauses: [
      "A record with the same key already exists.",
      "The same request was submitted twice (double click, retry).",
      "Seed or import data was loaded twice.",
    ],
    solutions: [
      "Read the constraint or key name in the message to see which column is affected.",
      "Query the table for the existing value.",
      "Use an upsert (`INSERT ... ON CONFLICT` / `ON DUPLICATE KEY UPDATE`) if overwriting is intended.",
      "Make the request idempotent or disable the button after the first click.",
    ],
    prevention: ["Handle this case explicitly and show a friendly message.", "Use idempotency keys for retried requests."],
    sample: `ERROR:  duplicate key value violates unique constraint "users_email_key"
DETAIL:  Key (email)=(ada@example.com) already exists.`,
  },
];
