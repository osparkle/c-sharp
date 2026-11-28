/**
 * BUI-CSC 307: Programming with C#
 * Utilities: Escaping, Offline-Safe C# Syntax Highlighter, Text Formatting & Interactive SVG Diagrams
 */

window.CSC307_UTILS = (function () {
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineText(str) {
    const escaped = escapeHtml(str);
    return escaped
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  // Offline-resilient C# syntax highlighter (uses Highlight.js if loaded, else built-in tokenizer)
  function highlightCSharp(code) {
    if (window.hljs && typeof window.hljs.highlight === "function") {
      try {
        return window.hljs.highlight(code, { language: "csharp", ignoreIllegals: true }).value;
      } catch (_) {
        // Fall through to built-in highlighter
      }
    }
    const tokens = [];
    const saveToken = (cls, raw) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${escapeHtml(raw)}</span>`);
      return `\u0000TK${idx}\u0000`;
    };

    let work = String(code);
    // Comments & strings first so keywords inside strings aren't re-highlighted
    work = work.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, (m) => saveToken("cs-cmt", m));
    work = work.replace(/\$?"(?:\\.|[^"\\])*"|@"(?:""|[^"])*"|'(?:\\.|[^'\\])'/g, (m) => saveToken("cs-str", m));

    work = escapeHtml(work);

    const kwRegex = /\b(using|namespace|class|record|struct|interface|public|private|protected|internal|static|void|return|if|else|switch|case|default|for|foreach|in|while|do|break|continue|try|catch|finally|throw|new|const|readonly|virtual|override|abstract|sealed|base|this|ref|out|params|async|await|lock|when|where|is|as|var|get|set|init|true|false|null|from|orderby|select|and|or)\b/g;
    const typeRegex = /\b(int|double|decimal|float|long|short|byte|bool|char|string|object|Console|Math|Convert|Array|List|Dictionary|HashSet|Queue|Stack|StringBuilder|Exception|Thread|Task|Parallel|Interlocked|DataTable|SqliteConnection|SqliteCommand|EventArgs|EventHandler)\b/g;
    const numRegex = /\b(\d+(?:\.\d+)?[mMfFdDlL]?)\b/g;

    work = work.replace(kwRegex, '<span class="cs-kw">$1</span>');
    work = work.replace(typeRegex, '<span class="cs-type">$1</span>');
    work = work.replace(numRegex, '<span class="cs-num">$1</span>');

    work = work.replace(/\u0000TK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return work;
  }

  function showToast(message) {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "app-toast";
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function copyToClipboard(text, label = "Code copied to clipboard") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(label); } catch (_) {}
    ta.remove();
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  // Interactive Course SVG Diagrams (Figures 1.1 through 12.2)
  function renderDiagramSVG(diagramId) {
    const diagrams = {
      "dotnet-pipeline": `
        <svg viewBox="0 0 780 155" role="img" aria-label=".NET Compilation and Execution Pipeline">
          <defs>
            <marker id="arr1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#5b2c83"/>
            </marker>
          </defs>
          <rect x="12" y="38" width="145" height="76" rx="10" fill="#0f2547"/>
          <text x="84" y="68" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">C# Source Code</text>
          <text x="84" y="90" text-anchor="middle" fill="#93c5fd" font-size="11">Program.cs</text>

          <line x1="157" y1="76" x2="205" y2="76" stroke="#5b2c83" stroke-width="2.5" marker-end="url(#arr1)"/>
          <text x="181" y="64" text-anchor="middle" fill="#5b2c83" font-size="10" font-weight="700">Roslyn</text>

          <rect x="210" y="38" width="165" height="76" rx="10" fill="#5b2c83"/>
          <text x="292" y="67" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Assembly (.dll/.exe)</text>
          <text x="292" y="89" text-anchor="middle" fill="#e9d5ff" font-size="11">IL Code + Metadata</text>

          <line x1="375" y1="76" x2="425" y2="76" stroke="#5b2c83" stroke-width="2.5" marker-end="url(#arr1)"/>
          <text x="400" y="64" text-anchor="middle" fill="#5b2c83" font-size="10" font-weight="700">CLR Loads</text>

          <rect x="430" y="30" width="165" height="92" rx="10" fill="#1a3a6c"/>
          <text x="512" y="58" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">CLR + JIT Compiler</text>
          <text x="512" y="79" text-anchor="middle" fill="#bae6fd" font-size="11">Type Verification</text>
          <text x="512" y="97" text-anchor="middle" fill="#bae6fd" font-size="11">&amp; Garbage Collection</text>

          <line x1="595" y1="76" x2="635" y2="76" stroke="#5b2c83" stroke-width="2.5" marker-end="url(#arr1)"/>

          <rect x="640" y="38" width="128" height="76" rx="10" fill="#138a52"/>
          <text x="704" y="68" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Native Code</text>
          <text x="704" y="90" text-anchor="middle" fill="#d1fae5" font-size="11">Host CPU Runs</text>
        </svg>`,

      "structured-refinement": `
        <svg viewBox="0 0 780 190" role="img" aria-label="Stepwise Refinement Structure Chart">
          <rect x="265" y="14" width="250" height="44" rx="8" fill="#0f2547"/>
          <text x="390" y="41" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Process Student Results (Main)</text>
          <line x1="390" y1="58" x2="390" y2="88" stroke="#5b2c83" stroke-width="2"/>
          <line x1="95" y1="88" x2="685" y2="88" stroke="#5b2c83" stroke-width="2"/>
          <line x1="95" y1="88" x2="95" y2="115" stroke="#5b2c83" stroke-width="2"/>
          <line x1="290" y1="88" x2="290" y2="115" stroke="#5b2c83" stroke-width="2"/>
          <line x1="490" y1="88" x2="490" y2="115" stroke="#5b2c83" stroke-width="2"/>
          <line x1="685" y1="88" x2="685" y2="115" stroke="#5b2c83" stroke-width="2"/>

          <rect x="20" y="115" width="150" height="54" rx="8" fill="#1a3a6c"/>
          <text x="95" y="139" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">1. ReadScores()</text>
          <text x="95" y="156" text-anchor="middle" fill="#bae6fd" font-size="10">5 course marks</text>

          <rect x="210" y="115" width="160" height="54" rx="8" fill="#5b2c83"/>
          <text x="290" y="139" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">2. Compute Avg</text>
          <text x="290" y="156" text-anchor="middle" fill="#e9d5ff" font-size="10">Eq. 2.1: Σx_i / n</text>

          <rect x="410" y="115" width="160" height="54" rx="8" fill="#5b2c83"/>
          <text x="490" y="139" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">3. AssignGrade()</text>
          <text x="490" y="156" text-anchor="middle" fill="#e9d5ff" font-size="10">Selection Ladder</text>

          <rect x="605" y="115" width="160" height="54" rx="8" fill="#138a52"/>
          <text x="685" y="139" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">4. DisplayReport()</text>
          <text x="685" y="156" text-anchor="middle" fill="#d1fae5" font-size="10">Formatted Console</text>
        </svg>`,

      "value-vs-ref": `
        <svg viewBox="0 0 760 175" role="img" aria-label="Value Types vs Reference Types">
          <rect x="20" y="16" width="335" height="142" rx="10" fill="#0f2547"/>
          <text x="187" y="42" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">VALUE TYPES (Direct Storage)</text>
          <rect x="48" y="60" width="120" height="36" rx="6" fill="#1a3a6c"/>
          <text x="108" y="83" text-anchor="middle" fill="#fff" font-size="12">int a = 5</text>
          <rect x="205" y="60" width="120" height="36" rx="6" fill="#1a3a6c"/>
          <text x="265" y="83" text-anchor="middle" fill="#fff" font-size="12">int b = 10</text>
          <text x="187" y="122" text-anchor="middle" fill="#cbd5e1" font-size="11">int, double, decimal, bool, char, struct</text>
          <text x="187" y="142" text-anchor="middle" fill="#93c5fd" font-size="11">Copying b = a creates an independent value</text>

          <rect x="385" y="16" width="355" height="142" rx="10" fill="#462169"/>
          <text x="562" y="42" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="700">REFERENCE TYPES (Managed Heap)</text>
          <rect x="408" y="58" width="95" height="32" rx="6" fill="#5b2c83"/>
          <text x="455" y="79" text-anchor="middle" fill="#fff" font-size="11">int[] x ──┐</text>
          <rect x="408" y="96" width="95" height="32" rx="6" fill="#5b2c83"/>
          <text x="455" y="117" text-anchor="middle" fill="#fff" font-size="11">int[] y ──┘</text>
          <rect x="535" y="66" width="182" height="54" rx="8" fill="#138a52"/>
          <text x="626" y="90" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Heap Object: [99, 2, 3]</text>
          <text x="626" y="108" text-anchor="middle" fill="#d1fae5" font-size="10">Shared by both x and y!</text>
          <text x="562" y="145" text-anchor="middle" fill="#e9d5ff" font-size="11">string, arrays, classes, List&lt;T&gt;, Dictionary</text>
        </svg>`,

      "implicit-conversions": `
        <svg viewBox="0 0 760 125" role="img" aria-label="Implicit Numeric Widening Conversions">
          <defs>
            <marker id="arr4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#1d9bf0"/>
            </marker>
          </defs>
          <rect x="25" y="38" width="95" height="48" rx="8" fill="#0f2547"/><text x="72" y="67" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">byte (8b)</text>
          <line x1="120" y1="62" x2="165" y2="62" stroke="#1d9bf0" stroke-width="2.5" marker-end="url(#arr4)"/>
          <rect x="170" y="38" width="105" height="48" rx="8" fill="#1a3a6c"/><text x="222" y="67" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">short (16b)</text>
          <line x1="275" y1="62" x2="320" y2="62" stroke="#1d9bf0" stroke-width="2.5" marker-end="url(#arr4)"/>
          <rect x="325" y="38" width="105" height="48" rx="8" fill="#5b2c83"/><text x="377" y="67" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">int (32b)</text>
          <line x1="430" y1="62" x2="475" y2="62" stroke="#1d9bf0" stroke-width="2.5" marker-end="url(#arr4)"/>
          <rect x="480" y="38" width="105" height="48" rx="8" fill="#5b2c83"/><text x="532" y="67" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">long (64b)</text>
          <line x1="585" y1="62" x2="630" y2="62" stroke="#1d9bf0" stroke-width="2.5" marker-end="url(#arr4)"/>
          <rect x="635" y="38" width="110" height="48" rx="8" fill="#138a52"/><text x="690" y="67" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">double (64b)</text>
          <text x="380" y="112" text-anchor="middle" fill="#6c7a94" font-size="11">Widening left-to-right is automatic (Implicit). Narrowing right-to-left requires an explicit (cast)!</text>
        </svg>`,

      "grade-flowchart": `
        <svg viewBox="0 0 780 140" role="img" aria-label="Nigerian University Grade Scale Ladder">
          <rect x="14" y="42" width="112" height="54" rx="8" fill="#138a52"/><text x="70" y="66" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">mark &gt;= 70</text><text x="70" y="84" text-anchor="middle" fill="#d1fae5" font-size="12">Grade A</text>
          <rect x="142" y="42" width="112" height="54" rx="8" fill="#0f2547"/><text x="198" y="66" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">60 – 69</text><text x="198" y="84" text-anchor="middle" fill="#93c5fd" font-size="12">Grade B</text>
          <rect x="270" y="42" width="112" height="54" rx="8" fill="#1a3a6c"/><text x="326" y="66" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">50 – 59</text><text x="326" y="84" text-anchor="middle" fill="#93c5fd" font-size="12">Grade C</text>
          <rect x="398" y="42" width="112" height="54" rx="8" fill="#5b2c83"/><text x="454" y="66" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">45 – 49</text><text x="454" y="84" text-anchor="middle" fill="#e9d5ff" font-size="12">Grade D</text>
          <rect x="526" y="42" width="112" height="54" rx="8" fill="#b86b00"/><text x="582" y="66" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">40 – 44</text><text x="582" y="84" text-anchor="middle" fill="#fef3c7" font-size="12">Grade E</text>
          <rect x="654" y="42" width="112" height="54" rx="8" fill="#c92a2a"/><text x="710" y="66" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">Below 40</text><text x="710" y="84" text-anchor="middle" fill="#fee2e2" font-size="12">Grade F</text>
          <text x="390" y="24" text-anchor="middle" fill="#5b2c83" font-size="12" font-weight="700">Evaluate Strictly Left-to-Right (Descending Thresholds): First True Condition Wins!</text>
        </svg>`,

      "array-layout": `
        <svg viewBox="0 0 700 135" role="img" aria-label="Five-Element Array Layout">
          <text x="350" y="26" text-anchor="middle" fill="#5b2c83" font-weight="700" font-size="13">int[] marks = { 65, 72, 58, 90, 81 };   (marks.Length == 5)</text>
          <g transform="translate(100,42)">
            <rect x="0" y="0" width="96" height="52" fill="#0f2547" stroke="#38bdf8"/><text x="48" y="32" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">65</text><text x="48" y="72" text-anchor="middle" fill="#6c7a94" font-size="12">marks[0]</text>
            <rect x="100" y="0" width="96" height="52" fill="#0f2547" stroke="#38bdf8"/><text x="148" y="32" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">72</text><text x="148" y="72" text-anchor="middle" fill="#6c7a94" font-size="12">marks[1]</text>
            <rect x="200" y="0" width="96" height="52" fill="#5b2c83" stroke="#e9d5ff"/><text x="248" y="32" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">58</text><text x="248" y="72" text-anchor="middle" fill="#6c7a94" font-size="12">marks[2]</text>
            <rect x="300" y="0" width="96" height="52" fill="#0f2547" stroke="#38bdf8"/><text x="348" y="32" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">90</text><text x="348" y="72" text-anchor="middle" fill="#6c7a94" font-size="12">marks[3]</text>
            <rect x="400" y="0" width="96" height="52" fill="#138a52" stroke="#6ee7b7"/><text x="448" y="32" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">81</text><text x="448" y="72" text-anchor="middle" fill="#6c7a94" font-size="12">marks[4] (^1)</text>
          </g>
        </svg>`,

      "try-catch-flow": `
        <svg viewBox="0 0 760 140" role="img" aria-label="try catch finally control flow">
          <rect x="25" y="42" width="165" height="58" rx="8" fill="#0f2547"/><text x="107" y="67" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">try { ... }</text><text x="107" y="86" text-anchor="middle" fill="#93c5fd" font-size="11">Protected statements</text>
          <line x1="190" y1="56" x2="275" y2="35" stroke="#c92a2a" stroke-width="2.2"/>
          <text x="232" y="34" text-anchor="middle" fill="#c92a2a" font-size="10" font-weight="700">Exception thrown</text>
          <rect x="280" y="14" width="215" height="52" rx="8" fill="#5b2c83"/><text x="387" y="37" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">catch (SpecificEx) { ... }</text><text x="387" y="54" text-anchor="middle" fill="#e9d5ff" font-size="10">Specific handlers before general</text>
          <line x1="190" y1="85" x2="545" y2="85" stroke="#138a52" stroke-width="2.2"/>
          <text x="370" y="103" text-anchor="middle" fill="#138a52" font-size="11" font-weight="700">No exception (normal completion)</text>
          <line x1="495" y1="40" x2="545" y2="62" stroke="#5b2c83" stroke-width="2.2"/>
          <rect x="550" y="42" width="185" height="58" rx="8" fill="#138a52"/><text x="642" y="67" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">finally { ... }</text><text x="642" y="86" text-anchor="middle" fill="#d1fae5" font-size="11">ALWAYS runs (cleanup)</text>
        </svg>`,

      "uml-bankaccount": `
        <svg viewBox="0 0 680 185" role="img" aria-label="UML Class Diagram for BankAccount">
          <rect x="150" y="10" width="380" height="165" rx="8" fill="#0f2547" stroke="#38bdf8" stroke-width="1.5"/>
          <rect x="150" y="10" width="380" height="34" rx="8" fill="#5b2c83"/>
          <text x="340" y="32" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">BankAccount</text>
          <line x1="150" y1="98" x2="530" y2="98" stroke="#38bdf8" stroke-width="1"/>
          <text x="168" y="62" fill="#fca5a5" font-family="monospace" font-size="12">- _nextNumber : int (static)</text>
          <text x="168" y="80" fill="#fca5a5" font-family="monospace" font-size="12">- _balance : decimal</text>
          <text x="168" y="118" fill="#86efac" font-family="monospace" font-size="12">+ AccountNumber, Owner, Balance { get; }</text>
          <text x="168" y="138" fill="#86efac" font-family="monospace" font-size="12">+ Deposit(amount : decimal) : void</text>
          <text x="168" y="158" fill="#86efac" font-family="monospace" font-size="12">+ Withdraw(amount : decimal), + AddInterest(...)</text>
        </svg>`,

      "shape-hierarchy": `
        <svg viewBox="0 0 740 175" role="img" aria-label="Abstract Shape Inheritance Hierarchy">
          <rect x="265" y="12" width="210" height="50" rx="8" fill="#5b2c83"/>
          <text x="370" y="34" text-anchor="middle" fill="#fff" font-style="italic" font-weight="700" font-size="13">&lt;&lt;abstract&gt;&gt; Shape</text>
          <text x="370" y="51" text-anchor="middle" fill="#e9d5ff" font-size="11">Area(), Perimeter()</text>
          <line x1="370" y1="62" x2="370" y2="92" stroke="#5b2c83" stroke-width="2"/>
          <line x1="125" y1="92" x2="615" y2="92" stroke="#5b2c83" stroke-width="2"/>
          <line x1="125" y1="92" x2="125" y2="115" stroke="#5b2c83" stroke-width="2"/>
          <line x1="370" y1="92" x2="370" y2="115" stroke="#5b2c83" stroke-width="2"/>
          <line x1="615" y1="92" x2="615" y2="115" stroke="#5b2c83" stroke-width="2"/>
          <rect x="45" y="115" width="160" height="48" rx="8" fill="#0f2547"/><text x="125" y="144" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">Circle : Shape</text>
          <rect x="290" y="115" width="160" height="48" rx="8" fill="#0f2547"/><text x="370" y="144" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">Rectangle : Shape</text>
          <rect x="535" y="115" width="160" height="48" rx="8" fill="#0f2547"/><text x="615" y="144" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">Triangle : Shape</text>
        </svg>`,

      "linq-pipeline": `
        <svg viewBox="0 0 780 120" role="img" aria-label="LINQ Query Pipeline">
          <rect x="14" y="34" width="150" height="52" rx="8" fill="#0f2547"/><text x="89" y="57" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">List&lt;Student&gt;</text><text x="89" y="74" text-anchor="middle" fill="#93c5fd" font-size="10">Source Sequence</text>
          <rect x="195" y="34" width="165" height="52" rx="8" fill="#1a3a6c"/><text x="277" y="57" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">.Where(Cgpa &gt;= 4.0)</text><text x="277" y="74" text-anchor="middle" fill="#bae6fd" font-size="10">Deferred Filter</text>
          <rect x="390" y="34" width="175" height="52" rx="8" fill="#5b2c83"/><text x="477" y="57" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">.OrderByDescending()</text><text x="477" y="74" text-anchor="middle" fill="#e9d5ff" font-size="10">Deferred Sort</text>
          <rect x="595" y="34" width="170" height="52" rx="8" fill="#138a52"/><text x="680" y="57" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">.Select() + .ToList()</text><text x="680" y="74" text-anchor="middle" fill="#d1fae5" font-size="10">Materialised Snapshot</text>
        </svg>`,

      "thread-lifecycle": `
        <svg viewBox="0 0 760 130" role="img" aria-label=".NET Thread Lifecycle">
          <rect x="20" y="40" width="135" height="50" rx="8" fill="#0f2547"/><text x="87" y="70" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">Unstarted</text>
          <text x="182" y="58" text-anchor="middle" fill="#5b2c83" font-size="11" font-weight="700">Start()</text>
          <line x1="155" y1="65" x2="210" y2="65" stroke="#5b2c83" stroke-width="2.5"/>
          <rect x="210" y="40" width="145" height="50" rx="8" fill="#138a52"/><text x="282" y="70" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">Running</text>
          <line x1="355" y1="55" x2="425" y2="55" stroke="#b86b00" stroke-width="2"/>
          <text x="390" y="46" text-anchor="middle" fill="#b86b00" font-size="10">Sleep/Join/lock</text>
          <rect x="425" y="40" width="150" height="50" rx="8" fill="#b86b00"/><text x="500" y="70" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">WaitSleepJoin</text>
          <line x1="355" y1="82" x2="615" y2="82" stroke="#5b2c83" stroke-width="2"/>
          <rect x="615" y="40" width="125" height="50" rx="8" fill="#475569"/><text x="677" y="70" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">Stopped</text>
        </svg>`,

      "adonet-winforms": `
        <svg viewBox="0 0 780 140" role="img" aria-label="WinForms Repository and ADO.NET Architecture">
          <rect x="16" y="34" width="165" height="70" rx="8" fill="#0f2547"/><text x="98" y="62" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">Form1 (WinForms UI)</text><text x="98" y="82" text-anchor="middle" fill="#93c5fd" font-size="10">txtMatric, btnSave, dgv</text>
          <line x1="181" y1="69" x2="225" y2="69" stroke="#5b2c83" stroke-width="2.5"/>
          <rect x="225" y="34" width="175" height="70" rx="8" fill="#5b2c83"/><text x="312" y="62" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">StudentRepository</text><text x="312" y="82" text-anchor="middle" fill="#e9d5ff" font-size="10">Init, Add, GetAll, Delete</text>
          <line x1="400" y1="69" x2="444" y2="69" stroke="#5b2c83" stroke-width="2.5"/>
          <rect x="444" y="34" width="180" height="70" rx="8" fill="#1a3a6c"/><text x="534" y="62" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">ADO.NET SQLite</text><text x="534" y="82" text-anchor="middle" fill="#bae6fd" font-size="10">@params + DataReader</text>
          <line x1="624" y1="69" x2="660" y2="69" stroke="#5b2c83" stroke-width="2.5"/>
          <rect x="660" y="34" width="104" height="70" rx="8" fill="#138a52"/><text x="712" y="64" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">school.db</text><text x="712" y="82" text-anchor="middle" fill="#d1fae5" font-size="10">Students Table</text>
        </svg>`
    };
    return diagrams[diagramId] || "";
  }

  return {
    escapeHtml,
    formatInlineText,
    highlightCSharp,
    showToast,
    copyToClipboard,
    formatSeconds,
    renderDiagramSVG
  };
})();
