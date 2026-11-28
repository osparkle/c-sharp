# BUI-CSC 307: PROGRAMMING WITH C# — Interactive Learning & Examination Preparation Platform

**Lecturer:** Simeon A. Adedokun  
**Department:** Software Engineering, College of Computing Studies (COCS)  
**Institution:** Bowen University, Iwo, Osun State, Nigeria  
**Tagline:** *Learn. Practise. Build. Assess. Excel.*

---

## 1. Overview

This standalone, browser-based educational platform delivers a complete lecturer-led interactive learning, programming laboratory, formative assessment, and examination preparation environment for **BUI-CSC 307: Programming with C#**.

It reproduces all **twelve (12) progressive instructional sections** of Simeon A. Adedokun's lecture notes—preserving every section title, subsection, learning outcome, equation, comparison table, SVG architecture/flowchart diagram, worked C# 12 example, practical activity, and Self-Assessment Question (SAQ)—while adding adaptive learning pathways, interactive code walkthroughs, a 12-project portfolio laboratory, a 97-question assessment bank, flashcards, and timed mock examinations.

No PHP, MySQL, Node backend, database server, user authentication service, or API keys are required.

---

## 2. Project Structure

```text
/csharp-learning-platform/
│
├── index.html                        # Main standalone application entry point
├── README.md                         # Documentation, deployment & customization guide
│
├── assets/
│   ├── css/
│   │   ├── themes.css                # Light & Dark mode CSS custom properties (Bowen Navy/Purple palette)
│   │   ├── style.css                 # Core academic layout, cards, code workbench & quiz styling
│   │   └── responsive.css            # Mobile drawer, tablet & small-screen breakpoints
│   │
│   ├── js/
│   │   ├── utilities.js              # Escaping, offline C# syntax highlighter & SVG diagrams
│   │   ├── storage.js                # Browser localStorage persistence, JSON export/import & reset
│   │   ├── progress.js               # Completion metrics, adaptive score bands & recommendations
│   │   ├── lessons.js                # Lecturer-led lesson workspace, code trace & checkpoints
│   │   ├── practical-lab.js          # 12-project coding workspace, static checker & browser simulators
│   │   ├── assessments.js            # Module quizzes, Exam Prep Centre, flashcards & timed mocks
│   │   ├── analytics.js              # Learner dashboard, Chart.js analytics, glossary, notes & settings
│   │   ├── navigation.js             # Sidebar navigation, breadcrumbs & global instant search
│   │   └── app.js                    # Application bootstrap, theme switcher & onboarding modal
│   │
│   └── images/                       # Optional static image directory (all diagrams are crisp inline SVGs)
│
└── data/
    ├── references.js                 # Official course metadata, textbooks, references & external C# compilers
    ├── glossary.js                   # Alphabetical C#/.NET glossary, flashcards, equations & comparison tables
    ├── course-content-part1.js       # Modules 1 – 6 complete instructional content, tables, demos & SAQs
    ├── course-content.js             # Modules 7 – 12 complete instructional content + unified 12-module export
    ├── questions.js                  # 97-question multi-format assessment bank across Modules 1 – 12
    └── practical-exercises.js        # 12-module Practical Laboratory & progressive project portfolio
```

---

## 3. How to Launch Locally

### Option A: Open Directly in Any Modern Browser
Double-click `index.html` (or open it via `File -> Open File` in Chrome, Edge, Firefox, or Safari). Because all data files are loaded via standard `<script>` tags (without CORS-restricted ES module `fetch` calls), the platform works straight from disk (`file://`) as well as over HTTP!

### Option B: Serve Over a Local Static Web Server
From inside `/csharp-learning-platform/`:
```bash
python3 -m http.server 8080 --bind 0.0.0.0
```
Then open `http://localhost:8080` in your browser.

---

## 4. Deploying to Static Web Hosting

Because the platform is 100% static HTML5, CSS3, and ES6+ JavaScript, you can deploy the `/csharp-learning-platform/` folder directly to any static host with zero server configuration:

