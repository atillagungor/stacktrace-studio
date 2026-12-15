import type { ErrorPattern } from "./types";

export const javaPatterns: ErrorPattern[] = [
  {
    id: "java-null-pointer",
    technologies: ["Java"],
    match: [/NullPointerException/],
    title: "NullPointerException",
    category: "Null reference",
    severity: "error",
    summary:
      "The code used a reference that is null (called a method or read a field on it). Newer Java versions often name the exact null expression in the message.",
    possibleCauses: [
      "A field or variable was never initialized.",
      "A method returned null (a map lookup, a repository `find`, a parsing method).",
      "A dependency was not injected (missing `@Autowired`, bean not registered).",
      "An element of an array or collection is null.",
    ],
    solutions: [
      "Read the message first: modern Java says which variable was null (\"because 'name' is null\").",
      "Open the first stack frame in your own package and go to that line.",
      "Find where the null value should have been assigned and fix it.",
      "If null is allowed, check it explicitly or use `Optional`.",
    ],
    prevention: [
      "Use `Objects.requireNonNull` at method entry to fail early with a clear message.",
      "Return empty collections or `Optional` instead of null.",
      "Use nullability annotations (`@Nullable`, `@NonNull`) and static analysis.",
    ],
    sample: `Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.length()" because "name" is null
	at com.example.app.UserService.validate(UserService.java:35)
	at com.example.app.Main.main(Main.java:12)`,
  },
  {
    id: "java-index-out-of-bounds",
    technologies: ["Java"],
    match: [/\b(?:Array|String)?IndexOutOfBoundsException(?::\s*([^\n]+))?/],
    title: "IndexOutOfBoundsException",
    category: "Index out of range",
    severity: "error",
    summary: "An array, list or string was accessed with an invalid index (\"{1}\").",
    possibleCauses: ["A loop runs one step too far (`<=` instead of `<`).", "The list or array is empty or shorter than expected.", "An index comes from unvalidated input."],
    solutions: [
      "The message shows the bad index and the length; compare them.",
      "Go to the line in your own code from the first frame and check the loop bound.",
      "Check `isEmpty()` or `size()` before accessing elements.",
    ],
    prevention: ["Prefer for-each loops or streams over manual indexing."],
    sample: `Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5
	at com.example.Main.main(Main.java:9)`,
  },
  {
    id: "java-class-not-found",
    technologies: ["Java"],
    match: [/(?:ClassNotFoundException|NoClassDefFoundError):?\s*([^\n]*)/],
    title: "ClassNotFoundException / NoClassDefFoundError",
    category: "Dependency error",
    severity: "error",
    summary: "The JVM could not load the class '{1}' at runtime.",
    possibleCauses: [
      "A dependency (JAR) is missing from the classpath at runtime.",
      "The class name or package is wrong.",
      "Version conflicts between libraries.",
      "The build did not include the dependency (for example a `provided` scope).",
    ],
    solutions: [
      "Check that the library containing '{1}' is in your build file (pom.xml / build.gradle).",
      "Rebuild and refresh the dependencies (`mvn clean install` or `gradle build --refresh-dependencies`).",
      "Inspect the dependency tree (`mvn dependency:tree`) for conflicts.",
      "Check that the runtime classpath matches the compile classpath.",
    ],
    prevention: ["Manage versions through a BOM or dependency management.", "Run the packaged app in CI, not only in the IDE."],
    sample: `Exception in thread "main" java.lang.ClassNotFoundException: com.mysql.cj.jdbc.Driver
	at java.base/jdk.internal.loader.BuiltinClassLoader.loadClass(BuiltinClassLoader.java:641)`,
  },
];
