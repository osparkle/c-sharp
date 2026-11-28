/**
 * BUI-CSC 307: Programming with C#
 * Complete Course Content - Part 1 (Modules 1 to 6)
 * Authoritative Source: Lecture Notes by Simeon A. Adedokun
 * Department of Software Engineering, College of Computing Studies, Bowen University, Iwo, Nigeria
 */

window.CSC307_MODULES_PART1 = [
  // =========================================================================
  // MODULE 1: INTRODUCTION TO C# AND THE .NET PLATFORM
  // =========================================================================
  {
    id: 1,
    code: "MODULE 1",
    sectionTitle: "Section 1: Introduction to C# and the .NET Platform",
    shortTitle: "Intro to C# & .NET",
    icon: "bi-cpu",
    estimatedMinutes: 55,
    prerequisiteNote: "Builds directly on BUI-CSC 104 (Fundamentals of C++). You already know variables, loops, functions, and basic objects—now let us examine how C# and the managed .NET runtime elevate your productivity and safety.",
    lecturerIntro: "Welcome to BUI-CSC 307: Programming with C#. I am Simeon A. Adedokun, and I am delighted to guide you through this course. Having completed BUI-CSC 104 in C++, you will find C# syntax reassuringly familiar, yet its execution model under the .NET platform is fundamentally safer and more productive. In this opening module, I want you to read with Visual Studio open: type every example, modify it, deliberately break it to read the compiler's diagnostic message, and repair it. Reading code without running it teaches very little.",
    learningOutcomes: [
      "Describe the origin, main features, and common uses of C#.",
      "Explain the roles of the Common Language Runtime (CLR), Intermediate Language (IL), and the Base Class Library (BCL).",
      "Set up a C# development environment and create a console project.",
      "Write, compile, and run a simple C# program with console input and output.",
      "Classify programming errors and interpret basic compiler messages."
    ],
    connectionToPrior: "In BUI-CSC 104, your C++ compiler translated source code straight into native machine instructions for one processor, and you managed heap memory manually using new and delete. Here in Section 1, we transition to managed code: compilation produces Intermediate Language (IL), and the Common Language Runtime (CLR) handles Just-In-Time native translation and automatic garbage collection.",
    diagramId: "dotnet-pipeline",
    diagramTitle: "Figure 1.1: Compilation and Execution Pipeline of a C# Program",
    diagramCaption: "Roslyn compiles C# (.cs) source files into an Assembly (.dll or .exe) holding IL and metadata. At runtime, the CLR loads the assembly and its JIT compiler converts IL to native machine code for the host CPU.",
    lessons: [
      {
        id: "m1-l1",
        code: "1.1",
        title: "1.1 The C# Language",
        lecturerNote: "Before we write a single line of code, let me explain where C# came from, why Anders Hejlsberg and his team designed it, and how it compares directly with the C++ language you studied in 100/200 level.",
        beginnerExtra: "Think of C# ('C-sharp') as a modern member of the C family that keeps the expressive curly-brace syntax of C++ while removing error-prone headaches like header files and manual memory deletion.",
        advancedExtra: "Analytical note: C# is standardized under ECMA-334 and ISO/IEC 23270. Modern C# (C# 12+ on current LTS .NET) unifies object-oriented, functional (lambdas, LINQ, pattern matching, immutable records), and asynchronous paradigms under a strictly type-safe verifier.",
        blocks: [
          {
            heading: "1.1.1 Origin and Design Goals",
            body: "Microsoft released C# in 2000 as part of the .NET initiative. Anders Hejlsberg led the design team (Hejlsberg et al., 2010). The language is standardized by ECMA International and the International Organization for Standardization (ISO). Its designers aimed for a language that is simple, type-safe, object-oriented, and productive. Each new version adds features such as generics, LINQ, async programming, pattern matching, and records. Throughout this course, we use C# 12 syntax or later on a current Long-Term Support (LTS) release of .NET."
          },
          {
            heading: "1.1.2 Typical Applications of C#",
            body: "C# is an industry workhorse used across seven major domains:",
            bullets: [
              "Desktop applications built with Windows Forms (which we build in Module 12) and Windows Presentation Foundation (WPF).",
              "Web applications and RESTful APIs built with ASP.NET Core.",
              "Mobile and cross-platform applications built with .NET MAUI.",
              "2D and 3D video games built with the Unity game engine.",
              "Virtual Reality (VR) platforms and interactive simulations.",
              "Relational and enterprise database applications.",
              "Cloud and enterprise services, such as university portals, payment back-ends, and inventory management systems."
            ]
          }
        ],
        tables: [
          {
            caption: "Table 1.1: Selected Differences Between C++ and C#",
            headers: ["Feature", "C++", "C#"],
            rows: [
              ["Compilation target", "Native machine code", "IL code, then native code at runtime through the CLR"],
              ["Memory management", "Manual (new and delete) or smart pointers", "Automatic garbage collection"],
              ["Pointers", "Used everywhere", "Rare. Allowed only inside unsafe code"],
              ["Inheritance", "Multiple inheritance", "Single class inheritance plus many interfaces"],
              ["Program structure", "Free functions allowed", "All code lives inside types such as classes"],
              ["Header files", "Required", "Not used. Namespaces and assemblies replace them"]
            ]
          }
        ],
        checkpoint: {
          question: "According to Table 1.1, how does C# handle class inheritance and header files compared with C++?",
          options: [
            "C# supports multiple class inheritance and requires .h header files",
            "C# allows single class inheritance plus many interfaces, and replaces header files with namespaces and assemblies",
            "C# forbids interfaces and requires manual delete statements",
            "C# compiles straight to processor machine code without metadata"
          ],
          correctIndex: 1,
          explanation: "Excellent! Unlike C++, C# restricts classes to a single base class (avoiding the diamond inheritance ambiguity) while allowing implementation of any number of interfaces. Header files do not exist in C#; namespaces and compiled assemblies carry metadata directly."
        }
      },
      {
        id: "m1-l2",
        code: "1.2",
        title: "1.2 The .NET Platform",
        lecturerNote: "Pay close attention to the execution pipeline in this subsection. Students frequently confuse what the C# compiler outputs with what the processor actually runs. Let us trace every stage from your .cs file to CPU execution.",
        beginnerExtra: "Imagine IL (Intermediate Language) as an international academic transcript format: whether a student studied in C#, F#, or Visual Basic, their code translates into the same universal IL format, which the CLR then translates for the specific computer running it.",
        advancedExtra: "Under modern .NET (CoreCLR / RyuJIT), tiered compilation initially JIT-compiles methods quickly for fast startup and later re-optimizes hot methods at runtime using profile-guided insights.",
        blocks: [
          {
            heading: "1.2.1 Main Components of .NET",
            bullets: [
              "Common Language Runtime (CLR): The execution engine of .NET. It loads assemblies, compiles IL to native machine code, manages memory through garbage collection, and enforces type safety.",
              "Base Class Library (BCL): A large set of ready-made, tested types for collections, file I/O, text manipulation, networking, cryptography, and more.",
              ".NET SDK: The Software Development Kit containing the Roslyn compiler, command-line tools (dotnet), and project templates."
            ]
          },
          {
            heading: "1.2.2 From Source Code to a Running Program",
            body: "The C# compiler (Roslyn) translates source files (.cs) into an assembly. An assembly is a .dll or .exe file holding Intermediate Language (IL) code and type metadata. At runtime, the CLR uses a Just-In-Time (JIT) compiler to turn IL into native machine code for the current processor (Richter, 2012). Because every .NET language compiles to IL, a C# class can seamlessly call code written in F# or Visual Basic—a property called language interoperability."
          },
          {
            heading: "1.2.3 .NET Framework vs Modern .NET",
            body: "The older .NET Framework (versions 1.0–4.8) runs on Windows only and now receives only maintenance updates. Modern .NET (version 5 onward, such as .NET 8 LTS) is open source, fast, and cross-platform across Windows, Linux, and macOS. All new projects should target modern .NET. Windows Forms still runs on modern .NET for Windows, which serves Module 12 of this course."
          }
        ],
        checkpoint: {
          question: "What does the C# compiler (Roslyn) produce, and which component turns that output into native CPU instructions at runtime?",
          options: [
            "Roslyn produces native x64 machine code directly; the BCL executes it",
            "Roslyn produces an assembly (.dll/.exe) holding IL and metadata; the CLR's JIT compiler converts IL to native machine code at runtime",
            "Roslyn produces C++ header files; Visual Studio interprets them line by line",
            "Roslyn produces raw SQL scripts; ADO.NET compiles them"
          ],
          correctIndex: 1,
          explanation: "Spot on! Source files (.cs) compile into an assembly (.dll or .exe) containing Intermediate Language (IL) and metadata. When the program starts, the CLR loads the assembly and the JIT (Just-In-Time) compiler translates IL into native machine code."
        }
      },
      {
        id: "m1-l3",
        code: "1.3 & 1.4",
        title: "1.3 Environment Setup & 1.4 Your First C# Program",
        lecturerNote: "Let us set up our tools and examine both modern top-level statements and the classic C# program anatomy. Observe every token—using directive, namespace, class, Main method, curly braces, and string interpolation ($).",
        beginnerExtra: "Notice that C# is strictly case-sensitive: Console.WriteLine works, whereas console.writeline will fail to compile. Also notice the $ symbol before a quoted string—it lets you place variable names right inside {curly braces}!",
        advancedExtra: "When you use C# 12 top-level statements, the compiler synthesizes a Program class with an entry-point method (<Main>$). Remember that even with top-level syntax, C#'s rule holds: all executable code ultimately resides inside a type.",
        blocks: [
          {
            heading: "1.3.1 Development Tools & CLI Setup",
            body: "Three main toolchains exist: (1) Visual Studio Community—a free, full-featured IDE for Windows with a GUI designer and powerful debugger (assumed in this course); (2) Visual Studio Code with the C# Dev Kit (cross-platform); and (3) the dotnet command-line interface with any text editor. In Visual Studio Installer, select the '.NET desktop development' workload (and 'Data storage and processing' if disk space allows), then create a Console App named HelloNigeria. On the command line, three commands accomplish the same task: dotnet new console -n HelloNigeria, cd HelloNigeria, and dotnet run. When working without a local installation, you can also test console snippets in OneCompiler, Programiz, myCompiler, or OnlineGDB."
          },
          {
            heading: "1.4.1 & 1.4.2 Anatomy of a C# Program",
            bullets: [
              "using directive: Imports a namespace (e.g., using System;) so you can refer to classes like Console without typing their full path.",
              "namespace: Groups related types and prevents naming clashes across libraries.",
              "Curly braces { }: Mark the beginning and end of every code block.",
              "class: Container for data and methods. Every line of executable code in C# lives inside a class (named Program in the classic template).",
              "Main method: static void Main(string[] args)—the entry point where execution begins.",
              "Statements & Comments: Each statement ends with a semicolon (;). Use // for single-line comments and /* ... */ for multi-line comments. Remember: C# is case-sensitive ('MyName' and 'myname' are distinct)."
            ]
          },
          {
            heading: "1.4.3 Console Input, Output & String Interpolation",
            body: "Console.WriteLine prints text followed by a newline; Console.Write stays on the same line; Console.ReadLine reads a line of text from the keyboard. Prefixing a string literal with $ enables string interpolation, evaluating expressions inside { }."
          }
        ],
        codeDemos: [
          {
            id: "m1-demo-1",
            title: "Classic HelloNigeria Structure vs Interactive Console I/O",
            code: `using System;

namespace HelloNigeria
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello, Nigeria!");

            Console.Write("Enter your name: ");
            string name = Console.ReadLine();
            Console.Write("Enter your department: ");
            string dept = Console.ReadLine();
            Console.WriteLine($"Welcome, {name}, to the Department of {dept}.");
        }
    }
}`,
            sampleInput: "Felix\nSoftware Engineering",
            expectedOutput: `Hello, Nigeria!
Enter your name: Felix
Enter your department: Software Engineering
Welcome, Felix, to the Department of Software Engineering.`,
            lineExplanations: [
              "Line 1: Imports the System namespace so Console is directly accessible.",
              "Line 3: Declares the HelloNigeria namespace container.",
              "Line 5: Declares the Program class (internal visibility within this assembly).",
              "Line 7: Entry point Main method where program execution begins.",
              "Line 9: Prints 'Hello, Nigeria!' followed by a line break.",
              "Lines 11–14: Prompts without line breaks (Console.Write) and captures keyboard text (Console.ReadLine).",
              "Line 15: Uses $ string interpolation to embed {name} and {dept} cleanly into the welcome message."
            ],
            traceSteps: [
              { line: 7, state: "args = []", note: "CLR enters Program.Main." },
              { line: 9, state: "Console -> 'Hello, Nigeria!'", note: "Writes greeting line." },
              { line: 12, state: "name = \"Felix\"", note: "Reads first input line from user." },
              { line: 14, state: "dept = \"Software Engineering\"", note: "Reads second input line from user." },
              { line: 15, state: "Console -> 'Welcome, Felix, to the Department of Software Engineering.'", note: "Evaluates interpolated placeholders and prints result." }
            ]
          }
        ],
        checkpoint: {
          question: "What is the role of the leading dollar sign ($) in Console.WriteLine($\"Welcome, {name}\");?",
          options: [
            "It converts the string into Nigerian Naira currency format automatically",
            "It marks string interpolation, telling the compiler to evaluate placeholders inside { } and replace them with their values",
            "It declares a global static variable",
            "It suppresses compile-time syntax errors"
          ],
          correctIndex: 1,
          explanation: "Correct! The $ prefix enables C# string interpolation so expressions inside curly braces like {name} are evaluated and inserted into the resulting string."
        }
      },
      {
        id: "m1-l4",
        code: "1.5",
        title: "1.5 Programming Errors & Reading Compiler Messages",
        lecturerNote: "Every programmer—student or senior engineer—encounters errors daily. What separates a disciplined software engineer is knowing how to classify an error and reading the FIRST compiler diagnostic first.",
        beginnerExtra: "One missing curly brace or semicolon on line 8 can confuse the compiler on lines 9, 10, and 11! Always scroll to the very top of the Error List, fix the earliest error first, and rebuild.",
        advancedExtra: "Notice the diagnostic code format: CS1002 means '; expected', CS0103 means 'The name does not exist in the current context', and CS0165 means 'Use of unassigned local variable'. Learning common CS codes speeds up debugging.",
        blocks: [
          {
            heading: "1.5.1 Three Categories of Programming Errors",
            body: "Errors in software fall into three distinct categories based on when and how they surface. Study Table 1.2 carefully."
          },
          {
            heading: "1.5.2 Reading Compiler Messages Effectively",
            body: "Always read the first error first, because a single missing semicolon or brace often triggers cascading errors further down. A compiler diagnostic such as Program.cs(1,28): error CS1002: ; expected gives you four vital clues: the file name (Program.cs), the line and column number (line 1, column 28), the error code (CS1002), and a concise description (; expected). Fix the earliest error, rebuild, and repeat."
          }
        ],
        tables: [
          {
            caption: "Table 1.2: Categories of Programming Errors",
            headers: ["Category", "When Detected", "Example & Behaviour"],
            rows: [
              ["Syntax error", "At compile time", "A missing semicolon. The compiler reports error CS1002 and refuses to build."],
              ["Runtime error", "While the program runs", "Dividing an integer by zero throws DivideByZeroException and stops the program."],
              ["Logic error", "Through testing", "Using + where * belongs. The program compiles and runs without crashing, but gives wrong answers."]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m1-demo-2",
            title: "Interpreting a Compiler Diagnostic (CS1002)",
            code: `// Faulty statement (missing semicolon at column 28):
// Console.WriteLine("Hello")

// Corrected statement:
Console.WriteLine("Hello");`,
            sampleInput: "",
            expectedOutput: `Compiler output before fix:
Program.cs(1,28): error CS1002: ; expected

Program output after fix:
Hello`,
            lineExplanations: [
              "Line 2: Missing terminating semicolon violates C# grammar—caught at compile time as CS1002.",
              "Line 5: Adding ';' satisfies the syntax rule so Roslyn emits a valid IL assembly."
            ]
          }
        ],
        checkpoint: {
          question: "A student writes a program to compute rectangle area as length + width instead of length * width. The program builds cleanly and prints an output. Which error category is this?",
          options: [
            "Syntax error",
            "Compile-time metadata error",
            "Runtime error",
            "Logic error"
          ],
          correctIndex: 3,
          explanation: "Exactly right. Because valid C# syntax was used and no illegal runtime operation occurred, the compiler and CLR are satisfied—only testing against expected results reveals the logic error."
        }
      }
    ],
    saqs: [
      { q: "1. Define the CLR and state two of its responsibilities.", a: "The Common Language Runtime (CLR) is the execution engine of .NET. It compiles Intermediate Language (IL) to native machine code using the JIT compiler, manages memory automatically through garbage collection, and enforces type safety." },
      { q: "2. Explain, with the help of a diagram, how C# source code becomes a running program.", a: "The C# compiler (Roslyn) translates .cs source files into an assembly (.dll or .exe), which holds IL and metadata. When the program starts, the CLR loads the assembly, the JIT compiler converts IL to native machine code, and the host processor executes that machine code (see Figure 1.1)." },
      { q: "3. Write a program that asks for a learner's name and matriculation number, then prints both on one line.", a: "Console.Write(\"Name: \");\nstring n = Console.ReadLine();\nConsole.Write(\"Matric No: \");\nstring m = Console.ReadLine();\nConsole.WriteLine($\"{n} - {m}\");" },
      { q: "4. Differentiate syntax, runtime, and logic errors. Give one example of each.", a: "A syntax error breaks language grammar rules at compile time (e.g., missing semicolon CS1002). A runtime error occurs during execution and throws an exception (e.g., integer division by zero). A logic error runs without crashing but computes wrong results (e.g., using + instead of *)." },
      { q: "5. Which file extension holds C# source code? A. .cs  B. .cpp  C. .cls  D. .java", a: "A. .cs" }
    ],
    summary: "C# is a type-safe, object-oriented language for the .NET platform. The compiler produces IL code stored in assemblies (.dll or .exe). The CLR compiles IL to machine code via JIT, manages memory via garbage collection, and enforces type safety, while the BCL supplies reusable types. A console program contains using directives, a namespace, a class, and a Main method (or uses top-level statements). Console.ReadLine and Console.WriteLine handle basic I/O, and errors fall into syntax, runtime, and logic categories."
  },

  // =========================================================================
  // MODULE 2: STRUCTURED PROGRAMMING AND DESIGN PRINCIPLES
  // =========================================================================
  {
    id: 2,
    code: "MODULE 2",
    sectionTitle: "Section 2: Structured Programming and Design Principles",
    shortTitle: "Structured Design",
    icon: "bi-diagram-3",
    estimatedMinutes: 60,
    prerequisiteNote: "Connects Module 1's basic program structure to professional software engineering design before we write complex logic.",
    lecturerIntro: "Good programs never begin with frantic typing at the keyboard; they start with disciplined design. In this section, I will walk you through structured programming, the three forms of abstraction, modularity, cohesion versus coupling, and Niklaus Wirth's method of stepwise refinement. Every program we build across the remaining ten modules rests on these foundations.",
    learningOutcomes: [
      "State the three control structures of structured programming.",
      "Explain abstraction, modularity, cohesion, and coupling.",
      "Apply stepwise refinement to decompose a problem.",
      "Express an algorithm in pseudocode and as a flowchart.",
      "Translate a refined design into a C# program skeleton."
    ],
    connectionToPrior: "In Module 1 we wrote sequential statements inside Main. Now we learn how sequence joins selection and iteration to express any computable algorithm, and how to decompose real problems into clean C# methods.",
    diagramId: "structured-refinement",
    diagramTitle: "Figures 2.1 & 2.2: Structured Constructs & Stepwise Refinement Tree",
    diagramCaption: "Left: Sequence, Selection, and Iteration—each with a single entry and single exit. Right: Decomposing Student Result Processing into four cohesive sub-modules.",
    lessons: [
      {
        id: "m2-l1",
        code: "2.1",
        title: "2.1 Structured Programming",
        lecturerNote: "Why do we forbid unrestricted 'goto' jumps in modern software engineering? Let us examine the historical theorem of Böhm and Jacopini (1966) and Dijkstra's famous critique of spaghetti code.",
        beginnerExtra: "Single-entry, single-exit means every block of code has one front door and one back door—no secret trapdoors jumping into the middle of another loop!",
        advancedExtra: "Because every structured block has one entry and one exit, structured programs are reducible flow graphs: you can reason about correctness compositionally by verifying each block in isolation.",
        blocks: [
          {
            heading: "2.1.1 Concept and History",
            body: "Early computer programs relied on unrestricted jumps (goto), producing tangled, unreadable control flow known as spaghetti code. Böhm and Jacopini (1966) proved mathematically that any computable function needs only three control structures. Edsger Dijkstra (1968) argued convincingly that the goto statement harms program clarity, and Dahl, Dijkstra, and Hoare (1972) gave structured programming its enduring name and method."
          },
          {
            heading: "2.1.2 The Three Control Structures",
            bullets: [
              "Sequence: Statements execute one after another in order.",
              "Selection: The program chooses a path based on a condition using if, if-else, or switch.",
              "Iteration: The program repeats statements using while, do...while, for, or foreach."
            ]
          },
          {
            heading: "2.1.3 Single-Entry, Single-Exit & Why We Avoid goto",
            body: "Each structured construct has one entry point and one exit point, enabling a reader to verify a block without tracing the rest of the program. Although C# still retains the goto keyword, good programs seldom need it. Jumping into the middle of unrelated logic breaks the single-entry, single-exit guarantee and complicates testing. Use loops, methods, and early return statements instead."
          }
        ],
        checkpoint: {
          question: "Which theorem proved that any computable function can be written using only sequence, selection, and iteration?",
          options: [
            "Amdahl's Law (1967)",
            "Böhm and Jacopini (1966)",
            "Liskov and Wing (1994)",
            "IEEE 754 (2019)"
          ],
          correctIndex: 1,
          explanation: "Correct! Böhm and Jacopini (1966) established the theoretical foundation of structured programming by proving that sequence, selection, and iteration suffice for any computable algorithm."
        }
      },
      {
        id: "m2-l2",
        code: "2.2",
        title: "2.2 Structured Design Principles: Abstraction, Cohesion & Coupling",
        lecturerNote: "Pay special attention to the three forms of abstraction and the distinction between cohesion and coupling. This is a cornerstone of Software Engineering that separates maintainable systems from fragile ones.",
        beginnerExtra: "Driving a car is everyday abstraction: you turn the steering wheel and press the brake pedal without worrying about fuel-injection timing or hydraulic pressure.",
        advancedExtra: "David Parnas (1972) demonstrated that module boundaries should encapsulate 'secrets'—design decisions likely to change (such as data storage format)—so changing a decision leaves callers untouched.",
        blocks: [
          {
            heading: "2.2.1 Abstraction and Its Three Forms",
            body: "Abstraction hides complex internal implementation details and shows only the essential features a user needs, allowing developers to focus on WHAT a component does rather than HOW it does it:",
            bullets: [
              "Procedural Abstraction: Hides step-by-step implementation details of an operation inside a callable method or procedure (e.g., calling Math.Sqrt(25) or ComputeAverage(scores) without knowing the internal formula). It answers: 'Don't worry about how this specific calculation is executed.'",
              "Control Abstraction: Hides low-level execution flow and jump mechanics inside a simplified construct such as foreach, LINQ, threads, or try-catch. It says: 'Don't worry about how the CPU jumps around the code.'",
              "Data Abstraction: Hides how data is physically organized or stored in memory (e.g., adding items to a List<int> without managing internal buffer addresses). It says: 'Don't worry about how this information is formatted in memory.'"
            ]
          },
          {
            heading: "2.2.2 Modularity, Information Hiding, Cohesion, and Coupling",
            body: "A module is a self-contained unit with a clear task (a method, class, or file). Parnas (1972) showed that good decomposition hides design decisions inside modules so internal changes do not ripple outward. Two metrics judge module quality: Cohesion measures how closely a module's internal parts belong together, whereas Coupling measures how strongly modules depend on each other. Always aim for HIGH cohesion and LOW coupling. Top-down design divides the whole problem into smaller parts; bottom-up builds and tests small utilities first; real projects blend both."
          }
        ],
        tables: [
          {
            caption: "Table 2.1: Cohesion and Coupling in Practice",
            headers: ["Quality", "Poor Design", "Good Design"],
            rows: [
              ["Cohesion (Aim HIGH)", "One giant method DoEverything() reads input, computes results, and prints a report.", "Separate focused methods: ReadScores(), ComputeAverage(), and DisplayReport()."],
              ["Coupling (Aim LOW)", "Methods share mutable global variables and silently alter each other's state.", "Methods communicate cleanly through explicit parameters and return values."]
            ]
          }
        ],
        checkpoint: {
          question: "In modular software design, what combination of cohesion and coupling characterizes a well-designed module?",
          options: [
            "Low cohesion and high coupling",
            "High cohesion and high coupling",
            "High cohesion and low coupling",
            "Zero cohesion and global variable sharing"
          ],
          correctIndex: 2,
          explanation: "Well done! High cohesion ensures each module does one focused job well, while low coupling ensures modules interact cleanly via parameters/returns with minimal interdependence."
        }
      },
      {
        id: "m2-l3",
        code: "2.3 & 2.4",
        title: "2.3 Stepwise Refinement & 2.4 Structured Design Techniques",
        lecturerNote: "Observe how we take a prose problem—processing five course scores—and refine it step by step (Wirth, 1971) into Level 1 pseudocode, Level 2 pseudocode, Equation 2.1, and finally a compiling C# method skeleton.",
        beginnerExtra: "Never try to write a 60-line program all at once. Write four plain-English steps first (Level 1), expand the tricky ones (Level 2), and turn each step into its own small C# method.",
        advancedExtra: "Notice how ReadScores(), AssignGrade(), and DisplayReport() exhibit high functional cohesion and data coupling—each method can be unit-tested or replaced independently.",
        blocks: [
          {
            heading: "2.3.1 Stepwise Refinement & Worked Example (Student Results)",
            body: "Niklaus Wirth (1971) formulated stepwise refinement: state the solution in broad steps first, then split each broad step into finer steps until every step is simple enough to code directly. This postpones low-level detail decisions and maps naturally to methods. For five course scores x₁...xₙ, the arithmetic average follows Equation 2.1: Average = (Σ xᵢ) / n."
          },
          {
            heading: "2.4 Pseudocode, Flowcharts, Structure Charts & Decision Tables",
            body: "Pseudocode sketches logic in plain English with structured keywords (BEGIN, IF/ELSE, END) without strict compiler punctuation. Flowcharts depict control flow graphically using standard symbols (Table 2.2). Structure charts show module call hierarchies as trees (like Figure 2.2), and decision tables map combinations of conditions to actions (ideal for complex university fee or progression rules)."
          }
        ],
        tables: [
          {
            caption: "Table 2.2: Common Flowchart Symbols",
            headers: ["Symbol", "Geometric Shape", "Meaning"],
            rows: [
              ["Terminal", "Rounded rectangle", "Start or End of the algorithm"],
              ["Input / Output", "Parallelogram", "Reading input or displaying output"],
              ["Process", "Rectangle", "Calculation, assignment, or processing step"],
              ["Decision", "Diamond", "Boolean test with two outgoing paths (True / False)"],
              ["Flowline", "Arrow", "Direction of execution flow"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m2-demo-1",
            title: "From Level 1 & 2 Pseudocode to C# Program Skeleton",
            code: `/* Level 1 Pseudocode:
   BEGIN -> Read scores -> Compute total and average -> Assign grade -> Display report -> END
   Level 2 of Assign grade:
   IF average >= 70 THEN "A" ELSE IF >= 60 THEN "B" ELSE IF >= 50 THEN "C" ELSE "F" */

using System;
using System.Linq;

double[] scores = ReadScores();
double total = scores.Sum();
double average = total / scores.Length;
string grade = AssignGrade(average);
DisplayReport(total, average, grade);

static double[] ReadScores()
{
    double[] s = new double[5];
    for (int i = 0; i < s.Length; i++)
    {
        Console.Write($"Score {i + 1}: ");
        s[i] = double.Parse(Console.ReadLine());
    }
    return s;
}

static string AssignGrade(double avg)
{
    if (avg >= 70) return "A";
    if (avg >= 60) return "B";
    if (avg >= 50) return "C";
    return "F";
}

static void DisplayReport(double total, double avg, string grade)
{
    Console.WriteLine($"Total: {total}, Average: {avg:F2}, Grade: {grade}");
}`,
            sampleInput: "65\n72\n58\n90\n81",
            expectedOutput: `Score 1: 65
Score 2: 72
Score 3: 58
Score 4: 90
Score 5: 81
Total: 366, Average: 73.20, Grade: A`,
            lineExplanations: [
              "Lines 9–13: Top-level orchestrator mirrors Level 1 pseudocode almost word-for-word!",
              "Lines 15–25: ReadScores() encapsulates array creation and loop input for 5 courses.",
              "Lines 27–33: AssignGrade() implements Level 2 refinement cleanly using early returns.",
              "Lines 35–38: DisplayReport() formats average to 2 decimal places ({avg:F2})."
            ]
          }
        ],
        checkpoint: {
          question: "In a standard flowchart (Table 2.2), which symbol represents a Boolean decision with two outgoing paths?",
          options: [
            "Parallelogram",
            "Rounded rectangle",
            "Diamond",
            "Rectangle"
          ],
          correctIndex: 2,
          explanation: "Correct! A diamond represents a decision/condition node with True/False outgoing flowlines, while a parallelogram represents input/output and a rectangle represents a calculation."
        }
      }
    ],
    saqs: [
      { q: "1. Name the three structured control constructs and give one C# statement for each.", a: "Sequence (assignment or Console.WriteLine statements running in order), Selection (if or switch), and Iteration (while, do...while, for, or foreach)." },
      { q: "2. Define cohesion and coupling. State which one should be high and which one should be low.", a: "Cohesion measures how closely the parts of a single module belong together. Coupling measures how strongly modules depend on one another. Cohesion should be high and coupling should be low." },
      { q: "3. Describe stepwise refinement and list its benefits for a large program.", a: "Stepwise refinement starts with a high-level statement of the solution and decomposes each broad step into finer steps until each step can be coded directly. Benefits: makes large problems manageable, postpones low-level details, reduces errors, and maps cleanly to modular methods." },
      { q: "4. Using Equation 2.1, compute the average for the scores 65, 72, 58, 90 and 81.", a: "Total = 65 + 72 + 58 + 90 + 81 = 366. Average = 366 / 5 = 73.2." },
      { q: "5. Refine the problem 'compute the net pay of an employee' into two levels of pseudocode.", a: "Level 1: BEGIN -> Read hours and rate -> Compute gross pay -> Compute deductions -> Compute net pay -> Display result -> END.\nLevel 2 (Deductions & Net Pay): Compute tax; Compute pension; Add other deductions; TotalDeductions = tax + pension + others; NetPay = GrossPay - TotalDeductions." }
    ],
    summary: "Structured programming builds every algorithm from sequence, selection, and iteration, each obeying the single-entry, single-exit rule. Abstraction (procedural, control, and data) and modularity manage complexity; well-engineered modules exhibit high cohesion and low coupling. Stepwise refinement decomposes broad tasks into simple methods, documented beforehand via pseudocode, flowcharts, structure charts, and decision tables."
  },

  // =========================================================================
  // MODULE 3: VARIABLES, DATA TYPES AND EXPRESSIONS
  // =========================================================================
  {
    id: 3,
    code: "MODULE 3",
    sectionTitle: "Section 3: Variables, Data Types and Expressions",
    shortTitle: "Variables, Types & Expressions",
    icon: "bi-sliders",
    estimatedMinutes: 65,
    prerequisiteNote: "Establishes C#'s static type system, value vs reference semantics, and expression precedence.",
    lecturerIntro: "Every meaningful program stores and transforms data. In this module, I want you to pay particular attention to three crucial details: C#'s identifier rules, why we choose 128-bit decimal (with suffix m) rather than double when calculating Nigerian Naira amounts, and how integer division and operator precedence behave inside expressions.",
    learningOutcomes: [
      "Declare and initialize variables and constants with suitable names.",
      "Choose the correct built-in data type for a given value.",
      "Distinguish value types from reference types.",
      "Evaluate expressions using arithmetic, relational, logical, and assignment operators.",
      "Apply operator precedence to predict the result of an expression."
    ],
    connectionToPrior: "In Module 2 we used double[] and string in our program skeleton. Now we inspect the exact memory semantics (stack/direct value vs managed heap reference) and precision rules behind every built-in C# type.",
    diagramId: "value-vs-ref",
    diagramTitle: "Figure 3.1: Value Types and Reference Types in C#",
    diagramCaption: "Value-type variables hold their data directly (copying creates an independent value). Reference-type variables store a reference to an object on the managed heap (copying shares the same object).",
    lessons: [
      {
        id: "m3-l1",
        code: "3.1",
        title: "3.1 Variables, Identifiers, Naming Conventions & Constants",
        lecturerNote: "C# is unforgiving about uninitialized local variables—and for good reason! Unlike C++, which might read garbage bits from memory, C# refuses to compile with error CS0165 until a variable is definitely assigned.",
        beginnerExtra: "Memorize the casing rule early: camelCase (first letter lowercase, like totalFee) for local variables and method parameters; PascalCase (first letter uppercase, like CalculateTotal) for classes, methods, and properties.",
        advancedExtra: "Distinguish const from readonly: a const value is baked into IL metadata at compile time, whereas a readonly field is evaluated and assigned once at runtime inside a constructor.",
        blocks: [
          {
            heading: "3.1.1 Declaring Variables & Type Inference (var)",
            body: "A variable is a named storage location declared with syntax: type variableName = value; (e.g., int age = 19; double cgpa = 4.35; string name = \"Adetola\"; bool isRegistered = true;). Using var level = 300; tells the compiler to infer the static type (int) from the right-hand side—it is still strictly statically typed! C# requires definite assignment before reading a variable (otherwise compiler error CS0165 occurs)."
          },
          {
            heading: "3.1.2 Identifier Rules and Naming Conventions",
            bullets: [
              "Rule 1: Identifiers must begin with a letter or underscore (_). Digits may follow, NEVER lead (so 2ndScore is illegal!). Spaces and punctuation symbols are forbidden.",
              "Rule 2: Identifiers are case-sensitive: score and Score are two completely different identifiers.",
              "Rule 3: Reserved C# keywords (such as int, class, return) cannot be used as ordinary names.",
              "Convention 4: Use camelCase for local variables and parameters (e.g., totalFee, secondScore).",
              "Convention 5: Use PascalCase for types, methods, properties, and constants (e.g., CalculateTotal, VatRate).",
              "Convention 6: Choose descriptive, self-documenting names (studentCount beats sc)."
            ]
          },
          {
            heading: "3.1.3 Constants (const and readonly)",
            body: "A constant holds a value that never changes. The const keyword fixes a value at compile time (e.g., const decimal VatRate = 0.075m;), whereas readonly on a class field allows a single assignment at runtime inside the constructor."
          }
        ],
        checkpoint: {
          question: "Examine the statement: int 2ndScore = 40.5; — which TWO errors exist in this single line?",
          options: [
            "Missing using directive and missing namespace",
            "1) Identifier '2ndScore' starts with a digit; 2) Literal 40.5 is a double and cannot implicitly convert to int",
            "1) int is capitalized wrong; 2) Semicolons are not allowed after numbers",
            "There are no errors; C# automatically rounds 40.5 to 41"
          ],
          correctIndex: 1,
          explanation: "Spot on! First, C# identifiers cannot begin with a digit (rename to secondScore). Second, 40.5 is a double literal and C# prohibits implicit narrowing to int—write double secondScore = 40.5;."
        }
      },
      {
        id: "m3-l2",
        code: "3.2",
        title: "3.2 Built-In Data Types, Value vs Reference Types & Nullable Types",
        lecturerNote: "Study Table 3.1 and the contrast between double and decimal. Whenever you write financial software—school fees, bank balances, tax, or payroll—always use decimal with the m suffix.",
        beginnerExtra: "Suffix reminder: F for float (36.6F), D for double (optional, 3.14D), L for long (220000000L), and m for monetary decimal (15850.75m).",
        advancedExtra: "Why does copying int[] y = x mutate x[0] when y[0] = 99 runs? Because arrays are reference types derived from System.Array; both x and y store the same 64-bit heap reference.",
        blocks: [
          {
            heading: "3.2.1–3.2.3 Built-In Types & Choosing decimal over double for Money",
            body: "C# is statically typed. Floating-point types float (suffix F) and double (suffix D, or scientific notation like 75e4F) store binary fractions, so base-10 numbers like 0.1 carry tiny representation errors. That is fine for physics or geometry, but unacceptable for money where rounding errors accumulate. Always use 128-bit decimal (suffix m, e.g., decimal price = 15850.75m;) for naira fees, prices, and salaries."
          },
          {
            heading: "3.2.4 & 3.2.5 Value Types, Reference Types & Nullable Value Types",
            body: "A value-type variable holds its data directly; assigning int b = a copies the value independently. A reference-type variable (string, arrays, classes) stores the heap address of an object; assigning int[] y = x makes both variables refer to the exact same array! Normally a value type cannot hold null; appending ? (e.g., int? score = null;) creates a nullable value type read safely with score.HasValue or the null-coalescing operator score ?? 0."
          }
        ],
        tables: [
          {
            caption: "Table 3.1: Commonly Used Built-In C# Types",
            headers: ["Keyword", "Size", "Range or Use", "Example"],
            rows: [
              ["byte", "8 bits", "0 to 255", "byte b = 200;"],
              ["short", "16 bits", "-32,768 to 32,767", "short s = -120;"],
              ["int", "32 bits", "About -2.1 billion to 2.1 billion", "int n = 45000;"],
              ["long", "64 bits", "About -9.2 × 10¹⁸ to 9.2 × 10¹⁸", "long pop = 220000000L;"],
              ["float", "32 bits", "About 7 significant digits", "float t = 36.6F;"],
              ["double", "64 bits", "About 15 significant digits (scientific)", "double d = 3.14D;"],
              ["decimal", "128 bits", "28–29 digits, exact decimal fractions (money)", "decimal fee = 52500.50m;"],
              ["bool", "8 bits", "true or false", "bool decision = true;"],
              ["char", "16 bits", "One UTF-16 character", "char g = 'A';"],
              ["string", "Varies", "Sequence of characters (reference type)", "string s = \"CSC\";"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m3-demo-1",
            title: "Value Copy vs Reference Sharing in Memory",
            code: `int a = 5;
int b = a;      // independent copy of the value 5
b = 10;         // a remains 5

int[] x = { 1, 2, 3 };
int[] y = x;    // y refers to the EXACT SAME array on the heap
y[0] = 99;      // x[0] is now 99!

int? bonus = null;
Console.WriteLine($"a = {a}, b = {b}, x[0] = {x[0]}, bonus = {bonus ?? 0}");`,
            sampleInput: "",
            expectedOutput: `a = 5, b = 10, x[0] = 99, bonus = 0`,
            lineExplanations: [
              "Lines 1–3: int is a value type; changing b leaves a untouched at 5.",
              "Lines 5–7: int[] is a reference type; y copies the heap reference so mutating y[0] changes x[0].",
              "Lines 9–10: int? allows null; bonus ?? 0 substitutes 0 when bonus is null."
            ]
          }
        ],
        checkpoint: {
          question: "Which declaration properly stores the monetary price 15,850.75 naira using C#'s exact financial data type?",
          options: [
            "decimal price = 15,850.75;",
            "decimal price = 15850.75m;",
            "double price = 15850.75m;",
            "int price = 15850.75;"
          ],
          correctIndex: 1,
          explanation: "Correct! Numeric literals in C# never contain commas, and a decimal literal requires the 'm' (or 'M') suffix: decimal price = 15850.75m;."
        }
      },
      {
        id: "m3-l3",
        code: "3.3 & 3.4",
        title: "3.3 Operators, Precedence & 3.4 Worked Example: Fee Calculator",
        lecturerNote: "Watch out for integer division! When both operands of / are integers—such as 7 / 2 or 14 / 4—C# discards the fractional part and produces an integer, even if you assign the result into a double variable!",
        beginnerExtra: "To get floating-point division from two int variables x and y, cast one operand first: (double)x / y.",
        advancedExtra: "Short-circuit evaluation in && and || is not just an optimization—it protects guard expressions like (arr != null && arr.Length > 0) from throwing NullReferenceException.",
        blocks: [
          {
            heading: "3.3.1–3.3.3 Arithmetic, Assignment, Relational & Logical Operators",
            body: "Arithmetic operators (+, -, *, /, %) compute sums, differences, products, quotients, and remainders. Note that 7 / 2 yields 3 (integer division), whereas 7 / 2.0 yields 3.5, and 7 % 2 yields 1. Equations 3.1 (Circle Area A = πr² -> Math.PI * radius * radius) and 3.2 (BMI = massKg / (heightM * heightM)) translate directly into C#. Compound assignments (+=, -=, *=) shorten updates; postfix x++ uses the old value before incrementing, while prefix ++x increments first. Relational operators (==, !=, <, >, <=, >=) return bool, and logical operators (&&, ||, !) combine conditions using short-circuit evaluation."
          },
          {
            heading: "3.3.4 Operator Precedence Walkthrough",
            body: "Let us evaluate 2 + 3 * 4 > 13 && 10 % 3 == 1 step by step using Table 3.2: (1) Multiplicative * and % run first: 3 * 4 = 12 and 10 % 3 = 1; (2) Additive +: 2 + 12 = 14; (3) Relational >: 14 > 13 is true; (4) Equality ==: 1 == 1 is true; (5) Logical &&: true && true yields true."
          }
        ],
        tables: [
          {
            caption: "Table 3.2: Operator Precedence (Highest Level 1 to Lowest Level 8)",
            headers: ["Level", "Category & Operators"],
            rows: [
              ["1 (Highest)", "Parentheses ( ), member access ., postfix ++ --"],
              ["2", "Unary + - ! and prefix ++ --"],
              ["3", "Multiplicative *  /  %"],
              ["4", "Additive +  -"],
              ["5", "Relational <  >  <=  >="],
              ["6", "Equality ==  !="],
              ["7", "Logical AND &&, then Logical OR ||"],
              ["8 (Lowest)", "Conditional ?: and Assignment =  +=  -=  *="]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m3-demo-2",
            title: "Worked Example 3.4: Naira Fee Calculator with 7.5% VAT",
            code: `const decimal VatRate = 0.075m;

Console.Write("Item price (NGN): ");
decimal price = decimal.Parse(Console.ReadLine());
Console.Write("Quantity: ");
int qty = int.Parse(Console.ReadLine());

decimal subtotal = price * qty;
decimal vat = subtotal * VatRate;
decimal total = subtotal + vat;

Console.WriteLine($"Subtotal: {subtotal:N2}");
Console.WriteLine($"VAT (7.5%): {vat:N2}");
Console.WriteLine($"Total: {total:N2}");`,
            sampleInput: "4500\n3",
            expectedOutput: `Item price (NGN): 4500
Quantity: 3
Subtotal: 13,500.00
VAT (7.5%): 1,012.50
Total: 14,512.50`,
            lineExplanations: [
              "Line 1: Declares compile-time constant VatRate as a 128-bit decimal using suffix 'm'.",
              "Lines 4 & 6: Parses item price (decimal) and quantity (int).",
              "Lines 8–10: Computes exact monetary subtotal, 7.5% VAT, and grand total.",
              "Lines 12–14: Format specifier :N2 prints thousands commas and two decimal places."
            ]
          }
        ],
        checkpoint: {
          question: "Evaluate the C# expression: int r = 17 / 5 + 17 % 5 * 2; — what is the value stored in r?",
          options: [
            "7",
            "10",
            "7.4",
            "9"
          ],
          correctIndex: 0,
          explanation: "Let us trace Level 3 operators left-to-right: 17 / 5 = 3 (integer division), and 17 % 5 = 2, then 2 * 2 = 4. Finally Level 4 addition: 3 + 4 = 7!"
        }
      }
    ],
    saqs: [
      { q: "1. State the difference between a value type and a reference type. Give two examples of each.", a: "A value-type variable stores its data directly, so copying creates an independent value (e.g., int, bool, double, decimal). A reference-type variable stores the heap address of an object, so copying refers to the same object (e.g., string, int[] arrays, custom classes)." },
      { q: "2. Explain why decimal suits financial calculations better than double.", a: "double stores binary floating-point fractions and cannot represent values like 0.10 exactly, causing rounding errors to accumulate. decimal stores base-10 digits accurately within 28–29 digits of precision, fitting currency." },
      { q: "3. Evaluate int r = 17 / 5 + 17 % 5 * 2; and state the value of r.", a: "17 / 5 = 3; 17 % 5 = 2; 2 * 2 = 4; 3 + 4 = 7. Therefore r = 7." },
      { q: "4. Write C# statements to compute the area of a circle of radius 7.5 and display it to two decimal places.", a: "double radius = 7.5;\ndouble area = Math.PI * radius * radius;\nConsole.WriteLine($\"{area:F2}\"); // Outputs 176.71" },
      { q: "5. Identify two errors in int 2ndScore = 40.5; and correct them.", a: "(1) Identifier 2ndScore cannot start with a digit—rename to secondScore. (2) 40.5 is a double literal that cannot implicitly convert to int—declare double secondScore = 40.5;." }
    ],
    summary: "Variables store typed values and must be assigned before reading; constants hold fixed values. C# divides types into value types (direct storage) and reference types (heap addresses). Arithmetic, relational, and logical operators combine according to strict precedence rules. Use decimal (with suffix m) for financial calculations and double for scientific formulas."
  },

  // =========================================================================
  // MODULE 4: TYPE CONVERSION AND STRING MANIPULATION
  // =========================================================================
  {
    id: 4,
    code: "MODULE 4",
    sectionTitle: "Section 4: Type Conversion and String Manipulation",
    shortTitle: "Conversion & Strings",
    icon: "bi-fonts",
    estimatedMinutes: 65,
    prerequisiteNote: "Essential for processing keyboard/form text safely and formatting university IDs, emails, and reports.",
    lecturerIntro: "Interactive programs read text from users and must convert that text safely into numbers without crashing when someone types 'abc' instead of '75'. They also validate matriculation numbers and generate institutional emails. Let us master implicit vs explicit conversion, TryParse, IEEE 754 precision, string immutability, index ^1, and StringBuilder.",
    learningOutcomes: [
      "Distinguish implicit conversion, explicit casting, and conversion methods.",
      "Parse user input safely with TryParse.",
      "Use common string properties and methods.",
      "Format text with interpolation and format specifiers.",
      "Use StringBuilder for repeated text changes."
    ],
    connectionToPrior: "In Module 3 we used int.Parse and decimal.Parse assuming valid input. Now we replace fragile parsing with TryParse and explore how C# manipulates character sequences.",
    diagramId: "implicit-conversions",
    diagramTitle: "Figure 4.1: Safe Implicit Numeric Widening Conversions in C#",
    diagramCaption: "Compiler-automated widening paths where no magnitude is lost: byte -> short -> int -> long -> double (and float -> double).",
    lessons: [
      {
        id: "m4-l1",
        code: "4.1",
        title: "4.1 Type Conversion, Safe Parsing (TryParse) & Precision",
        lecturerNote: "Notice the sharp difference between casting (int)7.9 and calling Convert.ToInt32(7.9): casting truncates toward zero to give 7, whereas Convert.ToInt32 rounds to 8! Also observe why int.TryParse is our gold standard for user input.",
        beginnerExtra: "Whenever input comes from a human typing at the keyboard or a textbox, reach for int.TryParse(text, out int value)—it returns false calmly instead of crashing your program with a FormatException!",
        advancedExtra: "Convert.ToInt32 uses IEEE 'round-to-even' (banker's rounding) on exact .5 midpoints (so 2.5 -> 2 and 3.5 -> 4). Also note that unchecked narrowing casts like (byte)300 wrap modulo 256 to 44 unless wrapped in checked((byte)300).",
        blocks: [
          {
            heading: "4.1.1 & 4.1.2 Implicit Conversion vs Explicit Casting & checked",
            body: "Implicit conversions happen automatically when widening a type with no risk of data loss (e.g., int count = 250; long big = count; double ratio = count;). Narrowing conversions risk losing data, so C# requires an explicit cast in parentheses: double price = 99.99; int whole = (int)price; truncates the fraction to 99 (it does NOT round). Overflow in integer casts wraps silently (byte small = (byte)300; gives 44) unless wrapped in checked((byte)big), which throws OverflowException."
          },
          {
            heading: "4.1.3 & 4.1.4 Convert, Parse, TryParse & IEEE 754 Precision",
            body: "Table 4.1 compares text-to-number techniques. TryParse returns a bool and outputs the parsed number via an out parameter, avoiding expensive exceptions on routine typos. Under Equation 4.1, a 64-bit IEEE 754 double stores (-1)^s × (1 + f) × 2^(e - 1023). Because 0.1 and 0.2 repeat infinitely in binary, 0.1 + 0.2 == 0.3 evaluates to False! Compare doubles using Math.Abs(a - b) < 1e-9, or use decimal (0.1m + 0.2m == 0.3m is True)."
          }
        ],
        tables: [
          {
            caption: "Table 4.1: Ways to Convert Text and Values in C#",
            headers: ["Method", "Behaviour on Bad / Edge Input", "Typical Use"],
            rows: [
              ["int.Parse(s)", "Throws FormatException", "When input format is already guaranteed valid"],
              ["int.TryParse(s, out n)", "Returns false (sets n = 0); NO exception", "Keyboard and GUI user input (Preferred choice)"],
              ["Convert.ToInt32(s)", "Throws FormatException; returns 0 for null", "General conversion across many base types"],
              ["Convert.ToInt32(3.7)", "Rounds to nearest integer (returns 4)", "Rounding floating-point numbers to int"],
              ["x.ToString()", "Not applicable", "Converting any value to text"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m4-demo-1",
            title: "Safe Score Validation with int.TryParse & Precision Check",
            code: `Console.Write("Enter your score (0-100): ");
string text = Console.ReadLine();

if (int.TryParse(text, out int score) && score >= 0 && score <= 100)
    Console.WriteLine($"Score accepted: {score}");
else
    Console.WriteLine("Invalid score. Enter a whole number from 0 to 100.");

Console.WriteLine($"Cast (int)7.9 = {(int)7.9}, Convert.ToInt32(7.9) = {Convert.ToInt32(7.9)}");
Console.WriteLine($"double 0.1+0.2==0.3: {0.1 + 0.2 == 0.3} | decimal: {0.1m + 0.2m == 0.3m}");`,
            sampleInput: "84",
            expectedOutput: `Enter your score (0-100): 84
Score accepted: 84
Cast (int)7.9 = 7, Convert.ToInt32(7.9) = 8
double 0.1+0.2==0.3: False | decimal: True`,
            lineExplanations: [
              "Line 4: int.TryParse safely parses text into 'score' and short-circuits range check if invalid.",
              "Line 9: Demonstrates truncation (7) versus rounding (8).",
              "Line 10: Demonstrates binary floating-point rounding inaccuracy vs exact decimal arithmetic."
            ]
          }
        ],
        checkpoint: {
          question: "What values are returned by (int)7.9 and Convert.ToInt32(7.9) respectively?",
          options: [
            "8 and 8",
            "7 and 7",
            "7 and 8",
            "8 and 7"
          ],
          correctIndex: 2,
          explanation: "Spot on! Explicit casting (int)7.9 truncates the fractional digits to return 7, whereas Convert.ToInt32(7.9) rounds to return 8."
        }
      },
      {
        id: "m4-l2",
        code: "4.2 & 4.3",
        title: "4.2 Working with Strings, StringBuilder & 4.3 Worked Examples",
        lecturerNote: "Observe two vital string concepts here: first, strings are immutable reference types—Trim(), ToLower(), and Replace() never alter the original string, they return a brand-new string. Second, study how Split() and the index-from-end operator ^1 work together in our institutional email generator.",
        beginnerExtra: "What does names[^1] mean? In C#, ^1 counts 1 item from the end of the array—so regardless of whether a student has 2 names or 4 names, names[0] is their first name and names[^1] is their surname!",
        advancedExtra: "Inside a tight loop of 10,000 iterations, += string concatenation allocates 10,000 intermediate heap objects (O(n²) character copying). System.Text.StringBuilder mutates an expandable char buffer in amortized O(n) time.",
        blocks: [
          {
            heading: "4.2.1–4.2.4 String Immutability, Methods, Comparison & Formatting",
            body: "A string is a reference type holding a zero-indexed sequence of UTF-16 char values. Strings are immutable: every method that appears to edit a string creates and returns a new string, leaving the original unchanged. For case-insensitive code/ID comparison, use string.Equals(a, b, StringComparison.OrdinalIgnoreCase). Format specifiers inside interpolated braces include :N2 (thousands separator + 2 decimals), :F2 (fixed 2 decimals), :P1 (percentage), alignment {\"Name\",-10}, escape sequences (\\n, \\t, \\\"), and verbatim strings @\"C:\\Data\\file.txt\"."
          },
          {
            heading: "4.2.5 StringBuilder & 4.3 Matric Validator and Email Generator",
            body: "Because strings are immutable, repeated concatenation inside loops wastes memory; StringBuilder (in System.Text) edits a single buffer in place using Append and AppendLine. In Worked Examples 4.3.1 and 4.3.2, we combine Trim(), ToUpper()/ToLower(), Split(), TryParse, and the ^1 last-element index to validate matriculation numbers (e.g., 22/CSC/0045) and generate institutional emails."
          }
        ],
        tables: [
          {
            caption: "Table 4.2: Frequently Used String Members",
            headers: ["Member", "Purpose", "Example and Result"],
            rows: [
              ["Length", "Number of characters", "\"CSC\".Length returns 3"],
              ["ToUpper(), ToLower()", "Return upper- or lower-case copy", "\"csc\".ToUpper() returns \"CSC\""],
              ["Trim()", "Remove leading and trailing whitespace", "\"  hi \".Trim() returns \"hi\""],
              ["Substring(i, n)", "Extract n characters starting at index i", "\"Software\".Substring(0, 4) returns \"Soft\""],
              ["IndexOf(x)", "First index of x, or -1 if absent", "\"banana\".IndexOf('n') returns 2"],
              ["Contains(x)", "Check whether substring x appears", "\"Bowen\".Contains(\"we\") returns true"],
              ["Replace(a, b)", "Return string with a replaced by b", "\"a-b\".Replace(\"-\", \"/\") returns \"a/b\""],
              ["Split(c)", "Break string into string[] array at delimiter", "\"a,b,c\".Split(',') gives 3 items"],
              ["string.Join(sep, items)", "Join sequence elements with separator", "string.Join(\"-\", new[]{\"x\",\"y\"}) gives \"x-y\""],
              ["StartsWith(x)", "Check prefix match", "\"CSC307\".StartsWith(\"CSC\") returns true"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m4-demo-2",
            title: "Worked Examples 4.3.1 & 4.3.2: Matric Validator & Email Generator",
            code: `// 1. Matriculation Number Validator (Pattern: YY/DDD/SSSS e.g. 22/CSC/0045)
Console.Write("Matric No: ");
string matric = Console.ReadLine().Trim().ToUpper();
string[] parts = matric.Split('/');

bool valid = parts.Length == 3
    && int.TryParse(parts[0], out int year) && year >= 15
    && parts[1].Length == 3
    && int.TryParse(parts[2], out int serial) && serial > 0;
Console.WriteLine(valid ? "Valid matric number." : "Invalid format.");

// 2. Institutional Email Generator
Console.Write("Full name: ");
string full = Console.ReadLine().Trim();
string[] names = full.Split(' ', StringSplitOptions.RemoveEmptyEntries);
string email = $"{names[0].ToLower()}.{names[^1].ToLower()}@bowen.edu.ng";
Console.WriteLine(email);`,
            sampleInput: "22/csc/0045\nFelix Ayoadeola Adedokun",
            expectedOutput: `Matric No: 22/csc/0045
Valid matric number.
Full name: Felix Ayoadeola Adedokun
felix.adedokun@bowen.edu.ng`,
            lineExplanations: [
              "Line 3: Trim() removes stray outer spaces; ToUpper() normalizes department letters.",
              "Line 4: Split('/') breaks '22/CSC/0045' into 3 segments: ['22', 'CSC', '0045'].",
              "Lines 6–9: Validates 3 parts, numeric year >= 15, 3-letter dept code, and positive serial.",
              "Line 15: Splits full name on spaces while discarding extra middle spaces.",
              "Line 16: names[0] grabs first name ('Felix') and names[^1] grabs the last element/surname ('Adedokun')."
            ]
          }
        ],
        checkpoint: {
          question: "In the email generator code above, if the user enters 'Adaeze Chiamaka Okafor', what does names[^1].ToLower() evaluate to?",
          options: [
            "adaeze",
            "chiamaka",
            "okafor",
            "Throws IndexOutOfRangeException"
          ],
          correctIndex: 2,
          explanation: "Correct! The ^1 index operator selects the last element of the names array ('Okafor'), and ToLower() returns 'okafor', producing adaeze.okafor@bowen.edu.ng."
        }
      }
    ],
    saqs: [
      { q: "1. Differentiate implicit conversion from explicit casting. Give one example of each.", a: "Implicit conversion happens automatically when widening with no data loss (e.g., int count = 10; double d = count;). Explicit casting is written by the programmer when narrowing may lose data (e.g., int whole = (int)99.99;)." },
      { q: "2. State why int.TryParse is preferred to int.Parse for keyboard input.", a: "int.TryParse returns false on invalid input instead of throwing a FormatException, keeping program flow smooth and faster." },
      { q: "3. Write a program fragment which reads a sentence and prints the number of characters, the upper-case version, and the first word.", a: "string s = Console.ReadLine();\nConsole.WriteLine(s.Length);\nConsole.WriteLine(s.ToUpper());\nConsole.WriteLine(s.Split(' ')[0]);" },
      { q: "4. What does (int)7.9 return? What does Convert.ToInt32(7.9) return?", a: "(int)7.9 truncates and returns 7. Convert.ToInt32(7.9) rounds and returns 8." },
      { q: "5. Explain why strings are called immutable and name the class which handles repeated edits efficiently.", a: "An immutable string cannot be changed in memory after creation—every edit creates a new string instance. StringBuilder (in System.Text) handles repeated edits efficiently using one mutable buffer." }
    ],
    summary: "C# performs widening conversions implicitly and requires casts for narrowing conversions. TryParse validates unreliable user text without exceptions. Floating-point numbers carry binary rounding error (Equation 4.1), so compare within a tolerance or use decimal. Strings are immutable reference types rich in helper methods, interpolation specifiers, and index operators (^1), while StringBuilder optimizes repeated modifications."
  },

  // =========================================================================
  // MODULE 5: FLOW CONTROL: SELECTION AND ITERATION
  // =========================================================================
  {
    id: 5,
    code: "MODULE 5",
    sectionTitle: "Section 5: Flow Control: Selection and Iteration",
    shortTitle: "Selection & Iteration",
    icon: "bi-signpost-split",
    estimatedMinutes: 70,
    prerequisiteNote: "Brings together boolean expressions (Module 3) and structured constructs (Module 2) into complete decision and loop algorithms.",
    lecturerIntro: "Flow control decides which statements execute and how many times they repeat. Together with sequence, selection and iteration form every algorithm in computer science. In this module we implement the Nigerian university grading scale (A through F), solve quadratic equations via the discriminant, compare all four C# loops, and expose classic pitfalls like wrong ladder ordering and off-by-one errors.",
    learningOutcomes: [
      "Write if, if-else, else if, and switch statements.",
      "Use the conditional operator (?:) and the modern C# switch expression.",
      "Write while, do...while, for, and foreach loops.",
      "Control loops with break and continue.",
      "Trace loops and detect common errors such as infinite loops and off-by-one mistakes."
    ],
    connectionToPrior: "Module 2 introduced selection and iteration conceptually via flowcharts; Module 3 introduced relational and logical operators. Now we master every C# flow-control statement and expression.",
    diagramId: "grade-flowchart",
    diagramTitle: "Figure 5.1: Flowchart of an else-if Ladder for University Grade Assignment",
    diagramCaption: "Conditions are tested strictly top-to-bottom: A (70–100), B (60–69), C (50–59), D (45–49), E (40–44), and F (< 40). First true condition wins!",
    lessons: [
      {
        id: "m5-l1",
        code: "5.1",
        title: "5.1 Selection Statements: if-else Ladder, Quadratic Solver & switch",
        lecturerNote: "Notice two safety improvements C# enforces over C++: first, if (x = 5) is a compile error because conditions MUST be bool; second, switch cases cannot accidentally fall through from one non-empty case into the next!",
        beginnerExtra: "Why must we check mark >= 70 BEFORE mark >= 40 in an else-if ladder? Because the first true branch wins! If you tested mark >= 40 first, a student who scored 85 would wrongly receive grade 'E'!",
        advancedExtra: "C# relational and logical patterns inside switch expressions (e.g., >= 1 and <= 5 => \"Weekday\", 6 or 7 => \"Weekend\", _ => \"Invalid\") allow declarative, exhaustive expression-oriented branching.",
        blocks: [
          {
            heading: "5.1.1 & 5.1.2 The if Statement and the University Grade else-if Ladder",
            body: "An if condition must evaluate to a bool (preventing the classic C++ assignment slip if (x = 5)). An else-if ladder tests conditions top-to-bottom; the first true branch runs and the remaining branches are skipped. For Nigerian university grading, order from highest threshold downward: A (70–100), B (60–69), C (50–59), D (45–49), E (40–44), and F (below 40)."
          },
          {
            heading: "5.1.3 & 5.1.4 Nested Selection (Quadratic Roots) & switch Expressions",
            body: "For ax² + bx + c = 0, the discriminant is D = b² - 4ac (Equation 5.1) and roots follow x = (-b ± √D) / (2a) (Equation 5.2): D > 0 gives two distinct real roots, D == 0 gives one repeated root, and D < 0 gives no real roots. A switch statement matches a value against cases (requiring break or return on non-empty sections), while a modern switch expression (using => and discard _) returns a value concisely, and ?: handles two-way choices."
          }
        ],
        codeDemos: [
          {
            id: "m5-demo-1",
            title: "University Grade Ladder, Switch Expression & Quadratic Solver",
            code: `Console.Write("Enter score (0-100): ");
int mark = int.Parse(Console.ReadLine());
string grade;

if (mark >= 70) grade = "A";
else if (mark >= 60) grade = "B";
else if (mark >= 50) grade = "C";
else if (mark >= 45) grade = "D";
else if (mark >= 40) grade = "E";
else grade = "F";

string status = mark >= 40 ? "Pass" : "Fail";
Console.WriteLine($"Score: {mark} -> Grade: {grade} ({status})");

// Quadratic equation x^2 - 3x + 2 = 0
double a = 1, b = -3, c = 2;
double d = b * b - 4 * a * c;
if (d > 0)
    Console.WriteLine($"Two real roots: {(-b + Math.Sqrt(d)) / (2 * a)} and {(-b - Math.Sqrt(d)) / (2 * a)}");`,
            sampleInput: "64",
            expectedOutput: `Enter score (0-100): 64
Score: 64 -> Grade: B (Pass)
Two real roots: 2 and 1`,
            lineExplanations: [
              "Lines 5–10: Ordered top-down ladder maps 64 cleanly to Grade 'B'.",
              "Line 12: Ternary conditional operator ?: assigns 'Pass' or 'Fail' in one expression.",
              "Lines 16–19: Evaluates discriminant D = (-3)² - 4(1)(2) = 1 > 0, printing roots 2 and 1."
            ]
          }
        ],
        checkpoint: {
          question: "How do you rewrite `if (d == 1) s = \"Mon\"; else if (d == 2) s = \"Tue\"; else s = \"Other\";` as a concise C# switch expression?",
          options: [
            "string s = switch(d) { case 1: \"Mon\"; case 2: \"Tue\"; default: \"Other\"; };",
            "string s = d switch { 1 => \"Mon\", 2 => \"Tue\", _ => \"Other\" };",
            "string s = (d == 1, 2) ? \"Mon\" : \"Other\";",
            "switch (s) => d { 1: \"Mon\", 2: \"Tue\" };"
          ],
          correctIndex: 1,
          explanation: "Excellent! In a C# switch expression, the value precedes `switch`, arms use `pattern => expression` separated by commas, and `_` is the discard default pattern."
        }
      },
      {
        id: "m5-l2",
        code: "5.2–5.4",
        title: "5.2 Iteration Statements, 5.3 Menu Program & 5.4 Common Pitfalls",
        lecturerNote: "Distinguish carefully between 'iteration' and a 'loop', between 'while' and 'do...while', and between 'break' and 'continue'. Let us trace each one and study Worked Example 5.3.",
        beginnerExtra: "Remember: `break` leaves the entire loop right now; `continue` skips only the remainder of the current pass and jumps to the next pass of the loop.",
        advancedExtra: "Equation 5.3 (Gauss's identity: Σ i from 1 to n = n(n + 1)/2) provides an O(1) closed-form check against an O(n) accumulation loop—a classic technique in algorithm verification.",
        blocks: [
          {
            heading: "5.2 Iteration vs Loop, and the Four C# Loops",
            body: "Iteration is the process of executing a block of code repeatedly; each single pass through the block is called an iteration, whereas the programming construct controlling the repetition is a loop. (1) while tests its boolean condition BEFORE each pass—it runs 0 times if initially false. (2) do...while tests AFTER each pass—it ALWAYS executes at least once, making it ideal for interactive menus and input validation. (3) for packs initialization, condition, and update in one header for counted repetition (verifiable against Equation 5.3: n(n+1)/2). (4) foreach visits every item in an array/collection without index errors and forbids modifying the collection during traversal."
          },
          {
            heading: "5.2.4 break, continue, Nested Loops & 5.4 Common Pitfalls",
            body: "break exits the enclosing loop completely; continue aborts only the current pass and advances to the next iteration. In nested loops, the inner loop completes all its passes for every single pass of the outer loop. Watch out for four common pitfalls: (i) Infinite loops (missing update or condition never becomes false); (ii) Off-by-one errors (writing <= instead of < on 0-indexed lengths); (iii) Wrong order in an else-if ladder; (iv) Testing exact == on binary doubles."
          }
        ],
        tables: [
          {
            caption: "Table 5.1: Choosing the Right C# Loop",
            headers: ["Loop", "Condition Tested", "Best Use"],
            rows: [
              ["while", "Before each pass", "Unknown number of passes; may run zero times"],
              ["do...while", "After each pass", "Menus and input validation; guaranteed to run at least once"],
              ["for", "Before each pass", "Known count or index-based traversal"],
              ["foreach", "Not applicable (enumerator)", "Visiting every item in an array or collection cleanly"]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m5-demo-2",
            title: "Worked Example 5.3: Menu-Driven Calculator & break/continue Trace",
            code: `// Trace continue (skips 5):
for (int n = 0; n < 8; n++)
{
    if (n == 5) continue;
    Console.Write(n + " ");
}
Console.WriteLine();

// Menu-driven arithmetic loop (do...while runs at least once)
int choice = 3; // Simulated exit after checking structure
do
{
    Console.WriteLine("1. Add  2. Multiply  3. Exit");
    if (choice == 3) Console.WriteLine("Exiting menu cleanly.");
} while (choice != 3);`,
            sampleInput: "",
            expectedOutput: `0 1 2 3 4 6 7 
1. Add  2. Multiply  3. Exit
Exiting menu cleanly.`,
            lineExplanations: [
              "Lines 2–6: Prints 0 1 2 3 4 6 7—when n == 5, continue skips Console.Write and advances to n = 6.",
              "Lines 10–15: do...while displays the menu at least once before testing choice != 3."
            ]
          }
        ],
        checkpoint: {
          question: "Trace the loop: `for (int i = 2; i <= 10; i += 4) Console.Write(i + \" \");` — what is printed?",
          options: [
            "2 4 6 8 10 ",
            "2 6 10 ",
            "2 6 ",
            "4 8 "
          ],
          correctIndex: 1,
          explanation: "Trace each pass: Pass 1: i = 2 (<= 10, prints 2, i becomes 6). Pass 2: i = 6 (<= 10, prints 6, i becomes 10). Pass 3: i = 10 (<= 10, prints 10, i becomes 14). Now 14 <= 10 is false, so output is `2 6 10 `."
        }
      }
    ],
    saqs: [
      { q: "1. Write a program which reads a mark and prints the grade on the scale of Figure 5.1.", a: "int m = int.Parse(Console.ReadLine());\nstring g = m >= 70 ? \"A\" : m >= 60 ? \"B\" : m >= 50 ? \"C\" : m >= 45 ? \"D\" : m >= 40 ? \"E\" : \"F\";\nConsole.WriteLine(g); // (Or an ordered else-if ladder)" },
      { q: "2. State one difference between while and do...while. Give a situation which needs do...while.", a: "while tests its condition before the first pass and may run zero times; do...while tests after the body and always runs at least once. Repeating an input validation prompt or displaying an interactive menu needs do...while." },
      { q: "3. Trace the loop for (int i = 2; i <= 10; i += 4) Console.Write(i + \" \"); and write the output.", a: "i takes values 2, 6, and 10. Output: 2 6 10" },
      { q: "4. Use Equation 5.3 to find the sum of the integers from 1 to 60.", a: "Sum = 60 × (60 + 1) / 2 = 60 × 61 / 2 = 1830." },
      { q: "5. Rewrite if (d == 1) s = \"Mon\"; else if (d == 2) s = \"Tue\"; else s = \"Other\"; as a switch expression.", a: "string s = d switch { 1 => \"Mon\", 2 => \"Tue\", _ => \"Other\" };" }
    ],
    summary: "Selection statements (if, else if, switch, ?:) choose among execution paths, while iteration statements (while, do...while, for, foreach) repeat blocks of code. break exits a loop immediately and continue skips to the next pass. Reliable flow control demands properly ordered conditions, terminating loop updates, and careful boundary checks."
  },

  // =========================================================================
  // MODULE 6: METHODS AND ARRAYS
  // =========================================================================
  {
    id: 6,
    code: "MODULE 6",
    sectionTitle: "Section 6: Methods and Arrays",
    shortTitle: "Methods & Arrays",
    icon: "bi-grid-3x3-gap",
    estimatedMinutes: 70,
    prerequisiteNote: "Unites procedural abstraction (methods) with indexed data structures (1D and 2D arrays).",
    lecturerIntro: "Methods give a clear name to a reusable task, and arrays store multiple values of the same type under a single identifier. In this module, we distinguish parameters from arguments, compare value passing with ref, out, and params, explore method overloading and recursion, and combine methods with arrays to build a complete Class Score Statistics analyser.",
    learningOutcomes: [
      "Declare and call methods with parameters and return values.",
      "Pass arguments by value, by reference (ref), and with out and params.",
      "Overload methods and write a simple recursive method.",
      "Declare, initialize, and traverse one-dimensional and two-dimensional arrays.",
      "Pass arrays to methods and use Array helper methods."
    ],
    connectionToPrior: "In Module 2 we sketched method skeletons for stepwise refinement; now we master every parameter modifier and combine methods with C# arrays.",
    diagramId: "array-layout",
    diagramTitle: "Figure 6.1: Memory Layout of a Five-Element Integer Array",
    diagramCaption: "marks = { 65, 72, 58, 90, 81 } has Length = 5 and valid zero-based indices 0 through 4 (Length - 1). Accessing marks[5] throws IndexOutOfRangeException!",
    lessons: [
      {
        id: "m6-l1",
        code: "6.1",
        title: "6.1 Methods: Parameters, ref/out/params, Overloading & Recursion",
        lecturerNote: "Be precise in your terminology: a PARAMETER is the variable declared in the method header, whereas an ARGUMENT is the actual value passed when calling the method. Also note how ref and out differ in initialization rules.",
        beginnerExtra: "With `ref`, the caller hands an already-initialized variable to the method to modify (like `Swap(ref p, ref q)`). With `out`, the caller hands an empty bucket that the method promises to fill before returning (like `TryDivide`).",
        advancedExtra: "Every recursive call pushes a new activation frame onto the call stack. Without a reachable base case (such as `if (n <= 1) return 1;` in Factorial), stack frames exhaust thread stack memory and trigger `StackOverflowException`.",
        blocks: [
          {
            heading: "6.1.1–6.1.3 Declaration, Scope & Parameter Passing Modes",
            body: "A method specifies an access modifier, return type (or void), name, parameter list, and body (or concise expression body `static int Square(int x) => x * x;`). Local variables exist only within their declaring method or block—keep scope narrow! Table 6.1 contrasts C#'s parameter modes: pass-by-value (default copy), `ref` (two-way reference, caller must initialize first), `out` (output parameter, method must assign before returning), `params` (variable argument count packed as an array), and optional parameters with default values (e.g., `string title = \"Mr.\"`)."
          },
          {
            heading: "6.1.4 Method Overloading & 6.1.5 Recursion",
            body: "Method overloading lets multiple methods share the same name when their parameter lists differ in count or types (resolved by the compiler at compile time, e.g., `Max(int, int)` vs `Max(double, double)` vs `Max(int, int, int)`). A recursive method calls itself on a smaller subproblem and requires a terminating base case plus a recursive step moving toward that base case, as in Equation 6.1: n! = n × (n - 1)! with 0! = 1."
          }
        ],
        tables: [
          {
            caption: "Table 6.1: Parameter Passing Modes in C#",
            headers: ["Mode", "Keyword", "Effect & Initialization Rule"],
            rows: [
              ["By value", "none (default)", "Method receives a copy; reassigning parameter does not alter caller's variable."],
              ["By reference", "ref", "Method operates directly on caller's variable. Caller MUST initialize variable first."],
              ["Output", "out", "Method MUST assign a value before returning. Caller needs NO initial value."],
              ["Variable count", "params", "Accepts zero or more comma-separated arguments packed into an array."],
              ["Optional", "= defaultVal", "Caller may omit the argument (or supply named arguments like title: \"Dr.\")."]
            ]
          }
        ],
        codeDemos: [
          {
            id: "m6-demo-1",
            title: "Swap (ref), TryDivide (out), Sum (params), Overloading & Factorial",
            code: `static void Swap(ref int x, ref int y) { int t = x; x = y; y = t; }
static int Sum(params int[] values) { int s = 0; foreach (int v in values) s += v; return s; }
static int Area(int side) => side * side;                     // overload 1: square
static int Area(int length, int width) => length * width;     // overload 2: rectangle
static long Factorial(int n) => n <= 1 ? 1 : n * Factorial(n - 1);

int p = 3, q = 8;
Swap(ref p, ref q);
Console.WriteLine($"Swapped: p={p}, q={q}");
Console.WriteLine($"Sum(4, 5, 6) = {Sum(4, 5, 6)}");
Console.WriteLine($"Square Area(5) = {Area(5)}, Rect Area(4,6) = {Area(4, 6)}");
Console.WriteLine($"Factorial(4) = {Factorial(4)}, Factorial(5) = {Factorial(5)}");`,
            sampleInput: "",
            expectedOutput: `Swapped: p=8, q=3
Sum(4, 5, 6) = 15
Square Area(5) = 25, Rect Area(4,6) = 24
Factorial(4) = 24, Factorial(5) = 120`,
            lineExplanations: [
              "Line 1: ref lets Swap exchange the caller's actual variables p and q.",
              "Line 2: params packs any number of int arguments into an int[] array.",
              "Lines 3–4: Two overloaded Area methods distinguished by parameter count.",
              "Line 5: Recursive Factorial with base case n <= 1 returning 1."
            ]
          }
        ],
        checkpoint: {
          question: "Trace Factorial(4): in what order are calls made, and what values return up the stack?",
          options: [
            "Calls Factorial(1)->(2)->(3)->(4), returning 24 immediately",
            "Calls Factorial(4)->Factorial(3)->Factorial(2)->Factorial(1); base case returns 1, then 2, then 6, then 24",
            "Calls Factorial(4)->Factorial(0), returning 0",
            "Throws StackOverflowException on n = 4"
          ],
          correctIndex: 1,
          explanation: "Spot on! Factorial(4) calls Factorial(3) -> Factorial(2) -> Factorial(1), which hits n <= 1 and returns 1; unwinding yields 2*1 = 2, 3*2 = 6, and 4*6 = 24."
        }
      },
      {
        id: "m6-l2",
        code: "6.2 & 6.3",
        title: "6.2 1D & 2D Arrays, Helper Methods & 6.3 Class Score Statistics",
        lecturerNote: "Remember from Module 3 that every C# array is a reference type! When you pass `scores` into `Average(scores)` or `Array.Sort(marks)`, the method receives a reference to the caller's array.",
        beginnerExtra: "In a 2D rectangular array `int[,] table = { {60, 70, 80}, {55, 65, 75} };`, `table.GetLength(0)` gives the number of rows (2), while `table.GetLength(1)` gives the number of columns (3).",
        advancedExtra: "Distinguish rectangular arrays `int[,]` (single contiguous block of r × c elements) from jagged arrays `int[][]` (an array of independent row arrays that may have varying lengths).",
        blocks: [
          {
            heading: "6.2.1–6.2.4 1D Arrays, Traversal, Helpers & 2D Arrays",
            body: "An array is a fixed-size, zero-indexed sequence of same-type elements (`int[] marks = { 65, 72, 58, 90, 81 };`). Valid indices run from `0` to `marks.Length - 1`; out-of-range access throws `IndexOutOfRangeException`. Useful static helper methods include `Array.Sort(marks)` (in-place ascending), `Array.Reverse(marks)`, `Array.IndexOf(marks, 72)`, and LINQ's `marks.Max()`. A rectangular 2D array uses a comma inside brackets (`int[,] table`), traversed with `GetLength(0)` (rows) and `GetLength(1)` (columns), whereas `int[][]` is a jagged array. Because arrays are reference types, modifying array elements inside a method alters the caller's array."
          }
        ],
        codeDemos: [
          {
            id: "m6-demo-2",
            title: "Worked Example 6.3: Class Score Statistics (Highest, Lowest & Average)",
            code: `static double Average(int[] data)
{
    int total = 0;
    foreach (int x in data) total += x;
    return (double)total / data.Length;
}

static int Highest(int[] data)
{
    int best = data[0];
    for (int i = 1; i < data.Length; i++)
        if (data[i] > best) best = data[i];
    return best;
}

static int Lowest(int[] data)
{
    int low = data[0];
    foreach (int x in data)
        if (x < low) low = x;
    return low;
}

int[] scores = { 65, 72, 58, 90 };
Console.WriteLine($"Highest: {Highest(scores)}");
Console.WriteLine($"Lowest:  {Lowest(scores)}");
Console.WriteLine($"Average: {Average(scores):F2}");`,
            sampleInput: "",
            expectedOutput: `Highest: 90
Lowest:  58
Average: 71.25`,
            lineExplanations: [
              "Line 5: Casts (double)total before dividing by data.Length so 285 / 4 produces 71.25 instead of 71!",
              "Lines 10–13: Initializes best to data[0] and scans indices 1..Length-1.",
              "Lines 18–21: Scans all elements with foreach to find minimum score."
            ]
          }
        ],
        checkpoint: {
          question: "In `int[,] table = { { 60, 70, 80 }, { 55, 65, 75 } };`, what value does `table[1, 2]` return?",
          options: [
            "70",
            "65",
            "75",
            "Throws IndexOutOfRangeException"
          ],
          correctIndex: 2,
          explanation: "Row indices and column indices both start at 0! Row 1 is the second row `{ 55, 65, 75 }`, and column 2 is its third element, which is `75`."
        }
      }
    ],
    saqs: [
      { q: "1. Differentiate a parameter from an argument and pass-by-value from pass-by-reference.", a: "A parameter is the variable declared in the method signature; an argument is the actual value passed at the call site. Pass-by-value sends an independent copy, whereas pass-by-reference (ref or out) lets the method modify the caller's variable." },
      { q: "2. Write a method IsEven which returns true for an even integer, and a loop which prints the even numbers from 1 to 20 using it.", a: "static bool IsEven(int n) => n % 2 == 0;\nfor (int i = 1; i <= 20; i++)\n    if (IsEven(i)) Console.WriteLine(i);" },
      { q: "3. Explain method overloading. Write two overloaded Area methods, one for a square and one for a rectangle.", a: "Method overloading gives multiple methods the same name with different parameter lists.\nstatic int Area(int side) => side * side;\nstatic int Area(int length, int width) => length * width;" },
      { q: "4. Trace Factorial(4) and list the calls in order.", a: "Factorial(4) calls Factorial(3) -> Factorial(2) -> Factorial(1). Factorial(1) returns 1; results unwind as 2, then 6, then 24." },
      { q: "5. Write code that declares an array of seven integers, fills it with the squares of 1 to 7, and prints the elements in reverse order.", a: "int[] sq = new int[7];\nfor (int i = 0; i < 7; i++) sq[i] = (i + 1) * (i + 1);\nfor (int i = sq.Length - 1; i >= 0; i--) Console.WriteLine(sq[i]);" }
    ],
    summary: "Methods encapsulate tasks with typed parameters and return values, supporting ref, out, params, optional defaults, compile-time overloading, and recursion. Arrays hold fixed-size indexed sequences (1D rectangular or 2D matrices) as reference types, enabling shared access across helper and statistical methods."
  }
];
