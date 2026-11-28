/**
 * BUI-CSC 307: Programming with C#
 * Glossary, Flashcards, and Quick Reference Data
 * Lecturer: Simeon A. Adedokun | Bowen University, Iwo, Nigeria
 */

window.CSC307_GLOSSARY = [
  { term: "Abstract Class", category: "OOP", module: 9, definition: "An incomplete base class declared with the 'abstract' keyword that cannot be instantiated directly. It may hold fields, concrete methods, and abstract methods without bodies that derived classes must override." },
  { term: "Abstraction", category: "Design", module: 2, definition: "The process of hiding complex internal implementation details and exposing only the essential features of an object, method, or system. Forms include procedural, control, and data abstraction." },
  { term: "Access Modifier", category: "OOP", module: 8, definition: "A keyword (public, private, protected, internal, protected internal) that controls the visibility of types and class members across code boundaries." },
  { term: "ADO.NET", category: "Data Access", module: 12, definition: "The core .NET library architecture for interacting with relational databases using provider classes such as Connection, Command, DataReader, and DataAdapter." },
  { term: "Amdahl's Law", category: "Concurrency", module: 11, definition: "A formula S = 1 / ((1 - p) + p/n) giving the theoretical maximum speed-up S when a fraction p of a program runs in parallel across n processors. The serial fraction (1 - p) bounds the maximum speed-up." },
  { term: "Argument", category: "Methods", module: 6, definition: "The actual value or expression supplied by the caller when invoking a method (as opposed to the parameter declared in the method signature)." },
  { term: "Array", category: "Data Structures", module: 6, definition: "A fixed-size, zero-indexed reference type holding a sequence of elements of the same type in contiguous logical order." },
  { term: "Assembly", category: "Platform", module: 1, definition: "A compiled .dll or .exe output produced by the C# compiler containing Intermediate Language (IL) instructions and type metadata." },
  { term: "async / await", category: "Concurrency", module: 11, definition: "C# keywords for asynchronous programming. An async method returns a Task and uses await to yield its thread during slow I/O or waits without freezing the caller (such as a Windows Forms UI)." },
  { term: "Auto-Implemented Property", category: "OOP", module: 8, definition: "A concise property syntax (e.g., public string Name { get; set; }) where the compiler automatically generates a hidden private backing field." },
  { term: "Base Class Library (BCL)", category: "Platform", module: 1, definition: "A rich collection of reusable types supplied with .NET for strings, collections, file I/O, networking, math, and threading." },
  { term: "Breakpoint", category: "Debugging", module: 7, definition: "A marker set on a line of source code (via F9 in Visual Studio) that pauses program execution right before that line runs so variables and call stacks can be inspected." },
  { term: "Casting (Explicit Conversion)", category: "Types", module: 4, definition: "A programmer-written type conversion using parentheses, e.g., (int)price, required when narrowing a value where data loss or truncation may occur." },
  { term: "Class", category: "OOP", module: 8, definition: "A blueprint or template in object-oriented programming that defines the data (fields and properties) and operations (methods) shared by all objects of that type." },
  { term: "Cohesion", category: "Design", module: 2, definition: "A measure of how closely the elements and responsibilities inside a single module belong together. Good software engineering aims for high cohesion." },
  { term: "Common Language Runtime (CLR)", category: "Platform", module: 1, definition: "The execution engine of the .NET platform. It loads assemblies, JIT-compiles IL to native machine code, manages memory via garbage collection, and enforces type safety." },
  { term: "Composition", category: "OOP", module: 8, definition: "An object collaboration design modelling a 'has-a' relationship, where one class holds private or public references to instances of other classes (e.g., a Department having a List<Student>)." },
  { term: "Concurrency", category: "Concurrency", module: 11, definition: "When multiple tasks make progress during overlapping time intervals, potentially by interleaving execution steps on a single processor core." },
  { term: "Connected Model (ADO.NET)", category: "Data Access", module: 12, definition: "Database access approach where the Connection remains open while a forward-only, read-only DataReader streams rows from the database." },
  { term: "Constant (const)", category: "Types", module: 3, definition: "An identifier declared with 'const' whose value is fixed at compile time and cannot be altered during execution." },
  { term: "Constructor", category: "OOP", module: 8, definition: "A special member method bearing the exact name of its class and having no return type, invoked automatically by 'new' to initialize a newly created object." },
  { term: "Coupling", category: "Design", module: 2, definition: "A measure of how strongly different modules depend upon one another's internal details or shared state. Good software design aims for low coupling." },
  { term: "Deadlock", category: "Concurrency", module: 11, definition: "A standstill in multithreading where Thread X holds Lock 1 while waiting for Lock 2, and Thread Y holds Lock 2 while waiting for Lock 1, preventing either from proceeding." },
  { term: "decimal", category: "Types", module: 3, definition: "A 128-bit built-in numeric value type offering 28-29 significant digits and exact decimal fraction representation, making it essential for naira, currency, and financial calculations (written with suffix m)." },
  { term: "Defensive Programming", category: "Debugging", module: 7, definition: "A design discipline that anticipates invalid inputs, null references, and external failures using guard clauses, parameter validation, and fail-fast checks so software fails safely." },
  { term: "Deferred Execution", category: "LINQ", module: 10, definition: "The behaviour of most LINQ query operators (such as Where and Select) whereby a query is not evaluated when declared, but only when iterated (e.g., with foreach or ToList())." },
  { term: "Delegate", category: "GUI & Events", module: 12, definition: "A type-safe object reference that points to a method with a specific parameter list and return type, serving as the foundation for events and callbacks." },
  { term: "Dictionary<TKey, TValue>", category: "Collections", module: 10, definition: "A generic hash-based collection that maps unique keys to values, offering average O(1) fast lookup time and safe retrieval via TryGetValue." },
  { term: "Disconnected Model (ADO.NET)", category: "Data Access", module: 12, definition: "Database access model where a DataAdapter fetches rows into an in-memory DataTable or DataSet and closes the connection while the application works on the cached data." },
  { term: "Dynamic Dispatch", category: "OOP", module: 9, definition: "The runtime mechanism by which the CLR determines which overridden version of a virtual method to invoke based on the actual object type rather than the reference variable type." },
  { term: "Encapsulation", category: "OOP", module: 8, definition: "Bundling data with the methods that operate on it while restricting direct outside access (using private fields and validated public properties/methods) so an object protects its own invariants." },
  { term: "Entity Framework Core (EF Core)", category: "Data Access", module: 12, definition: "An Object-Relational Mapper (ORM) for .NET that maps C# classes to relational database tables so developers can query and save data using LINQ instead of raw SQL." },
  { term: "Event", category: "GUI & Events", module: 12, definition: "A delegate-based notification published by an object (such as a Button raising Click) to which other objects subscribe using event handler methods." },
  { term: "Event Handler", category: "GUI & Events", module: 12, definition: "A method subscribed to an event that executes in response to user or system actions; in Windows Forms it conventionally takes (object sender, EventArgs e)." },
  { term: "Exception", category: "Debugging", module: 7, definition: "An object derived from System.Exception thrown at runtime to signal an abnormal condition, causing the CLR to unwind the call stack in search of a matching catch handler." },
  { term: "finally Block", category: "Debugging", module: 7, definition: "A block in a try-catch-finally construct that is guaranteed to execute whether or not an exception is thrown, commonly used to release files or database connections." },
  { term: "Garbage Collection", category: "Platform", module: 1, definition: "Automatic memory management performed by the CLR that reclaims heap memory occupied by objects that are no longer reachable by any active reference." },
  { term: "Generics", category: "Collections", module: 10, definition: "A C# feature using type parameters in angle brackets (e.g., List<T>, Swap<T>) that provides compile-time type safety, code reuse, and eliminates boxing or unsafe casts." },
  { term: "Guard Clause", category: "Debugging", module: 7, definition: "An early check at the very top of a method that validates arguments or state and immediately returns or throws an exception if invalid, avoiding deeply nested if blocks." },
  { term: "Implicit Conversion", category: "Types", module: 4, definition: "An automatic, compiler-performed widening conversion (such as int to long or int to double) guaranteed not to lose magnitude or cause exceptions." },
  { term: "Immutability (String)", category: "Strings", module: 4, definition: "The property that once a string object is created in memory, its character sequence cannot be altered; methods like Replace or ToUpper return a brand-new string." },
  { term: "Index from End (^)", category: "Strings", module: 4, definition: "The C# index-from-end operator; for example, names[^1] selects the last element of an array or string (equivalent to names[names.Length - 1])." },
  { term: "Inheritance", category: "OOP", module: 9, definition: "An OOP mechanism modelling an 'is-a' relationship where a derived class reuses and extends accessible members of a single base class using the colon (:) syntax." },
  { term: "Interface", category: "OOP", module: 9, definition: "A contract (conventionally prefixed with 'I', such as IPayable) declaring method/property signatures without state. A class may implement multiple interfaces to advertise capabilities." },
  { term: "Intermediate Language (IL)", category: "Platform", module: 1, definition: "CPU-independent bytecode produced by the C# compiler (Roslyn) and stored inside assemblies, enabling cross-language interoperability across .NET." },
  { term: "Iteration", category: "Flow Control", module: 5, definition: "The process of executing a block of statements repeatedly. A single pass through the body is one iteration, whereas the construct controlling the repetition (while, do...while, for, foreach) is a loop." },
  { term: "Just-In-Time (JIT) Compiler", category: "Platform", module: 1, definition: "The component inside the CLR that translates Intermediate Language (IL) instructions into native machine instructions for the host CPU at runtime." },
  { term: "Lambda Expression", category: "LINQ", module: 10, definition: "A concise inline anonymous function written with the => operator (e.g., s => s.Cgpa >= 4.0) commonly passed to LINQ operators and Task delegates." },
  { term: "Language Integrated Query (LINQ)", category: "LINQ", module: 10, definition: "A uniform query syntax and method pipeline built into C# (System.Linq) for filtering, projecting, ordering, grouping, and aggregating arrays, collections, XML, and databases." },
  { term: "Liskov Substitution Principle", category: "OOP", module: 9, definition: "A core OOP design principle stating that an instance of a derived class must be usable safely wherever an instance of its base class is expected." },
  { term: "List<T>", category: "Collections", module: 10, definition: "A dynamically resizable generic collection in System.Collections.Generic that stores ordered elements by index and provides Add, Insert, Remove, Contains, and Sort." },
  { term: "lock Statement", category: "Concurrency", module: 11, definition: "A C# synchronization construct that acquires mutual exclusion on a private reference object so only one thread can execute a critical section at a time." },
  { term: "Method Overloading", category: "Methods", module: 6, definition: "Defining multiple methods with the exact same name in the same scope, distinguished by different parameter types, counts, or order (resolved at compile time)." },
  { term: "Method Overriding", category: "OOP", module: 9, definition: "Providing a new implementation in a derived class (using 'override') for a method marked 'virtual' or 'abstract' in a base class (resolved at runtime)." },
  { term: "Namespace", category: "Platform", module: 1, definition: "A logical container used to group related classes and types and prevent naming collisions across libraries (imported with 'using')." },
  { term: "Object", category: "OOP", module: 8, definition: "A concrete runtime instance of a class allocated in memory, possessing its own state (field values) and exhibiting the behaviour defined by its class." },
  { term: "Off-by-One Error", category: "Flow Control", module: 5, definition: "A common logic or boundary error in loops where a loop runs one pass too many or too few, often caused by writing <= instead of < with array Length." },
  { term: "out Parameter", category: "Methods", module: 6, definition: "An output parameter modifier allowing a method to return an extra value through a variable that need not be initialized beforehand by the caller, used heavily in TryParse." },
  { term: "Parallelism", category: "Concurrency", module: 11, definition: "Simultaneous execution of multiple computations at the exact same instant across multiple physical CPU cores." },
  { term: "Parameter", category: "Methods", module: 6, definition: "A named variable declared in a method's header that receives a value or reference when the method is called." },
  { term: "Parameterized Command", category: "Data Access", module: 12, definition: "An ADO.NET database command using placeholders (such as @matric) so user inputs are sent separately as literal data rather than executable SQL, preventing SQL injection." },
  { term: "Polymorphism", category: "OOP", module: 9, definition: "The capacity for a single base-type or interface reference to refer to objects of diverse derived classes and invoke each class's specific overridden behaviour." },
  { term: "Process", category: "Concurrency", module: 11, definition: "An executing program instance managed by the operating system with its own isolated virtual memory space and system resources." },
  { term: "Property", category: "OOP", module: 8, definition: "A class member providing controlled read and write access to object state via get and set accessors, allowing validation while maintaining field-like syntax." },
  { term: "Pseudocode", category: "Design", module: 2, definition: "An informal, language-independent notation blending plain English with structured control keywords (IF, WHILE, BEGIN/END) to design algorithms before coding." },
  { term: "Race Condition", category: "Concurrency", module: 11, definition: "A concurrency bug occurring when multiple threads read and write shared data (such as counter++) without synchronization, making the final outcome depend on unpredictable thread timing." },
  { term: "Recursion", category: "Methods", module: 6, definition: "A problem-solving technique where a method calls itself on a smaller instance of the problem until reaching a terminating base case." },
  { term: "ref Parameter", category: "Methods", module: 6, definition: "A pass-by-reference modifier allowing a method to read and modify the caller's actual variable directly; the variable must be assigned before the call." },
  { term: "Reference Type", category: "Types", module: 3, definition: "A type (such as string, arrays, classes, List<T>) where a variable stores the memory address (reference) to an object allocated on the managed heap." },
  { term: "SQL Injection", category: "Data Access", module: 12, definition: "A severe security vulnerability arising when untrusted user input is concatenated directly into SQL strings, enabling attackers to alter query logic." },
  { term: "Stepwise Refinement", category: "Design", module: 2, definition: "Niklaus Wirth's top-down design method in which a broad problem statement is decomposed level by level into smaller, simpler steps until each maps cleanly to code." },
  { term: "String Interpolation", category: "Strings", module: 4, definition: "C# syntax prefixed with $ (e.g., $\"Total: {total:N2}\") that embeds evaluated expressions and optional format specifiers directly inside string literals." },
  { term: "StringBuilder", category: "Strings", module: 4, definition: "A mutable character buffer class in System.Text that modifies text in place without allocating a new string object on each edit inside loops." },
  { term: "Structured Programming", category: "Design", module: 2, definition: "A disciplined programming paradigm established by Böhm, Jacopini, Dijkstra, and Dahl proving that every algorithm can be written with just three single-entry, single-exit constructs: sequence, selection, and iteration." },
  { term: "Thread", category: "Concurrency", module: 11, definition: "The smallest unit of execution scheduled by the OS inside a process; threads within the same process share heap memory and global state." },
  { term: "TryParse", category: "Types", module: 4, definition: "A safe conversion method (e.g., int.TryParse(text, out int score)) that returns a boolean indicating success without throwing a FormatException on bad user input." },
  { term: "using Statement", category: "Debugging", module: 7, definition: "A resource-management construct for IDisposable objects (like StreamReader or SqliteConnection) that automatically calls Dispose() even if an exception occurs." },
  { term: "Value Type", category: "Types", module: 3, definition: "A data type (such as int, double, decimal, bool, char, struct) whose variable holds the actual value directly in its own storage; copying creates a completely independent value." }
];

