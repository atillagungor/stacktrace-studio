# Security Policy

## Design
StackTrace Studio runs entirely in the browser. Pasted errors are not sent to any server, there is no
backend, no account and no analytics. History is kept in LocalStorage on the user's device only.

## Reporting a vulnerability
Please do not open a public issue for security problems.
Use GitHub's private "Report a vulnerability" feature on the repository (Security tab) once the repository is public.
Include steps to reproduce and the affected version.

## Scope examples
- Anything that causes user input to leave the browser.
- XSS via rendered error text or stack traces.
- Unsafe handling of stored history.
