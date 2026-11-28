/**
 * BUI-CSC 307: Programming with C#
 * Practical Programming Laboratory & Progressive Course Portfolio
 * Lecturer: Simeon A. Adedokun | Bowen University, Iwo, Nigeria
 *
 * Categories:
 *  - Guided Practice
 *  - Independent Practice
 *  - Challenge Exercise
 *  - Debugging Exercise
 *  - Real-World Portfolio Task
 */

window.CSC307_LAB_EXERCISES = [
  // MODULE 1
  {
    id: "lab-m1-hello",
    module: 1,
    portfolioStep: 1,
    portfolioTitle: "Console Greeting Application",
    title: "HelloNigeria & Student Onboarding Console App",
    category: "Guided Practice",
    difficulty: "Beginner",
    executionMode: "Interactive Walkthrough + External Compiler / Visual Studio",
    objective: "Create, compile, and run a structured C# console application using Console.Write, Console.ReadLine, and $ string interpolation.",
    description: "Build the classic HelloNigeria console application from Section 1.4, extending it to ask a newly admitted Bowen University student for their full name, matriculation number, and department, then display a formatted welcome banner.",
    requirements: [
      "Include `using System;`, a `namespace`, a `Program` class, and `static void Main(string[] args)` (or clean C# 12 top-level statements).",
      "Prompt the user with `Console.Write` so input is typed on the same line.",
      "Read name, matriculation number, and department using `Console.ReadLine()`.",
      "Output a single interpolated welcome line using `$\"...\"`."
    ],
    expectedBehaviour: "Prompts sequentially for three strings and prints the combined welcome statement without missing semicolons or case errors.",
    sampleInput: "Felix Adedokun\n22/CSC/0045\nSoftware Engineering",
    expectedOutput: `Hello, Nigeria!
Full Name: Felix Adedokun
Matric No: 22/CSC/0045
Department: Software Engineering
Welcome, Felix Adedokun (22/CSC/0045), to the Department of Software Engineering!`,
    starterCode: `using System;

namespace HelloNigeria
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello, Nigeria!");

            // TODO: Prompt for Full Name, Matric No, and Department
            // TODO: Print interpolated welcome message
        }
    }
}`,
    solutionCode: `using System;

namespace HelloNigeria
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello, Nigeria!");

            Console.Write("Full Name: ");
            string name = Console.ReadLine();

            Console.Write("Matric No: ");
            string matric = Console.ReadLine();

            Console.Write("Department: ");
            string dept = Console.ReadLine();

            Console.WriteLine($"Welcome, {name} ({matric}), to the Department of {dept}!");
        }
    }
}`,
    hints: [
      "Use `Console.Write(\"Full Name: \");` rather than `WriteLine` when you want the cursor to remain beside the prompt.",
      "Prefix your final output string with `$` so `{name}`, `{matric}`, and `{dept}` are evaluated."
    ],
    solutionExplanation: "The program imports `System`, defines `Main` as the entry point, captures three keyboard lines into `string` variables, and uses `$` string interpolation to assemble the welcome banner cleanly.",
    criteria: [
      "Valid C# syntax with semicolons and exact PascalCase (`Console.WriteLine`, `Console.ReadLine`)",
      "Captures all three inputs into `string` variables",
      "Uses `$` string interpolation accurately"
    ],
    requiredTokens: ["Console.ReadLine", "Console.WriteLine", "$"]
  },

  // MODULE 2
  {
    id: "lab-m2-results",
    module: 2,
    portfolioStep: 2,
    portfolioTitle: "Student Result Processor",
    title: "Stepwise Refinement: Five-Course Student Result Processor",
    category: "Real-World Portfolio Task",
    difficulty: "Beginner",
    executionMode: "Interactive Walkthrough + External Compiler / Visual Studio",
    objective: "Decompose a result-processing problem via stepwise refinement into high-cohesion, low-coupling C# methods.",
    description: "Translate Section 2.3.2's Level 1 & Level 2 pseudocode into a modular C# program with three dedicated static methods: `ReadScores()`, `AssignGrade(double avg)`, and `DisplayReport(double total, double avg, string grade)`.",
    requirements: [
      "Keep high cohesion: each method performs ONE clear responsibility.",
      "Keep low coupling: pass `total`, `average`, and `grade` via parameters and return values—no shared global fields.",
      "Compute the arithmetic mean according to Equation 2.1 (`total / scores.Length`).",
      "Format the average to two decimal places (`:F2`)."
    ],
    expectedBehaviour: "Reads 5 course scores, computes total and mean, assigns letter grade (A/B/C/F), and prints a clean summary line.",
    sampleInput: "65\n72\n58\n90\n81",
    expectedOutput: `Total: 366, Average: 73.20, Grade: A`,
    starterCode: `using System;
using System.Linq;

double[] scores = ReadScores();
// TODO: Compute total, average, call AssignGrade and DisplayReport

static double[] ReadScores()
{
    // TODO: Read 5 scores into a double[5] array and return it
    return new double[5];
}

static string AssignGrade(double avg)
{
    // TODO: Return A (>=70), B (>=60), C (>=50), else F
    return "F";
}

static void DisplayReport(double total, double avg, string grade)
{
    // TODO: Print Total, Average (:F2), and Grade
}`,
    solutionCode: `using System;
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
    hints: [
      "Use `scores.Sum()` (with `using System.Linq;`) or a `foreach` loop to sum the 5 elements.",
      "Order `if (avg >= 70)` down to `if (avg >= 50)` so higher averages match first."
    ],
    solutionExplanation: "Each Level 1 pseudocode step maps to one focused static method. Data flows strictly via method arguments and return values, exemplifying high cohesion and low coupling.",
    criteria: [
      "Implements `ReadScores`, `AssignGrade`, and `DisplayReport` as separate methods",
      "Computes mean accurately and formats with `:F2`",
      "Avoids global state variables"
    ],
    requiredTokens: ["ReadScores", "AssignGrade", "DisplayReport", ":F2"]
  },

  // MODULE 3
  {
    id: "lab-m3-fee",
    module: 3,
    portfolioStep: 3,
    portfolioTitle: "University Fee & VAT Calculator",
    title: "Naira Fee Calculator with 7.5% VAT & Circle Geometry Check",
    category: "Real-World Portfolio Task",
    difficulty: "Beginner",
    executionMode: "Browser Interactive Simulator + Visual Studio",
    browserSimType: "fee-calculator",
    objective: "Apply `const decimal`, exact monetary arithmetic (`m` suffix), operator precedence, and `:N2` currency formatting.",
    description: "Develop Section 3.4's university bookstore/fee calculator in naira. Read an item's unit price (`decimal`) and quantity (`int`), apply a compile-time constant `VatRate = 0.075m` (7.5%), and print the subtotal, VAT, and total payable formatted to two decimal places with thousands separators (`:N2`).",
    requirements: [
      "Declare `const decimal VatRate = 0.075m;` using the `m` decimal suffix.",
      "Use `decimal` (NOT `double` or `float`) for `price`, `subtotal`, `vat`, and `total`.",
      "Follow C# camelCase naming conventions for local variables.",
      "Format all three monetary outputs using `:N2`."
    ],
    expectedBehaviour: "Computes exact base-10 naira amounts without binary floating-point drift.",
    sampleInput: "15850.75\n2",
    expectedOutput: `Subtotal: 31,701.50
VAT (7.5%): 2,377.61
Total: 34,079.11`,
    starterCode: `using System;

const decimal VatRate = 0.075m;

// TODO: Read decimal price and int qty
// TODO: Compute subtotal, vat, and total using decimal
// TODO: Display Subtotal, VAT, and Total with :N2`,
    solutionCode: `using System;

const decimal VatRate = 0.075m;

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
    hints: [
      "Remember the `m` suffix on `0.075m`; without `m`, `0.075` is a `double` and won't multiply with `decimal`.",
      "Use `{total:N2}` inside an interpolated `$` string for `34,079.11` formatting."
    ],
    solutionExplanation: "Using 128-bit `decimal` guarantees exact base-10 financial representation, and `:N2` formats thousands commas and kobo cleanly.",
    criteria: [
      "Uses `const decimal VatRate = 0.075m;`",
      "Declares monetary variables as `decimal`",
      "Formats output with `:N2`"
    ],
    requiredTokens: ["const decimal", "0.075m", "decimal", ":N2"]
  },

  // MODULE 4
  {
    id: "lab-m4-matric-email",
    module: 4,
    portfolioStep: 4,
    portfolioTitle: "Matriculation Validator & Email Generator",
    title: "Student Matriculation Validator & Institutional Email Generator",
    category: "Real-World Portfolio Task",
    difficulty: "Intermediate",
    executionMode: "Browser Interactive Simulator + Visual Studio",
    browserSimType: "matric-email",
    objective: "Combine `Trim()`, `ToUpper()`/`ToLower()`, `Split()`, `int.TryParse`, and the `^1` index-from-end operator to validate IDs and generate institutional email addresses.",
    description: "Build a two-part student onboarding utility from Section 4.3: (1) Validate a matriculation number matching `YY/DDD/SSSS` (e.g., `22/CSC/0045`, where year >= 15, department is 3 letters, and serial > 0 using `int.TryParse`); (2) Read the student's full name (surname last) and generate `firstname.surname@bowen.edu.ng` even if middle names or extra spaces are typed.",
    requirements: [
      "Normalize whitespace and casing with `.Trim()`, `.ToUpper()`, and `.ToLower()`.",
      "Use `int.TryParse` (never `int.Parse`) so malformed matric numbers do not throw exceptions.",
      "Split full name with `StringSplitOptions.RemoveEmptyEntries` and select the surname with `names[^1]`."
    ],
    expectedBehaviour: "Accepts valid matric numbers, rejects malformed ones calmly, and constructs lowercase `first.last@bowen.edu.ng`.",
    sampleInput: "22/csc/0045\n  Felix   Ayoadeola  Adedokun ",
    expectedOutput: `Valid matric number.
Generated Email: felix.adedokun@bowen.edu.ng`,
    starterCode: `using System;

Console.Write("Matric No (YY/DDD/SSSS): ");
string matric = Console.ReadLine().Trim().ToUpper();
// TODO: Split on '/' and validate 3 parts with int.TryParse

Console.Write("Full Name (Surname last): ");
string full = Console.ReadLine().Trim();
// TODO: Split removing empty entries and format first.last@bowen.edu.ng using ^1`,
    solutionCode: `using System;

Console.Write("Matric No (YY/DDD/SSSS): ");
string matric = Console.ReadLine().Trim().ToUpper();
string[] parts = matric.Split('/');

bool valid = parts.Length == 3
    && int.TryParse(parts[0], out int year) && year >= 15
    && parts[1].Length == 3
    && int.TryParse(parts[2], out int serial) && serial > 0;

Console.WriteLine(valid ? "Valid matric number." : "Invalid format.");

Console.Write("Full Name (Surname last): ");
string full = Console.ReadLine().Trim();
string[] names = full.Split(' ', StringSplitOptions.RemoveEmptyEntries);
string email = $"{names[0].ToLower()}.{names[^1].ToLower()}@bowen.edu.ng";
Console.WriteLine($"Generated Email: {email}");`,
    hints: [
      "Short-circuit `parts.Length == 3 && ...` FIRST so `parts[0]`, `parts[1]`, and `parts[2]` never throw `IndexOutOfRangeException`.",
      "`names[^1]` always retrieves the last word regardless of whether the student entered 2, 3, or 4 names."
    ],
    solutionExplanation: "Because strings are immutable, chaining `.Trim().ToUpper()` produces clean normalized copies. `int.TryParse` guards numeric fields without exceptions, and `names[^1]` indexes from the end for the surname.",
    criteria: [
      "Uses `Trim()`, `Split()`, and `int.TryParse` safely",
      "Uses `StringSplitOptions.RemoveEmptyEntries` and `^1` for surname extraction",
      "Produces lowercase `@bowen.edu.ng` address"
    ],
    requiredTokens: ["Trim", "Split", "TryParse", "^1"]
  },

  // MODULE 5
  {
    id: "lab-m5-grade-menu",
    module: 5,
    portfolioStep: 5,
    portfolioTitle: "University Grade & Menu Calculator",
    title: "Nigerian University Grade Calculator & Menu-Driven Arithmetic App",
    category: "Guided Practice",
    difficulty: "Intermediate",
    executionMode: "Browser Interactive Simulator + Visual Studio",
    browserSimType: "grade-calculator",
    objective: "Write properly ordered `else-if` / `switch` selection ladders and post-test `do...while` interactive menus.",
    description: "Implement a menu-driven console utility using `do...while` that lets a student choose: (1) Compute Letter Grade on the Nigerian university scale A (70–100), B (60–69), C (50–59), D (45–49), E (40–44), F (<40); (2) Sum 1..N using a `for` loop and verify against Equation 5.3; (3) Exit.",
    requirements: [
      "Wrap the repeating menu inside a `do { ... } while (choice != 3);` loop.",
      "Validate menu and score input with `int.TryParse`.",
      "Order grade thresholds strictly from `>= 70` down to `>= 40`."
    ],
    expectedBehaviour: "Displays the menu at least once, processes valid choices accurately, rejects out-of-range scores (<0 or >100), and exits cleanly on 3.",
    sampleInput: "1\n67\n3",
    expectedOutput: `1. Grade Calculator  2. Sum 1..N  3. Exit
Score 67 -> Grade: B
Exiting application.`,
    starterCode: `using System;

int choice;
do
{
    Console.WriteLine("1. Grade Calculator  2. Sum 1..N  3. Exit");
    Console.Write("Choice: ");
    if (!int.TryParse(Console.ReadLine(), out choice)) choice = 0;

    // TODO: Handle choice 1 (A/B/C/D/E/F scale), choice 2 (for loop sum), and invalid choices
} while (choice != 3);`,
    solutionCode: `using System;

int choice;
do
{
    Console.WriteLine("1. Grade Calculator  2. Sum 1..N  3. Exit");
    Console.Write("Choice: ");
    if (!int.TryParse(Console.ReadLine(), out choice)) choice = 0;

    if (choice == 1)
    {
        Console.Write("Enter score (0-100): ");
        if (int.TryParse(Console.ReadLine(), out int score) && score >= 0 && score <= 100)
        {
            string grade;
            if (score >= 70) grade = "A";
            else if (score >= 60) grade = "B";
            else if (score >= 50) grade = "C";
            else if (score >= 45) grade = "D";
            else if (score >= 40) grade = "E";
            else grade = "F";
            Console.WriteLine($"Score {score} -> Grade: {grade}");
        }
        else Console.WriteLine("Enter a valid score between 0 and 100.");
    }
    else if (choice == 2)
    {
        Console.Write("Enter N: ");
        if (int.TryParse(Console.ReadLine(), out int n) && n >= 1)
        {
            int sum = 0;
            for (int i = 1; i <= n; i++) sum += i;
            Console.WriteLine($"Loop Sum = {sum}, Formula = {n * (n + 1) / 2}");
        }
    }
    else if (choice != 3)
        Console.WriteLine("Invalid menu option.");
} while (choice != 3);
Console.WriteLine("Exiting application.");`,
    hints: [
      "Check `score >= 70` first, then `>= 60`, `>= 50`, `>= 45`, `>= 40`, and `else \"F\"`.",
      "Don't forget the semicolon at the end of `} while (choice != 3);`!"
    ],
    solutionExplanation: "The post-test `do...while` guarantees the menu appears before checking `choice != 3`, while the descending `else-if` ladder avoids Pitfall 5.4(iii).",
    criteria: [
      "Uses `do...while` for menu repetition",
      "Implements all 6 Nigerian university grade bands (A, B, C, D, E, F) in descending order",
      "Validates user input with `int.TryParse`"
    ],
    requiredTokens: ["do", "while", ">= 70", ">= 45", ">= 40"]
  },

  // MODULE 6 (Exercise A: Portfolio Class Score Analyser)
  {
    id: "lab-m6-stats",
    module: 6,
    portfolioStep: 6,
    portfolioTitle: "Class Score Analyser & String Vowel Utility",
    title: "Class Score Statistics (Highest, Lowest, Average) & CountVowels Utility",
    category: "Independent Practice",
    difficulty: "Intermediate",
    executionMode: "Browser Interactive Simulator + Visual Studio",
    browserSimType: "score-analyser",
    objective: "Write reusable array statistics methods (`Average`, `Highest`, `Lowest`) alongside a character-inspection utility method `CountVowels(string text)`.",
    description: "Build a utility suite combining Section 6.1 and Section 6.3: implement `Average(int[] data)`, `Highest(int[] data)`, and `Lowest(int[] data)` for an array of student scores, plus a helper method `CountVowels(string s)` that returns how many vowels (`a, e, i, o, u` in upper or lower case) appear in a course title.",
    requirements: [
      "Cast `(double)total / data.Length` in `Average` so fractional averages are preserved.",
      "Initialize `best = data[0]` and `low = data[0]` rather than `0` (so `Lowest` works for all positive scores!).",
      "In `CountVowels(string s)`, count `'a','e','i','o','u'` case-insensitively using `foreach (char c in s.ToLower())`."
    ],
    expectedBehaviour: "Computes exact highest, lowest, 2-decimal mean, and case-insensitive vowel count.",
    sampleInput: "Scores: 65, 72, 58, 90 | Text: Programming with C#",
    expectedOutput: `Highest: 90
Lowest:  58
Average: 71.25
Vowels in 'Programming with C#': 4`,
    starterCode: `using System;

static double Average(int[] data)
{
    // TODO: Sum elements and return floating-point mean
    return 0;
}

static int Highest(int[] data) { /* TODO */ return 0; }
static int Lowest(int[] data)  { /* TODO */ return 0; }

static int CountVowels(string text)
{
    // TODO: Count a, e, i, o, u in either upper or lower case
    return 0;
}

int[] scores = { 65, 72, 58, 90 };
Console.WriteLine($"Highest: {Highest(scores)}, Lowest: {Lowest(scores)}, Average: {Average(scores):F2}");
Console.WriteLine($"Vowels: {CountVowels("Programming with C#")}");`,
    solutionCode: `using System;

static double Average(int[] data)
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

static int CountVowels(string text)
{
    int count = 0;
    foreach (char c in text.ToLower())
    {
        if ("aeiou".Contains(c))
            count++;
    }
    return count;
}

int[] scores = { 65, 72, 58, 90 };
Console.WriteLine($"Highest: {Highest(scores)}");
Console.WriteLine($"Lowest:  {Lowest(scores)}");
Console.WriteLine($"Average: {Average(scores):F2}");
Console.WriteLine($"Vowels in 'Programming with C#': {CountVowels("Programming with C#")}");`,
    hints: [
      "If you initialized `int low = 0;` instead of `data[0]`, `Lowest({65, 72, 58, 90})` would wrongly return `0`!",
      "`\"aeiou\".Contains(char.ToLower(c))` checks all five vowels cleanly."
    ],
    solutionExplanation: "Passing `int[] scores` passes the array reference without copying all elements, `(double)total` prevents integer truncation, and `CountVowels` iterates characters cleanly with `foreach`.",
    criteria: [
      "Implements `Average`, `Highest`, `Lowest` accurately",
      "Implements case-insensitive `CountVowels(string)` returning `int`",
      "Avoids integer division truncation in `Average`"
    ],
    requiredTokens: ["Average", "Highest", "Lowest", "CountVowels", "(double)"]
  },

  // MODULE 7 (Debugging Exercise)
  {
    id: "lab-m7-debug",
    module: 7,
    portfolioStep: 7,
    portfolioTitle: "Defensive Score Validator & Fault Repair",
    title: "Bug Hunt & Custom InvalidScoreException Handler",
    category: "Debugging Exercise",
    difficulty: "Intermediate",
    executionMode: "Interactive Walkthrough + Visual Studio",
    objective: "Diagnose and repair three defects in a broken C# method and enforce domain validation with a custom exception and `try-catch-finally`.",
    description: "Inspect the buggy starter code from Section 7.1.4 & SAQ 5. Repair the array boundary bug (`<=`), the integer division bug, and the missing empty-array guard clause, then add `InvalidScoreException` to reject any individual score outside `0..100`.",
    requirements: [
      "Define `public class InvalidScoreException : Exception` passing a clear message to `: base(...)`.",
      "Fix `i <= d.Length` to `i < d.Length`.",
      "Throw `InvalidScoreException` if any element in `d` is `< 0` or `> 100`.",
      "Test inside a `try-catch-finally` block."
    ],
    expectedBehaviour: "Catches out-of-range scores cleanly without crashing with `IndexOutOfRangeException`, and always runs `finally`.",
    sampleInput: "{ 70, 85, 105 }",
    expectedOutput: `Caught InvalidScoreException: Score 105 is outside 0 to 100.
Audit finished.`,
    starterCode: `using System;

// BUGGY STARTER CODE - Find and fix the faults, and add InvalidScoreException!
static double SafeClassAverage(int[] d)
{
    int total = 0;
    for (int i = 0; i <= d.Length; i++)   // Fault 1?
    {
        total += d[i];                    // Missing 0..100 validation?
    }
    return total / d.Length;              // Fault 2? What if d is empty?
}`,
    solutionCode: `using System;

public class InvalidScoreException : Exception
{
    public InvalidScoreException(int s)
        : base($"Score {s} is outside 0 to 100.") { }
}

static double SafeClassAverage(int[] d)
{
    if (d == null || d.Length == 0)
        throw new ArgumentException("Score array cannot be null or empty.");

    int total = 0;
    for (int i = 0; i < d.Length; i++)
    {
        if (d[i] < 0 || d[i] > 100)
            throw new InvalidScoreException(d[i]);
        total += d[i];
    }
    return (double)total / d.Length;
}

try
{
    Console.WriteLine(SafeClassAverage(new[] { 70, 85, 105 }));
}
catch (InvalidScoreException ex)
{
    Console.WriteLine($"Caught InvalidScoreException: {ex.Message}");
}
finally
{
    Console.WriteLine("Audit finished.");
}`,
    hints: [
      "Check three lines in `SafeClassAverage`: null/empty guard at top, `< d.Length` in loop header, and `(double)total` on return.",
      "Place `catch (InvalidScoreException ex)` before any general `catch (Exception)`."
    ],
    solutionExplanation: "Combining guard clauses, exact `< d.Length` bounds, explicit `(double)` casting, and a domain-specific `InvalidScoreException` satisfies all defensive programming principles of Section 7.3.",
    criteria: [
      "Repairs `<=` off-by-one error and integer division",
      "Adds null/empty guard clause and `InvalidScoreException`",
      "Demonstrates `try-catch-finally`"
    ],
    requiredTokens: ["InvalidScoreException", "Exception", "< d.Length", "finally"]
  },

  // MODULE 8
  {
    id: "lab-m8-bank",
    module: 8,
    portfolioStep: 8,
    portfolioTitle: "Encapsulated Bank Account System",
    title: "Encapsulated BankAccount Class with Deposit, Withdrawal & Compound Interest",
    category: "Real-World Portfolio Task",
    difficulty: "Intermediate",
    executionMode: "Browser Interactive Simulator + Visual Studio",
    browserSimType: "bank-account",
    objective: "Implement private state, auto-incremented static account numbers, validated properties/methods, compound interest, and custom exception handling.",
    description: "Implement Section 8.3's complete `BankAccount` class. Protect `_balance` as `private decimal`, auto-generate `ACC1000`, `ACC1001` via a `private static int _nextNumber`, validate `Deposit` and `Withdraw` (throwing `InsufficientFundsException` when `amount > _balance`), and support `AddInterest(decimal annualRate, int years)`.",
    requirements: [
      "Keep `_balance` and `_nextNumber` strictly `private`.",
      "Expose `AccountNumber`, `Owner`, and read-only `Balance => _balance`.",
      "Reject zero or negative deposits/withdrawals with `ArgumentException`.",
      "Throw `InsufficientFundsException` carrying `Shortfall` when funds are insufficient."
    ],
    expectedBehaviour: "Prevents invalid direct balance tampering, reports exact shortfall on over-withdrawal, and compounds annual interest accurately.",
    sampleInput: "Owner: Ngozi Okafor, Opening: 50000, Deposit: 25000, Withdraw: 100000, Interest: 10% for 2 yrs",
    expectedOutput: `Insufficient funds. Short by 25,000.00.
ACC1000 | Ngozi Okafor | 90,750.00`,
    starterCode: `using System;

public class InsufficientFundsException : Exception
{
    public decimal Shortfall { get; }
    public InsufficientFundsException(decimal shortfall)
        : base($"Insufficient funds. Short by {shortfall:N2}.") => Shortfall = shortfall;
}

public class BankAccount
{
    // TODO: private static _nextNumber = 1000 and private decimal _balance
    // TODO: Properties AccountNumber, Owner, Balance
    // TODO: Constructor, Deposit, Withdraw, AddInterest, ToString
}`,
    solutionCode: `using System;

public class InsufficientFundsException : Exception
{
    public decimal Shortfall { get; }
    public InsufficientFundsException(decimal shortfall)
        : base($"Insufficient funds. Short by {shortfall:N2}.") => Shortfall = shortfall;
}

public class BankAccount
{
    private static int _nextNumber = 1000;
    private decimal _balance;

    public string AccountNumber { get; }
    public string Owner { get; }
    public decimal Balance => _balance;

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
        if (amount > _balance) throw new InsufficientFundsException(amount - _balance);
        _balance -= amount;
    }

    public void AddInterest(decimal annualRate, int years)
    {
        _balance *= (decimal)Math.Pow(1 + (double)annualRate, years);
    }

    public override string ToString() => $"{AccountNumber} | {Owner} | {_balance:N2}";
}`,
    hints: [
      "Use `public decimal Balance => _balance;` so external callers can inspect the balance without having a `set` accessor.",
      "Compute shortfall as `amount - _balance` when `amount > _balance`."
    ],
    solutionExplanation: "`BankAccount` encapsulates all financial rules inside the class boundary: no external code can bypass `Deposit` or `Withdraw` to corrupt `_balance`.",
    criteria: [
      "Uses `private decimal _balance` and `private static int _nextNumber`",
      "Validates deposits/withdrawals and throws `InsufficientFundsException`",
      "Computes compound interest via Equation 8.1"
    ],
    requiredTokens: ["private decimal", "private static", "Deposit", "Withdraw", "InsufficientFundsException"]
  },

  // MODULE 9
  {
    id: "lab-m9-payroll",
    module: 9,
    portfolioStep: 9,
    portfolioTitle: "Polymorphic University Payroll & Shape Engine",
    title: "University Payroll System Using Inheritance & IPayable Interface",
    category: "Challenge Exercise",
    difficulty: "Advanced",
    executionMode: "Interactive Walkthrough + Visual Studio",
    objective: "Combine base-class constructor chaining (`: base(...)`), `virtual`/`override` polymorphism, and the `IPayable` interface across multiple payee categories.",
    description: "Model a university payroll run from Section 9.4: define `Person`, `IPayable` (`decimal CalculatePay()`), `IReportable` (`string Report()`), a derived `Lecturer : Person, IPayable, IReportable` (monthly salary + research allowance), and an independent `Contractor : IPayable` (hourly rate × hours). Process all payees polymorphically in one `List<IPayable>`.",
    requirements: [
      "Chain `: base(name, age)` in `Lecturer`'s constructor.",
      "Implement `IPayable` in both `Lecturer` and `Contractor`.",
      "Iterate `List<IPayable>` to compute the grand total payroll in naira (`:N2`)."
    ],
    expectedBehaviour: "Calculates each payee's specific earnings at runtime via interface polymorphism and prints total university disbursement.",
    sampleInput: "Dr. Bello (Salary 450,000 + Allowance 50,000) & Lab Contractor (5,000 × 40 hrs)",
    expectedOutput: `Dr. Bello earns 500,000.00
Total payroll: 700,000.00`,
    starterCode: `using System;
using System.Collections.Generic;

public interface IPayable { decimal CalculatePay(); }
public interface IReportable { string Report(); }

public class Person
{
    public string Name { get; }
    public int Age { get; }
    public Person(string name, int age) { Name = name; Age = age; }
}

// TODO: Implement Lecturer : Person, IPayable, IReportable
// TODO: Implement Contractor : IPayable
// TODO: Sum CalculatePay() over List<IPayable>`,
    solutionCode: `using System;
using System.Collections.Generic;

public interface IPayable { decimal CalculatePay(); }
public interface IReportable { string Report(); }

public class Person
{
    public string Name { get; }
    public int Age { get; }
    public Person(string name, int age) { Name = name; Age = age; }
}

public class Lecturer : Person, IPayable, IReportable
{
    public decimal MonthlySalary { get; }
    public decimal Allowance { get; }

    public Lecturer(string name, int age, decimal salary, decimal allowance = 0m)
        : base(name, age)
    {
        MonthlySalary = salary;
        Allowance = allowance;
    }

    public decimal CalculatePay() => MonthlySalary + Allowance;
    public string Report() => $"{Name} earns {CalculatePay():N2}";
}

public class Contractor : IPayable
{
    public decimal HourlyRate { get; init; }
    public int Hours { get; init; }
    public decimal CalculatePay() => HourlyRate * Hours;
}

var drBello = new Lecturer("Dr. Bello", 45, 450000m, 50000m);
Console.WriteLine(drBello.Report());

List<IPayable> payees = new() { drBello, new Contractor { HourlyRate = 5000m, Hours = 40 } };
decimal total = 0m;
foreach (IPayable p in payees) total += p.CalculatePay();
Console.WriteLine($"Total payroll: {total:N2}");`,
    hints: [
      "In `public class Lecturer : Person, IPayable, IReportable`, the base class `Person` MUST appear first before any interfaces.",
      "Program to the `IPayable` interface in your `foreach` loop so any future staff or vendor class plugs right in."
    ],
    solutionExplanation: "C# single class inheritance (`: Person`) shares identity, while multiple interfaces (`IPayable, IReportable`) allow `Lecturer` and `Contractor` to participate in the same payroll pipeline.",
    criteria: [
      "Places base class before interfaces and chains `: base(name, age)`",
      "Implements `IPayable` across both `Lecturer` and `Contractor`",
      "Computes polymorphic total over `List<IPayable>`"
    ],
    requiredTokens: ["IPayable", ": base(", "CalculatePay", "List<IPayable>"]
  },

  // MODULE 10
  {
    id: "lab-m10-linq",
    module: 10,
    portfolioStep: 10,
    portfolioTitle: "LINQ Student Records & Course Dictionary",
    title: "Student Academic Records Manager with List<T>, Dictionary & LINQ",
    category: "Real-World Portfolio Task",
    difficulty: "Intermediate",
    executionMode: "Browser Interactive Simulator + Visual Studio",
    browserSimType: "linq-explorer",
    objective: "Combine `List<Student>`, `Dictionary<string, int>`, and LINQ (`Where`, `OrderByDescending`, `Select`, `GroupBy`, `Average`, `ToList`) to analyse student academic standing.",
    description: "Build Section 10's Student Records Analytics tool: (1) Store 5 courses and credit units in a `Dictionary<string, int>` and print total semester units; (2) Query a `List<Student>` with LINQ to list First-Class/Second-Upper honours students (`Cgpa >= 4.0`) sorted descending, find learners on academic probation (`Cgpa < 3.0`), and group students by Department with count and mean CGPA.",
    requirements: [
      "Use `Dictionary<string, int>` for course unit lookup and total calculation.",
      "Use LINQ `Where`, `OrderByDescending`, `Select`, and `GroupBy`.",
      "Materialise a filtered query with `.ToList()` to demonstrate snapshot behaviour."
    ],
    expectedBehaviour: "Outputs total course units, sorted honours list, probation list, and departmental summary statistics.",
    sampleInput: "5 students across Software Engineering & Computer Science",
    expectedOutput: `Total Semester Units: 11
Honours (>=4.0): Felix (4.52), Adetola (4.10)
Probation (<3.0): Emeka
Software Engineering: 3 students, Avg CGPA 3.76
Computer Science: 2 students, Avg CGPA 3.85`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

public record Student(string Name, string Dept, int Level, double Cgpa);

var courses = new Dictionary<string, int>
{
    ["CSC 307"] = 2, ["CSC 301"] = 3, ["SEN 201"] = 2, ["CSC 309"] = 2, ["CYB 201"] = 2
};
// TODO: Print total units, create List<Student>, and run the 3 LINQ queries`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

public record Student(string Name, string Dept, int Level, double Cgpa);

var courses = new Dictionary<string, int>
{
    ["CSC 307"] = 2, ["CSC 301"] = 3, ["SEN 201"] = 2, ["CSC 309"] = 2, ["CYB 201"] = 2
};
Console.WriteLine($"Total Semester Units: {courses.Values.Sum()}");

var students = new List<Student>
{
    new("Felix",   "Software Engineering", 300, 4.52),
    new("Adeola",  "Computer Science",     300, 3.60),
    new("Ngozi",   "Software Engineering", 200, 3.95),
    new("Adetola", "Computer Science",     400, 4.10),
    new("Emeka",   "Software Engineering", 300, 2.80)
};

var honours = students
    .Where(s => s.Cgpa >= 4.0)
    .OrderByDescending(s => s.Cgpa)
    .Select(s => $"{s.Name} ({s.Cgpa:F2})")
    .ToList();
Console.WriteLine("Honours (>=4.0): " + string.Join(", ", honours));

var probation = students.Where(s => s.Cgpa < 3.0).Select(s => s.Name);
Console.WriteLine("Probation (<3.0): " + string.Join(", ", probation));

var byDept = students.GroupBy(s => s.Dept)
    .Select(g => $"{g.Key}: {g.Count()} students, Avg CGPA {g.Average(s => s.Cgpa):F2}");
foreach (var row in byDept) Console.WriteLine(row);`,
    hints: [
      "`courses.Values.Sum()` sums all integer values in the dictionary in one expression.",
      "Inside `GroupBy(s => s.Dept)`, each group `g` has `g.Key` (the department name), `g.Count()`, and `g.Average(s => s.Cgpa)`."
    ],
    solutionExplanation: "Declarative LINQ pipelines replace dozens of manual nested loops and temporary lists while keeping the source `students` list untouched.",
    criteria: [
      "Computes dictionary unit sum accurately",
      "Chains `Where`, `OrderByDescending`, `Select`, and `ToList`",
      "Groups by department with `Count()` and `Average()`"
    ],
    requiredTokens: ["Dictionary<", "Where(", "OrderByDescending(", "GroupBy(", "ToList("]
  },

  // MODULE 11
  {
    id: "lab-m11-threads",
    module: 11,
    portfolioStep: 11,
    portfolioTitle: "Multithreaded Race Condition & Lock Demonstrator",
    title: "Demonstrating a Race Condition and Fixing It with lock & Interlocked",
    category: "Challenge Exercise",
    difficulty: "Advanced",
    executionMode: "Browser Interactive Simulator + Visual Studio",
    browserSimType: "race-condition",
    objective: "Contrast unsynchronized `Parallel.For` increments against thread-safe `lock (gate)` and `Interlocked.Increment`, and evaluate Amdahl's Law.",
    description: "Write a C# concurrency experiment from Section 11.4: (1) Run `Parallel.For(0, 100000, ...)` incrementing an unprotected `unsafeCounter++` to observe lost updates; (2) Run the same 100,000 iterations protected by `lock (gate)` to guarantee `100000`; (3) Write a helper `AmdahlSpeedup(double p, int cores)` implementing Equation 11.1.",
    requirements: [
      "Create a dedicated `object gate = new object();` reference for `lock`.",
      "Protect `safeCounter++` inside `lock (gate) { ... }`.",
      "Compute `1.0 / ((1.0 - p) + (p / cores))` accurately."
    ],
    expectedBehaviour: "Shows why unprotected shared state corrupts counts while `lock (gate)` always produces `100000`.",
    sampleInput: "100,000 parallel iterations; Amdahl p = 0.9, n = 8",
    expectedOutput: `Unsafe counter (race condition): ~64,219 (less than 100000)
Safe counter with lock(gate):    100000
Amdahl Speed-up (p=0.9, n=8):    4.71x`,
    starterCode: `using System;
using System.Threading;
using System.Threading.Tasks;

int unsafeCounter = 0;
Parallel.For(0, 100000, i => unsafeCounter++);
Console.WriteLine($"Unsafe counter: {unsafeCounter}");

// TODO: Declare safeCounter and object gate, and protect 100,000 increments with lock(gate)
// TODO: Implement static double AmdahlSpeedup(double p, int cores)`,
    solutionCode: `using System;
using System.Threading;
using System.Threading.Tasks;

int unsafeCounter = 0;
Parallel.For(0, 100000, i => unsafeCounter++);
Console.WriteLine($"Unsafe counter (race condition): {unsafeCounter}");

int safeCounter = 0;
object gate = new object();
Parallel.For(0, 100000, i =>
{
    lock (gate)
    {
        safeCounter++;
    }
});
Console.WriteLine($"Safe counter with lock(gate):    {safeCounter}");

static double AmdahlSpeedup(double p, int cores) => 1.0 / ((1.0 - p) + (p / cores));
Console.WriteLine($"Amdahl Speed-up (p=0.9, n=8):    {AmdahlSpeedup(0.9, 8):F2}x");`,
    hints: [
      "Always declare `object gate = new object();` OUTSIDE `Parallel.For`—if you put `new object()` inside the loop lambda, every iteration locks on a different object and provides zero protection!",
      "Ensure `1.0` and `double p` are floating-point in `p / cores`."
    ],
    solutionExplanation: "Sharing a single `gate` monitor across all worker threads enforces mutual exclusion around the read-modify-write critical section.",
    criteria: [
      "Declares `gate` outside the parallel loop",
      "Wraps `safeCounter++` in `lock (gate)`",
      "Implements Equation 11.1 accurately"
    ],
    requiredTokens: ["Parallel.For", "new object()", "lock", "safeCounter++"]
  },

  // MODULE 12
  {
    id: "lab-m12-registration",
    module: 12,
    portfolioStep: 12,
    portfolioTitle: "WinForms & SQLite Student Registration App",
    title: "Capstone: Student Registration Windows Forms App + SQLite Repository",
    category: "Real-World Portfolio Task",
    difficulty: "Advanced",
    executionMode: "Requires Visual Studio (WinForms + Microsoft.Data.Sqlite) + Browser Form Simulator",
    browserSimType: "winforms-registration",
    objective: "Architect a decoupled `StudentRepository` using parameterized `Microsoft.Data.Sqlite` queries and wire it to validated Windows Forms event handlers.",
    description: "Complete Section 12.4's capstone Student Registration desktop application. Implement `StudentRepository` (`Init`, `Add`, `GetAll`, `Delete`) using `using var con = new SqliteConnection(...)` and `@m, @n, @d` parameters, plus `Form1`'s `btnSave_Click` and `btnClear_Click` handlers with full input validation and `SqliteException` handling.",
    requirements: [
      "Never concatenate user text into SQL strings—use `@m`, `@n`, `@d` parameters.",
      "Wrap every `SqliteConnection`, `SqliteCommand`, and `SqliteDataReader` in `using`.",
      "Validate `txtMatric`, `txtName`, and `cmbDept.SelectedIndex` in `btnSave_Click` before calling `_repo.Add(...)`."
    ],
    expectedBehaviour: "Validates GUI inputs, persists records safely to `school.db`, catches duplicate primary-key `SqliteException` gracefully, and refreshes `dgvStudents`.",
    sampleInput: "txtMatric: 22/CSC/0045 | txtName: Felix Adedokun | cmbDept: Software Engineering",
    expectedOutput: `[SQLite] Student 22/CSC/0045 saved via parameterized INSERT.
[DataGridView] Refreshed with 1 ordered record; input controls cleared.`,
    starterCode: `using System;
using System.Data;
using Microsoft.Data.Sqlite;

public class StudentRepository
{
    private readonly string _cs = "Data Source=school.db";

    public void Add(string matric, string name, string dept)
    {
        // TODO: Open SqliteConnection with 'using', bind @m, @n, @d parameters, and ExecuteNonQuery()
    }

    public DataTable GetAll()
    {
        // TODO: Query Students ordered by FullName and load into DataTable
        return new DataTable();
    }
}

// Form1 event handler:
// private void btnSave_Click(object sender, EventArgs e) { ... }`,
    solutionCode: `using System;
using System.Data;
using System.Windows.Forms;
using Microsoft.Data.Sqlite;

public class StudentRepository
{
    private readonly string _cs = "Data Source=school.db";

    public void Init()
    {
        using var con = new SqliteConnection(_cs);
        con.Open();
        using var cmd = con.CreateCommand();
        cmd.CommandText = @"CREATE TABLE IF NOT EXISTS Students (
            MatricNo TEXT PRIMARY KEY, FullName TEXT NOT NULL, Department TEXT NOT NULL)";
        cmd.ExecuteNonQuery();
    }

    public void Add(string matric, string name, string dept)
    {
        using var con = new SqliteConnection(_cs);
        con.Open();
        using var cmd = con.CreateCommand();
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
}

// Inside Form1.cs:
/*
private void btnSave_Click(object sender, EventArgs e)
{
    if (string.IsNullOrWhiteSpace(txtMatric.Text) ||
        string.IsNullOrWhiteSpace(txtName.Text) ||
        cmbDept.SelectedIndex < 0)
    {
        MessageBox.Show("Complete all fields.", "Missing data");
        return;
    }
    try
    {
        _repo.Add(txtMatric.Text.Trim().ToUpper(), txtName.Text.Trim(), cmbDept.Text);
        dgvStudents.DataSource = _repo.GetAll();
    }
    catch (SqliteException ex)
    {
        MessageBox.Show("Could not save record.\n" + ex.Message);
    }
}
*/`,
    hints: [
      "Use `cmd.Parameters.AddWithValue(\"@m\", matric);` for each placeholder.",
      "Call `table.Load(reader);` to populate a disconnected `DataTable` ready for `dgvStudents.DataSource`."
    ],
    solutionExplanation: "Isolating ADO.NET calls inside `StudentRepository` keeps `Form1` focused purely on UI validation and events—bringing our course full circle to Section 2's structured modularity!",
    criteria: [
      "Uses `using var` on `SqliteConnection` and `SqliteCommand`",
      "Prevents SQL injection with `@m, @n, @d` parameters",
      "Validates GUI controls and catches `SqliteException`"
    ],
    requiredTokens: ["SqliteConnection", "Parameters.AddWithValue", "ExecuteNonQuery", "DataTable"]
  }
];