window.CSC307_FLASHCARDS = [
  { id: "fc-1", module: 1, category: "Platform", front: "How does C# source code become a running program on .NET?", back: "1. The Roslyn C# compiler compiles .cs source files into an assembly (.dll or .exe) containing Intermediate Language (IL) and metadata.\n2. At runtime, the Common Language Runtime (CLR) loads the assembly.\n3. The Just-In-Time (JIT) compiler translates IL into native machine code for the host CPU." },
  { id: "fc-2", module: 1, category: "Errors", front: "Distinguish Syntax, Runtime, and Logic errors with one example each.", back: "• Syntax error: Violates grammar rules; caught at compile time (e.g., missing semicolon CS1002).\n• Runtime error: Crashes or throws an exception during execution (e.g., integer division by zero).\n• Logic error: Compiles and runs without crashing but produces wrong output (e.g., using + instead of *)." },
  { id: "fc-3", module: 2, category: "Structured Programming", front: "What are the three control structures of Structured Programming?", back: "1. Sequence: Statements execute one after another in order.\n2. Selection: Choosing a branch based on a condition (if, if-else, switch).\n3. Iteration: Repeating a block while a condition holds (while, do...while, for, foreach).\nEvery construct has a single entry point and a single exit point." },
  { id: "fc-4", module: 2, category: "Design", front: "Compare Cohesion and Coupling. Which should be high and which low?", back: "• Cohesion: How closely the responsibilities inside one module belong together (aim for HIGH cohesion).\n• Coupling: How strongly separate modules depend on each other (aim for LOW coupling)." },
  { id: "fc-5", module: 2, category: "Design", front: "What are the three forms of Abstraction taught in Section 2?", back: "1. Procedural abstraction: Hides step-by-step algorithm details inside a callable method.\n2. Control abstraction: Hides low-level jump/branch mechanics inside constructs like foreach or try-catch.\n3. Data abstraction: Hides physical memory layout behind clean types like List<int>." },
  { id: "fc-6", module: 3, category: "Data Types", front: "Why is 'decimal' preferred over 'double' for financial calculations in naira?", back: "'double' uses binary floating-point (IEEE 754) and cannot represent base-10 fractions like 0.1 exactly, causing rounding errors to accumulate. 'decimal' (128-bit, suffix 'm') stores base-10 digits accurately, making it ideal for currency." },
  { id: "fc-7", module: 3, category: "Data Types", front: "How does copying a Value Type differ from copying a Reference Type?", back: "• Value type (int, double, decimal, bool, char): Stores data directly; copying creates an independent value.\n• Reference type (string, int[], classes): Stores the heap address; copying makes both variables refer to the same underlying object." },
  { id: "fc-8", module: 3, category: "Identifiers", front: "State four C# identifier rules and naming conventions.", back: "1. Must start with a letter or underscore (_), never a digit.\n2. Case-sensitive (score and Score differ) and cannot be a C# keyword.\n3. Use camelCase for local variables and parameters (totalFee).\n4. Use PascalCase for classes, methods, and properties (CalculateTotal)." },
  { id: "fc-9", module: 4, category: "Conversion", front: "What is the difference between (int)7.9 and Convert.ToInt32(7.9)?", back: "• (int)7.9 explicitly casts by truncating the fractional part, returning 7.\n• Convert.ToInt32(7.9) rounds to the nearest 32-bit integer (banker's rounding on .5), returning 8." },
  { id: "fc-10", module: 4, category: "Strings", front: "Why are C# strings called immutable, and what does the index ^1 do?", back: "• Strings are immutable because once created in memory, their characters cannot be modified in place; methods like Trim() or ToLower() return a new string.\n• The ^1 index-from-end operator accesses the last element of an array or string." },
  { id: "fc-11", module: 5, category: "Loops", front: "Differentiate 'while' from 'do...while', and 'break' from 'continue'.", back: "• while tests its condition BEFORE each pass (may run 0 times); do...while tests AFTER each pass (always runs at least once, ideal for menus/input validation).\n• break exits the entire loop immediately; continue skips the rest of the current pass and jumps to the next iteration." },
  { id: "fc-12", module: 5, category: "Loops", front: "What is the difference between 'iteration' and a 'loop' in C#?", back: "Iteration is the process of executing a code block repeatedly (each single pass is an iteration). A loop (for, while, do...while, foreach) is the programming construct written to control that repetition." },
  { id: "fc-13", module: 6, category: "Methods", front: "Compare ref, out, and params in C# method parameters.", back: "• ref: Two-way reference; caller MUST initialize the variable before calling.\n• out: Output reference; caller need not initialize, but the method MUST assign a value before returning.\n• params: Allows passing a variable number of arguments packed into an array." },
  { id: "fc-14", module: 7, category: "Debugging", front: "List the 5 steps of the systematic debugging process in order.", back: "1. Reproduce the fault with specific input.\n2. Locate the failing statement (using breakpoints or error messages).\n3. Form a hypothesis about the cause.\n4. Test the hypothesis by inspecting variables (Locals/Watch).\n5. Fix the fault, then rerun the same input and related inputs." },
  { id: "fc-15", module: 7, category: "Exceptions", front: "Why should you rethrow with 'throw;' instead of 'throw ex;' inside a catch block?", back: "'throw;' preserves the original call stack trace pointing to the exact line that caused the fault, whereas 'throw ex;' resets the stack trace to the catch block and hides the true origin." },
  { id: "fc-16", module: 8, category: "OOP", front: "How does C# support Encapsulation in a class like BankAccount?", back: "By keeping fields private (e.g., private decimal _balance) and exposing controlled access through public properties (get/set validation) and methods (Deposit, Withdraw) so invalid states like negative balances are rejected." },
  { id: "fc-17", module: 9, category: "OOP", front: "Contrast Method Overloading with Method Overriding.", back: "• Overloading: Same method name, different parameter lists, usually in the same class; resolved at compile time.\n• Overriding: Same method signature across base and derived classes using 'virtual' and 'override'; resolved at runtime (dynamic dispatch)." },
  { id: "fc-18", module: 9, category: "OOP", front: "When do you choose an Abstract Class versus an Interface?", back: "• Abstract class: 'is-a' relationship among closely related classes that share state (fields) and partial implementation (single inheritance).\n• Interface: 'can-do' capability contract implemented across potentially unrelated classes (a class can implement multiple interfaces)." },
  { id: "fc-19", module: 10, category: "LINQ", front: "What is Deferred Execution in LINQ, and how do you force immediate materialisation?", back: "Most LINQ operators (Where, Select, OrderBy) only store the query plan and execute when iterated. Changes to the source list before iteration affect the result. Calling .ToList() or .ToArray() forces immediate execution and snapshots the result." },
  { id: "fc-20", module: 11, category: "Multithreading", front: "Why does Parallel.For incrementing counter++ lose counts, and what are two fixes?", back: "counter++ is non-atomic (read, add 1, write); threads interleave and overwrite updates (a race condition).\nFix 1: Wrap with lock (gate) { counter++; }\nFix 2: Use Interlocked.Increment(ref counter);" },
  { id: "fc-21", module: 12, category: "Windows & Data", front: "Differentiate a Delegate from an Event, and explain Parameterized SQL.", back: "• A delegate is a type-safe reference to a method; an event is a delegate-based notification published by an object so subscribers can react without overwriting other subscribers.\n• Parameterized SQL (@matric) sends user input as separate data, preventing SQL injection." }
];

