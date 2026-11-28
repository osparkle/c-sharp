/**
 * BUI-CSC 307: Programming with C#
 * Complete Course Content - Part 2 (Modules 7 to 12) + Unified Export
 * Authoritative Source: Lecture Notes by Simeon A. Adedokun
 * Department of Software Engineering, College of Computing Studies, Bowen University, Iwo, Nigeria
 */

window.CSC307_MODULES_PART2 = [
  // =========================================================================
  // MODULE 7: DEBUGGING AND ERROR HANDLING
  // =========================================================================
  {
    id: 7,
    code: "MODULE 7",
    sectionTitle: "Section 7: Debugging and Error Handling",
    shortTitle: "Debugging & Exceptions",
    icon: "bi-bug",
    estimatedMinutes: 65,
    prerequisiteNote: "Equips you to diagnose faults systematically in Visual Studio and build resilient programs using exceptions and defensive programming.",
    lecturerIntro: "In industry, professional software engineers spend far more time diagnosing faults and guarding against invalid runtime states than typing brand-new code. In this section, I will teach you the five-step systematic debugging discipline, Visual Studio's debugger shortcuts (F9, F10, F11), C#'s try-catch-finally exception model, custom domain exceptions, and the eight principles of defensive programming.",
    learningOutcomes: [
      "Use breakpoints, stepping commands, and watch windows to locate faults.",
      "Describe the .NET exception hierarchy and common exception types.",
      "Write try, catch, finally, and throw statements.",
      "Create and throw a custom exception.",
      "Apply defensive programming practices to prevent errors."
    ],
    connectionToPrior: "In Module 1 we distinguished syntax, runtime, and logic errors; in Module 6 we saw array bounds and division pitfalls. Now we systematically locate logic bugs and handle runtime exceptions cleanly.",
    diagramId: "try-catch-flow",
    diagramTitle: "Figure 7.1: Control Flow of a try-catch-finally Statement",
    diagramCaption: "Whether try succeeds normally or throws an exception caught by a specific catch block, the finally block is guaranteed to execute to release resources.",
    lessons: [
      {
        id: "m7-l1",
        code: "7.1",
        title: "7.1 Systematic Debugging & the Visual Studio Debugger",
        lecturerNote: "Never debug by randomly changing operators and hoping the program works! Follow the five-step scientific debugging process in exact order, and let F9, F10, and F11 show you the live state of every variable.",
        beginnerExtra: "What is the difference between F10 (Step Over) and F11 (Step Into)? If the current line calls `Average(scores)`, F10 runs `Average` in one step and stops on the next line; F11 jumps INSIDE `Average` so you can watch its loop line by line!",
        advancedExtra: "Inside a 10,000-element loop, right-click a breakpoint in Visual Studio to set a Conditional Breakpoint (e.g., `i == 9999`) or use `Debug.Assert(count > 0)` from `System.Diagnostics` (stripped automatically in Release builds).",
        blocks: [
          {
            heading: "7.1.1 The Five-Step Systematic Debugging Process",
            bullets: [
              "Step 1: Reproduce the fault reliably with specific input.",
              "Step 2: Locate the failing statement using a breakpoint or error message.",
              "Step 3: Form a clear hypothesis about the cause of the fault.",
              "Step 4: Test the hypothesis by inspecting live variables (Locals, Watch, Call Stack).",
              "Step 5: Fix the fault, then rerun both the failing input and related boundary inputs."
            ]
          },
          {
            heading: "7.1.2–7.1.4 Debugger Windows, Tracing & Worked Debugging Exercise",
            body: "While paused at a breakpoint (F9), the Locals window shows variables in current scope, the Watch window evaluates custom expressions, and the Call Stack window reveals the chain of method calls that led to the current line. `Debug.WriteLine` logs diagnostic text in Debug builds only. In Worked Exercise 7.1.4, a faulty `Average(int[] d)` method contains three classic bugs: (1) `i <= d.Length` reads past the end and throws `IndexOutOfRangeException` (use `<`); (2) `total / d.Length` performs integer division (cast `(double)total / d.Length`); (3) an empty array divides by zero—prevented with an early guard clause!"
          }
        ],
        tables: [
          {
            caption: "Table 7.1: Common Visual Studio Debugger Commands",
            headers: ["Command", "Shortcut Key", "Action"],
            rows: [
              ["Start debugging", "F5", "Run program with the debugger attached"],
              ["Toggle breakpoint", "F9", "Add or remove a breakpoint on the current line"],
              ["Step over", "F10", "Execute current line, treating any method call as a single step"],
              ["Step into", "F11", "Enter inside the called method to trace its lines one by one"],
              ["Step out", "Shift + F11", "Finish the current method and pause back at the caller"],
              ["Stop debugging", "Shift + F5", "Terminate the debugging session"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m7-demo-1",
            title: "Worked Exercise 7.1.4: Repairing Three Faults in Average(int[] d)",
            code: `// REPAIRED VERSION (Fixed Guard Clause, < boundary, and (double) cast):
static double Average(int[] d)
{
    if (d == null || d.Length == 0)
        throw new ArgumentException("Array must contain at least one score.");

    int total = 0;
    for (int i = 0; i < d.Length; i++)     // Fixed Fault 1: '<' instead of '<='
        total += d[i];

    return (double)total / d.Length;       // Fixed Fault 2: cast avoids integer truncation
}

Console.WriteLine($"Repaired Average of [7, 2]: {Average(new[] { 7, 2 }):F2}");`,
            sampleInput: "",
            expectedOutput: `Repaired Average of [7, 2]: 4.50`,
            lineExplanations: [
              "Lines 4–5: Guard clause catches null or empty arrays immediately (Fault 3).",
              "Line 8: Uses i < d.Length so valid indices 0..Length-1 are read (fixes Fault 1).",
              "Line 11: Casts (double)total so 9 / 2 evaluates to 4.50 instead of 4 (fixes Fault 2)."
            ]
          }
        ],
        checkpoint: {
          question: "In the five-step systematic debugging process, what comes immediately AFTER locating the failing statement?",
          options: [
            "Delete the method and rewrite from scratch",
            "Form a hypothesis about the cause, then test it by inspecting variables",
            "Deploy to production",
            "Wrap the entire program in an empty catch block"
          ],
          correctIndex: 1,
          explanation: "Correct! The 5 ordered steps are: (1) Reproduce, (2) Locate, (3) Form a hypothesis, (4) Test the hypothesis by inspecting variables, and (5) Fix and retest."
        }
      },
      {
        id: "m7-l2",
        code: "7.2 & 7.3",
        title: "7.2 Exceptions, Custom Exceptions, using & 7.3 Defensive Programming",
        lecturerNote: "Order your catch blocks from MOST SPECIFIC (such as FormatException or DivideByZeroException) to MOST GENERAL (Exception). Never write an empty catch block that swallows errors silently, and when rethrowing, always write `throw;` rather than `throw ex;`!",
        beginnerExtra: "Why does `using var reader = new StreamReader(\"scores.txt\");` matter? Because even if an error happens halfway through reading the file, C# automatically closes the file for you!",
        advancedExtra: "Exception filters (`catch (IOException ex) when (ex.Message.Contains(\"disk\"))`) inspect the exception BEFORE unwinding the stack, preserving diagnostic state if the filter evaluates to false.",
        blocks: [
          {
            heading: "7.2.1–7.2.7 Exception Hierarchy, try-catch-finally, Custom Exceptions & using",
            body: "An exception is a runtime object derived from `System.Exception`. When thrown, normal execution halts and the CLR searches up the call stack for a matching `catch` handler. Always place specific handlers before general `catch (Exception ex)`. The `finally` block runs whether or not an exception occurred—ideal for closing resources. Use `throw;` (not `throw ex;`) to rethrow while preserving the original stack trace. Domain rules are expressed cleanly by deriving custom exceptions from `Exception` (e.g., `InsufficientFundsException` or `InvalidScoreException`). Types implementing `IDisposable` (files, database connections) are cleaned up automatically with `using`."
          },
          {
            heading: "7.3 Eight Core Principles of Defensive Programming",
            bullets: [
              "1. Parameter Validation: Validate inputs at public boundaries with TryParse and range checks.",
              "2. Null Safety: Guard against null or uninitialized references.",
              "3. Fail-Fast Behaviour: Throw explicit exceptions immediately when an illegal state is detected rather than letting corrupted data spread.",
              "4. Catch Only What You Can Handle: Never hide bugs inside an empty catch block.",
              "5. Guard Clauses: Test invalid conditions at the top of a method and return/throw early.",
              "6. Prefer Prevention to Handling: Check `b != 0` or use `TryParse` when cheap rather than relying on exceptions for routine control flow.",
              "7. Data Immutability: Restrict unnecessary post-creation mutation.",
              "8. Log Useful Details: Record message, offending input, and stack trace."
            ]
          }
        ],
        tables: [
          {
            caption: "Table 7.2: Common .NET Exception Types",
            headers: ["Exception Type", "Typical Runtime Cause"],
            rows: [
              ["FormatException", "Parsing non-numeric text such as \"abc\" with int.Parse"],
              ["DivideByZeroException", "Dividing an integer or decimal by zero"],
              ["IndexOutOfRangeException", "Accessing an array index < 0 or >= Length"],
              ["NullReferenceException", "Accessing a property or method on a null reference"],
              ["InvalidCastException", "Performing an invalid explicit type cast"],
              ["ArgumentException / ArgumentOutOfRangeException", "Passing an invalid or out-of-range argument to a method"],
              ["FileNotFoundException", "Attempting to open a file path that does not exist"],
              ["InvalidOperationException", "Calling a method when the object is in an inappropriate state"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m7-demo-2",
            title: "try-catch-finally & Custom InvalidScoreException",
            code: `public class InvalidScoreException : Exception
{
    public InvalidScoreException(int s)
        : base($"Score {s} is outside the valid range 0 to 100.") { }
}

static void ValidateScore(int s)
{
    if (s < 0 || s > 100)
        throw new InvalidScoreException(s);
    Console.WriteLine($"Score {s} validated successfully.");
}

try
{
    ValidateScore(85);
    ValidateScore(112);
}
catch (InvalidScoreException ex)
{
    Console.WriteLine($"Validation Error: {ex.Message}");
}
finally
{
    Console.WriteLine("Score check completed (finally always runs).");
}`,
            sampleInput: "",
            expectedOutput: `Score 85 validated successfully.
Validation Error: Score 112 is outside the valid range 0 to 100.
Score check completed (finally always runs).`,
            lineExplanations: [
              "Lines 1–5: Custom exception inherits from Exception and passes a formatted message to base(...).",
              "Lines 9–10: Guard clause fails fast on out-of-range score 112.",
              "Lines 19–25: Specific catch handles InvalidScoreException, then finally executes unconditionally."
            ]
          }
        ],
        checkpoint: {
          question: "When does a `finally` block execute in a `try-catch-finally` construct?",
          options: [
            "Only when an exception is thrown and caught",
            "Only when no exception occurs",
            "Always—after the try block and after any matching catch block, whether or not an exception occurred",
            "Only in Debug builds"
          ],
          correctIndex: 2,
          explanation: "Correct! The finally block executes whether try finishes cleanly or throws an exception, making it reliable for cleanup actions."
        }
      }
    ],
    saqs: [
      { q: "1. List the five steps of a systematic debugging process.", a: "1. Reproduce the fault with specific input. 2. Locate the failing statement. 3. Form a hypothesis about the cause. 4. Test the hypothesis by inspecting variables. 5. Fix the fault, then retest." },
      { q: "2. Explain the difference between F10 and F11 in the Visual Studio debugger.", a: "F10 (Step Over) runs the current line and treats any method call as a single step. F11 (Step Into) enters inside the called method so its lines execute one by one." },
      { q: "3. Write a try-catch block that reads an integer and handles FormatException and OverflowException with separate messages.", a: "try { int n = int.Parse(Console.ReadLine()); }\ncatch (FormatException) { Console.WriteLine(\"Not a valid whole number.\"); }\ncatch (OverflowException) { Console.WriteLine(\"Number is out of int range.\"); }" },
      { q: "4. State when a finally block runs and give one practical use.", a: "A finally block runs after try and any catch block, with or without an exception. Practical use: closing files or database connections." },
      { q: "5. Define a custom exception InvalidScoreException and write a method which throws it when a score is outside 0 to 100.", a: "public class InvalidScoreException : Exception {\n    public InvalidScoreException(int s) : base($\"Score {s} is outside 0 to 100.\") { }\n}\nstatic void Check(int s) { if (s < 0 || s > 100) throw new InvalidScoreException(s); }" }
    ],
    summary: "Debugging is a systematic five-step investigation supported by breakpoints (F9), Step Over (F10), Step Into (F11), Locals, Watch, and Call Stack windows. Runtime errors surface as exception objects handled via try, catch, finally, throw, custom exceptions, and using statements, reinforced by defensive guard clauses and validation."
  },

  // =========================================================================
  // MODULE 8: OBJECT-ORIENTED PROGRAMMING: CLASSES AND OBJECTS
  // =========================================================================
  {
    id: 8,
    code: "MODULE 8",
    sectionTitle: "Section 8: Object-Oriented Programming: Classes and Objects",
    shortTitle: "OOP: Classes & Objects",
    icon: "bi-box-seam",
    estimatedMinutes: 70,
    prerequisiteNote: "Introduces real-world software modelling using classes, objects, properties, constructors, encapsulation, static members, and composition.",
    lecturerIntro: "Object-oriented programming models software as interacting objects—each combining its own state (data) with well-defined behaviour (operations). Here in Module 8, we master classes versus objects, UML class notation, C# properties and constructors, how access modifiers enforce encapsulation in a realistic BankAccount class with compound interest, and how objects collaborate through composition.",
    learningOutcomes: [
      "Explain the concepts of class, object, state, and behaviour.",
      "Define a class with fields, properties, constructors, and methods.",
      "Apply access modifiers to enforce encapsulation.",
      "Distinguish static members from instance members.",
      "Create objects and let them collaborate through composition."
    ],
    connectionToPrior: "In Module 7 we created a custom InsufficientFundsException class. Now we build the full encapsulated BankAccount class that throws it and protects financial invariants.",
    diagramId: "uml-bankaccount",
    diagramTitle: "Figure 8.1: UML Class Diagram of BankAccount & Department Composition",
    diagramCaption: "In UML notation, '-' marks private members (_balance, _nextNumber) and '+' marks public properties, constructors, and operations (Deposit, Withdraw, AddInterest).",
    lessons: [
      {
        id: "m8-l1",
        code: "8.1 & 8.2",
        title: "8.1 OOP Pillars & 8.2 Defining Classes, Properties, Access Modifiers & Static Members",
        lecturerNote: "Understand WHY C# uses private fields paired with public properties: if `_balance` or `_matricNo` were public, any external code could assign `-50000m` or an empty string! Properties give field-like convenience while enforcing validation rules.",
        beginnerExtra: "Analogy: A `Class` is the architectural blueprint for a hostel building; an `Object` is an actual physical hostel constructed from that blueprint. Two Student objects share the same Student class methods, but hold their own names and matric numbers.",
        advancedExtra: "Compare auto-properties (`public int Level { get; private set; }`)—readable outside, writable only inside the class—with expression-bodied read-only properties (`public decimal Balance => _balance;`).",
        blocks: [
          {
            heading: "8.1 Classes, Objects & the Four Pillars of OOP",
            body: "A class is a blueprint defining the data (fields/properties) and operations (methods) of a kind of entity. An object is one concrete runtime instance of a class, holding its own independent state while sharing class behaviour. OOP rests on four pillars (Meyer, 1997): (1) Encapsulation—bundling data with methods and hiding internal state; (2) Abstraction—exposing a clean interface while hiding complexity; (3) Inheritance—deriving new classes from existing ones (Module 9); (4) Polymorphism—treating diverse derived objects through a common base interface (Module 9)."
          },
          {
            heading: "8.2 Fields, Properties, Constructors, Access Modifiers, this & static",
            body: "Keep fields `private` (marked `-` in UML). Expose state through properties (`get` and `set` accessors) that validate assignments. A constructor shares the exact class name, has no return type, and initializes new instances. `this` refers to the current instance, and object initialisers `{ Name = ... }` set properties at creation. A `static` member belongs to the class itself (one shared copy, accessed via `ClassName.Member`), whereas instance members belong to each individual object."
          }
        ],
        tables: [
          {
            caption: "Table 8.1: Access Modifiers in C#",
            headers: ["Access Modifier", "Visibility Scope"],
            rows: [
              ["public", "Visible to any code anywhere"],
              ["private", "Visible inside the declaring class ONLY (default for class members)"],
              ["protected", "Visible inside the declaring class and any derived subclasses"],
              ["internal", "Visible anywhere within the same compiled assembly (default for top-level types)"],
              ["protected internal", "Visible within the same assembly OR any derived class"]
            ]
          },
          {
            caption: "Table 8.2: Instance Members Compared with Static Members",
            headers: ["Aspect", "Instance Member", "Static Member"],
            rows: [
              ["Belongs to", "Each individual object", "The class itself"],
              ["Accessed via", "objectName.Member", "ClassName.Member"],
              ["Copies in memory", "One independent copy per object", "Exactly one shared copy in total"],
              ["Example", "account.Balance, student.Promote()", "Math.PI, Console.WriteLine, BankAccount._nextNumber"]
            ]
          }
        ],
        checkpoint: {
          question: "How does C# directly support Encapsulation inside a domain class?",
          options: [
            "By making all fields public global variables",
            "By keeping internal fields private and controlling external access via validated public properties and methods",
            "By banning constructors from taking parameters",
            "By requiring manual delete statements"
          ],
          correctIndex: 1,
          explanation: "Exactly! Private fields stop outside callers from corrupting internal state, while public properties and methods enforce validation rules."
        }
      },
      {
        id: "m8-l2",
        code: "8.3 & 8.4",
        title: "8.3 Encapsulated BankAccount Class & 8.4 Lifetime and Composition",
        lecturerNote: "Study every line of `BankAccount` below! Notice `_nextNumber` (a private static counter generating ACC1000, ACC1001...), private `_balance`, validation in `Deposit` and `Withdraw`, compound interest (Equation 8.1), and `Department` composition (`has-a`).",
        beginnerExtra: "Notice the difference between 'has-a' (Composition: a `Department` HAS a private `List<Student>`) and 'is-a' (Inheritance in Module 9: a `Student` IS A `Person`).",
        advancedExtra: "Equation 8.1: A = P(1 + r/n)^(nt). With yearly compounding (n = 1), ₦75,000 at 10% for 2 years grows to 75,000 × (1.10)² = ₦90,750.00; ₦200,000 at 8% for 3 years grows to 200,000 × (1.08)³ = ₦251,942.40.",
        blocks: [
          {
            heading: "8.3 BankAccount with Validation & Compound Interest (Equation 8.1)",
            body: "Callers cannot assign a negative balance because `_balance` is `private` and read-only externally (`Balance => _balance`). `Deposit` and `Withdraw` reject non-positive amounts, and `Withdraw` throws `InsufficientFundsException` when `amount > _balance`. `AddInterest` applies Equation 8.1: A = P(1 + r/n)^(nt)."
          },
          {
            heading: "8.4.1 Garbage Collection & 8.4.2 Object Collaboration via Composition",
            body: "The `new` operator allocates memory on the managed heap and invokes the constructor; when no active references reach an object, the CLR Garbage Collector reclaims its memory automatically (no `delete` needed). Objects collaborate via composition (`has-a`): for example, `Department` holds a `private readonly List<Student> _students = new();` and exposes `Enrol(Student s)`, preventing external code from tampering directly with the internal register."
          }
        ],
        codeDemos: [
          {
            id: "m8-demo-1",
            title: "Section 8.3 Worked Example: Encapsulated BankAccount Class",
            code: `public class BankAccount
{
    private static int _nextNumber = 1000;     // shared static counter
    private decimal _balance;                  // encapsulated private state

    public string AccountNumber { get; }
    public string Owner { get; }
    public decimal Balance => _balance;        // read-only property

    public BankAccount(string owner, decimal openingBalance = 0m)
    {
        if (openingBalance < 0) throw new ArgumentOutOfRangeException(nameof(openingBalance));
        AccountNumber = "ACC" + (_nextNumber++);
        Owner = owner;
        _balance = openingBalance;
    }

    public void Deposit(decimal amount)
    {
        if (amount <= 0) throw new ArgumentException("Deposit must be positive.");
        _balance += amount;
    }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0) throw new ArgumentException("Withdrawal must be positive.");
        if (amount > _balance) throw new InvalidOperationException($"Insufficient funds. Short by {amount - _balance:N2}.");
        _balance -= amount;
    }

    public void AddInterest(decimal annualRate, int years)
        => _balance *= (decimal)Math.Pow(1 + (double)annualRate, years);

    public override string ToString() => $"{AccountNumber} | {Owner} | {_balance:N2}";
}

var acc = new BankAccount("Ngozi Okafor", 50000m);
acc.Deposit(25000m);               // Balance is now 75,000
acc.AddInterest(0.10m, 2);         // 75,000 * 1.10^2 = 90,750.00
Console.WriteLine(acc);`,
            sampleInput: "",
            expectedOutput: `ACC1000 | Ngozi Okafor | 90,750.00`,
            lineExplanations: [
              "Line 3: Static _nextNumber is shared across all BankAccount instances.",
              "Line 4 & 8: Private _balance cannot be overwritten from outside; Balance only exposes a getter.",
              "Lines 18–30: Deposit and Withdraw enforce domain rules before changing _balance.",
              "Lines 32–33: Applies compound interest formula for annual compounding."
            ]
          }
        ],
        checkpoint: {
          question: "Using Equation 8.1 with yearly compounding (n = 1), what is the balance of ₦200,000 after 3 years at 8% (0.08) annual interest?",
          options: [
            "₦248,000.00",
            "₦251,942.40",
            "₦216,000.00",
            "₦260,000.00"
          ],
          correctIndex: 1,
          explanation: "Using A = P(1 + r)^t: 200,000 × (1.08)³ = 200,000 × 1.259712 = ₦251,942.40!"
        }
      }
    ],
    saqs: [
      { q: "1. Differentiate a class from an object. Give an example from a school information system.", a: "A class is a blueprint defining properties and methods, while an object is a concrete runtime instance of that class. Example: Student is a class; new Student(\"22/CSC/0045\", \"Felix\") is one specific student object." },
      { q: "2. State the purpose of properties and explain why fields are normally private.", a: "Properties control reading and writing of state via get/set accessors and enable validation. Private fields prevent outside code from placing an object into an invalid state." },
      { q: "3. Write a Book class with Title, Author, and Price properties, where Price rejects negative values.", a: "public class Book {\n    private decimal _price;\n    public string Title { get; set; }\n    public string Author { get; set; }\n    public decimal Price {\n        get => _price;\n        set { if (value < 0) throw new ArgumentException(\"Negative price.\"); _price = value; }\n    }\n}" },
      { q: "4. Distinguish static members from instance members and say when a static member is suitable.", a: "A static member belongs to the class itself (one shared copy), whereas an instance member belongs to each object. Static members suit utility methods (Math.Sqrt) and shared counters." },
      { q: "5. Using Equation 8.1 with n = 1, find the balance of 200,000 naira after 3 years at 8 percent annual interest.", a: "A = 200,000 × (1 + 0.08)³ = 200,000 × 1.259712 = 251,942.40 naira." }
    ],
    summary: "A class defines fields, properties, constructors, and methods; objects are independent instances on the managed heap. Private fields and validated properties enforce encapsulation. Static members belong to the class, while composition models has-a collaboration cleanly."
  },

  // =========================================================================
  // MODULE 9: INHERITANCE, POLYMORPHISM AND ABSTRACTION
  // =========================================================================
  {
    id: 9,
    code: "MODULE 9",
    sectionTitle: "Section 9: Inheritance, Polymorphism and Abstraction",
    shortTitle: "Inheritance & Polymorphism",
    icon: "bi-diagram-2",
    estimatedMinutes: 70,
    prerequisiteNote: "Completes the four pillars of OOP with inheritance, dynamic dispatch, abstract classes, and interfaces.",
    lecturerIntro: "Inheritance lets a derived class reuse and specialize a base class; polymorphism lets one clean foreach loop invoke specialized behaviour across many types; and abstract classes and interfaces establish crisp architectural contracts. Pay close attention to Table 9.1 (Overloading vs Overriding) and Table 9.2 (Abstract Class vs Interface)—these distinctions are vital in both software architecture and examinations.",
    learningOutcomes: [
      "Build class hierarchies with inheritance and call base-class constructors.",
      "Override virtual methods and explain run-time polymorphism.",
      "Define and use abstract classes and sealed classes.",
      "Declare and implement interfaces.",
      "Choose between inheritance, interfaces, and composition."
    ],
    connectionToPrior: "Builds directly on Module 8's classes and encapsulation, extending single classes into extensible Shape and University Payroll hierarchies.",
    diagramId: "shape-hierarchy",
    diagramTitle: "Figure 9.1: Abstract Shape Hierarchy & IPayable Interface Contract",
    diagramCaption: "Circle, Rectangle, and Triangle inherit from abstract Shape and override Area() and Perimeter(). Unrelated Lecturer and Contractor both implement IPayable.",
    lessons: [
      {
        id: "m9-l1",
        code: "9.1 & 9.2",
        title: "9.1 Inheritance, base(), sealed & 9.2 Runtime Polymorphism",
        lecturerNote: "Observe constructor execution order: when creating `new Student(...)`, the `Person` base constructor runs FIRST, and `Student` runs second—objects build from the base upward! Also contrast compile-time Overloading with run-time Overriding.",
        beginnerExtra: "Remember the keyword pair for polymorphism: the base class marks the method `virtual` ('derived classes MAY replace me'), and the derived class marks its replacement `override`.",
        advancedExtra: "Avoid hiding base members with the `new` keyword—method hiding binds statically to the reference type and breaks polymorphic dynamic dispatch! Use `is` pattern matching (`if (p is Student st)`) or safe `as` casting when inspecting subtypes.",
        blocks: [
          {
            heading: "9.1 Inheritance (:), base(...), protected, Constructor Order & sealed",
            body: "Inheritance models a true `is-a` relationship (`public class Student : Person`). C# permits only ONE base class. `: base(name, age)` invokes the base constructor first (objects construct from base upward), while `base.Describe()` calls the base method implementation. `protected` members are shared with derived classes while remaining hidden from outside callers, and `sealed` prevents any further subclassing."
          },
          {
            heading: "9.2 Polymorphism: virtual, override, Dynamic Dispatch & Overloading vs Overriding",
            body: "Polymorphism ('many forms') allows a base-type variable (`Person p`) to hold an object of any derived type (`Student`, `Staff`). Calling a `virtual` method triggers dynamic dispatch: at runtime, the CLR executes the `override` belonging to the actual object type! `is` tests and extracts a subtype (`if (people[1] is Student st)`), while `as` returns `null` if incompatible."
          }
        ],
        tables: [
          {
            caption: "Table 9.1: Method Overloading Compared with Method Overriding",
            headers: ["Aspect", "Method Overloading", "Method Overriding"],
            rows: [
              ["Core Meaning", "Same method name, DIFFERENT parameter lists", "Exact SAME signature, new behaviour in a derived class"],
              ["When Bound", "Compile time (static binding)", "Run time (dynamic dispatch by CLR)"],
              ["C# Keywords", "None required", "virtual (or abstract) in base; override in derived"],
              ["Class Scope", "Usually inside one class", "Across a base-to-derived class hierarchy"]
            ]
          }
        ],
        checkpoint: {
          question: "How does Method Overloading differ from Method Overriding in C#?",
          options: [
            "Overloading uses virtual/override at runtime; overriding uses different parameters at compile time",
            "Overloading uses the same name with different parameter lists (bound at compile time); overriding replaces a base virtual/abstract method with the same signature in a derived class (bound at runtime)",
            "They are identical synonyms in C#",
            "C# supports overloading only in interfaces"
          ],
          correctIndex: 1,
          explanation: "Spot on! Overloading varies the parameter list and resolves at compile time; overriding keeps the exact signature with virtual/override across a class hierarchy and resolves at runtime."
        }
      },
      {
        id: "m9-l2",
        code: "9.3 & 9.4",
        title: "9.3 Abstract Classes (Shape) & 9.4 Interfaces (University Payroll)",
        lecturerNote: "Why is `Shape` an abstract class while `IPayable` is an interface? Every Circle or Triangle IS-A Shape sharing `ToString()` formatting, whereas a permanent `Lecturer` (who is a `Person`) and an external `Contractor` share a `can-do` capability (`CalculatePay()`)!",
        beginnerExtra: "By C# naming convention, every interface name starts with a capital `I`—like `IPayable`, `IReportable`, `IDisposable`, and `IComparable<T>`.",
        advancedExtra: "Liskov Substitution Principle (Liskov & Wing, 1994): any subtype instance must be safely usable wherever its base type is expected without violating the base contract. Prefer composition (`has-a`) when reuse does not satisfy `is-a`.",
        blocks: [
          {
            heading: "9.3 Abstract Classes & Heron's Triangle Formula (Equation 9.1)",
            body: "An `abstract` class cannot be instantiated with `new`; it declares `abstract` methods (no body) that every concrete subclass must `override`, alongside shared concrete methods. For a triangle with sides a, b, c, Heron's formula (Equation 9.1) uses semi-perimeter s = (a + b + c)/2 and Area = √(s(s - a)(s - b)(s - c))."
          },
          {
            heading: "9.4 Interfaces, Payroll Example & Design Guidance",
            body: "An interface defines a contract of members without state. A class can inherit from only ONE base class, yet implement MANY interfaces (`public class Lecturer : Person, IPayable, IReportable`). Programming to interfaces (`List<IPayable>`) lets payroll code sum salaries and hourly invoices uniformly and accept future payee types without changing the loop!"
          }
        ],
        tables: [
          {
            caption: "Table 9.2: Abstract Classes Compared with Interfaces",
            headers: ["Feature", "Abstract Class", "Interface"],
            rows: [
              ["Implementation & State", "May hold fields, constructors, and shared concrete code", "Mostly pure contracts; cannot hold instance fields"],
              ["Inheritance Count", "A class inherits at most ONE abstract/base class", "A class can implement MANY interfaces"],
              ["Conceptual Relation", "Models 'is-a' identity with shared state", "Models 'can-do' capability"],
              ["When to Choose", "Closely related classes sharing code", "Unrelated classes sharing a common capability"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m9-demo-1",
            title: "Polymorphic Shape Hierarchy & IPayable University Payroll",
            code: `public abstract class Shape
{
    public abstract double Area();
    public abstract double Perimeter();
    public override string ToString() => $"{GetType().Name}: area {Area():F2}, perimeter {Perimeter():F2}";
}

public class Circle : Shape
{
    public double Radius { get; }
    public Circle(double r) => Radius = r;
    public override double Area() => Math.PI * Radius * Radius;
    public override double Perimeter() => 2 * Math.PI * Radius;
}

public class Triangle : Shape
{
    private readonly double _a, _b, _c;
    public Triangle(double a, double b, double c) { _a = a; _b = b; _c = c; }
    public override double Perimeter() => _a + _b + _c;
    public override double Area() { double s = Perimeter() / 2; return Math.Sqrt(s * (s - _a) * (s - _b) * (s - _c)); }
}

public interface IPayable { decimal CalculatePay(); }
public class Lecturer : IPayable { public decimal Salary { get; init; } public decimal CalculatePay() => Salary; }
public class Contractor : IPayable { public decimal Rate { get; init; } public int Hours { get; init; } public decimal CalculatePay() => Rate * Hours; }

var shapes = new Shape[] { new Circle(2), new Triangle(3, 4, 5) };
foreach (Shape sh in shapes) Console.WriteLine(sh);

IPayable[] payees = { new Lecturer { Salary = 450000m }, new Contractor { Rate = 5000m, Hours = 40 } };
decimal totalPayroll = 0m;
foreach (IPayable p in payees) totalPayroll += p.CalculatePay();
Console.WriteLine($"Total payroll: {totalPayroll:N2}");`,
            sampleInput: "",
            expectedOutput: `Circle: area 12.57, perimeter 12.57
Triangle: area 6.00, perimeter 12.00
Total payroll: 650,000.00`,
            lineExplanations: [
              "Lines 1–6: Abstract Shape enforces Area() and Perimeter() while sharing ToString().",
              "Lines 24–26: Unrelated Lecturer and Contractor both satisfy IPayable.",
              "Lines 31–34: One polymorphic loop computes total university payroll (450,000 + 200,000 = 650,000.00)."
            ]
          }
        ],
        checkpoint: {
          question: "Using Heron's formula (Equation 9.1), what is the area of a triangle with sides 5, 12, and 13?",
          options: [
            "60",
            "30",
            "15",
            "32.5"
          ],
          correctIndex: 1,
          explanation: "Semi-perimeter s = (5 + 12 + 13) / 2 = 15. Area = √(15 × (15-5) × (15-12) × (15-13)) = √(15 × 10 × 3 × 2) = √900 = 30!"
        }
      }
    ],
    saqs: [
      { q: "1. Define inheritance and polymorphism. Give an example of each.", a: "Inheritance lets a derived class reuse and extend a base class (e.g., Student : Person). Polymorphism lets a base-type reference execute derived-class behaviour at runtime (e.g., Person p = new Student(...); p.Describe();)." },
      { q: "2. Explain the roles of virtual, override, and base with a short code example.", a: "virtual marks a base method replaceable; override provides the new implementation in a subclass; base invokes the base version: public override string Describe() => base.Describe() + \", staff\";" },
      { q: "3. State two differences between an abstract class and an interface.", a: "An abstract class may contain fields and concrete methods, and a class can inherit only one. An interface defines a contract without instance fields, and a class can implement multiple interfaces." },
      { q: "4. Write an abstract class Employee with an abstract method Pay(), and a derived class Hourly which overrides it.", a: "public abstract class Employee { public abstract decimal Pay(); }\npublic class Hourly : Employee {\n    public decimal Rate { get; set; }\n    public int Hours { get; set; }\n    public override decimal Pay() => Rate * Hours;\n}" },
      { q: "5. Using Equation 9.1, compute the area of a triangle with sides 5, 12, and 13.", a: "s = (5 + 12 + 13) / 2 = 15. Area = √(15 × 10 × 3 × 2) = √900 = 30." }
    ],
    summary: "Inheritance models is-a relationships with single class inheritance and base() chaining. Virtual and override enable runtime polymorphism. Abstract classes share partial implementations, while interfaces define multi-implementable capabilities. Favour composition for has-a relations and uphold Liskov substitutability."
  },

  // =========================================================================
  // MODULE 10: COLLECTIONS, GENERICS AND LINQ
  // =========================================================================
  {
    id: 10,
    code: "MODULE 10",
    sectionTitle: "Section 10: Collections, Generics and LINQ",
    shortTitle: "Collections, Generics & LINQ",
    icon: "bi-funnel",
    estimatedMinutes: 70,
    prerequisiteNote: "Moves beyond fixed-size arrays to dynamic generic collections and declarative LINQ data pipelines.",
    lecturerIntro: "Arrays have a fixed length once allocated, but real software needs data structures that grow dynamically, look up records in O(1) time by matric number or course code, and filter or summarize thousands of items in three readable lines. Welcome to Generic Collections, Generics, and Language Integrated Query (LINQ).",
    learningOutcomes: [
      "Use List<T>, Dictionary<TKey, TValue>, HashSet<T>, Queue<T>, and Stack<T>.",
      "Explain generics and write a simple generic method.",
      "Write LINQ queries in both query syntax and method syntax.",
      "Use lambda expressions with Where, Select, OrderBy, GroupBy, and aggregate operators.",
      "Explain deferred execution and query materialisation."
    ],
    connectionToPrior: "Replaces the fixed-size arrays and manual loops of Module 6 with resizable generic collections and declarative LINQ operators.",
    diagramId: "linq-pipeline",
    diagramTitle: "Figure 10.1: A Declarative LINQ Query Pipeline",
    diagramCaption: "Source Collection (List<Student>) -> .Where(filter) -> .OrderByDescending(sort) -> .Select(projection) -> Enumeration / .ToList() materialisation.",
    lessons: [
      {
        id: "m10-l1",
        code: "10.1 & 10.2",
        title: "10.1 Generic Collections (List, Dictionary, Queue, Stack) & 10.2 Generics",
        lecturerNote: "Pay special attention to `Dictionary<string, int>`—storing course codes mapped to credit units and summing `Values.Sum()` is a clean, practical pattern you will use repeatedly! Also notice why Generics (`<T>`) eliminate unsafe casting and boxing.",
        beginnerExtra: "When reading from a Dictionary and you are not 100% sure the key exists, use `if (cgpa.TryGetValue(\"22/CSC/0051\", out double g))` so you never trigger a `KeyNotFoundException`!",
        advancedExtra: "Generic type constraints like `where T : IComparable<T>` give compile-time proof that `x.CompareTo(best)` exists on `T`, combining full static type safety with zero value-type boxing overhead.",
        blocks: [
          {
            heading: "10.1 List<T>, Dictionary<TKey, TValue> & Specialized Collections",
            body: "Located in `System.Collections.Generic`, `List<T>` is a dynamically resizable indexed collection offering `Add`, `Insert`, `Remove`, `Contains`, `Sort`, and `.Count`. `Dictionary<TKey, TValue>` maps unique keys to values via hashing (average O(1) lookup) and supports safe lookup via `TryGetValue`. `HashSet<T>` stores unique items for set membership, `Queue<T>` implements FIFO (`Enqueue`/`Dequeue`), and `Stack<T>` implements LIFO (`Push`/`Pop`)."
          },
          {
            heading: "10.2 Why Generics Matter & Writing Generic Methods",
            body: "Pre-generic collections stored `object`, forcing runtime casts, risking `InvalidCastException`, and boxing value types onto the heap. Generics (`List<T>`, `Swap<T>(ref T a, ref T b)`, `Largest<T>(List<T> items) where T : IComparable<T>`) let callers choose the type while preserving strict compile-time type safety and high performance."
          }
        ],
        tables: [
          {
            caption: "Table 10.1: Common .NET Generic Collections",
            headers: ["Collection", "Behaviour", "Typical Use & Complexity"],
            rows: [
              ["List<T>", "Ordered, zero-indexed, duplicates allowed", "General dynamic lists; value search is O(n)"],
              ["Dictionary<TKey, TValue>", "Unique keys mapped to values via hashing", "Fast lookup by matric no. or course code; average O(1)"],
              ["HashSet<T>", "Unordered unique items", "Removing duplicates and fast membership tests"],
              ["Queue<T>", "First-In, First-Out (FIFO)", "Print queues, task scheduling (Enqueue / Dequeue)"],
              ["Stack<T>", "Last-In, First-Out (LIFO)", "Undo history, expression parsing (Push / Pop)"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m10-demo-1",
            title: "Dictionary Course Credit Calculator & Generic Largest<T> Method",
            code: `using System;
using System.Collections.Generic;
using System.Linq;

var courseUnits = new Dictionary<string, int>
{
    ["CSC 307"] = 2,
    ["CSC 301"] = 3,
    ["SEN 201"] = 2,
    ["CSC 309"] = 2,
    ["CYB 201"] = 2
};

int totalUnits = 0;
foreach (var pair in courseUnits)
{
    Console.WriteLine($"{pair.Key}: {pair.Value} units");
    totalUnits += pair.Value;
}
Console.WriteLine($"Total Credit Units: {totalUnits}");

static T Largest<T>(List<T> items) where T : IComparable<T>
{
    T best = items[0];
    foreach (T x in items) if (x.CompareTo(best) > 0) best = x;
    return best;
}
Console.WriteLine($"Largest int: {Largest(new List<int> { 4, 9, 2 })}");`,
            sampleInput: "",
            expectedOutput: `CSC 307: 2 units
CSC 301: 3 units
SEN 201: 2 units
CSC 309: 2 units
CYB 201: 2 units
Total Credit Units: 11
Largest int: 9`,
            lineExplanations: [
              "Lines 5–12: Initializes a Dictionary<string, int> mapping 5 course codes to credit units.",
              "Lines 15–20: Iterates key-value pairs (or you can call courseUnits.Values.Sum()) to print 11 units.",
              "Lines 22–27: Generic Largest<T> works for int, double, or string thanks to where T : IComparable<T>."
            ]
          }
        ],
        checkpoint: {
          question: "Which generic collection provides average O(1) lookup of a student's CGPA using their unique Matriculation Number as the key?",
          options: [
            "Queue<double>",
            "Stack<string>",
            "Dictionary<string, double>",
            "int[,]"
          ],
          correctIndex: 2,
          explanation: "Correct! Dictionary<string, double> hashes unique string keys (matric numbers) to look up associated double values (CGPAs) in average O(1) time."
        }
      },
      {
        id: "m10-l2",
        code: "10.3",
        title: "10.3 Language Integrated Query (LINQ) & Deferred Execution",
        lecturerNote: "Observe how readable LINQ is in both Method Syntax (using lambda expressions like `s => s.Cgpa >= 4.0`) and SQL-like Query Syntax. Above all, understand Deferred Execution!",
        beginnerExtra: "In a lambda `s => s.Cgpa >= 4.0`, read `=>` aloud as 'goes to' or 'such that': 'student `s` such that `s.Cgpa` is at least 4.0'.",
        advancedExtra: "Deferred execution subtlety: `var evens = list.Where(x => x % 2 == 0);` builds an iterator object without running the filter. If `list.Add(4)` runs before `evens.Count()`, `4` IS included! Calling `.ToList()` forces immediate execution and snapshots the results.",
        blocks: [
          {
            heading: "10.3.1–10.3.5 LINQ Method Syntax, Query Syntax & Operators",
            body: "LINQ (`using System.Linq;`) queries arrays, lists, XML, and databases uniformly. Method syntax chains extension methods with lambda expressions (`.Where(s => s.Cgpa >= 4.0).OrderByDescending(s => s.Cgpa).Select(s => s.Name)`), while query syntax (`from s in students where s.Level == 300 orderby s.Name select s.Name`) compiles to the exact same method calls! Aggregate operators compute `Count`, `Sum`, `Average` (Equation 10.1), `Min`, and `Max`, while `GroupBy` summarizes records by category."
          },
          {
            heading: "10.3.6 Deferred Execution vs Immediate Materialisation",
            body: "Most LINQ operators (`Where`, `Select`, `OrderBy`) use deferred execution: they do NOT run when declared, but only when enumerated by `foreach`, `Count()`, or `.ToList()`. If the underlying list changes before enumeration, the query sees the updated data! Call `.ToList()` or `.ToArray()` whenever you want to capture an immediate snapshot."
          }
        ],
        tables: [
          {
            caption: "Table 10.2: Frequently Used LINQ Operators",
            headers: ["Operator", "Purpose"],
            rows: [
              ["Where", "Filter sequence elements matching a boolean predicate"],
              ["Select", "Transform / project each element into a new form"],
              ["OrderBy, OrderByDescending, ThenBy", "Sort elements ascending or descending"],
              ["GroupBy", "Partition elements into groups sharing a key"],
              ["Count, Sum, Average, Min, Max", "Compute scalar aggregate summaries (executes immediately)"],
              ["First, FirstOrDefault, Single", "Return one matching item (First throws if empty; FirstOrDefault returns default/null)"],
              ["Any, All", "Test whether at least one or all items satisfy a condition"],
              ["ToList, ToArray, ToDictionary", "Materialise query immediately into a concrete collection"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m10-demo-2",
            title: "Student Records Analysis with LINQ & Deferred Execution Demo",
            code: `public record Student(string Name, string Dept, int Level, double Cgpa);

var students = new List<Student>
{
    new("Felix",   "Software Engineering", 300, 4.52),
    new("Adeola",  "Computer Science",     300, 3.60),
    new("Ngozi",   "Software Engineering", 200, 3.95),
    new("Adetola", "Computer Science",     400, 4.10),
    new("Emeka",   "Software Engineering", 300, 2.80)
};

var honours = students.Where(s => s.Cgpa >= 4.0).OrderByDescending(s => s.Cgpa).Select(s => s.Name);
Console.WriteLine("Honours: " + string.Join(", ", honours));

var byDept = students.GroupBy(s => s.Dept)
    .Select(g => $"{g.Key}: {g.Count()} students, avg {g.Average(s => s.Cgpa):F2}");
foreach (var line in byDept) Console.WriteLine(line);

// Deferred execution demonstration:
var nums = new List<int> { 1, 2, 3 };
var evens = nums.Where(x => x % 2 == 0); // Not executed yet!
nums.Add(4);
Console.WriteLine($"Evens count after Add(4): {evens.Count()}");`,
            sampleInput: "",
            expectedOutput: `Honours: Felix, Adetola
Software Engineering: 3 students, avg 3.76
Computer Science: 2 students, avg 3.85
Evens count after Add(4): 2`,
            lineExplanations: [
              "Line 1: C# record concisely defines an immutable data carrier.",
              "Line 12: Filters CGPA >= 4.0, sorts descending, and projects student names.",
              "Lines 15–17: Groups by department and computes count and mean CGPA per department.",
              "Lines 20–23: Because Where is deferred, adding 4 before Count() produces 2 (values 2 and 4)."
            ]
          }
        ],
        checkpoint: {
          question: "In the deferred execution snippet above, what would `evens.Count()` return if we wrote `var evens = nums.Where(x => x % 2 == 0).ToList();` BEFORE `nums.Add(4);`?",
          options: [
            "2",
            "1 (because ToList() executed and snapshotted [2] immediately before 4 was added)",
            "4",
            "Throws InvalidOperationException"
          ],
          correctIndex: 1,
          explanation: "Spot on! Calling .ToList() forces immediate materialisation into a separate List containing only [2], so adding 4 to nums afterwards does not change evens."
        }
      }
    ],
    saqs: [
      { q: "1. State two advantages of List<T> over an array.", a: "List<T> grows and shrinks dynamically at runtime, and provides rich built-in methods such as Add, Insert, Remove, Contains, and Sort." },
      { q: "2. Write code which stores five course codes with unit loads in a dictionary and prints the total units.", a: "var units = new Dictionary<string, int> {\n    [\"CSC 307\"] = 2, [\"CSC 301\"] = 3, [\"SEN 201\"] = 2, [\"CSC 309\"] = 2, [\"CYB 201\"] = 2\n};\nConsole.WriteLine(units.Values.Sum()); // 11" },
      { q: "3. Explain generics and state one benefit.", a: "Generics parameterize types and methods with a placeholder type <T> chosen by the caller, providing compile-time type safety and eliminating runtime casts and boxing." },
      { q: "4. Using the students list of this section, write a LINQ query which returns the names of Software Engineering learners with a CGPA below 3.0.", a: "var low = students.Where(s => s.Dept == \"Software Engineering\" && s.Cgpa < 3.0).Select(s => s.Name);" },
      { q: "5. Explain deferred execution and state what ToList() does to it.", a: "Deferred execution means a LINQ query is not evaluated until its results are enumerated. ToList() executes the query immediately and stores a snapshot list." }
    ],
    summary: "List<T> provides dynamic ordered storage and Dictionary<K,V> provides fast key-based lookup, backed by Queue<T>, Stack<T>, and HashSet<T>. Generics ensure compile-time type safety without casting. LINQ expresses filtering, sorting, grouping, and aggregation concisely, evaluating lazily via deferred execution unless materialised with ToList()."
  },

  // =========================================================================
  // MODULE 11: MULTITHREADING
  // =========================================================================
  {
    id: 11,
    code: "MODULE 11",
    sectionTitle: "Section 11: Multithreading",
    shortTitle: "Multithreading & Async",
    icon: "bi-lightning-charge",
    estimatedMinutes: 65,
    prerequisiteNote: "Covers concurrent execution, responsive async/await workflows, race conditions, locks, and Amdahl's Law.",
    lecturerIntro: "Modern laptops and servers contain multiple processor cores, and users never tolerate a frozen window while a database or network request runs. In this module we distinguish processes from threads and concurrency from parallelism, create threads and thread-pool tasks, write responsive async/await code, eliminate race conditions on `counter++` with `lock` and `Interlocked`, and calculate parallel speed-up limits with Amdahl's Law.",
    learningOutcomes: [
      "Distinguish process, thread, concurrency, and parallelism.",
      "Create and control threads with the Thread class.",
      "Run work with Task, Parallel.For, and async/await.",
      "Identify a race condition and prevent it with lock or Interlocked.",
      "Estimate the benefit of parallel execution with Amdahl's Law."
    ],
    connectionToPrior: "Prepares directly for Module 12, where async/await keeps Windows Forms interfaces responsive during database and I/O operations.",
    diagramId: "thread-lifecycle",
    diagramTitle: "Figure 11.1: Lifecycle of a .NET Thread & Race Condition Protection",
    diagramCaption: "Unstarted -> Start() -> Running <-> WaitSleepJoin (Sleep / Join / lock wait) -> Stopped. Shared state updates require lock(gate) or Interlocked.",
    lessons: [
      {
        id: "m11-l1",
        code: "11.1–11.3",
        title: "11.1 Processes vs Threads, 11.2 Thread Class & 11.3 Tasks and async/await",
        lecturerNote: "Be crystal clear on two pairs of definitions: (1) Process vs Thread, and (2) Concurrency vs Parallelism. Also notice why OS thread scheduling means you must NEVER write logic that assumes Thread A prints before Thread B!",
        beginnerExtra: "Analogy: A `Process` is a separate kitchen with its own fridge and utensils; `Threads` are multiple chefs working inside the SAME kitchen sharing the same counter space (fast teamwork, but they can bump into each other without coordination!).",
        advancedExtra: "Creating raw OS threads via `new Thread(...)` allocates ~1 MB stack per thread; `Task.Run` reuses pooled worker threads cheaply for CPU bursts, while `async/await` uses state machines without blocking any thread during I/O waits.",
        blocks: [
          {
            heading: "11.1 Processes vs Threads, Concurrency vs Parallelism & Thread Lifecycle",
            body: "A process is a running program with its own isolated memory space. A thread is a path of execution inside a process; threads of the same process share heap memory (cheaper to create and easy to communicate, though prone to interference). Concurrency means multiple tasks make progress during overlapping periods (even by time-slicing one core), whereas parallelism means tasks execute at the exact same instant across multiple CPU cores. A thread moves from `Unstarted` -> `Running` (via `Start()`) <-> `WaitSleepJoin` (`Sleep`, `Join`, lock wait) -> `Stopped`."
          },
          {
            heading: "11.2 Thread Class & 11.3 Task, Parallel.For, and async/await",
            body: "`Thread.Start()` begins execution, `Join()` blocks the caller until that thread finishes, and `Thread.Sleep(ms)` pauses. Background threads (`IsBackground = true`) stop automatically when the main foreground thread exits. Higher-level tools in `System.Threading.Tasks` include `Task.Run` (thread pool), `Parallel.For` (data-parallel CPU loops), and `async`/`await`, which yields the calling thread during slow I/O so graphical windows never freeze."
          }
        ],
        tables: [
          {
            caption: "Table 11.1: Choosing the Right .NET Concurrency Tool",
            headers: ["Tool", "Best Use Case"],
            rows: [
              ["Thread", "Long-running dedicated background work requiring fine thread control"],
              ["Task.Run (Thread Pool)", "Short CPU-bound background calculations"],
              ["Parallel.For / Parallel.ForEach", "Splitting a large CPU-bound loop across cores"],
              ["async and await", "I/O waits (files, network, database) and keeping GUI windows responsive"]
            ]
          }
        ],
        checkpoint: {
          question: "State two key differences between a Process and a Thread.",
          options: [
            "Threads have separate isolated virtual memory and cost more to create than processes",
            "Processes have separate isolated memory spaces, whereas threads within a process share memory and cost less to create",
            "Processes only exist in C++, whereas threads only exist in C#",
            "Threads cannot run concurrently"
          ],
          correctIndex: 1,
          explanation: "Correct! Each process owns isolated memory and heavy OS resources; threads execute inside a process, share its heap memory, and are much lighter to create."
        }
      },
      {
        id: "m11-l2",
        code: "11.4",
        title: "11.4 Synchronisation: Race Conditions, lock, Deadlock & Amdahl's Law",
        lecturerNote: "Look closely at `counter++` inside `Parallel.For(0, 100000, i => counter++)`. Students are often shocked that it prints numbers like 63,412 instead of 100,000! Let us see why `counter++` is three separate CPU steps and how `lock` or `Interlocked` makes it thread-safe.",
        beginnerExtra: "Why does `counter++` lose counts? Thread 1 reads 50; before Thread 1 writes 51, Thread 2 ALSO reads 50! Both write 51—two increments happened, yet counter only rose by 1!",
        advancedExtra: "Amdahl's Law (Equation 11.1): S = 1 / ((1 - p) + p/n). Notice that as n -> ∞, S approaches 1 / (1 - p). If 20% of your program is serial (1 - p = 0.2), even 1,000 cores can never exceed a 5× speed-up!",
        blocks: [
          {
            heading: "11.4.1–11.4.3 Race Conditions, lock, Interlocked & Deadlocks",
            body: "A race condition occurs when multiple threads read and write shared state without coordination so the outcome depends on unpredictable timing. `counter++` is NOT atomic—it reads, adds 1, and writes back in three steps. Fix 1: wrap the critical section in `lock (gate) { counter++; }` using a dedicated `private object gate = new object();` so only one thread enters at a time. Fix 2: call `Interlocked.Increment(ref counter);` for atomic hardware increment. Avoid deadlocks (Thread X holds Lock 1 waiting for Lock 2 while Thread Y holds Lock 2 waiting for Lock 1) by acquiring locks in a fixed global order and keeping lock blocks brief."
          },
          {
            heading: "11.4.4 Parallel Speed-Up & Amdahl's Law (Equation 11.1)",
            body: "If fraction p of a program's work can run in parallel across n processors, overall speed-up S is bounded by Equation 11.1: S = 1 / ((1 - p) + p/n). Example 1: p = 0.8, n = 4 gives S = 1 / (0.2 + 0.2) = 2.50. Example 2: p = 0.9, n = 8 gives S = 1 / (0.1 + 0.1125) = 1 / 0.2125 = 4.71."
          }
        ],
        codeDemos: [
          {
            id: "m11-demo-1",
            title: "Fixing a 100,000-Iteration Race Condition with lock & Interlocked",
            code: `using System;
using System.Threading;
using System.Threading.Tasks;

int safeCounter = 0;
object gate = new object();

Parallel.For(0, 100000, i =>
{
    lock (gate)
    {
        safeCounter++;
    }
});
Console.WriteLine($"With lock(gate): {safeCounter}");

int atomicHits = 0;
Parallel.For(0, 100000, i => Interlocked.Increment(ref atomicHits));
Console.WriteLine($"With Interlocked: {atomicHits}");

double p = 0.9; int n = 8;
double speedup = 1.0 / ((1.0 - p) + (p / n));
Console.WriteLine($"Amdahl Speed-up (p=0.9, n=8): {speedup:F2}x");`,
            sampleInput: "",
            expectedOutput: `With lock(gate): 100000
With Interlocked: 100000
Amdahl Speed-up (p=0.9, n=8): 4.71x`,
            lineExplanations: [
              "Line 6 & 10: Dedicated reference object 'gate' enforces mutual exclusion around safeCounter++.",
              "Line 18: Interlocked.Increment performs a lock-free atomic increment.",
              "Lines 21–23: Computes Equation 11.1 for p = 0.9 and n = 8 -> 4.71x."
            ]
          }
        ],
        checkpoint: {
          question: "Using Amdahl's Law S = 1 / ((1 - p) + p/n), what is the theoretical speed-up when p = 0.8 (80% parallel) on n = 4 processor cores?",
          options: [
            "4.00",
            "3.20",
            "2.50",
            "5.00"
          ],
          correctIndex: 2,
          explanation: "Substitute p = 0.8 and n = 4: S = 1 / ((1 - 0.8) + 0.8 / 4) = 1 / (0.2 + 0.2) = 1 / 0.4 = 2.50!"
        }
      }
    ],
    saqs: [
      { q: "1. Define a thread and state two differences between a thread and a process.", a: "A thread is an execution path within a process. Threads share their parent process's memory space (while processes have isolated memory), and creating a thread costs far less overhead than creating a process." },
      { q: "2. Differentiate concurrency from parallelism.", a: "Concurrency means multiple tasks make progress during overlapping intervals (even by interleaving on one core). Parallelism means tasks execute simultaneously at the exact same instant across multiple cores." },
      { q: "3. Explain what Join does and write code which starts three threads and waits for all of them.", a: "Join blocks the calling thread until the target thread finishes.\nvar ts = new List<Thread>();\nfor (int i = 0; i < 3; i++) { int id = i; var t = new Thread(() => Console.WriteLine(id)); ts.Add(t); t.Start(); }\nforeach (var t in ts) t.Join();" },
      { q: "4. Describe a race condition and show two ways to fix the counter example in this section.", a: "A race condition is a timing-dependent bug caused by unsynchronized concurrent access to shared mutable data. Fix 1: lock (gate) { counter++; }. Fix 2: Interlocked.Increment(ref counter);" },
      { q: "5. Use Equation 11.1 to compute the speed-up for p = 0.9 and n = 8. Give the answer to two decimal places.", a: "S = 1 / (0.1 + 0.9 / 8) = 1 / (0.1 + 0.1125) = 1 / 0.2125 = 4.71." }
    ],
    summary: "Threads execute concurrently inside a shared process memory space. Thread gives low-level control, while Task, Parallel.For, and async/await offer productive higher-level abstractions. Shared mutations must be synchronized with lock or Interlocked to prevent race conditions, and Amdahl's Law quantifies how serial work bounds parallel speed-up."
  },

  // =========================================================================
  // MODULE 12: WINDOWS APPLICATION DEVELOPMENT AND DATA ACCESS
  // =========================================================================
  {
    id: 12,
    code: "MODULE 12",
    sectionTitle: "Section 12: Windows Application Development and Data Access",
    shortTitle: "WinForms & ADO.NET",
    icon: "bi-window-stack",
    estimatedMinutes: 75,
    prerequisiteNote: "Capstone module uniting OOP, validation, async responsiveness, Windows Forms GUI controls, and SQLite ADO.NET persistence.",
    lecturerIntro: "Welcome to our capstone module! Every concept you have studied—structured modularity, TryParse validation, exception handling, classes, collections, and async/await—converges here as we build event-driven Windows Forms desktop applications backed by SQLite relational databases via ADO.NET. Pay special attention to Delegates vs Events, Connected vs Disconnected ADO.NET models, Parameterized SQL against SQL Injection, and separating `StudentRepository` from `Form1`.",
    learningOutcomes: [
      "Explain event-driven programming, delegates, and events.",
      "Build a Windows Forms application with common controls and event handlers.",
      "Validate user input in a graphical interface and keep the UI responsive.",
      "Describe the ADO.NET architecture, including connected and disconnected access.",
      "Perform CRUD operations safely with parameterized SQLite commands."
    ],
    connectionToPrior: "Integrates Modules 2 (separation of concerns), 4 (TryParse & string trimming), 7 (try-catch & using), 8 (encapsulated repository class), and 11 (async UI handlers).",
    diagramId: "adonet-winforms",
    diagramTitle: "Figures 12.1 & 12.2: Student Registration Form & ADO.NET Architecture",
    diagramCaption: "Form1 UI controls raise events handled in Form1.cs, which delegates CRUD persistence to StudentRepository -> SqliteConnection / SqliteCommand (@params) -> school.db.",
    lessons: [
      {
        id: "m12-l1",
        code: "12.1 & 12.2",
        title: "12.1 Event-Driven Programming (Delegates & Events) & 12.2 Windows Forms",
        lecturerNote: "Understand the difference between a Delegate and an Event: a delegate is a type-safe reference to a method, while an event is a delegate-based notification that an object publishes so subscribers can attach handlers (`+=`) safely. Also note `9.0 / 5.0` in our Celsius-to-Fahrenheit converter!",
        beginnerExtra: "Follow standard Hungarian control prefixes in Windows Forms (Table 12.1): `lbl` for Label, `txt` for TextBox, `btn` for Button, `cmb` for ComboBox, and `dgv` for DataGridView—your code becomes instantly readable!",
        advancedExtra: "Never edit `Form1.Designer.cs` manually (the visual designer regenerates it), and never block the `[STAThread]` UI message loop with slow synchronous I/O—mark slow handlers `async void` and `await` background tasks.",
        blocks: [
          {
            heading: "12.1 Event-Driven Model, Delegates & Events",
            body: "Unlike a console program that dictates step-by-step input order, a GUI application waits in an OS event loop and invokes event handlers when the user clicks or types. A delegate is a type-safe reference to a method; an event is a delegate-based notification published by an object (`public event EventHandler Rang;`) to which listeners subscribe (`alarm.Rang += ...`). Standard Windows Forms handlers take `(object sender, EventArgs e)`, where `sender` is the control raising the event and `e` carries event data."
          },
          {
            heading: "12.2 Windows Forms Controls, Project Files, Converter & Responsive UI",
            body: "A WinForms project splits across `Form1.Designer.cs` (designer-generated layout—do not hand-edit), `Form1.cs` (your event handlers), and `Program.cs` (`[STAThread]` entry point). Equation 12.1 converts Celsius to Fahrenheit: F = (9/5)C + 32—written `9.0 / 5.0 * c + 32` in C# because integer `9 / 5` truncates to `1`! For slow tasks, mark the button handler `async` (`private async void btnLoad_Click`), disable the button, `await` the work, and re-enable it so the window stays responsive."
          }
        ],
        tables: [
          {
            caption: "Table 12.1: Common Windows Forms Controls and Naming Prefixes",
            headers: ["Control Class", "Purpose", "Standard Prefix"],
            rows: [
              ["Label", "Display fixed or output text", "lbl (e.g., lblResult)"],
              ["TextBox", "Accept single- or multi-line typed text", "txt (e.g., txtMatric, txtName)"],
              ["Button", "Trigger a command on click", "btn (e.g., btnSave, btnClear)"],
              ["ComboBox", "Select one option from a drop-down list", "cmb (e.g., cmbDept)"],
              ["CheckBox / RadioButton", "Toggle boolean or mutually exclusive options", "chk / rdo"],
              ["ListBox", "Display a selectable vertical list", "lst"],
              ["DataGridView", "Display tabular rows and columns (e.g., DataTable)", "dgv (e.g., dgvStudents)"],
              ["MenuStrip", "Top-level application menu bar", "mnu"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m12-demo-1",
            title: "Custom Event Publisher & Windows Forms Temperature Converter Handler",
            code: `public class Alarm
{
    public event EventHandler Rang;
    public void Ring() => Rang?.Invoke(this, EventArgs.Empty);
}

// Simulated Windows Forms btnConvert_Click logic (Equation 12.1):
static string ConvertCelsiusInput(string txtCelsius)
{
    if (!double.TryParse(txtCelsius, out double c))
        return "Input error: Enter a valid number.";
    double f = 9.0 / 5.0 * c + 32;   // 9.0 / 5.0 avoids integer truncation!
    return $"{c:F1} C = {f:F1} F";
}

var alarm = new Alarm();
alarm.Rang += (sender, e) => Console.WriteLine("Event received: Wake up!");
alarm.Ring();
Console.WriteLine(ConvertCelsiusInput("37"));`,
            sampleInput: "",
            expectedOutput: `Event received: Wake up!
37.0 C = 98.6 F`,
            lineExplanations: [
              "Lines 3–4: Declares an EventHandler event and raises it safely with null-conditional ?.Invoke.",
              "Lines 10–13: Validates user text with double.TryParse and computes 9.0 / 5.0 * c + 32."
            ]
          }
        ],
        checkpoint: {
          question: "In Windows Forms event handling `private void btnSave_Click(object sender, EventArgs e)`, what do `sender` and `e` represent?",
          options: [
            "sender is the SQLite database connection; e is the SQL query string",
            "sender is the object/control that raised the event; e carries event data/arguments",
            "sender is the operating system kernel; e is an exception object",
            "sender is Form1.Designer.cs; e is the return value"
          ],
          correctIndex: 1,
          explanation: "Correct! `sender` references the specific control that raised the event (such as `btnSave`), and `e` holds any additional event information (`EventArgs`)."
        }
      },
      {
        id: "m12-l2",
        code: "12.3 & 12.4",
        title: "12.3 ADO.NET with SQLite, Parameterized SQL & 12.4 Student Registration App",
        lecturerNote: "Never—under any circumstances—build a SQL command by concatenating `txtMatric.Text` with `+`! That invites SQL Injection. Always use parameterized queries (`@m`, `@n`, `@d`) and isolate database logic inside a dedicated `StudentRepository` class.",
        beginnerExtra: "Remember the three ADO.NET execution methods on `SqliteCommand`: `ExecuteNonQuery()` for INSERT/UPDATE/DELETE (returns rows affected), `ExecuteReader()` for SELECT rows, and `ExecuteScalar()` for a single value like COUNT(*).",
        advancedExtra: "Notice how `Form1` calls `_repo.Add(...)` and `_repo.GetAll()` without knowing SQLite syntax! If Bowen University migrates the backend to SQL Server (`Microsoft.Data.SqlClient`) or Entity Framework Core (`DbContext`), only `StudentRepository` changes—high cohesion and low coupling from Module 2 in action!",
        blocks: [
          {
            heading: "12.3.1–12.3.3 ADO.NET Connected vs Disconnected Models & Preventing SQL Injection",
            body: "ADO.NET providers (`Microsoft.Data.Sqlite`, `Microsoft.Data.SqlClient`) expose four core roles: `Connection` (opens channel with connection string), `Command` (holds SQL and parameters), `DataReader` (connected model: streams rows forward-only while connection stays open), and `DataAdapter`/`DataTable`/`DataSet` (disconnected model: loads rows into memory so work continues after closing the connection). Concatenating user input into SQL enables SQL Injection (OWASP); parameterized commands (`WHERE MatricNo = @matric` with `cmd.Parameters.AddWithValue(\"@matric\", txtMatric.Text)`) ensure the database engine treats input strictly as literal data, never executable code."
          },
          {
            heading: "12.3.4–12.4 StudentRepository, EF Core Overview & Complete Registration Form",
            body: "`StudentRepository` encapsulates `Init()`, `Add()`, `GetAll()`, and `Delete()` using `using var con = new SqliteConnection(_cs);` for automatic disposal. Entity Framework Core (EF Core) is a higher-level ORM mapping classes to `DbSet<T>` tables for LINQ queries. In Section 12.4, `Form1` validates `txtMatric`, `txtName`, and `cmbDept`, calls `_repo.Add(...)` inside `try-catch (SqliteException)`, refreshes `dgvStudents.DataSource`, and clears inputs."
          }
        ],
        codeDemos: [
          {
            id: "m12-demo-2",
            title: "Section 12.3 & 12.4: Parameterized StudentRepository & Form1 Save Handler",
            code: `using Microsoft.Data.Sqlite;
using System.Data;

public class StudentRepository
{
    private readonly string _cs = "Data Source=school.db";

    public void Add(string matric, string name, string dept)
    {
        using var con = new SqliteConnection(_cs);
        con.Open();
        using var cmd = con.CreateCommand();
        // SAFE PARAMETERIZED COMMAND (Prevents SQL Injection):
        cmd.CommandText = "INSERT INTO Students VALUES (@m, @n, @d)";
        cmd.Parameters.AddWithValue("@m", matric);
        cmd.Parameters.AddWithValue("@n", name);
        cmd.Parameters.AddWithValue("@d", dept);
        cmd.ExecuteNonQuery();
    }

    public DataTable GetAll()
    {
        var table = new DataTable();
        using var con = new SqliteConnection(_cs);
        con.Open();
        using var cmd = con.CreateCommand();
        cmd.CommandText = "SELECT MatricNo, FullName, Department FROM Students ORDER BY FullName";
        using var reader = cmd.ExecuteReader();
        table.Load(reader);
        return table;
    }
}`,
            sampleInput: "22/CSC/0045 | Felix Adedokun | Software Engineering",
            expectedOutput: `[SQLite school.db]
Row inserted safely via @m, @n, @d parameters.
dgvStudents refreshed: 1 record (22/CSC/0045 | Felix Adedokun | Software Engineering)`,
            lineExplanations: [
              "Line 10: 'using var' guarantees the SQLite connection closes even if an exception occurs.",
              "Lines 14–18: Parameterized INSERT (@m, @n, @d) blocks SQL injection completely.",
              "Lines 28–30: Connected SqliteDataReader streams rows into an in-memory disconnected DataTable for DataGridView binding."
            ]
          }
        ],
        checkpoint: {
          question: "How does the Connected model of ADO.NET differ from the Disconnected model?",
          options: [
            "Connected uses DataSet offline; Disconnected keeps DataReader open forever",
            "Connected keeps Connection open while DataReader reads rows forward-only; Disconnected loads rows into a DataTable/DataSet so the application works after the connection closes",
            "Connected requires Entity Framework Core; Disconnected requires C++ pointers",
            "There is no difference between DataReader and DataTable"
          ],
          correctIndex: 1,
          explanation: "Spot on! The connected model streams forward-only via Connection + Command + DataReader while open; the disconnected model populates an in-memory DataTable or DataSet so work continues without holding an open connection."
        }
      }
    ],
    saqs: [
      { q: "1. Define an event and an event handler. State what the parameters sender and e represent.", a: "An event is a notification raised by an object (e.g., button click); an event handler is a subscribed method that executes in response. sender is the object that raised the event, and e carries event data." },
      { q: "2. List four Windows Forms controls and state the purpose of each.", a: "Label (displays text), TextBox (accepts typed user text), Button (triggers an action), ComboBox (drop-down selection), DataGridView (displays tabular rows and columns)." },
      { q: "3. Write the Click handler of a button which reads two numbers from text boxes, adds them, and shows the sum in a label. Include input validation.", a: "private void btnAdd_Click(object sender, EventArgs e) {\n    if (double.TryParse(txtA.Text, out double a) && double.TryParse(txtB.Text, out double b))\n        lblSum.Text = (a + b).ToString();\n    else\n        MessageBox.Show(\"Enter valid numbers.\");\n}" },
      { q: "4. Explain SQL injection and show how a parameterized command prevents it.", a: "SQL injection inserts malicious SQL fragments via user input so the database executes unintended commands. Parameterized commands (@matric with cmd.Parameters.AddWithValue(\"@matric\", text)) transmit SQL structure and user data separately so the database treats input strictly as literal data." },
      { q: "5. Differentiate the connected and disconnected models of ADO.NET and name the classes used in each.", a: "Connected keeps the Connection open while DataReader streams rows forward-only (Connection, Command, DataReader). Disconnected loads rows into memory via DataAdapter/table.Load into DataTable or DataSet and closes the connection." }
    ],
    summary: "Event-driven desktop programs respond to user interactions through delegate-based events and Windows Forms handlers. Handlers validate input, use async/await to stay responsive, and delegate persistence to a clean repository class. ADO.NET connects C# to SQLite/SQL Server via Connection, Command, DataReader, and DataTable, using parameterized queries to prevent SQL injection."
  }
];

// Assemble all 12 progressive modules in authoritative order
window.CSC307_COURSE_MODULES = [
  ...(window.CSC307_MODULES_PART1 || []),
  ...(window.CSC307_MODULES_PART2 || [])
];
