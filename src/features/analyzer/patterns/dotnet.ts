import type { ErrorPattern } from "./types";

export const dotnetPatterns: ErrorPattern[] = [
  {
    id: "dotnet-null-reference",
    technologies: ["C#", ".NET"],
    match: [/NullReferenceException/],
    title: "NullReferenceException",
    category: "Null reference",
    severity: "error",
    summary:
      "Your code used a variable or property that was null as if it held an object (for example by calling a method or reading a member on it).",
    possibleCauses: [
      "A variable was never assigned, or was assigned the result of a call that returned null.",
      "A dependency (service, repository) was not injected or registered.",
      "A query such as FirstOrDefault / SingleOrDefault found nothing and returned null.",
      "An object's property or collection was not initialized before use.",
    ],
    solutions: [
      "Open the first stack frame that points to your own code and note the exact line.",
      "Find which reference on that line can be null (check each `.` access).",
      "Set a breakpoint on that line, or log each reference, to see which one is null.",
      "Fix the source: initialize it, register the dependency, or handle the 'not found' result.",
      "If null is a valid state, guard it with a null check or the `?.` and `??` operators.",
    ],
    prevention: [
      "Enable nullable reference types (`<Nullable>enable</Nullable>`) so the compiler warns you.",
      "Initialize collections and required members in constructors.",
      "Prefer returning empty collections instead of null.",
    ],
    sample: `Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at MyApp.Services.OrderService.CalculateTotal(Order order) in C:\\src\\OrderService.cs:line 42`,
  },
  {
    id: "dotnet-index-out-of-range",
    technologies: ["C#", ".NET"],
    match: [/IndexOutOfRangeException/],
    title: "IndexOutOfRangeException",
    category: "Index out of range",
    severity: "error",
    summary: "Code accessed an array element at an index that is below zero or beyond the last element.",
    possibleCauses: [
      "A loop runs to `length` instead of `length - 1` (off-by-one).",
      "The array or list is empty or shorter than expected.",
      "An index was calculated from user input or data that was not validated.",
    ],
    solutions: [
      "Find the array access on the line named in the first frame of your code.",
      "Log the index and the array length right before that line.",
      "Fix the loop bound (`i < array.Length`) or validate the index before use.",
      "Check for empty arrays before reading the first or last element.",
    ],
    prevention: [
      "Prefer `foreach` or LINQ over manual indexing when possible.",
      "Validate external input before using it as an index.",
    ],
    sample: `System.IndexOutOfRangeException: Index was outside the bounds of the array.
   at MyApp.Report.Build(String[] rows) in C:\\src\\Report.cs:line 18`,
  },
  {
    id: "dotnet-invalid-operation",
    technologies: ["C#", ".NET"],
    match: [/InvalidOperationException:\s*([^\n]+)/, /InvalidOperationException/],
    title: "InvalidOperationException",
    category: "Invalid state",
    severity: "error",
    confidence: "medium",
    summary:
      "A method was called while the object was in a state that does not allow it. The runtime message is the best clue: \"{1}\".",
    possibleCauses: [
      "A sequence was empty when `First()`, `Single()` or `Last()` was called.",
      "A collection was modified while being enumerated.",
      "A service was resolved or used before it was configured (common in ASP.NET dependency injection).",
      "An operation was repeated that can only happen once (for example reading a stream twice).",
    ],
    solutions: [
      "Read the message after the colon. It usually names the exact problem.",
      "Go to the first frame in your code and check the state of the object at that point.",
      "For empty sequences use `FirstOrDefault()` and handle null.",
      "For DI errors, check the service registration in `Program.cs` / `Startup.cs`.",
    ],
    prevention: [
      "Use the `...OrDefault` LINQ methods when empty results are possible.",
      "Do not modify a collection inside a `foreach` over the same collection.",
    ],
    sample: `System.InvalidOperationException: Sequence contains no elements
   at System.Linq.ThrowHelper.ThrowNoElementsException()
   at MyApp.Users.GetLatest(List<User> users) in C:\\src\\Users.cs:line 31`,
  },
  {
    id: "dotnet-cs0246",
    technologies: ["C#", ".NET"],
    match: [/CS0246[^\n]*?'([^']+)'/, /\bCS0246\b/],
    title: "CS0246: type or namespace not found",
    category: "Compiler error",
    severity: "error",
    summary:
      "The compiler cannot find the type or namespace '{1}'. It is not declared, not referenced, or its namespace is not imported.",
    possibleCauses: [
      "A `using` directive for the namespace is missing.",
      "The NuGet package or project reference that defines the type is not installed.",
      "The type name is misspelled, or the casing is wrong.",
      "The project targets a framework that does not include the type.",
    ],
    solutions: [
      "Check the spelling and casing of the name in the error.",
      "Add the missing `using` directive (your IDE's quick fix usually offers it).",
      "If the type comes from a library, install the NuGet package or add the project reference.",
      "Run `dotnet restore`, then rebuild.",
    ],
    prevention: [
      "Enable implicit usings and global usings for common namespaces.",
      "Keep package references in the project file under version control.",
    ],
    sample: `Program.cs(7,9): error CS0246: The type or namespace name 'JsonConvert' could not be found (are you missing a using directive or an assembly reference?)`,
  },
  {
    id: "dotnet-cs0103",
    technologies: ["C#", ".NET"],
    match: [/CS0103[^\n]*?'([^']+)'/, /\bCS0103\b/],
    title: "CS0103: name does not exist",
    category: "Compiler error",
    severity: "error",
    summary: "The compiler does not know the name '{1}' in the current context.",
    possibleCauses: [
      "The variable is misspelled or has different casing.",
      "The variable is declared inside another scope (block, loop, method) and is not visible here.",
      "The variable was never declared.",
      "A `using static` or a namespace import is missing.",
    ],
    solutions: [
      "Check the exact spelling and casing of the name in the error.",
      "Make sure the variable is declared before it is used and in an enclosing scope.",
      "Move the declaration outside the block where it is currently scoped.",
    ],
    prevention: ["Use IDE autocomplete instead of typing names by hand.", "Keep methods short so scopes stay easy to follow."],
    sample: `Calculator.cs(12,20): error CS0103: The name 'total' does not exist in the current context`,
  },
];