window.CSC307_FORMULAS_AND_SYNTAX = {
  equations: [
    { number: "Equation 2.1", module: 2, title: "Arithmetic Mean of Course Scores", formula: "Average = (1 / n) * Σ x_i   (for i = 1 to n)", csharp: "double average = total / scores.Length;", notes: "Ensure at least one operand is double or cast (double)total so integer division does not truncate." },
    { number: "Equation 3.1", module: 3, title: "Area of a Circle", formula: "A = π r²", csharp: "double area = Math.PI * radius * radius;\nConsole.WriteLine($\"{area:F2}\");", notes: "For radius = 7.5, area = 176.71 (to 2 decimal places)." },
    { number: "Equation 3.2", module: 3, title: "Body Mass Index (BMI)", formula: "BMI = mass (kg) / (height (m))²", csharp: "double bmi = massKg / (heightM * heightM);", notes: "Parentheses in the denominator are mandatory due to left-to-right multiplicative precedence." },
    { number: "Equation 4.1", module: 4, title: "IEEE 754 Double-Precision Layout", formula: "value = (-1)^s × (1 + f) × 2^(e - 1023)", csharp: "bool equal = Math.Abs(a - b) < 1e-9;", notes: "s = 1-bit sign, e = 11-bit exponent, f = 52-bit binary fraction. Explains why 0.1 + 0.2 != 0.3 in binary floating point." },
    { number: "Equations 5.1 & 5.2", module: 5, title: "Quadratic Discriminant and Roots", formula: "D = b² - 4ac,    x = (-b ± √D) / (2a)", csharp: "double d = b * b - 4 * a * c;\ndouble r1 = (-b + Math.Sqrt(d)) / (2 * a);", notes: "D > 0 gives two distinct real roots; D == 0 gives one repeated root; D < 0 gives no real roots." },
    { number: "Equation 5.3", module: 5, title: "Gauss Sum of First n Positive Integers", formula: "Σ i (from i = 1 to n) = n(n + 1) / 2", csharp: "int sum = n * (n + 1) / 2;", notes: "Used to verify counted for-loop summation (e.g., n = 100 yields 5050; n = 60 yields 1830)." },
    { number: "Equation 6.1", module: 6, title: "Recursive Factorial Definition", formula: "n! = n × (n - 1)!,   with 0! = 1", csharp: "static long Factorial(int n) => n <= 1 ? 1 : n * Factorial(n - 1);", notes: "Requires base case n <= 1 to prevent StackOverflowException." },
    { number: "Equation 8.1", module: 8, title: "Compound Interest Formula", formula: "A = P (1 + r / n)^(nt)", csharp: "_balance *= (decimal)Math.Pow(1 + (double)annualRate, years);", notes: "P = principal, r = annual rate, n = compounding periods per year, t = years." },
    { number: "Equation 9.1", module: 9, title: "Heron's Formula for Triangle Area", formula: "s = (a + b + c) / 2,    A = √(s(s - a)(s - b)(s - c))", csharp: "double s = (_a + _b + _c) / 2.0;\ndouble area = Math.Sqrt(s * (s - _a) * (s - _b) * (s - _c));", notes: "For sides 3, 4, 5: s = 6, A = 6. For sides 5, 12, 13: s = 15, A = 30." },
    { number: "Equation 10.1", module: 10, title: "Sample Mean (LINQ Average)", formula: "x̄ = (1 / n) * Σ x_i", csharp: "double mean = students.Average(s => s.Cgpa);", notes: "Computed declaratively over any IEnumerable<T> sequence." },
    { number: "Equation 11.1", module: 11, title: "Amdahl's Law for Parallel Speed-up", formula: "S = 1 / ((1 - p) + (p / n))", csharp: "double speedup = 1.0 / ((1.0 - p) + (p / n));", notes: "p = parallelizable fraction, n = number of cores. For p = 0.8, n = 4 -> S = 2.50. For p = 0.9, n = 8 -> S = 4.71." },
    { number: "Equation 12.1", module: 12, title: "Celsius to Fahrenheit Conversion", formula: "F = (9 / 5) C + 32", csharp: "double f = 9.0 / 5.0 * c + 32;", notes: "Write 9.0 / 5.0 (which is 1.8), NOT integer 9 / 5 (which truncates to 1)." }
  ],
  syntaxCards: [
    {
      title: "Console Input, Output & Formatting",
      module: "Modules 1, 3 & 4",
      code: `Console.Write("Full name: ");
string full = Console.ReadLine().Trim();
decimal price = 15850.75m;
double ratio = 0.075;
Console.WriteLine($"Price: {price:N2} | Fixed: {price:F2} | Rate: {ratio:P1}");`
    },
    {
      title: "Safe Parsing & Type Conversion",
      module: "Module 4",
      code: `int truncated = (int)7.9;              // 7 (truncates)
int rounded = Convert.ToInt32(7.9);    // 8 (rounds)
if (int.TryParse(input, out int score) && score >= 0 && score <= 100)
    Console.WriteLine($"Valid: {score}");`
    },
    {
      title: "Selection & Modern Switch Expression",
      module: "Module 5",
      code: `string grade = score switch
{
    >= 70 => "A",
    >= 60 => "B",
    >= 50 => "C",
    >= 45 => "D",
    >= 40 => "E",
    _ => "F"
};`
    },
    {
      title: "Methods: ref, out, params & Expression Body",
      module: "Module 6",
      code: `static bool IsEven(int n) => n % 2 == 0;
static void Swap(ref int a, ref int b) { int t = a; a = b; b = t; }
static int SumAll(params int[] nums) => nums.Sum();`
    },
    {
      title: "Exception Handling & Custom Exception",
      module: "Module 7",
      code: `public class InvalidScoreException : Exception
{
    public InvalidScoreException(int s) : base($"Score {s} is out of range.") { }
}

try { Validate(score); }
catch (InvalidScoreException ex) { Console.WriteLine(ex.Message); }
finally { Console.WriteLine("Validation complete."); }`
    },
    {
      title: "OOP: Encapsulation, Inheritance & Polymorphism",
      module: "Modules 8 & 9",
      code: `public abstract class Shape { public abstract double Area(); }
public class Circle : Shape
{
    public double Radius { get; }
    public Circle(double r) => Radius = r;
    public override double Area() => Math.PI * Radius * Radius;
}`
    },
    {
      title: "Collections (List, Dictionary) & LINQ",
      module: "Module 10",
      code: `var units = new Dictionary<string, int> { ["CSC 307"] = 2, ["CSC 301"] = 3 };
int totalUnits = units.Values.Sum();

var topNames = students
    .Where(s => s.Cgpa >= 4.0)
    .OrderByDescending(s => s.Cgpa)
    .Select(s => s.Name)
    .ToList();`
    },
    {
      title: "Multithreading, async/await & Thread Safety",
      module: "Module 11",
      code: `int counter = 0;
object gate = new object();
Parallel.For(0, 100000, i => { lock (gate) { counter++; } });

private async void btnLoad_Click(object sender, EventArgs e)
{
    await Task.Delay(2000);
    lblStatus.Text = "Completed";
}`
    },
    {
      title: "ADO.NET SQLite Parameterized Query",
      module: "Module 12",
      code: `using var con = new SqliteConnection("Data Source=school.db");
con.Open();
using var cmd = con.CreateCommand();
cmd.CommandText = "INSERT INTO Students VALUES (@m, @n, @d)";
cmd.Parameters.AddWithValue("@m", matric);
cmd.Parameters.AddWithValue("@n", fullName);
cmd.Parameters.AddWithValue("@d", department);
cmd.ExecuteNonQuery();`
    }
  ],
  comparisons: [
    {
      id: "cmp-cpp-csharp",
      title: "Table 1.1: C++ Compared with C#",
      module: 1,
      headers: ["Feature", "C++ (BUI-CSC 104)", "C# (BUI-CSC 307)"],
      rows: [
        ["Compilation target", "Native machine code directly", "IL code in assembly, then native code at runtime via CLR JIT"],
        ["Memory management", "Manual (new and delete) or smart pointers", "Automatic garbage collection on the managed heap"],
        ["Pointers", "Used everywhere", "Rare; permitted only inside explicit unsafe blocks"],
        ["Inheritance", "Multiple class inheritance allowed", "Single class inheritance plus multiple interfaces"],
        ["Program structure", "Free standalone functions allowed", "All code belongs to types such as classes/records (even top-level statements compile into Program)"],
        ["Header files", "Required (.h / .hpp)", "Not used; namespaces and assemblies replace them"]
      ]
    },
    {
      id: "cmp-val-ref",
      title: "Value Types vs Reference Types",
      module: 3,
      headers: ["Characteristic", "Value Types", "Reference Types"],
      rows: [
        ["What variable stores", "The actual data value itself", "Memory address (reference) pointing to an object on the heap"],
        ["Assignment effect (b = a)", "Creates an independent copy of the data", "Copies the reference; both variables point to the same object"],
        ["Default nullability", "Cannot be null unless marked nullable (int?)", "Can hold null reference (NullReferenceException if dereferenced)"],
        ["Memory cleanup", "Reclaimed immediately when scope ends", "Reclaimed automatically by the CLR Garbage Collector"],
        ["Examples in C#", "int, double, decimal, float, byte, bool, char, struct", "string, arrays (int[]), custom classes, List<T>, Dictionary<K,V>"]
      ]
    },
    {
      id: "cmp-imp-exp",
      title: "Implicit Conversion vs Explicit Casting vs Convert/TryParse",
      module: 4,
      headers: ["Mechanism", "Syntax Example", "Rounding / Truncation & Safety"],
      rows: [
        ["Implicit conversion", "double d = myInt;", "Automatic widening conversion; zero data loss; safe at compile time"],
        ["Explicit cast", "int n = (int)7.9;", "Narrowing conversion; truncates fraction (returns 7); overflows wrap silently unless checked()"],
        ["Convert class", "Convert.ToInt32(7.9)", "Rounds to nearest integer (returns 8); returns 0 for null; throws FormatException on bad text"],
        ["Parse", "int.Parse(\"45\")", "Converts valid string to number; throws FormatException on invalid text"],
        ["TryParse", "int.TryParse(s, out int n)", "Returns bool (true/false) without throwing exceptions; preferred for keyboard/GUI input"]
      ]
    },
    {
      id: "cmp-while-dowhile",
      title: "Table 5.1: Choosing Between C# Loops (while vs do...while vs for vs foreach)",
      module: 5,
      headers: ["Loop Construct", "When Condition is Tested", "Minimum Executions", "Best Use Case"],
      rows: [
        ["while", "Before each pass (pre-test)", "0 times", "Unknown number of passes; sentinel loops"],
        ["do...while", "After each pass (post-test)", "1 time (guaranteed)", "Interactive menus and user input validation prompts"],
        ["for", "Before each pass (with init & step)", "0 times", "Counted repetition or index-based array work"],
        ["foreach", "Managed by enumerator", "0 times (if empty)", "Read-only traversal of every item in an array or collection"]
      ]
    },
    {
      id: "cmp-abs-int",
      title: "Table 9.2: Abstract Classes vs Interfaces (plus Overloading vs Overriding)",
      module: 9,
      headers: ["Aspect", "Abstract Class", "Interface"],
      rows: [
        ["State / Fields", "May declare instance fields, constructors, and properties", "Cannot hold instance fields; defines a contract of members"],
        ["Implementation", "Mixes shared concrete methods with abstract methods", "Primarily method/property contracts"],
        ["Inheritance rule", "A class can inherit from ONLY ONE base/abstract class", "A class can implement MANY interfaces simultaneously"],
        ["Conceptual relation", "Models 'is-a' identity among closely related types (Shape -> Circle)", "Models 'can-do' capability across diverse types (IPayable -> Lecturer, Contractor)"]
      ]
    },
    {
      id: "cmp-arr-col",
      title: "Arrays vs Generic Collections (List<T> & Dictionary<TKey,TValue>)",
      module: 10,
      headers: ["Feature", "Array (T[])", "List<T>", "Dictionary<TKey, TValue>"],
      rows: [
        ["Sizing", "Fixed size once created (.Length)", "Grows and shrinks dynamically (.Count)", "Grows and shrinks dynamically (.Count)"],
        ["Access pattern", "Zero-based integer index O(1)", "Zero-based integer index O(1); linear search O(n)", "Unique key lookup via hashing; average O(1)"],
        ["Insert / Remove", "Requires manual shifting or copying", "Built-in Add, Insert, Remove, Sort", "Built-in Add, indexer [key], Remove, TryGetValue"],
        ["Best scenario", "Known fixed count of items or 2D matrices", "General dynamic sequences of records", "Fast lookup by matric number, course code, or ID"]
      ]
    },
    {
      id: "cmp-thread-task",
      title: "Table 11.1: Threads vs Tasks vs Parallel vs async/await",
      module: 11,
      headers: ["Concurrency Mechanism", "Underlying Threading", "Best Use Case"],
      rows: [
        ["Thread (new Thread)", "Creates a dedicated OS/managed thread", "Long-running dedicated background worker needing fine control"],
        ["Task.Run", "Reuses threads from the .NET Thread Pool", "Short CPU-bound background calculations returning a result"],
        ["Parallel.For / ForEach", "Partitions loop iterations across Thread Pool cores", "Data-parallel CPU-intensive loops (protect shared state with lock!)"],
        ["async and await", "Yields thread during waits; no blocked thread", "I/O waits (database, files, network) and keeping Windows Forms responsive"]
      ]
    }
  ]
};