- **GitHub Pages:** Push the contents of `/csharp-learning-platform/` to a repository branch and enable *Settings -> Pages*.
- **Netlify / Vercel / Cloudflare Pages:** Drag-and-drop the `/csharp-learning-platform/` folder into the dashboard (Build Command: *none*, Publish Directory: `.`).
- **University LMS / Apache / Nginx / cPanel:** Upload the folder contents to any public web directory (`public_html/csc307/`).

---

## 5. How to Modify Course Content

- **Modules 1–6 Lessons, Tables, Code Demos & SAQs:** Edit `data/course-content-part1.js` (`window.CSC307_MODULES_PART1`).
- **Modules 7–12 Lessons, Tables, Code Demos & SAQs:** Edit `data/course-content.js` (`window.CSC307_MODULES_PART2`).
- **Glossary, Flashcards, Equations & Comparison Tables:** Edit `data/glossary.js` (`window.CSC307_GLOSSARY`, `window.CSC307_FLASHCARDS`, `window.CSC307_FORMULAS_AND_SYNTAX`).
- **Practical Lab Exercises & Portfolio Projects:** Edit `data/practical-exercises.js` (`window.CSC307_LAB_EXERCISES`).

Each lesson object supports `blocks` (expandable headings, paragraphs, bullet lists), `beginnerExtra` and `advancedExtra` (clearly badged supplementary notes), `tables`, `codeDemos` (with `expectedOutput`, `lineExplanations`, and `traceSteps`), and `checkpoint`.

---

## 6. How to Add Assessment Questions

Open `data/questions.js` and append a new object to `window.CSC307_QUESTIONS`:

```javascript
{
  id: "q-m4-9",
  module: 4,                     // Module number (1 to 12)
  type: "mcq",                   // mcq | tf | fill | output | debug | numerical | scenario | programming
  difficulty: "intermediate",    // beginner | intermediate | advanced
  topic: "StringBuilder",
  prompt: "Which namespace contains the StringBuilder class?",
  options: ["System.IO", "System.Text", "System.Linq", "System.Data"],
  correctIndex: 1,
  explanation: "StringBuilder resides in the System.Text namespace.",
  misconception: "Looking for StringBuilder inside System.Linq."
}
```
For `"fill"` or `"numerical"` questions, supply `acceptedAnswers: ["..."]` and `displayAnswer: "..."`. For `"programming"` questions, supply `starterCode`, `modelAnswer`, and `rubric: [...]`.

---

## 7. Persistence, Export/Import & Resetting Progress

- All learner data (display name, matric number, learning style/depth, completed lessons, checkpoints, lab code drafts, personal notes, bookmarks, and practice/exam history) is stored in `localStorage` under key `bui_csc307_learner_state_v1`.
- **Browser-Local Scope:** Data is local to the current browser and device and does not automatically sync across devices.
- **Backup / Transfer:** Open **Learning Settings** in the sidebar and click **Export Learning Progress (.json)** or **Import Learning Progress (.json)**.
- **Reset:** Open **Learning Settings -> Reset All Progress...** and confirm the dialog to clear local records cleanly.

---

## 8. External Library Dependencies & Offline Fallback Behaviour

The platform references CDN copies of **Bootstrap 5.3**, **Bootstrap Icons 1.11**, **Highlight.js 11.9**, and **Chart.js 4.4** for enhanced visuals, and provides built-in graceful fallbacks when offline or restricted:

1. **Syntax Highlighting Fallback:** If `window.hljs` is unavailable, `utilities.js` automatically runs a built-in C# lexical highlighter colouring keywords, .NET types, strings, numbers, and comments.
2. **Analytics Chart Fallback:** If `window.Chart` is unavailable, `analytics.js` automatically hides the `<canvas>` and renders pure CSS progress bars (`#chartFallbackBars`) for every module.
3. **Core Layout & Diagrams:** Custom layout variables (`themes.css`, `style.css`, `responsive.css`) and all 12 course figures are inline SVGs with zero external image dependencies.
