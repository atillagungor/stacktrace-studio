export interface ErrorExample {
  id: string;
  label: string;
  text: string;
}

export const EXAMPLES: ErrorExample[] = [
  {
    id: "csharp",
    label: "C#",
    text: `Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at MyApp.Services.OrderService.CalculateTotal(Order order) in C:\\src\\MyApp\\Services\\OrderService.cs:line 42
   at MyApp.Controllers.OrderController.Checkout(Int32 id) in C:\\src\\MyApp\\Controllers\\OrderController.cs:line 27
   at Microsoft.AspNetCore.Mvc.Infrastructure.ActionMethodExecutor.Execute(IActionResultTypeMapper mapper, ObjectMethodExecutor executor, Object controller, Object[] arguments)`,
  },
  {
    id: "javascript",
    label: "JavaScript",
    text: `Uncaught TypeError: Cannot read properties of undefined (reading 'name')
    at getUserName (src/services/user.ts:24:15)
    at renderProfile (src/components/Profile.tsx:18:22)
    at processRequest (src/app.ts:42:8)`,
  },
  {
    id: "python",
    label: "Python",
    text: `Traceback (most recent call last):
  File "main.py", line 3, in <module>
    import requests
ModuleNotFoundError: No module named 'requests'`,
  },
  {
    id: "node",
    label: "Node.js",
    text: `Error: connect ECONNREFUSED 127.0.0.1:5432
    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:1595:16)
    at Object.connect (/app/src/db/client.js:12:9)
    at startServer (/app/src/server.js:30:5) {
  errno: -111,
  code: 'ECONNREFUSED',
  syscall: 'connect',
  address: '127.0.0.1',
  port: 5432
}`,
  },
  {
    id: "java",
    label: "Java",
    text: `Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.length()" because "name" is null
	at com.example.app.UserService.validate(UserService.java:35)
	at com.example.app.Main.main(Main.java:12)`,
  },
];
