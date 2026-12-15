import type { ErrorPattern } from "./types";

export const phpPatterns: ErrorPattern[] = [
  {
    id: "php-undefined-function",
    technologies: ["PHP"],
    match: [/Call to undefined function ([\w\\]+)\(\)/],
    title: "Call to undefined function",
    category: "Reference error",
    severity: "error",
    summary: "PHP was asked to call the function {1}(), but no such function is defined or loaded.",
    possibleCauses: [
      "A PHP extension that provides the function is not installed or enabled (for example `mbstring`, `curl`).",
      "The file that defines the function was not included/autoloaded.",
      "A typo in the function name, or a missing namespace.",
    ],
    solutions: [
      "Check the spelling and namespace of {1}.",
      "If it is a built-in function, enable the extension in `php.ini` and restart PHP/the web server.",
      "Run `php -m` to list the loaded extensions.",
      "Make sure Composer autoload (`vendor/autoload.php`) or the needed `require` is in place.",
    ],
    prevention: ["List required extensions in composer.json (`ext-*`)."],
    sample: `PHP Fatal error:  Uncaught Error: Call to undefined function mb_strlen() in /var/www/html/index.php:7
Stack trace:
#0 {main}
  thrown in /var/www/html/index.php on line 7`,
  },
  {
    id: "php-member-on-null",
    technologies: ["PHP"],
    match: [/Call to a member function (\w+)\(\) on (null|bool|array|string|int|float)/],
    title: "Call to a member function on null",
    category: "Null reference",
    severity: "error",
    summary: "The code called ->{1}() on a value that is {2}, not an object.",
    possibleCauses: [
      "A function or query (for example `find()`, `first()`) returned null because nothing was found.",
      "A variable was never assigned an object.",
      "A dependency was not injected.",
    ],
    solutions: [
      "Find the variable before ->{1}() on the failing line and `var_dump` it.",
      "Check why it is {2}: was the record found? was the object created?",
      "Handle the empty case, or use the nullsafe operator `?->` (PHP 8+).",
    ],
    prevention: ["Use type declarations and nullable types.", "Throw a clear exception when a required record is missing."],
    sample: `PHP Fatal error:  Uncaught Error: Call to a member function getName() on null in /var/www/app/User.php:21
Stack trace:
#0 /var/www/app/index.php(9): show()
#1 {main}`,
  },
  {
    id: "php-parse-error",
    technologies: ["PHP"],
    match: [/Parse error:\s*(syntax error[^\n]*)/],
    title: "PHP Parse error",
    category: "Syntax error",
    severity: "error",
    summary: "PHP could not parse the file (\"{1}\"). The script does not run at all.",
    possibleCauses: [
      "A missing semicolon, bracket or quote on the reported line or the line before it.",
      "Syntax from a newer PHP version than the server runs.",
      "Unclosed string or comment.",
    ],
    solutions: [
      "Open the file and line from the error, and check that line and the previous one.",
      "Run `php -l file.php` to lint the file.",
      "Check the server's PHP version (`php -v`) against the syntax you used.",
    ],
    prevention: ["Use an editor/IDE with PHP syntax checking."],
    sample: `PHP Parse error:  syntax error, unexpected token "}" in /var/www/html/index.php on line 14`,
  },
];
