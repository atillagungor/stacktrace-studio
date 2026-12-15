import type { ErrorPattern } from "./types";

export const pythonPatterns: ErrorPattern[] = [
  {
    id: "py-module-not-found",
    technologies: ["Python"],
    match: [/ModuleNotFoundError: No module named '([^']+)'/],
    title: "ModuleNotFoundError",
    category: "Import error",
    severity: "error",
    summary: "Python cannot find a module named '{1}' in the environment that is running the code.",
    possibleCauses: [
      "The package is not installed in this Python environment.",
      "The code runs in a different interpreter or virtual environment than the one you installed into.",
      "The import name differs from the install name (for example `import cv2` needs `opencv-python`).",
      "A local module is not on the import path (wrong working directory, missing `__init__.py`).",
    ],
    solutions: [
      "Install it with the same interpreter that runs the code: `python -m pip install {1}`.",
      "Check the interpreter: `python -c \"import sys; print(sys.executable)\"` and make sure the right virtual environment is active.",
      "If the install name differs from the import name, search the package's documentation for the pip name.",
      "For your own modules, run from the project root and check the package structure.",
    ],
    prevention: ["Use a virtual environment per project.", "Keep dependencies in `requirements.txt` or `pyproject.toml`."],
    sample: `Traceback (most recent call last):
  File "main.py", line 3, in <module>
    import requests
ModuleNotFoundError: No module named 'requests'`,
  },
  {
    id: "py-import-error",
    technologies: ["Python"],
    match: [/ImportError: cannot import name '([^']+)'(?: from '([^']+)')?/],
    title: "ImportError: cannot import name",
    category: "Import error",
    severity: "error",
    summary: "The module was found, but it does not contain a name called '{1}'.",
    possibleCauses: [
      "The name is misspelled, or it was renamed or removed in the installed library version.",
      "A circular import: two modules import each other.",
      "A local file shadows a library (for example your own `random.py` or `requests.py`).",
    ],
    solutions: [
      "Check the library version and its documentation for the name.",
      "Look for files in your project with the same name as the library and rename them.",
      "For circular imports, move the shared code to a third module or import inside the function.",
    ],
    prevention: ["Avoid naming your files like standard or popular libraries.", "Pin dependency versions."],
    sample: `Traceback (most recent call last):
  File "app.py", line 1, in <module>
    from utils import helper
ImportError: cannot import name 'helper' from 'utils' (/home/me/project/utils.py)`,
  },
  {
    id: "py-name-error",
    technologies: ["Python"],
    match: [/NameError: name '([^']+)' is not defined/],
    title: "NameError",
    category: "Reference error",
    severity: "error",
    summary: "The name '{1}' is used before it exists in the current scope.",
    possibleCauses: [
      "A typo in the variable or function name.",
      "The variable is defined later in the file, or only inside another function.",
      "A missing `import` statement.",
    ],
    solutions: [
      "Check the spelling and casing of '{1}'.",
      "Make sure it is assigned or imported before the line that uses it.",
      "Add the missing import.",
    ],
    prevention: ["Use a linter (flake8, ruff) or your IDE to flag undefined names."],
    sample: `Traceback (most recent call last):
  File "calc.py", line 5, in <module>
    print(total)
NameError: name 'total' is not defined`,
  },
  {
    id: "py-none-attribute",
    technologies: ["Python"],
    match: [/AttributeError: 'NoneType' object has no attribute '([^']+)'/],
    title: "AttributeError: 'NoneType' has no attribute",
    category: "Null reference",
    severity: "error",
    summary: "The code used '.{1}' on a value that is None. A function probably returned None instead of an object.",
    possibleCauses: [
      "A function has no `return` statement, so it returns None.",
      "A lookup (`re.match`, `dict.get`, a database query) found nothing and returned None.",
      "An in-place method such as `list.sort()` returns None and its result was assigned.",
    ],
    solutions: [
      "Find the variable before '.{1}' on the failing line and print it.",
      "Trace where it is assigned and why it is None.",
      "Check for None before using it: `if result is not None:`.",
    ],
    prevention: ["Add type hints and run a type checker (mypy, pyright).", "Handle the 'not found' case explicitly."],
    sample: `Traceback (most recent call last):
  File "scan.py", line 8, in <module>
    print(m.group(1))
AttributeError: 'NoneType' object has no attribute 'group'`,
  },
  {
    id: "py-index-error",
    technologies: ["Python"],
    match: [/IndexError: ([^\n]+)/],
    title: "IndexError",
    category: "Index out of range",
    severity: "error",
    summary: "A sequence was accessed with an index that does not exist (\"{1}\").",
    possibleCauses: ["The list is empty or shorter than expected.", "An off-by-one error in a loop.", "An index was computed from unvalidated data."],
    solutions: [
      "Print `len(your_list)` and the index just before the failing line.",
      "Check the loop range (`range(len(items))` ends at len - 1).",
      "Guard the access: `if items:` or `if i < len(items):`.",
    ],
    prevention: ["Iterate directly (`for x in items`) instead of using indexes when possible."],
    sample: `Traceback (most recent call last):
  File "first.py", line 2, in <module>
    print(items[0])
IndexError: list index out of range`,
  },
  {
    id: "py-key-error",
    technologies: ["Python"],
    match: [/KeyError: ([^\n]+)/],
    title: "KeyError",
    category: "Missing key",
    severity: "error",
    summary: "The dictionary has no key {1}.",
    possibleCauses: [
      "The key is misspelled, or has different casing or type (for example `1` vs `\"1\"`).",
      "The data (JSON, API response) does not contain the field in this case.",
      "The key was never added before it was read.",
    ],
    solutions: [
      "Print the dictionary's keys (`print(d.keys())`) to see what is really there.",
      "Use `d.get(key, default)` when the key may be missing.",
      "Check `if key in d:` before reading it.",
    ],
    prevention: ["Validate external data before using it.", "Use `collections.defaultdict` when a default fits."],
    sample: `Traceback (most recent call last):
  File "profile.py", line 6, in <module>
    print(user["email"])
KeyError: 'email'`,
  },
  {
    id: "py-indentation-syntax",
    technologies: ["Python"],
    match: [/(?:IndentationError|TabError): ([^\n]+)/, /SyntaxError: (invalid syntax[^\n]*)/],
    title: "IndentationError / SyntaxError",
    category: "Syntax error",
    severity: "error",
    summary: "Python could not parse the file (\"{1}\"). The program does not start at all.",
    possibleCauses: [
      "Inconsistent indentation, or tabs and spaces mixed.",
      "A missing colon, bracket or quote on the line shown or the line before it.",
      "A code block (`if`, `for`, `def`) with no indented body.",
    ],
    solutions: [
      "Look at the line shown and the line right before it.",
      "Use 4 spaces for indentation everywhere; configure your editor to convert tabs.",
      "Check that every `if`/`for`/`def`/`class` line ends with a colon and has an indented body.",
    ],
    prevention: ["Use an editor with Python support and auto-formatting (black, ruff)."],
    sample: `  File "main.py", line 4
    print("hello")
    ^
IndentationError: expected an indented block after 'if' statement on line 3`,
  },
];
