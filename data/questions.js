/**
 * BUI-CSC 307: Programming with C#
 * Comprehensive Assessment & Examination Preparation Question Bank (Modules 1 - 12)
 * Lecturer: Simeon A. Adedokun | Bowen University, Iwo, Nigeria
 *
 * Types supported:
 *  - mcq            : Multiple-Choice Question (auto-graded)
 *  - tf             : True / False (auto-graded)
 *  - fill           : Fill-in-the-gap (auto-graded against acceptedAnswers)
 *  - output         : Predict-the-output (auto-graded)
 *  - debug          : Error identification / debugging (auto-graded)
 *  - numerical      : Computational / formula question (auto-graded)
 *  - scenario       : Scenario-based application question (auto-graded)
 *  - programming    : Subjective C# coding / short-answer with rubric & model solution (self/rubric-verified)
 */

window.CSC307_QUESTIONS = [
  // ======================= MODULE 1 (8 Questions) =======================
  {
    id: "q-m1-1", module: 1, type: "mcq", difficulty: "beginner", topic: ".NET Compilation Pipeline",
    prompt: "When the Roslyn C# compiler compiles a `.cs` source file, what does it produce directly?",
    options: [
      "Raw processor-specific x86 assembly with no metadata",
      "An assembly (.dll or .exe) containing Intermediate Language (IL) code and metadata",
      "A C++ header (.h) file",
      "An interpreted JavaScript bundle"
    ],
    correctIndex: 1,
    explanation: "The C# compiler translates `.cs` files into an assembly (`.dll` or `.exe`) holding CPU-independent Intermediate Language (IL) and type metadata. At runtime, the CLR's JIT compiler converts IL into native machine code.",
    misconception: "Students coming from C++ often assume the C# compiler outputs native CPU instructions directly at build time."
  },
  {
    id: "q-m1-2", module: 1, type: "mcq", difficulty: "intermediate", topic: "Common Language Runtime (CLR)",
    prompt: "Which set of responsibilities belongs specifically to the Common Language Runtime (CLR)?",
    options: [
      "Designing Windows Forms layouts and editing source text",
      "Loading assemblies, JIT-compiling IL to native code, automatic garbage collection, and enforcing type safety",
      "Writing SQL tables and managing NuGet website accounts",
      "Requiring programmers to call delete on every object"
    ],
    correctIndex: 1,
    explanation: "Section 1.2.1 defines the CLR as the execution engine of .NET: it loads assemblies, JIT-compiles IL to machine code, reclaims unreachable memory via garbage collection, and enforces strict type safety.",
    misconception: "Confusing the IDE (Visual Studio) or class library (BCL) with the runtime engine (CLR)."
  },
  {
    id: "q-m1-3", module: 1, type: "tf", difficulty: "beginner", topic: "C++ vs C# Comparison",
    prompt: "True or False: Like C++, C# allows a class to inherit directly from multiple base classes simultaneously and requires `.h` header files.",
    options: ["True", "False"],
    correctIndex: 1,
    explanation: "False! Table 1.1 highlights that C# permits single class inheritance plus multiple interfaces, and replaces C++ header files with namespaces and assemblies.",
    misconception: "Assuming C# copies multiple class inheritance from C++."
  },
  {
    id: "q-m1-4", module: 1, type: "fill", difficulty: "beginner", topic: "File Extensions & CLI",
    prompt: "C# source code files carry the file extension ________ (include the leading dot, e.g. .xyz).",
    acceptedAnswers: [".cs", "cs"],
    displayAnswer: ".cs",
    explanation: "Every C# source file uses the `.cs` extension (for example, `Program.cs`).",
    misconception: "Mixing up `.cpp` (C++) or `.cls` with `.cs`."
  },
  {
    id: "q-m1-5", module: 1, type: "debug", difficulty: "beginner", topic: "Programming Error Categories",
    prompt: "A learner writes `int average = sum + count;` instead of `sum / count`. The project compiles with zero warnings and runs without throwing an exception, but prints the wrong result. What type of error is this?",
    code: `int sum = 280, count = 4;\nint average = sum + count; // Intended: sum / count\nConsole.WriteLine(average);`,
    options: ["Syntax error", "Runtime error", "Logic error", "Linker metadata error"],
    correctIndex: 2,
    explanation: "Using `+` where `/` or `*` belongs is valid C# syntax and causes no illegal runtime crash, so only testing reveals the wrong answer—a classic logic error (Table 1.2).",
    misconception: "Calling every wrong output a 'runtime error'; runtime errors throw exceptions (such as dividing an integer by zero)."
  },
  {
    id: "q-m1-6", module: 1, type: "output", difficulty: "beginner", topic: "String Interpolation",
    prompt: "What exact output does this C# snippet print to the console?",
    code: `string student = "Tolu";\nstring code = "CSC 307";\nConsole.WriteLine($" Enrolled: {student} -> {code}".Trim());`,
    options: [
      "Enrolled: {student} -> {code}",
      "Enrolled: Tolu -> CSC 307",
      "$Enrolled: Tolu -> CSC 307",
      "Compile-time syntax error"
    ],
    correctIndex: 1,
    explanation: "The leading `$` evaluates `{student}` and `{code}`, and `.Trim()` strips the leading space, printing `Enrolled: Tolu -> CSC 307`.",
    misconception: "Thinking `$` prints literally or forgetting `{}` placeholders are replaced."
  },
  {
    id: "q-m1-7", module: 1, type: "scenario", difficulty: "intermediate", topic: "Reading Compiler Diagnostics",
    prompt: "You build a 60-line C# file and Visual Studio reports 9 errors, starting with `Program.cs(12,34): error CS1002: ; expected` followed by 8 brace/token errors on lines 14–40. What is the best action?",
    options: [
      "Fix line 40 first and work upward",
      "Fix the earliest error on line 12 first, rebuild immediately, and re-check the Error List",
      "Delete lines 14–40 completely",
      "Ignore CS1002 because it is only a style suggestion"
    ],
    correctIndex: 1,
    explanation: "Section 1.5.2 emphasizes: always read and fix the FIRST error first, rebuild, and repeat—one missing semicolon or brace often triggers cascading phantom errors further down.",
    misconception: "Wasting time chasing downstream parser errors caused by an earlier missing token."
  },
  {
    id: "q-m1-8", module: 1, type: "programming", difficulty: "intermediate", topic: ".NET Pipeline & Console I/O",
    prompt: "Describe step-by-step how a C# source file becomes a running program (naming the compiler output, the CLR, and the JIT compiler), then write a short C# console program that reads a student's full name and department and prints a welcome message on one line.",
    starterCode: `using System;\n\n// Write your Console.Write / Console.ReadLine / interpolated output below:\n`,
    modelAnswer: `// Pipeline Explanation:
// 1. The Roslyn C# compiler compiles .cs source files into an assembly (.dll or .exe) containing Intermediate Language (IL) and metadata.
// 2. At runtime, the Common Language Runtime (CLR) loads the assembly, verifies type safety, and manages memory.
// 3. The Just-In-Time (JIT) compiler translates IL instructions into native CPU machine code, which the processor executes.

Console.Write("Full name: ");
string name = Console.ReadLine();
Console.Write("Department: ");
string dept = Console.ReadLine();
Console.WriteLine($"Welcome, {name}, to {dept}!");`,
    rubric: [
      "Names assembly (.dll/.exe) containing Intermediate Language (IL) and metadata as compiler output (1 mark)",
      "States CLR loads/manages execution and JIT compiler translates IL to native machine code at runtime (1 mark)",
      "Uses Console.ReadLine() and string interpolation ($) accurately in valid C# syntax (2 marks)"
    ],
    explanation: "Check your response against all three rubric points: assembly + IL, CLR + JIT roles, and clean Console I/O with `$` interpolation."
  },

  // ======================= MODULE 2 (8 Questions) =======================
  {
    id: "q-m2-1", module: 2, type: "mcq", difficulty: "beginner", topic: "Structured Control Structures",
    prompt: "According to Böhm and Jacopini (1966), which three control structures are sufficient to express any computable algorithm?",
    options: [
      "Classes, Interfaces, and Pointers",
      "Sequence, Selection, and Iteration",
      "Goto, Break, and Throw",
      "Compilation, Linking, and Execution"
    ],
    correctIndex: 1,
    explanation: "Structured programming builds every program exclusively from Sequence, Selection (`if`, `switch`), and Iteration (`while`, `do...while`, `for`, `foreach`), each having a single entry and single exit.",
    misconception: "Including `goto` or object-oriented constructs among the three fundamental structured control constructs."
  },
  {
    id: "q-m2-2", module: 2, type: "mcq", difficulty: "intermediate", topic: "Cohesion and Coupling",
    prompt: "How do Cohesion and Coupling differ, and what combination characterizes a well-designed software module?",
    options: [
      "Cohesion measures inter-module dependency; Coupling measures internal unity; aim for low cohesion and high coupling",
      "Cohesion measures how closely a module's internal responsibilities belong together; Coupling measures how strongly separate modules depend on each other; aim for HIGH cohesion and LOW coupling",
      "Both should be maximized using shared global variables",
      "Both should be zero by putting the entire program inside Main()"
    ],
    correctIndex: 1,
    explanation: "Section 2.2.3 & Table 2.1: Cohesion is internal focus/relatedness (aim HIGH, e.g., separate ReadScores and ComputeAverage methods); Coupling is inter-module dependency (aim LOW, passing data via parameters/returns instead of globals).",
    misconception: "Reversing which metric should be high versus low."
  },
  {
    id: "q-m2-3", module: 2, type: "mcq", difficulty: "intermediate", topic: "Forms of Abstraction",
    prompt: "Using `List<int>` without needing to know the physical memory addresses where elements are stored illustrates which form of abstraction?",
    options: [
      "Procedural abstraction",
      "Control abstraction",
      "Data abstraction",
      "Hardware interrupt abstraction"
    ],
    correctIndex: 2,
    explanation: "Section 2.2.1 distinguishes procedural abstraction (hiding step-by-step operations in a method like `Math.Sqrt`), control abstraction (hiding flow mechanics in `foreach`), and data abstraction (hiding underlying memory representation in types like `List<int>`).",
    misconception: "Confusing procedural abstraction (methods) with data abstraction (data structures)."
  },
  {
    id: "q-m2-4", module: 2, type: "tf", difficulty: "beginner", topic: "Single-Entry Single-Exit",
    prompt: "True or False: C# is supports structured programming, and each structured construct (sequence, selection, iteration) has one entry point and one exit point.",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! C# fully supports structured programming through sequential statements, `if`/`switch` selection, and `while`/`do...while`/`for`/`foreach` loops, each preserving single-entry, single-exit clarity.",
    misconception: "Thinking an object-oriented language cannot also be a structured programming language."
  },
  {
    id: "q-m2-5", module: 2, type: "fill", difficulty: "beginner", topic: "Stepwise Refinement",
    prompt: "Niklaus Wirth's top-down design method of decomposing a broad problem statement level by level into smaller, simpler steps until each step can be coded is called stepwise ________.",
    acceptedAnswers: ["refinement"],
    displayAnswer: "refinement",
    explanation: "Stepwise refinement (Wirth, 1971) postpones low-level details, makes large problems manageable, and maps directly to C# methods.",
    misconception: "Confusing bottom-up unit assembly with top-down stepwise refinement."
  },
  {
    id: "q-m2-6", module: 2, type: "numerical", difficulty: "beginner", topic: "Equation 2.1 Mean Score",
    prompt: "Using Equation 2.1 (Average = (Σ x_i) / n), compute the exact average of the five course scores: 74, 68, 82, 56, and 75.",
    acceptedAnswers: ["71", "71.0", "71.00"],
    displayAnswer: "71",
    explanation: "Sum = 74 + 68 + 82 + 56 + 75 = 355. Dividing by n = 5 gives 355 / 5 = 71.",
    misconception: "Dividing by 4 instead of 5 or mis-summing."
  },
  {
    id: "q-m2-7", module: 2, type: "scenario", difficulty: "intermediate", topic: "Flowchart Symbols",
    prompt: "While drawing a flowchart for ATM cash withdrawal, you need to represent `Is Account Balance >= Withdrawal Amount?`. Which standard flowchart shape must you use?",
    options: ["Parallelogram", "Rectangle", "Diamond", "Rounded Rectangle"],
    correctIndex: 2,
    explanation: "Table 2.2: Rounded rectangle = Start/End; Parallelogram = Input/Output; Rectangle = Process/Calculation; Diamond = Decision with two outgoing paths (Yes/No).",
    misconception: "Using a rectangle or parallelogram for a boolean branch."
  },
  {
    id: "q-m2-8", module: 2, type: "programming", difficulty: "advanced", topic: "Stepwise Refinement & Modularity",
    prompt: "Define stepwise refinement, state two benefits of using it in program design, and refine the problem 'Compute and print a student's GPA from 5 courses' into Level 1 pseudocode and corresponding C# method signatures.",
    starterCode: `// 1. Definition & 2 Benefits:\n// 2. Level 1 Pseudocode:\n// 3. C# Method Skeleton:\n`,
    modelAnswer: `/* Definition: Stepwise refinement is a top-down design technique where a designer states a solution in broad steps and progressively decomposes each step into finer, simpler sub-steps until every step translates directly into code.
   Benefits: (1) Breaks complex programs into manageable, testable modules; (2) Postpones low-level implementation details and maps cleanly to cohesive C# methods.
   Level 1 Pseudocode:
   BEGIN -> Read course scores & units -> Compute quality points & GPA -> Determine standing -> Display GPA report -> END */

static void ReadCourseData(int[] scores, int[] units) { /* ... */ }
static double ComputeGpa(int[] scores, int[] units) { return 0.0; }
static string GetStanding(double gpa) => gpa >= 4.50 ? "First Class" : "Good Standing";
static void DisplayReport(double gpa, string standing) => Console.WriteLine($"{gpa:F2} ({standing})");`,
    rubric: [
      "Accurately defines stepwise refinement as progressive top-down decomposition (2 marks)",
      "States two valid software design benefits (manageability, delayed detail, clean method mapping) (2 marks)",
      "Provides coherent Level 1 pseudocode and matching high-cohesion C# method signatures (2 marks)"
    ],
    explanation: "Notice how each Level 1 pseudocode line maps 1-to-1 to a single cohesive C# method receiving explicit parameters."
  },

  // ======================= MODULE 3 (9 Questions) =======================
  {
    id: "q-m3-1", module: 3, type: "debug", difficulty: "beginner", topic: "Identifiers & Type Safety",
    prompt: "Study the faulty C# line: `int 2ndTest = 38.5;` — which option correctly identifies BOTH errors and rewrites the statement properly?",
    code: `int 2ndTest = 38.5;`,
    options: [
      "Missing const keyword; rewrite as `const int 2ndTest = 38.5;`",
      "1) Identifier `2ndTest` illegally starts with a digit; 2) `38.5` is a `double` literal that cannot convert implicitly to `int`. Rewrite as `double secondTest = 38.5;`",
      "C# forbids camelCase; rewrite as `INT SecondTest = 38.5;`",
      "Only a missing semicolon error exists"
    ],
    correctIndex: 1,
    explanation: "Section 3.1.2 & SAQ 5: Identifiers must start with a letter or underscore (never a digit), and a `double` literal (`38.5`) cannot implicitly narrow to `int`. Writing `double secondTest = 38.5;` fixes both errors and follows camelCase convention.",
    misconception: "Spotting the `double`-to-`int` mismatch while overlooking the leading digit in `2ndTest` (or vice versa)."
  },
  {
    id: "q-m3-2", module: 3, type: "mcq", difficulty: "intermediate", topic: "Financial decimal vs double",
    prompt: "Why does `decimal` suit financial and naira calculations better than `double`, and which statement properly declares a `decimal` variable `tuition` of 18,450.75?",
    options: [
      "`double` is only 16 bits; write `decimal tuition = 18,450.75;`",
      "`double` stores binary fractions that cannot represent base-10 decimals like 0.10 exactly (accumulating rounding error), whereas `decimal` stores base-10 digits accurately; write `decimal tuition = 18450.75m;`",
      "`decimal` runs faster on graphics cards; write `decimal tuition = 18450.75D;`",
      "There is no accuracy difference; write `decimal tuition = \"18450.75\";`"
    ],
    correctIndex: 1,
    explanation: "Section 3.2.3: `double` uses binary IEEE 754 fractions so values like `0.1` carry slight binary representation errors. `decimal` (128-bit, requiring suffix `m` and NO commas in numeric literals) represents decimal currency digits accurately.",
    misconception: "Putting thousands commas inside C# numeric literals (`18,450.75`) or omitting the `m` suffix (which causes CS0664 because `18450.75` defaults to `double`)."
  },
  {
    id: "q-m3-3", module: 3, type: "output", difficulty: "intermediate", topic: "Integer vs Floating-Point Division & Modulo",
    prompt: "Study the C# code carefully. What exact line is printed to the console?",
    code: `int x = 19;\nint y = 4;\ndouble r = x / y;\ndouble q = (double)x / y;\nstring tag = "Group " + x % y;\nConsole.WriteLine($"{r} {q:F2} {tag}");`,
    options: [
      "4.75 4.75 Group 3",
      "4 4.75 Group 3",
      "5 4.75 Group 4",
      "4.00 4.00 Group 3"
    ],
    correctIndex: 1,
    explanation: "1) In `x / y`, BOTH `x` and `y` are `int`, so integer division `19 / 4` truncates to `4` BEFORE widening into `double r` (`4`, printed as `4`). 2) In `(double)x / y`, casting `x` to `double` forces floating-point division `19.0 / 4 = 4.75`. 3) `19 % 4` leaves remainder `3`, so `tag` is `\"Group 3\"`. Output: `4 4.75 Group 3`.",
    misconception: "Assuming storing `x / y` in a `double` variable makes `x / y` perform floating-point division!"
  },
  {
    id: "q-m3-4", module: 3, type: "mcq", difficulty: "beginner", topic: "Value vs Reference Types",
    prompt: "Which pair correctly classifies a Value Type and a Reference Type in C#?",
    options: [
      "Value type: `string`; Reference type: `int`",
      "Value type: `int` (or `decimal`, `bool`); Reference type: `string` (or `int[]` array, custom class)",
      "Value type: `int[]`; Reference type: `double`",
      "Every type in C# is a value type"
    ],
    correctIndex: 1,
    explanation: "Figure 3.1 & Section 3.2.4: Numeric types (`int`, `double`, `decimal`), `bool`, `char`, and `struct` are value types (storing data directly); `string`, arrays (`int[]`), classes, and collections are reference types (storing heap addresses).",
    misconception: "Treating `string` as a value type because strings look primitive—`string` is an immutable reference type!"
  },
  {
    id: "q-m3-5", module: 3, type: "numerical", difficulty: "intermediate", topic: "Operator Precedence",
    prompt: "Evaluate the C# expression `int ans = 22 / 4 + 22 % 4 * 3;` and enter the exact integer stored in `ans`.",
    acceptedAnswers: ["11"],
    displayAnswer: "11",
    explanation: "Multiplicative operators (`/`, `%`, `*`) run before `+`: `22 / 4 = 5`, and `22 % 4 = 2`, then `2 * 3 = 6`. Finally `5 + 6 = 11`.",
    misconception: "Adding `5 + 2` before multiplying by `3`."
  },
  {
    id: "q-m3-6", module: 3, type: "numerical", difficulty: "beginner", topic: "Circle Area Formula (Eq. 3.1)",
    prompt: "Using `Math.PI * r * r` formatted with `:F2`, what value is displayed for the area of a circle of radius `7.5` (to 2 decimal places)?",
    acceptedAnswers: ["176.71"],
    displayAnswer: "176.71",
    explanation: "Area = π × 7.5 × 7.5 = 3.141592653589793 × 56.25 = 176.7145867..., which formats to `176.71` with `:F2`.",
    misconception: "Using `2 * Math.PI * r` (circumference = 47.12) instead of `Math.PI * r * r`."
  },
  {
    id: "q-m3-7", module: 3, type: "tf", difficulty: "beginner", topic: "Identifier Naming Conventions",
    prompt: "True or False: In C# naming conventions, local variables and parameters use `camelCase` (e.g., `studentScore`), whereas classes, methods, and properties use `PascalCase` (e.g., `CalculateTotal`).",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 3.1.2 items (iv) and (v) state this exact convention.",
    misconception: "Mixing snake_case or ALL_CAPS from older C macros."
  },
  {
    id: "q-m3-8", module: 3, type: "fill", difficulty: "intermediate", topic: "Nullable Value Types",
    prompt: "To allow an `int` variable named `score` to hold `null`, declare it with a trailing question mark as `________ score = null;`.",
    acceptedAnswers: ["int?"],
    displayAnswer: "int?",
    explanation: "Section 3.2.5: Appending `?` to a value type (`int?`) creates a nullable value type (`Nullable<int>`).",
    misconception: "Writing `nullable int` instead of `int?`."
  },
  {
    id: "q-m3-9", module: 3, type: "programming", difficulty: "intermediate", topic: "Circle Area & Identifier Rules",
    prompt: "State any three (3) C# identifier rules/conventions, then write C# statements that compute the area of a circle of radius 7.5 using `Math.PI` and display the result to two decimal places.",
    starterCode: `// Three identifier rules/conventions:\n// 1.\n// 2.\n// 3.\n\n// Circle area C# statements:\n`,
    modelAnswer: `// 1. Must start with a letter or underscore (_), never a digit, and contain no spaces.
// 2. Identifiers are case-sensitive (radius and Radius differ) and cannot be reserved C# keywords.
// 3. Use camelCase for local variables/parameters and PascalCase for classes, methods, and properties.

double radius = 7.5;
double area = Math.PI * radius * radius;
Console.WriteLine($"{area:F2}"); // Prints 176.71`,
    rubric: [
      "States three accurate C# identifier rules/conventions (3 marks)",
      "Declares double radius = 7.5 and computes Math.PI * radius * radius (2 marks)",
      "Formats output to two decimal places using :F2 (1 mark)"
    ],
    explanation: "Always use `Math.PI` rather than a rounded `3.14` literal so `:F2` yields the exact `176.71`."
  },

  // ======================= MODULE 4 (8 Questions) =======================
  {
    id: "q-m4-1", module: 4, type: "mcq", difficulty: "beginner", topic: "Casting vs Convert Rounding",
    prompt: "What values do `(int)8.8` and `Convert.ToInt32(8.8)` return respectively?",
    options: [
      "`9` and `9`",
      "`8` and `9`",
      "`8` and `8`",
      "`9` and `8`"
    ],
    correctIndex: 1,
    explanation: "Section 4.1.2 & SAQ 4: Explicit casting `(int)8.8` truncates the fractional part to return `8`, whereas `Convert.ToInt32(8.8)` rounds to the nearest integer `9`.",
    misconception: "Assuming `(int)` rounds decimals upward."
  },
  {
    id: "q-m4-2", module: 4, type: "output", difficulty: "intermediate", topic: "String Split, Trim & Index ^1",
    prompt: "Suppose a user enters `\"  Chinedu Obiora Eze  \"` at the prompt below. What exact string is printed?",
    code: `string full = Console.ReadLine().Trim();\nstring[] names = full.Split(' ', StringSplitOptions.RemoveEmptyEntries);\nstring email = $"{names[0].ToLower()}.{names[^1].ToLower()}@bowen.edu.ng";\nConsole.WriteLine(email);`,
    options: [
      "chinedu.obiora@bowen.edu.ng",
      "chinedu.eze@bowen.edu.ng",
      "obiora.eze@bowen.edu.ng",
      "Throws IndexOutOfRangeException"
    ],
    correctIndex: 1,
    explanation: "`Trim()` strips leading/trailing spaces; `Split` creates `[\"Chinedu\", \"Obiora\", \"Eze\"]`; `names[0]` is `\"Chinedu\"` and `names[^1]` (index 1 from the end = last element) is `\"Eze\"`, producing `chinedu.eze@bowen.edu.ng`.",
    misconception: "Confusing `^1` (last element) with index `1` (the second element, `\"Obiora\"`)."
  },
  {
    id: "q-m4-3", module: 4, type: "mcq", difficulty: "intermediate", topic: "TryParse vs Parse",
    prompt: "Why is `int.TryParse(input, out int n)` preferred over `int.Parse(input)` when reading keyboard or textbox input from users?",
    options: [
      "`int.Parse` only works for negative numbers",
      "`int.TryParse` returns `false` without throwing a `FormatException` when the user types non-numeric text, keeping control flow clean and fast",
      "`int.TryParse` automatically repairs spelling mistakes",
      "`int.Parse` is deprecated and removed from C# 12"
    ],
    correctIndex: 1,
    explanation: "Table 4.1 & SAQ 2: `int.TryParse` returns `bool` (`false` on bad input) and delivers the parsed number through its `out` parameter without throwing slow exceptions on everyday user typos.",
    misconception: "Relying on `try-catch(FormatException)` around `int.Parse` for routine input validation."
  },
  {
    id: "q-m4-4", module: 4, type: "mcq", difficulty: "intermediate", topic: "String Immutability & StringBuilder",
    prompt: "Why are `string` objects described as *immutable* in C#, and which class should you use when appending text thousands of times inside a loop?",
    options: [
      "Immutable means strings cannot be printed; use `char[]`",
      "Immutable means a string's characters cannot be changed after creation (methods like `Replace` or `Trim` allocate and return a new string); use `StringBuilder` (`System.Text`) for repeated loop edits",
      "Immutable means strings live on the stack; use `Convert`",
      "Strings are mutable in C# just like `std::string` in C++"
    ],
    correctIndex: 1,
    explanation: "Section 4.2.1 & 4.2.5: Every apparent edit on a `string` allocates a new string object in memory. `StringBuilder` mutates a single internal character buffer in place.",
    misconception: "Calling `s.ToUpper();` without assigning `s = s.ToUpper();` and wondering why `s` stayed lowercase!"
  },
  {
    id: "q-m4-5", module: 4, type: "output", difficulty: "intermediate", topic: "IEEE 754 Floating-Point Equality",
    prompt: "What does `Console.WriteLine($\"{0.1 + 0.2 == 0.3} | {0.1m + 0.2m == 0.3m}\");` output?",
    code: `Console.WriteLine($"{0.1 + 0.2 == 0.3} | {0.1m + 0.2m == 0.3m}");`,
    options: [
      "True | True",
      "False | True",
      "True | False",
      "False | False"
    ],
    correctIndex: 1,
    explanation: "Section 4.1.4: Binary IEEE 754 `double` (`0.1 + 0.2`) equals `0.30000000000000004`, so `== 0.3` is `False`! Base-10 `decimal` (`0.1m + 0.2m`) equals `0.3m` exactly, so the second test is `True`.",
    misconception: "Using `==` directly on calculated `double` values instead of tolerance `Math.Abs(a - b) < 1e-9`."
  },
  {
    id: "q-m4-6", module: 4, type: "fill", difficulty: "beginner", topic: "Index-from-End Operator",
    prompt: "In C#, the operator written immediately before `1` in `names[____]` selects the last element of an array or string.",
    acceptedAnswers: ["^1", "^"],
    displayAnswer: "^1",
    explanation: "Section 4.3.2: `^1` is C#'s index-from-end expression selecting the last element (`Length - 1`).",
    misconception: "Trying Python's `names[-1]`, which throws `IndexOutOfRangeException` in C#!"
  },
  {
    id: "q-m4-7", module: 4, type: "tf", difficulty: "beginner", topic: "Format Specifiers",
    prompt: "True or False: In `$\"{fee:N2}\"`, the format specifier `N2` formats a number with thousands separators and two decimal places (e.g., `1,250,000.50`).",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 4.2.4 shows `:N2` adds thousands commas + 2 decimals, `:F2` gives fixed 2 decimals without commas, and `:P1` formats as a percentage.",
    misconception: "Confusing `:N2` with `:F2`."
  },
  {
    id: "q-m4-8", module: 4, type: "programming", difficulty: "intermediate", topic: "String Methods & Immutability",
    prompt: "Explain the functions of `Trim()` and `Split()` on a string, state why C# strings are immutable, and write a C# snippet that reads a sentence, trims it, and prints its character length, uppercase form, and last word.",
    starterCode: `// 1. Trim(), Split(), and Immutability notes:\n\n// 2. C# code:\n`,
    modelAnswer: `// Trim() returns a new string with leading and trailing whitespace removed.
// Split() breaks a string into an array of substrings around a specified delimiter.
// Strings are immutable because once created on the heap, their contents cannot be altered; any modification returns a new string instance.

string sentence = Console.ReadLine().Trim();
string[] words = sentence.Split(' ', StringSplitOptions.RemoveEmptyEntries);
Console.WriteLine($"Length: {sentence.Length}");
Console.WriteLine($"Upper: {sentence.ToUpper()}");
Console.WriteLine($"Last word: {words[^1]}");`,
    rubric: [
      "Clearly states the functions of Trim() and Split() (2 marks)",
      "Defines string as an immutable reference type of char elements (2 marks)",
      "Correctly prints Length, ToUpper(), and last word using Split and ^1 (2 marks)"
    ],
    explanation: "Combining `Trim()`, `Split(..., StringSplitOptions.RemoveEmptyEntries)`, and `^1` handles extra user whitespace gracefully."
  },

  // ======================= MODULE 5 (8 Questions) =======================
  {
    id: "q-m5-1", module: 5, type: "mcq", difficulty: "beginner", topic: "while vs do...while",
    prompt: "What is the key operational difference between a `while` loop and a `do...while` loop, and when is `do...while` the natural choice?",
    options: [
      "`while` always runs at least once; `do...while` may run zero times",
      "`while` tests its condition BEFORE each pass (so it may run 0 times); `do...while` tests AFTER each pass (guaranteeing at least 1 execution), making `do...while` ideal for menus and input validation",
      "`do...while` can only iterate over arrays",
      "`while` automatically increments counters whereas `do...while` does not"
    ],
    correctIndex: 1,
    explanation: "Section 5.2.1 & Table 5.1: `while` is pre-test (0 or more passes); `do...while` is post-test (1 or more passes), ideal when displaying a menu or prompting a user before validating their response.",
    misconception: "Forgetting the semicolon after `while (condition);` in `do { ... } while (condition);`."
  },
  {
    id: "q-m5-2", module: 5, type: "mcq", difficulty: "beginner", topic: "Iteration vs Loop & break vs continue",
    prompt: "Which statement accurately contrasts (a) *iteration* vs *loop*, and (b) `break` vs `continue`?",
    options: [
      "An iteration and a loop are identical; `break` and `continue` both exit `Main()`",
      "Iteration is the process of repeating code (each single pass is one iteration) while a loop is the construct controlling repetition; `break` exits the entire loop whereas `continue` skips the rest of the current pass to start the next iteration",
      "`continue` terminates the loop; `break` skips one pass",
      "`break` only works inside `if` statements without loops"
    ],
    correctIndex: 1,
    explanation: "Section 5.2 & 5.2.4 define these exact distinctions: each pass is an iteration inside a loop construct; `break` leaves the loop completely while `continue` jumps to the next pass.",
    misconception: "Swapping the behaviour of `break` and `continue`."
  },
  {
    id: "q-m5-3", module: 5, type: "debug", difficulty: "intermediate", topic: "else-if Ladder Ordering Pitfall",
    prompt: "Observe this faulty grading ladder. If `mark` is `82`, what grade does this code wrongly assign, and why?",
    code: `string grade;\nif (mark >= 40) grade = "E";\nelse if (mark >= 45) grade = "D";\nelse if (mark >= 50) grade = "C";\nelse if (mark >= 60) grade = "B";\nelse if (mark >= 70) grade = "A";\nelse grade = "F";`,
    options: [
      "Assigns `A` properly",
      "Assigns `E`, because an `else-if` ladder tests top-to-bottom and `82 >= 40` is immediately `true`, skipping all remaining branches!",
      "Throws a runtime exception",
      "Assigns `F`"
    ],
    correctIndex: 1,
    explanation: "Section 5.4 Pitfall (iii): Testing `mark >= 40` before `mark >= 70` makes EVERY passing mark (including 82!) match the first branch and receive grade `E`. Always order descending (`>= 70`, `>= 60`, `>= 50`, `>= 45`, `>= 40`).",
    misconception: "Thinking C# scans all `else if` conditions to pick the 'closest' match."
  },
  {
    id: "q-m5-4", module: 5, type: "output", difficulty: "intermediate", topic: "Loop Tracing with continue",
    prompt: "Trace the `for` loop below carefully. What exact output is printed?",
    code: `for (int k = 3; k <= 15; k += 3)\n{\n    if (k == 9) continue;\n    Console.Write(k + " ");\n}`,
    options: [
      "3 6 9 12 15 ",
      "3 6 12 15 ",
      "3 6 ",
      "6 12 15 "
    ],
    correctIndex: 1,
    explanation: "`k` visits 3, 6, 9, 12, 15. When `k == 9`, `continue` skips `Console.Write` for that pass only and continues with 12 and 15, printing `3 6 12 15 `.",
    misconception: "Treating `continue` like `break` (which would stop at `3 6 `)."
  },
  {
    id: "q-m5-5", module: 5, type: "numerical", difficulty: "beginner", topic: "Gauss Sum Equation 5.3",
    prompt: "Using Equation 5.3 (`Sum = n(n + 1) / 2`), what is the sum of all integers from 1 to 80?",
    acceptedAnswers: ["3240"],
    displayAnswer: "3240",
    explanation: "Sum = 80 × (80 + 1) / 2 = 40 × 81 = 3240.",
    misconception: "Computing `80 * 80 / 2 = 3200` (off-by-one in formula)."
  },
  {
    id: "q-m5-6", module: 5, type: "tf", difficulty: "beginner", topic: "C# if Condition Type Safety",
    prompt: "True or False: Unlike C++, C# rejects `if (x = 5)` at compile time because an `if` condition must evaluate to a `bool`.",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 5.1.1 notes that C# requires a `bool` expression inside `if (...)`, preventing accidental `=` assignment in place of `==`.",
    misconception: "Assuming non-zero integers implicitly convert to `true` as in C/C++."
  },
  {
    id: "q-m5-7", module: 5, type: "fill", difficulty: "intermediate", topic: "Switch Expression Discard",
    prompt: "In a C# switch expression `string label = code switch { 1 => \"Active\", ____ => \"Other\" };`, which single-character symbol serves as the default discard pattern?",
    acceptedAnswers: ["_"],
    displayAnswer: "_",
    explanation: "Section 5.1.4: The underscore `_` discard pattern matches any value not handled by earlier switch expression arms.",
    misconception: "Writing `default:` inside a switch expression instead of `_ =>`."
  },
  {
    id: "q-m5-8", module: 5, type: "programming", difficulty: "intermediate", topic: "University Grade Scale Program",
    prompt: "Write a complete C# program fragment (declaring every variable with an appropriate data type) that reads a student's score and prints the letter grade on the Nigerian university scale: A (70–100), B (60–69), C (50–59), D (45–49), E (40–44), and F (below 40).",
    starterCode: `using System;\n\n// Declare variables with appropriate types, read score, and print grade:\n`,
    modelAnswer: `Console.Write("Enter score (0-100): ");
double score = double.Parse(Console.ReadLine());
string grade;

if (score >= 70) grade = "A";
else if (score >= 60) grade = "B";
else if (score >= 50) grade = "C";
else if (score >= 45) grade = "D";
else if (score >= 40) grade = "E";
else grade = "F";

Console.WriteLine($"Grade: {grade}");`,
    rubric: [
      "Declares score (int or double) and grade (string or char) with explicit valid C# types (1.5 marks)",
      "Orders thresholds strictly from highest (>= 70) down to >= 40 and else F (2.5 marks)",
      "Reads input and displays final grade cleanly (1 mark)"
    ],
    explanation: "Ordering from `>= 70` down to `>= 40` ensures each score falls into its exact band."
  },

  // ======================= MODULE 6 (8 Questions) =======================
  {
    id: "q-m6-1", module: 6, type: "mcq", difficulty: "beginner", topic: "Parameters vs Arguments & Passing Modes",
    prompt: "Which statement accurately differentiates (1) a *parameter* from an *argument*, and (2) *pass-by-value* from *pass-by-reference*?",
    options: [
      "A parameter is passed at the call site; an argument is in the method header; pass-by-value modifies the caller's variable",
      "A parameter is the variable declared in the method header while an argument is the actual value supplied at the call; pass-by-value sends a copy whereas pass-by-reference (`ref` or `out`) allows the method to modify the caller's variable",
      "Parameters only exist for reference types; arguments only exist for value types",
      "`ref` and `out` create independent copies on the stack"
    ],
    correctIndex: 1,
    explanation: "Section 6.1.1, 6.1.3 & SAQ 1 establish these exact definitions.",
    misconception: "Using 'parameter' and 'argument' interchangeably in formal definitions."
  },
  {
    id: "q-m6-2", module: 6, type: "mcq", difficulty: "intermediate", topic: "ref vs out Modifiers",
    prompt: "How does `out` differ from `ref` when passing a variable to a C# method?",
    options: [
      "With `ref`, the caller MUST initialize the variable before the call; with `out`, the caller need not initialize it beforehand, but the method MUST assign a value before returning",
      "With `out`, the caller must initialize the variable; with `ref`, initialization is forbidden",
      "`out` can only be used with `string`",
      "There is no difference"
    ],
    correctIndex: 0,
    explanation: "Table 6.1: `ref` is two-way (caller initializes first, as in `Swap(ref p, ref q)`), whereas `out` is an output channel (method must assign before returning, as in `TryDivide` or `int.TryParse`).",
    misconception: "Forgetting to assign the `out` parameter on every return path inside the method."
  },
  {
    id: "q-m6-3", module: 6, type: "output", difficulty: "intermediate", topic: "Arrays as Reference Types",
    prompt: "What does `Console.WriteLine(scores[0]);` output after calling `BoostFirst(scores)`?",
    code: `static void BoostFirst(int[] arr) { arr[0] += 10; }\n\nint[] scores = { 65, 72, 58 };\nBoostFirst(scores);\nConsole.WriteLine(scores[0]);`,
    options: [
      "65",
      "75",
      "10",
      "Throws NullReferenceException"
    ],
    correctIndex: 1,
    explanation: "Section 6.2.4: An array is a reference type! `BoostFirst` receives a reference to the caller's `scores` array, so `arr[0] += 10` mutates `scores[0]` from `65` to `75`.",
    misconception: "Thinking arrays are copied by value like C structs when passed without `ref`."
  },
  {
    id: "q-m6-4", module: 6, type: "numerical", difficulty: "intermediate", topic: "Recursion Trace (Eq. 6.1)",
    prompt: "Given `static int SumDown(int n) => n <= 1 ? 1 : n + SumDown(n - 1);`, what integer does `SumDown(5)` return?",
    acceptedAnswers: ["15"],
    displayAnswer: "15",
    explanation: "`5 + SumDown(4)` -> `5 + 4 + 3 + 2 + 1` = `15`.",
    misconception: "Multiplying (`5! = 120`) instead of adding (`15`)."
  },
  {
    id: "q-m6-5", module: 6, type: "debug", difficulty: "beginner", topic: "Array Bounds Off-by-One",
    prompt: "Why does `int[] a = new int[7]; a[7] = 49;` fail at runtime?",
    code: `int[] a = new int[7];\na[7] = 49;`,
    options: [
      "Arrays in C# cannot hold 7 elements",
      "A 7-element array has valid zero-based indices `0` through `6` (`Length - 1`); index `7` throws `IndexOutOfRangeException`",
      "`49` overflows `int`",
      "It fails at compile time with CS1002"
    ],
    correctIndex: 1,
    explanation: "Section 6.2.1 & Figure 6.1: Array indices run from `0` to `Length - 1` (`0..6`). Accessing `a[7]` throws `IndexOutOfRangeException`.",
    misconception: "Using 1-based indexing `1..7` instead of `0..6`."
  },
  {
    id: "q-m6-6", module: 6, type: "fill", difficulty: "intermediate", topic: "Variable Argument Lists",
    prompt: "Which C# parameter modifier allows `static int Sum(________ int[] values)` to be called as `Sum(4, 5, 6)` with any number of comma-separated integers?",
    acceptedAnswers: ["params"],
    displayAnswer: "params",
    explanation: "Table 6.1: The `params` keyword packs zero or more arguments of the element type into an array.",
    misconception: "Writing `varargs` or `...` (from Java/C++) instead of C#'s `params`."
  },
  {
    id: "q-m6-7", module: 6, type: "programming", difficulty: "intermediate", topic: "IsEven Helper Method & Loop",
    prompt: "Write a C# method `IsEven` that accepts an integer and returns `true` if it is even (and `false` otherwise), followed by a `for` loop that calls `IsEven` to print all even numbers from 1 to 20.",
    starterCode: `// 1. Define static bool IsEven(int n)\n\n// 2. Loop from 1 to 20 calling IsEven:\n`,
    modelAnswer: `static bool IsEven(int n)
{
    return n % 2 == 0;
}

for (int i = 1; i <= 20; i++)
{
    if (IsEven(i))
        Console.WriteLine(i);
}`,
    rubric: [
      "Declares IsEven with bool return type and int parameter returning n % 2 == 0 (2.5 marks)",
      "Writes loop over 1..20 inclusive invoking IsEven(i) and printing matching integers (2.5 marks)"
    ],
    explanation: "Expression-bodied syntax `static bool IsEven(int n) => n % 2 == 0;` is equally concise and idiomatic."
  },
  {
    id: "q-m6-8", module: 6, type: "programming", difficulty: "intermediate", topic: "Array of Squares in Reverse Order",
    prompt: "Write a C# code fragment that declares an array of seven integers, fills it with the squares of the numbers 1 to 7 (`1, 4, 9, 16, 25, 36, 49`), and prints the elements in reverse order.",
    starterCode: `// Declare 7-element int array, populate with squares of 1..7, and print in reverse:\n`,
    modelAnswer: `int[] squares = new int[7];
for (int i = 0; i < squares.Length; i++)
{
    int num = i + 1;
    squares[i] = num * num;
}

for (int i = squares.Length - 1; i >= 0; i--)
{
    Console.WriteLine(squares[i]);
}`,
    rubric: [
      "Declares int[] array of size 7 (1 mark)",
      "Correctly populates indices 0..6 with (i + 1) * (i + 1) (2 marks)",
      "Traverses from Length - 1 down to 0 inclusive without off-by-one error (2 marks)"
    ],
    explanation: "Watch both boundaries carefully: index `i` starts at `0` (storing `(0+1)² = 1`), and reverse traversal starts at `squares.Length - 1` (`6`) down to `i >= 0`."
  },

  // ======================= MODULE 7 (8 Questions) =======================
  {
    id: "q-m7-1", module: 7, type: "mcq", difficulty: "beginner", topic: "Five-Step Systematic Debugging Process",
    prompt: "Which option lists the five steps of the systematic debugging process in the exact order taught in Section 7.1.1?",
    options: [
      "1. Rewrite code -> 2. Compile -> 3. Add try-catch -> 4. Test -> 5. Ship",
      "1. Reproduce the fault -> 2. Locate the failing statement -> 3. Form a hypothesis -> 4. Test the hypothesis by inspecting variables -> 5. Fix the fault and retest",
      "1. Form a hypothesis -> 2. Fix -> 3. Reproduce -> 4. Locate -> 5. Delete breakpoints",
      "1. Press Ctrl+F5 -> 2. Add Console.ReadLine -> 3. Guess -> 4. Rebuild -> 5. Submit"
    ],
    correctIndex: 1,
    explanation: "Section 7.1.1 & SAQ 1 define this exact five-step order: Reproduce -> Locate -> Form hypothesis -> Test hypothesis -> Fix & retest.",
    misconception: "Jumping straight to 'Fix' before reproducing the bug or testing a hypothesis."
  },
  {
    id: "q-m7-2", module: 7, type: "mcq", difficulty: "beginner", topic: "Visual Studio Debugger Keys",
    prompt: "While paused at a breakpoint on a line that calls `CalculateTax(income)`, which Visual Studio key enters INSIDE `CalculateTax` to trace its lines one by one, and which key executes `CalculateTax` as a single step?",
    options: [
      "F9 enters inside; F5 steps over",
      "F11 (Step Into) enters inside `CalculateTax`; F10 (Step Over) executes it as one step",
      "F10 enters inside; F11 stops debugging",
      "Shift+F5 enters inside; F9 steps over"
    ],
    correctIndex: 1,
    explanation: "Table 7.1: F9 toggles breakpoint, F5 starts debugging, F10 steps over, F11 steps into, Shift+F11 steps out.",
    misconception: "Reversing F10 and F11."
  },
  {
    id: "q-m7-3", module: 7, type: "debug", difficulty: "intermediate", topic: "Catch Block Ordering",
    prompt: "Why does the C# compiler reject the `try-catch` block below?",
    code: `try { int n = int.Parse(Console.ReadLine()); }\ncatch (Exception ex) { Console.WriteLine(ex.Message); }\ncatch (FormatException) { Console.WriteLine("Enter digits only."); }`,
    options: [
      "`int.Parse` never throws exceptions",
      "General `catch (Exception)` is placed ABOVE the more specific `catch (FormatException)`, making the specific handler unreachable!",
      "`finally` is mandatory in every `try` statement",
      "`FormatException` does not inherit from `Exception`"
    ],
    correctIndex: 1,
    explanation: "Section 7.2.3: Always place specific exception handlers (`FormatException`, `DivideByZeroException`) BEFORE general `catch (Exception ex)`.",
    misconception: "Ordering catch blocks from general to specific."
  },
  {
    id: "q-m7-4", module: 7, type: "mcq", difficulty: "intermediate", topic: "Rethrowing Exceptions",
    prompt: "Inside a `catch (Exception ex)` block after logging an error, why must you write `throw;` instead of `throw ex;`?",
    options: [
      "`throw ex;` is a syntax error in C#",
      "`throw;` preserves the original stack trace showing the exact line where the error originated, whereas `throw ex;` resets the stack trace to the catch block",
      "`throw;` suppresses the exception silently",
      "They behave identically"
    ],
    correctIndex: 1,
    explanation: "Section 7.2.4 highlights that `throw ex;` overwrites the original call stack origin, making root-cause debugging much harder.",
    misconception: "Writing `throw ex;` out of habit."
  },
  {
    id: "q-m7-5", module: 7, type: "tf", difficulty: "beginner", topic: "IDisposable and using",
    prompt: "True or False: A `using` statement on an `IDisposable` resource (such as `StreamReader` or `SqliteConnection`) automatically calls `Dispose()` even if an exception is thrown inside the block.",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 7.2.7 explains that the compiler expands `using` into a `try-finally` block that guarantees `Dispose()` runs.",
    misconception: "Thinking an unhandled exception skips `using` disposal."
  },
  {
    id: "q-m7-6", module: 7, type: "fill", difficulty: "intermediate", topic: "Defensive Programming",
    prompt: "An early check placed at the very start of a method (such as `if (x < 0) throw new ArgumentOutOfRangeException(...);`) that rejects invalid input before main logic runs is called a ________ clause.",
    acceptedAnswers: ["guard"],
    displayAnswer: "guard",
    explanation: "Section 7.3 item (v): Guard clauses validate preconditions upfront and fail fast or return early.",
    misconception: "Nesting the entire method body inside 4 levels of `if-else` instead of using early guard clauses."
  },
  {
    id: "q-m7-7", module: 7, type: "scenario", difficulty: "intermediate", topic: "Identifying Common Exceptions",
    prompt: "A student declares `Student s = null;` and immediately executes `Console.WriteLine(s.Name);`. Which specific `.NET` exception is thrown at runtime?",
    options: [
      "FormatException",
      "IndexOutOfRangeException",
      "NullReferenceException",
      "InvalidCastException"
    ],
    correctIndex: 2,
    explanation: "Table 7.2: Accessing an instance member (`.Name`) on a `null` reference throws `NullReferenceException`.",
    misconception: "Confusing `ArgumentNullException` (thrown explicitly by a guard clause) with `NullReferenceException` (thrown by the CLR upon dereferencing null)."
  },
  {
    id: "q-m7-8", module: 7, type: "programming", difficulty: "advanced", topic: "Custom Exception & Score Validation",
    prompt: "Define a custom exception class `InvalidScoreException` (inheriting from `Exception`) and write a static method `ValidateScore(int score)` that throws it whenever `score` is less than 0 or greater than 100.",
    starterCode: `using System;\n\n// Define InvalidScoreException and ValidateScore(int score):\n`,
    modelAnswer: `public class InvalidScoreException : Exception
{
    public int OffendingScore { get; }

    public InvalidScoreException(int score)
        : base($"Score {score} is invalid. Must be between 0 and 100.")
    {
        OffendingScore = score;
    }
}

static void ValidateScore(int score)
{
    if (score < 0 || score > 100)
        throw new InvalidScoreException(score);
}`,
    rubric: [
      "Inherits InvalidScoreException from Exception and passes descriptive message to base(...) (3 marks)",
      "Uses guard clause (score < 0 || score > 100) to throw new InvalidScoreException(score) (2 marks)"
    ],
    explanation: "Passing a clear diagnostic message to `: base(...)` ensures `ex.Message` reports the exact out-of-range score."
  },

  // ======================= MODULE 8 (8 Questions) =======================
  {
    id: "q-m8-1", module: 8, type: "mcq", difficulty: "beginner", topic: "Class vs Object",
    prompt: "Which statement accurately defines a *class* and an *object* in Object-Oriented Programming?",
    options: [
      "An object is a source file; a class is a compiled `.dll`",
      "A class is a blueprint defining the data (fields/properties) and operations (methods) of a kind of entity; an object is a concrete runtime instance of a class holding its own state",
      "A class holds values on the stack; an object is a static namespace",
      "A program can create only one object per class"
    ],
    correctIndex: 1,
    explanation: "Section 8.1.1: A class is the blueprint (`Student`, `BankAccount`); each object created with `new` is an independent instance carrying its own state.",
    misconception: "Blurring the blueprint (`class`) with a live runtime instance (`object`)."
  },
  {
    id: "q-m8-2", module: 8, type: "mcq", difficulty: "intermediate", topic: "Encapsulation in C#",
    prompt: "How does C# support *encapsulation* in a class such as `BankAccount`?",
    options: [
      "By marking all fields `public` so external code can edit `_balance` freely",
      "By bundling data and methods together, keeping backing fields `private`, and exposing controlled access through `public` properties (`get`/`set`) and validated methods (`Deposit`, `Withdraw`)",
      "By prohibiting constructors in classes",
      "By forcing every method to be `static`"
    ],
    correctIndex: 1,
    explanation: "Section 8.1.2, 8.2.2 & 8.3: Encapsulation hides internal representation (`private decimal _balance;`) and guards class invariants through properties and methods.",
    misconception: "Equating encapsulation merely with 'putting variables in a class' while leaving fields `public`!"
  },
  {
    id: "q-m8-3", module: 8, type: "mcq", difficulty: "beginner", topic: "Access Modifiers",
    prompt: "If you omit an access modifier on a field inside a C# class (e.g., `decimal _balance;`), what is its default visibility?",
    options: ["public", "protected", "private", "internal"],
    correctIndex: 2,
    explanation: "Table 8.1: `private` is the default visibility for class members; `internal` is the default for top-level types.",
    misconception: "Confusing top-level class default (`internal`) with class member default (`private`)."
  },
  {
    id: "q-m8-4", module: 8, type: "output", difficulty: "intermediate", topic: "Static vs Instance Members",
    prompt: "Trace the `BankAccount` constructor counter below. What account numbers are assigned to `a1` and `a2`?",
    code: `// Inside BankAccount:\n// private static int _next = 1000;\n// AccountNumber = "ACC" + (_next++);\n\nvar a1 = new BankAccount("Ada", 5000m);\nvar a2 = new BankAccount("Bola", 8000m);\nConsole.WriteLine($"{a1.AccountNumber}, {a2.AccountNumber}");`,
    options: [
      "ACC1000, ACC1000",
      "ACC1000, ACC1001",
      "ACC1001, ACC1001",
      "ACC0, ACC1"
    ],
    correctIndex: 1,
    explanation: "Table 8.2 & Section 8.3: Because `_next` is `static`, ONE shared copy belongs to the `BankAccount` class. `a1` reads `1000` and increments `_next` to `1001`; `a2` receives `ACC1001`.",
    misconception: "Thinking `_next` resets to `1000` for every new object (which would happen only if `_next` were an instance field)."
  },
  {
    id: "q-m8-5", module: 8, type: "numerical", difficulty: "intermediate", topic: "Compound Interest (Eq. 8.1)",
    prompt: "Using Equation 8.1 (`A = P(1 + r)^t` for yearly compounding `n = 1`), calculate the balance of `100000` naira after `2` years at `10%` (`0.10`) annual interest.",
    acceptedAnswers: ["121000", "121,000", "121000.00", "121,000.00"],
    displayAnswer: "121000",
    explanation: "A = 100,000 × (1.10)² = 100,000 × 1.21 = 121,000 naira.",
    misconception: "Computing simple interest (100,000 + 20,000 = 120,000) instead of compound interest (121,000)."
  },
  {
    id: "q-m8-6", module: 8, type: "tf", difficulty: "beginner", topic: "Composition (has-a)",
    prompt: "True or False: When a `Department` class holds a `private readonly List<Student> _students = new();`, that design models object collaboration through *composition* (`has-a`).",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 8.4.2 explains that holding references to other objects models a `has-a` composition relationship.",
    misconception: "Making `Department` inherit from `Student` (`Department : Student`), which violates `is-a`!"
  },
  {
    id: "q-m8-7", module: 8, type: "fill", difficulty: "beginner", topic: "Read-Only Auto-Property",
    prompt: "In `public int Level { get; ________ set; }`, which access modifier allows external code to read `Level` while restricting changes to methods inside the same class?",
    acceptedAnswers: ["private"],
    displayAnswer: "private",
    explanation: "Section 8.2.2 demonstrates `public int Level { get; private set; }` so only methods like `Promote()` inside `Student` can modify `Level`.",
    misconception: "Leaving `set;` public, allowing `s.Level = -900;` from outside."
  },
  {
    id: "q-m8-8", module: 8, type: "programming", difficulty: "intermediate", topic: "Encapsulated Course / Book Class",
    prompt: "Define encapsulation in relation to how C# supports it, then write a C# class `CourseMaterial` with `Code` (string), `Title` (string), and an encapsulated `Price` (`decimal`) property that throws `ArgumentException` if someone tries to assign a negative price.",
    starterCode: `using System;\n\n// 1. Definition of encapsulation in C#:\n// 2. CourseMaterial class:\n`,
    modelAnswer: `// Encapsulation bundles data and operations inside a class while hiding internal fields (using private) and controlling access through validated public properties and methods.

public class CourseMaterial
{
    private decimal _price;

    public string Code { get; set; }
    public string Title { get; set; }

    public decimal Price
    {
        get => _price;
        set
        {
            if (value < 0)
                throw new ArgumentException("Price cannot be negative.");
            _price = value;
        }
    }
}`,
    rubric: [
      "Defines encapsulation and states how private fields + properties/methods enforce it in C# (2 marks)",
      "Uses private decimal _price backing field (1 mark)",
      "Validates value < 0 in Price set accessor and throws ArgumentException (2 marks)"
    ],
    explanation: "Notice the implicit `value` keyword inside a C# property `set` accessor!"
  },

  // ======================= MODULE 9 (8 Questions) =======================
  {
    id: "q-m9-1", module: 9, type: "mcq", difficulty: "intermediate", topic: "Overloading vs Overriding",
    prompt: "Which table row from Section 9.2.2 accurately contrasts *Method Overloading* with *Method Overriding*?",
    options: [
      "Overloading uses `virtual`/`override` and binds at runtime; Overriding uses different parameters at compile time",
      "Overloading gives methods the same name with DIFFERENT parameter lists (compile-time binding, no special keyword); Overriding provides new behaviour for the SAME signature in a derived class using `virtual` and `override` (runtime binding)",
      "Overloading requires multiple inheritance; Overriding forbids `base`",
      "Both occur only inside `static` classes"
    ],
    correctIndex: 1,
    explanation: "Table 9.1 summarizes these four exact contrasts: parameters, compile-time vs runtime binding, `virtual`/`override` keywords, and single-class vs hierarchy scope.",
    misconception: "Forgetting `virtual` in the base class or writing `new` instead of `override` in the derived class."
  },
  {
    id: "q-m9-2", module: 9, type: "output", difficulty: "intermediate", topic: "Constructor Chaining & Dynamic Dispatch",
    prompt: "When `Person p = new Student(\"Felix\", 20, \"22/CSC/0045\"); Console.WriteLine(p.Describe());` executes (from Section 9.1–9.2), which constructor runs first, and which `Describe()` runs?",
    code: `Person p = new Student("Felix", 20, "22/CSC/0045");\nConsole.WriteLine(p.Describe());`,
    options: [
      "`Student` constructor runs first; `Person.Describe()` runs",
      "`Person` base constructor runs first, then `Student` constructor; at runtime `Student.Describe()` runs via dynamic dispatch",
      "Only `Student` constructor runs; `Person` constructor is skipped",
      "Compile error because a `Person` variable cannot hold a `Student`"
    ],
    correctIndex: 1,
    explanation: "Section 9.1.2 & 9.2.1: Objects construct from the base class upward (`Person` then `Student`), and calling a `virtual` method on a base reference invokes the actual derived object's `override` (`Student.Describe()`).",
    misconception: "Thinking the variable type (`Person`) decides which `virtual` method runs."
  },
  {
    id: "q-m9-3", module: 9, type: "mcq", difficulty: "intermediate", topic: "Abstract Class vs Interface",
    prompt: "Which scenario calls for an *interface* (`IPayable`) rather than an *abstract class*?",
    options: [
      "When you want to instantiate `new IPayable()` directly",
      "When unrelated classes (such as `Lecturer : Person` and `Contractor`) must share a common capability contract (`CalculatePay()`), or when a class already inherits from another base class",
      "When you need private instance fields shared across subclasses",
      "When you want to block inheritance completely"
    ],
    correctIndex: 1,
    explanation: "Table 9.2: A C# class can inherit only ONE base/abstract class (`is-a`), whereas it can implement MANY interfaces (`can-do`) across otherwise unrelated hierarchies.",
    misconception: "Trying to inherit from two abstract classes in C#."
  },
  {
    id: "q-m9-4", module: 9, type: "fill", difficulty: "beginner", topic: "Preventing Further Inheritance",
    prompt: "Marking a class declaration with the `________` modifier prevents any other class from inheriting from it.",
    acceptedAnswers: ["sealed"],
    displayAnswer: "sealed",
    explanation: "Section 9.1.1: `public sealed class FinalReport` stops further derivation (just like `System.String` is `sealed`).",
    misconception: "Using Java's `final` keyword instead of C#'s `sealed`."
  },
  {
    id: "q-m9-5", module: 9, type: "numerical", difficulty: "intermediate", topic: "Heron's Formula (Eq. 9.1)",
    prompt: "Using Heron's formula (Equation 9.1: `s = (a+b+c)/2`, `Area = √(s(s-a)(s-b)(s-c))`), calculate the area of a triangle with sides `6`, `8`, and `10`.",
    acceptedAnswers: ["24", "24.0", "24.00"],
    displayAnswer: "24",
    explanation: "s = (6 + 8 + 10) / 2 = 12. Area = √(12 × (12-6) × (12-8) × (12-10)) = √(12 × 6 × 4 × 2) = √576 = 24.",
    misconception: "Forgetting the square root at the end."
  },
  {
    id: "q-m9-6", module: 9, type: "tf", difficulty: "beginner", topic: "Safe Type Testing",
    prompt: "True or False: The `as` operator returns `null` when a reference conversion fails instead of throwing an `InvalidCastException`.",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 9.2.3 shows `Student s2 = people[2] as Student;` evaluates cleanly to `null` when `people[2]` is a `Staff` instance.",
    misconception: "Thinking `as` throws `InvalidCastException` like `(Student)people[2]`."
  },
  {
    id: "q-m9-7", module: 9, type: "mcq", difficulty: "intermediate", topic: "Liskov Substitution Principle",
    prompt: "What does the *Liskov Substitution Principle* (Liskov & Wing, 1994) require in object-oriented design?",
    options: [
      "Every class must implement at least three interfaces",
      "An object of a derived class must work properly wherever an object of its base class is expected",
      "Base classes must know all their derived classes in advance",
      "Prefer inheritance over composition even for has-a relations"
    ],
    correctIndex: 1,
    explanation: "Section 9.4.4 states: inherit only for true `is-a` relations, and ensure any derived object can substitute cleanly for its base type.",
    misconception: "Inheriting `Square : Rectangle` with mutable width/height setters that break caller expectations."
  },
  {
    id: "q-m9-8", module: 9, type: "programming", difficulty: "intermediate", topic: "Abstract Employee & Polymorphic Payroll",
    prompt: "Write an abstract class `Employee` with `Name` (string) and an abstract method `decimal CalculatePay()`, then write two derived classes—`SalariedStaff` (fixed monthly salary) and `HourlyLecturer` (hourly rate × hours)—that override `CalculatePay()`.",
    starterCode: `public abstract class Employee\n{\n    // Complete Employee, SalariedStaff, and HourlyLecturer:\n}\n`,
    modelAnswer: `public abstract class Employee
{
    public string Name { get; set; }
    protected Employee(string name) => Name = name;
    public abstract decimal CalculatePay();
}

public class SalariedStaff : Employee
{
    public decimal MonthlySalary { get; set; }
    public SalariedStaff(string name, decimal salary) : base(name) => MonthlySalary = salary;
    public override decimal CalculatePay() => MonthlySalary;
}

public class HourlyLecturer : Employee
{
    public decimal Rate { get; set; }
    public int Hours { get; set; }
    public HourlyLecturer(string name, decimal rate, int hours) : base(name) { Rate = rate; Hours = hours; }
    public override decimal CalculatePay() => Rate * Hours;
}`,
    rubric: [
      "Declares abstract class Employee with abstract decimal CalculatePay() (no method body) (2 marks)",
      "Chains : base(name) in derived constructors (1 mark)",
      "Correctly uses override decimal CalculatePay() in both derived classes using decimal for money (2 marks)"
    ],
    explanation: "Abstract methods have NO curly-brace body in `Employee`, and both concrete subclasses MUST supply `override`."
  },

  // ======================= MODULE 10 (8 Questions) =======================
  {
    id: "q-m10-1", module: 10, type: "mcq", difficulty: "beginner", topic: "Generic Collections Selection",
    prompt: "Match the three `.NET` generic collections to their exact behaviours: (1) dynamic indexed list, (2) fast O(1) key-value lookup, (3) First-In, First-Out waiting line.",
    options: [
      "1: `Stack<T>`, 2: `List<T>`, 3: `HashSet<T>`",
      "1: `List<T>`, 2: `Dictionary<TKey, TValue>`, 3: `Queue<T>`",
      "1: `Queue<T>`, 2: `Stack<T>`, 3: `Dictionary<TKey, TValue>`",
      "1: `int[]`, 2: `ArrayList`, 3: `Stack<T>`"
    ],
    correctIndex: 1,
    explanation: "Table 10.1: `List<T>` = dynamic indexed sequence; `Dictionary<K,V>` = unique hashed key lookup; `Queue<T>` = FIFO (`Enqueue`/`Dequeue`); `Stack<T>` = LIFO (`Push`/`Pop`).",
    misconception: "Confusing FIFO (`Queue<T>`) with LIFO (`Stack<T>`)."
  },
  {
    id: "q-m10-2", module: 10, type: "output", difficulty: "intermediate", topic: "LINQ Deferred Execution",
    prompt: "Trace this deferred execution snippet carefully. What number is printed?",
    code: `var scores = new List<int> { 45, 72, 68 };\nvar distinctions = scores.Where(s => s >= 70);\nscores.Add(85);\nscores.Add(91);\nConsole.WriteLine(distinctions.Count());`,
    options: [
      "1",
      "3",
      "5",
      "0"
    ],
    correctIndex: 1,
    explanation: "Section 10.3.6: `Where` uses deferred execution—it does NOT run when defined! By the time `distinctions.Count()` enumerates `scores`, `scores` holds `{ 45, 72, 68, 85, 91 }`, of which THREE values (`72, 85, 91`) satisfy `>= 70`.",
    misconception: "Assuming `distinctions` captured `[72]` on line 2 (which only happens if `.ToList()` was called on line 2)."
  },
  {
    id: "q-m10-3", module: 10, type: "mcq", difficulty: "intermediate", topic: "Benefits of Generics",
    prompt: "What are the main advantages of C# Generics (such as `List<int>` or `Swap<T>`) over older non-generic `object`-based collections?",
    options: [
      "Generics disable compile-time type checking",
      "Compile-time type safety, reusable type-parameterized code, no runtime casts, and no boxing overhead for value types",
      "Generics automatically save collections to SQLite",
      "Generics allow mixing strings and integers in `List<int>`"
    ],
    correctIndex: 1,
    explanation: "Section 10.2.1 highlights compile-time type safety, elimination of casts, and avoidance of value-type boxing.",
    misconception: "Thinking `<T>` resolves dynamically at runtime like `dynamic`—generics are strictly verified at compile time!"
  },
  {
    id: "q-m10-4", module: 10, type: "mcq", difficulty: "intermediate", topic: "LINQ Operators",
    prompt: "In a LINQ method chain `students.Where(s => s.Level == 300).OrderBy(s => s.Name).Select(s => s.Name)`, what is the specific role of `.Select(...)`?",
    options: [
      "Filtering rows by boolean condition",
      "Transforming / projecting each matching `Student` object into just its `Name` string",
      "Grouping records into buckets",
      "Deleting non-300-level students from the original list"
    ],
    correctIndex: 1,
    explanation: "Table 10.2: `Where` filters, `OrderBy` sorts, and `Select` projects/transforms each element without mutating the source list.",
    misconception: "Thinking LINQ mutates the original `students` list in place."
  },
  {
    id: "q-m10-5", module: 10, type: "fill", difficulty: "beginner", topic: "Dictionary Safe Lookup",
    prompt: "To look up a key in a `Dictionary<string, double>` safely without throwing `KeyNotFoundException` if the key is absent, call `cgpa.________(\"22/CSC/0051\", out double val)`.",
    acceptedAnswers: ["TryGetValue", "trygetvalue"],
    displayAnswer: "TryGetValue",
    explanation: "Section 10.1.2: `TryGetValue` mirrors `TryParse`—returning `true`/`false` and populating the `out` variable safely.",
    misconception: "Indexing `cgpa[\"missing\"]` directly without checking, which throws `KeyNotFoundException`."
  },
  {
    id: "q-m10-6", module: 10, type: "tf", difficulty: "beginner", topic: "Query Syntax vs Method Syntax",
    prompt: "True or False: The C# compiler translates LINQ query syntax (`from s in students where ... select ...`) into equivalent LINQ method calls (`Where`, `Select`), so both produce identical results.",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 10.3.4 explains that query syntax is syntactic sugar lowered by Roslyn into standard LINQ extension method calls.",
    misconception: "Believing query syntax only works for SQL databases."
  },
  {
    id: "q-m10-7", module: 10, type: "numerical", difficulty: "beginner", topic: "Dictionary Credit Unit Sum",
    prompt: "Given `var units = new Dictionary<string, int> { [\"CSC 307\"] = 2, [\"CSC 301\"] = 3, [\"SEN 303\"] = 3, [\"CSC 305\"] = 2, [\"GST 311\"] = 2 };`, what integer does `units.Values.Sum()` return?",
    acceptedAnswers: ["12"],
    displayAnswer: "12",
    explanation: "`2 + 3 + 3 + 2 + 2 = 12`.",
    misconception: "Confusing `.Count` (5 courses) with `.Values.Sum()` (12 total credit units)."
  },
  {
    id: "q-m10-8", module: 10, type: "programming", difficulty: "intermediate", topic: "Dictionary Course Units Program",
    prompt: "Write a complete C# program that stores five university course codes with their credit units inside a `Dictionary<string, int>`, prints each course and its unit load, and prints the total credit units.",
    starterCode: `using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\n// Store 5 courses in Dictionary<string, int> and print total units:\n`,
    modelAnswer: `using System;
using System.Collections.Generic;
using System.Linq;

var courses = new Dictionary<string, int>
{
    ["CSC 307"] = 2,
    ["CSC 301"] = 3,
    ["SEN 201"] = 2,
    ["CSC 309"] = 2,
    ["CYB 201"] = 2
};

foreach (var item in courses)
{
    Console.WriteLine($"{item.Key}: {item.Value} units");
}

int totalUnits = courses.Values.Sum();
Console.WriteLine($"Total Credit Units: {totalUnits}");`,
    rubric: [
      "Declares and populates Dictionary<string, int> with 5 valid key-value pairs (2.5 marks)",
      "Computes sum accurately via Values.Sum() or foreach accumulation and prints total (2.5 marks)"
    ],
    explanation: "Both `courses.Values.Sum()` (with `System.Linq`) and accumulating `total += item.Value` inside `foreach` earn full credit."
  },

  // ======================= MODULE 11 (8 Questions) =======================
  {
    id: "q-m11-1", module: 11, type: "mcq", difficulty: "beginner", topic: "Thread vs Process",
    prompt: "Which statement accurately defines a *thread* and gives two valid differences between a thread and a *process*?",
    options: [
      "A thread is a compiled `.exe`; threads have separate isolated memory and cost more to create than processes",
      "A thread is a path of execution inside a process; threads within one process share its memory space (whereas processes have isolated memory), and creating/switching a thread costs less than creating a process",
      "Threads only run on single-core CPUs; processes require 8 cores",
      "Processes share local variables automatically; threads cannot share heap objects"
    ],
    correctIndex: 1,
    explanation: "Section 11.1.1 & SAQ 1: A process is an executing program with isolated memory; a thread is an execution path inside a process sharing that process's memory and costing less overhead.",
    misconception: "Reversing memory isolation between processes and threads."
  },
  {
    id: "q-m11-2", module: 11, type: "mcq", difficulty: "intermediate", topic: "Concurrency vs Parallelism",
    prompt: "How does *concurrency* differ from *parallelism*?",
    options: [
      "Concurrency means multiple tasks make progress over overlapping time periods (even by time-slicing on one core); parallelism means multiple tasks execute at the exact same instant on multiple CPU cores",
      "Concurrency requires multiple machines; parallelism runs on one thread",
      "They are identical terms",
      "Parallelism uses `async/await` only; concurrency uses `SQL`"
    ],
    correctIndex: 0,
    explanation: "Section 11.1.2 & SAQ 2 define concurrency (overlapping progress) versus parallelism (simultaneous multi-core execution).",
    misconception: "Assuming concurrency is impossible on a single-core processor."
  },
  {
    id: "q-m11-3", module: 11, type: "mcq", difficulty: "intermediate", topic: "Race Conditions on counter++",
    prompt: "Why does `Parallel.For(0, 100000, i => counter++);` frequently print a result smaller than `100000`?",
    options: [
      "`Parallel.For` stops early at 50,000 by design",
      "`counter++` is NOT atomic—it reads, adds 1, and writes back in three separate steps, so multiple threads interleave and overwrite each other's increments (a race condition)",
      "`int` overflows at 65,535",
      "Garbage collection deletes `counter` mid-loop"
    ],
    correctIndex: 1,
    explanation: "Section 11.4.1: Unsynchronized read-modify-write on shared state causes lost updates due to thread interleaving.",
    misconception: "Thinking a single C# token like `counter++` compiles to an atomic thread-safe CPU instruction."
  },
  {
    id: "q-m11-4", module: 11, type: "numerical", difficulty: "intermediate", topic: "Amdahl's Law (Eq. 11.1)",
    prompt: "Using Amdahl's Law `S = 1 / ((1 - p) + p / n)`, compute the speed-up `S` when `p = 0.9` (90% parallelizable) on `n = 8` cores, rounded to two decimal places.",
    acceptedAnswers: ["4.71"],
    displayAnswer: "4.71",
    explanation: "Section 11.4.4 SAQ 5: S = 1 / (0.1 + 0.9 / 8) = 1 / (0.1 + 0.1125) = 1 / 0.2125 = 4.70588... -> `4.71`.",
    misconception: "Dividing `8 * 0.9 = 7.20` and forgetting the serial bottleneck `(1 - p) = 0.1`!"
  },
  {
    id: "q-m11-5", module: 11, type: "mcq", difficulty: "intermediate", topic: "async / await & Responsive UIs",
    prompt: "What happens when execution reaches `await Task.Delay(2000);` (or an awaited database/network call) inside an `async` method?",
    options: [
      "The entire application and UI window freeze completely for 2 seconds",
      "The method yields its thread back to the caller (keeping a Windows Forms UI responsive) and resumes seamlessly once the awaited Task finishes",
      "It terminates the process",
      "It creates 2,000 new OS threads"
    ],
    correctIndex: 1,
    explanation: "Section 11.3.2 & 12.2.5: `await` yields the thread without blocking, keeping the UI message loop responsive.",
    misconception: "Confusing non-blocking `await Task.Delay(2000)` with thread-blocking `Thread.Sleep(2000)`!"
  },
  {
    id: "q-m11-6", module: 11, type: "fill", difficulty: "beginner", topic: "Waiting for Thread Completion",
    prompt: "Calling `t1.________();` blocks the calling thread until thread `t1` finishes executing.",
    acceptedAnswers: ["Join", "join"],
    displayAnswer: "Join",
    explanation: "Section 11.2.1: `Start()` begins thread execution; `Join()` waits for that thread to finish.",
    misconception: "Confusing `Thread.Sleep()` with `t1.Join()`."
  },
  {
    id: "q-m11-7", module: 11, type: "tf", difficulty: "intermediate", topic: "Deadlock Prevention",
    prompt: "True or False: A deadlock occurs when two threads each hold a lock the other thread is waiting to acquire; acquiring multiple locks in a consistent fixed order helps prevent deadlocks.",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 11.4.3 explains circular lock waiting and how consistent lock ordering and brief critical sections avoid deadlocks.",
    misconception: "Thinking adding more locks resolves a deadlock."
  },
  {
    id: "q-m11-8", module: 11, type: "programming", difficulty: "intermediate", topic: "Thread-Safe Parallel Counter with lock",
    prompt: "Explain what a race condition is, and write C# code showing how `counter++` executed across `100,000` iterations of `Parallel.For` is made completely thread-safe using a `lock` statement.",
    starterCode: `using System;\nusing System.Threading.Tasks;\n\n// 1. Explain race condition:\n// 2. Thread-safe Parallel.For with lock:\n`,
    modelAnswer: `// A race condition occurs when two or more threads access and modify shared data concurrently without synchronization, causing the final result to depend on unpredictable thread timing (e.g., counter++ interleaving read, add, and write steps).

int counter = 0;
object gate = new object();

Parallel.For(0, 100000, i =>
{
    lock (gate)
    {
        counter++;
    }
});

Console.WriteLine(counter); // Always prints 100000`,
    rubric: [
      "Clearly explains race condition and why counter++ is non-atomic (2 marks)",
      "Declares a dedicated reference-type lock object (object gate = new object()) (1 mark)",
      "Wraps counter++ inside lock (gate) { ... } inside Parallel.For(0, 100000, ...) (2 marks)"
    ],
    explanation: "Never lock on a value type (`lock(counter)` won't compile!) or on `this`/strings—always lock on a dedicated `object` instance."
  },

  // ======================= MODULE 12 (8 Questions) =======================
  {
    id: "q-m12-1", module: 12, type: "mcq", difficulty: "intermediate", topic: "Delegates vs Events",
    prompt: "How does a *delegate* differ from an *event* in event-driven C# programming, and what do objects do with events?",
    options: [
      "A delegate is a SQL table; an event is a Windows Form",
      "A delegate is a type-safe reference to a method, whereas an event is a delegate-based notification; a publisher object raises/publishes an event and subscriber objects subscribe to it (`+=`) with event handler methods",
      "Events can only exist in console programs without delegates",
      "Delegates forbid parameters"
    ],
    correctIndex: 1,
    explanation: "Section 12.1.2 defines a delegate as a type-safe method reference and an event as a delegate-based notification published by an object so subscribers can react via handlers.",
    misconception: "Exposing raw public delegate fields (which outsiders could overwrite with `=` or invoke arbitrarily) instead of `event`."
  },
  {
    id: "q-m12-2", module: 12, type: "mcq", difficulty: "intermediate", topic: "Preventing SQL Injection",
    prompt: "Why is `\"SELECT * FROM Students WHERE MatricNo = '\" + txtMatric.Text + \"'\"` dangerous, and how does ADO.NET prevent the vulnerability?",
    options: [
      "It runs too slowly; use `StringBuilder` to concatenate SQL faster",
      "It is vulnerable to SQL Injection where user input alters SQL query logic; prevent it with parameterized commands (`WHERE MatricNo = @matric` and `cmd.Parameters.AddWithValue(\"@matric\", txtMatric.Text)`)",
      "SQLite does not support `WHERE` clauses",
      "Calling `.ToUpper()` prevents all SQL injection"
    ],
    correctIndex: 1,
    explanation: "Section 12.3.3: Parameterized commands send SQL structure and parameter values separately so the database treats user input strictly as data, never executable SQL.",
    misconception: "Thinking `.Trim()` or string replacement makes concatenated SQL safe."
  },
  {
    id: "q-m12-3", module: 12, type: "mcq", difficulty: "intermediate", topic: "Connected vs Disconnected ADO.NET",
    prompt: "Which classes belong to the *Connected* model versus the *Disconnected* model in ADO.NET?",
    options: [
      "Connected: `DataSet` and `DataGridView`; Disconnected: `SqliteDataReader`",
      "Connected: `Connection`, `Command`, and forward-only `DataReader` (connection stays open); Disconnected: `DataAdapter` loading rows into in-memory `DataTable` / `DataSet` (works after connection closes)",
      "Connected: `List<T>`; Disconnected: `int[]`",
      "Both models keep the database locked permanently"
    ],
    correctIndex: 1,
    explanation: "Section 12.3.1 & SAQ 5 contrast streaming via `DataReader` while connected against caching rows in `DataTable`/`DataSet` for disconnected access.",
    misconception: "Confusing `DataReader` (connected stream) with `DataTable` (in-memory table)."
  },
  {
    id: "q-m12-4", module: 12, type: "debug", difficulty: "beginner", topic: "Temperature Converter Integer Division Trap",
    prompt: "In a Windows Forms Celsius-to-Fahrenheit converter, why does `double f = 9 / 5 * c + 32;` give `69.0 F` instead of `98.6 F` when `c = 37`?",
    code: `double c = 37;\ndouble f = 9 / 5 * c + 32; // Prints 69.0 instead of 98.6!`,
    options: [
      "`32` should be subtracted",
      "`9 / 5` divides two integer literals and truncates to `1` (`1 * 37 + 32 = 69`)! Write `9.0 / 5.0 * c + 32`",
      "`double.TryParse` rounded `37` to `20`",
      "`+` runs before `*` in C#"
    ],
    correctIndex: 1,
    explanation: "Section 12.2.4 explicitly warns about `9 / 5` equalling `1`—write `9.0 / 5.0` (`1.8`)!",
    misconception: "Overlooking integer literal division at the start of a floating-point formula."
  },
  {
    id: "q-m12-5", module: 12, type: "mcq", difficulty: "beginner", topic: "SqliteCommand Execution Methods",
    prompt: "Which `SqliteCommand` method executes an `INSERT`, `UPDATE`, or `DELETE` statement and returns the number of rows affected?",
    options: [
      "ExecuteReader()",
      "ExecuteNonQuery()",
      "ExecuteScalar()",
      "FillTable()"
    ],
    correctIndex: 1,
    explanation: "Section 12.3.4: `ExecuteNonQuery()` runs DML/DDL changes and returns affected row count; `ExecuteReader()` returns rows; `ExecuteScalar()` returns one single value (such as `COUNT(*)`).",
    misconception: "Calling `ExecuteReader()` for `DELETE` or `INSERT`."
  },
  {
    id: "q-m12-6", module: 12, type: "fill", difficulty: "beginner", topic: "Windows Forms Control Prefixes",
    prompt: "According to Table 12.1, the standard naming prefix for a `DataGridView` control (such as `________Students`) is three letters:",
    acceptedAnswers: ["dgv"],
    displayAnswer: "dgv",
    explanation: "Table 12.1: `lbl` = Label, `txt` = TextBox, `btn` = Button, `cmb` = ComboBox, `dgv` = DataGridView.",
    misconception: "Leaving designer default names like `dataGridView1` and `button1`."
  },
  {
    id: "q-m12-7", module: 12, type: "tf", difficulty: "beginner", topic: "Separation of Concerns (Repository Pattern)",
    prompt: "True or False: Isolating SQLite queries inside `StudentRepository` rather than writing SQL directly inside `Form1` click handlers applies Section 2's modularity and low-coupling principles.",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True! Section 12.4 highlights that if the university later migrates from SQLite to SQL Server, only `StudentRepository` changes while `Form1` stays untouched.",
    misconception: "Putting `SqliteConnection` strings directly inside every button click handler."
  },
  {
    id: "q-m12-8", module: 12, type: "programming", difficulty: "advanced", topic: "Windows Forms Validated Addition & Parameterized Insert",
    prompt: "Write (a) a Windows Forms button Click handler `btnAdd_Click` that safely parses two numbers from `txtA` and `txtB` with `double.TryParse` and displays their sum in `lblSum` (or shows a `MessageBox` on invalid input), and (b) a parameterized `SqliteCommand` snippet inserting `@m`, `@n`, `@d` into `Students`.",
    starterCode: `private void btnAdd_Click(object sender, EventArgs e)\n{\n    // Part (a): Validated addition\n}\n\n// Part (b): Parameterized SQLite INSERT snippet:\n`,
    modelAnswer: `private void btnAdd_Click(object sender, EventArgs e)
{
    if (double.TryParse(txtA.Text, out double a) && double.TryParse(txtB.Text, out double b))
    {
        lblSum.Text = $"Sum: {a + b:F2}";
    }
    else
    {
        MessageBox.Show("Please enter valid numeric values.", "Input Error");
    }
}

// Part (b): Parameterized SQLite INSERT
using var con = new SqliteConnection("Data Source=school.db");
con.Open();
using var cmd = con.CreateCommand();
cmd.CommandText = "INSERT INTO Students (MatricNo, FullName, Department) VALUES (@m, @n, @d)";
cmd.Parameters.AddWithValue("@m", txtMatric.Text.Trim().ToUpper());
cmd.Parameters.AddWithValue("@n", txtName.Text.Trim());
cmd.Parameters.AddWithValue("@d", cmbDept.Text);
cmd.ExecuteNonQuery();`,
    rubric: [
      "Validates both TextBox inputs using double.TryParse and updates lblSum.Text or shows MessageBox (2.5 marks)",
      "Uses using var SqliteConnection + parameterized @m, @n, @d placeholders + ExecuteNonQuery() (2.5 marks)"
    ],
    explanation: "Notice how `double.TryParse` prevents `FormatException` crashes on invalid GUI text, and `@m, @n, @d` prevents SQL injection."
  }
];
