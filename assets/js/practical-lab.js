/**
 * BUI-CSC 307: Programming with C#
 * Practical Programming Laboratory & Progressive 12-Project Portfolio
 */

window.CSC307_LAB = (function () {
  const U = window.CSC307_UTILS;
  let activeFilterModule = "all";
  let activeFilterCategory = "all";
  let selectedLabId = "lab-m1-hello";

  // Interactive bank & registration state for browser sandboxes
  let simBank = { owner: "Ngozi Okafor", number: "ACC1000", balance: 50000, log: ["Opened ACC1000 for Ngozi Okafor with ₦50,000.00"] };
  let simStudentsDb = [
    { matric: "22/CSC/0045", name: "Felix Adedokun", dept: "Software Engineering" },
    { matric: "22/CSC/0051", name: "Adeola Ogunleye", dept: "Computer Science" }
  ];

  function renderLabCentre(requestedLabId) {
    const labs = window.CSC307_LAB_EXERCISES || [];
    if (requestedLabId) selectedLabId = requestedLabId;

    const st = window.CSC307_STORAGE.getState();
    const filtered = labs.filter((l) => {
      if (activeFilterModule !== "all" && l.module !== Number(activeFilterModule)) return false;
      if (activeFilterCategory !== "all" && l.category !== activeFilterCategory) return false;
      return true;
    });

    const activeLab = labs.find((l) => l.id === selectedLabId) || filtered[0] || labs[0];
    const isDone = st.completedLabs.includes(activeLab.id);
    const savedCode = st.savedLabCode[activeLab.id] || activeLab.starterCode;

    const categories = ["Guided Practice", "Independent Practice", "Challenge Exercise", "Debugging Exercise", "Real-World Portfolio Task"];
    const compilers = (window.CSC307_META && window.CSC307_META.onlineCompilers) || [];

    const portfolioPct = Math.round((st.completedLabs.length / labs.length) * 100);

    return `
      <div class="surface-card">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <span class="badge bg-primary mb-1">Practical Programming Laboratory</span>
            <h2 class="h4 fw-bold mb-1">12-Module Progressive Project Portfolio &amp; Coding Lab</h2>
            <p class="small text-secondary mb-0">
              Practise every concept in a structured C# workspace. Note: Browsers do not run the native Roslyn C# compiler directly—interactive logic simulators below model the exact C# algorithm behaviour in real time, while full C# source code should be compiled in <strong>Visual Studio Community</strong> or an external C# compiler.
            </p>
          </div>
          <div class="text-end">
            <div class="fw-bold small">Portfolio Progress: ${st.completedLabs.length} / ${labs.length} (${portfolioPct}%)</div>
            <div class="metric-bar-track mt-1" style="width: 190px;">
              <div class="metric-bar-fill" style="width:${portfolioPct}%;"></div>
            </div>
          </div>
        </div>

        <!-- Filters -->
        <div class="row g-2 mt-3">
          <div class="col-md-4">
            <select class="form-select form-select-sm" onchange="CSC307_LAB.setModuleFilter(this.value)">
              <option value="all" ${activeFilterModule === "all" ? "selected" : ""}>All 12 Modules</option>
              ${(window.CSC307_COURSE_MODULES || []).map((m) =>
                `<option value="${m.id}" ${Number(activeFilterModule) === m.id ? "selected" : ""}>${U.escapeHtml(m.code)}: ${U.escapeHtml(m.shortTitle)}</option>`
              ).join("")}
            </select>
          </div>
          <div class="col-md-4">
            <select class="form-select form-select-sm" onchange="CSC307_LAB.setCategoryFilter(this.value)">
              <option value="all" ${activeFilterCategory === "all" ? "selected" : ""}>All Exercise Categories</option>
              ${categories.map((c) => `<option value="${c}" ${activeFilterCategory === c ? "selected" : ""}>${c}</option>`).join("")}
            </select>
          </div>
          <div class="col-md-4">
            <select class="form-select form-select-sm" onchange="CSC307_NAV.openLab(this.value)">
              ${filtered.map((l) => `<option value="${l.id}" ${l.id === activeLab.id ? "selected" : ""}>M${l.module} — ${U.escapeHtml(l.portfolioTitle)} (${l.difficulty})</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <!-- Portfolio Pill Strip -->
      <div class="d-flex gap-2 overflow-auto pb-2 mb-3">
        ${labs.map((l) => {
          const done = st.completedLabs.includes(l.id);
          const cur = l.id === activeLab.id;
          return `
            <button class="btn btn-sm ${cur ? "btn-primary" : done ? "btn-outline-success" : "btn-outline-secondary"} text-nowrap"
                    onclick="CSC307_NAV.openLab('${l.id}')">
              ${done ? '<i class="bi bi-check-circle-fill me-1"></i>' : `#${l.portfolioStep} `}
              ${U.escapeHtml(l.portfolioTitle)}
            </button>`;
        }).join("")}
      </div>

      <div class="row g-3">
        <!-- Left Specification Column -->
        <div class="col-lg-5">
          <div class="surface-card h-100">
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-1 mb-2">
              <span class="badge bg-info text-dark">${U.escapeHtml(activeLab.category)}</span>
              <span class="badge bg-secondary">${U.escapeHtml(activeLab.difficulty)} &bull; Module ${activeLab.module}</span>
            </div>
            <h3 class="h5 fw-bold mb-2">${U.escapeHtml(activeLab.title)}</h3>
            <div class="small mb-2 p-2 rounded border" style="background: var(--bg-subtle);">
              <strong><i class="bi bi-cpu me-1"></i>Execution Environment:</strong> ${U.escapeHtml(activeLab.executionMode)}
            </div>

            <p class="small text-secondary mb-2"><strong>Objective:</strong> ${U.formatInlineText(activeLab.objective)}</p>
            <p class="small text-secondary mb-3">${U.formatInlineText(activeLab.description)}</p>

            <h4 class="h6 fw-bold">Requirements</h4>
            <ul class="small text-secondary ps-3 mb-3">
              ${activeLab.requirements.map((r) => `<li class="mb-1">${U.formatInlineText(r)}</li>`).join("")}
            </ul>

            <h4 class="h6 fw-bold">Assessment Criteria</h4>
            <ul class="small text-secondary ps-3 mb-3">
              ${activeLab.criteria.map((c) => `<li>${U.formatInlineText(c)}</li>`).join("")}
            </ul>

            <div class="small p-2 rounded border mb-3" style="background: var(--bg-subtle);">
              <div><strong>Sample Input:</strong> <code>${U.escapeHtml(activeLab.sampleInput)}</code></div>
              <div class="mt-1"><strong>Expected Output:</strong></div>
              <pre class="mb-0 mt-1 mono-font" style="white-space: pre-wrap; font-size:0.79rem;">${U.escapeHtml(activeLab.expectedOutput)}</pre>
            </div>

            <!-- Hints & Model Solution Toggles -->
            <div class="d-flex gap-2 flex-wrap">
              <button class="btn btn-sm btn-outline-warning" onclick="document.getElementById('labHintsBox').style.display = document.getElementById('labHintsBox').style.display === 'none' ? 'block' : 'none'">
                <i class="bi bi-lightbulb me-1"></i> Lecturer's Hints
              </button>
              <button class="btn btn-sm btn-outline-primary" onclick="CSC307_LAB.toggleSolution('${activeLab.id}')">
                <i class="bi bi-code-square me-1"></i> View Model Solution
              </button>
            </div>

            <div id="labHintsBox" class="mt-2 p-2 rounded border small" style="display:none; background: var(--bg-subtle);">
              <strong>Hints:</strong>
              <ul class="mb-0 ps-3 mt-1">
                ${activeLab.hints.map((h) => `<li>${U.formatInlineText(h)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>

        <!-- Right Coding Workspace + Browser Simulator -->
        <div class="col-lg-7">
          <div class="surface-card">
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
              <span class="fw-bold"><i class="bi bi-code-slash text-primary me-1"></i> C# Programming Workspace</span>
              <div class="d-flex gap-2 flex-wrap">
                <button class="btn btn-sm btn-outline-secondary" onclick="CSC307_LAB.resetDraft('${activeLab.id}')">
                  <i class="bi bi-arrow-counterclockwise me-1"></i>Reset Starter
                </button>
                <button class="btn btn-sm btn-outline-primary" onclick="CSC307_LAB.copyWorkspace('${activeLab.id}')">
                  <i class="bi bi-clipboard me-1"></i>Copy Code
                </button>
                <button class="btn btn-sm btn-primary" onclick="CSC307_LAB.checkStructure('${activeLab.id}')">
                  <i class="bi bi-shield-check me-1"></i>Static C# Check
                </button>
                <button class="btn btn-sm ${isDone ? "btn-success" : "btn-outline-success"}"
                        onclick="CSC307_LAB.markComplete('${activeLab.id}', '${U.escapeHtml(activeLab.portfolioTitle).replace(/'/g, "\\'")}')">
                  <i class="bi ${isDone ? "bi-check-circle-fill" : "bi-check2"} me-1"></i>${isDone ? "Completed" : "Mark Exercise Done"}
                </button>
              </div>
            </div>

            <div class="code-workbench mt-1 mb-2">
              <textarea id="labEditor-${activeLab.id}" class="code-editor-textarea mono-font" style="min-height: 270px;"
                        spellcheck="false" oninput="CSC307_LAB.saveDraft('${activeLab.id}', this.value)">${U.escapeHtml(savedCode)}</textarea>
            </div>

            <div id="labCheckFeedback" class="small mb-3" style="display:none;"></div>

            <!-- Model Solution Drawer -->
            <div id="labSolutionDrawer" class="mb-3" style="display:none;">
              <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
                <div class="fw-bold text-primary mb-1"><i class="bi bi-award me-1"></i> Lecturer's Reference C# Solution &amp; Explanation</div>
                <p class="small text-secondary mb-2">${U.formatInlineText(activeLab.solutionExplanation)}</p>
                <div class="code-workbench my-1">
                  <pre class="code-highlighted-view"><code>${U.highlightCSharp(activeLab.solutionCode)}</code></pre>
                </div>
              </div>
            </div>

            <!-- Interactive Browser Logic Simulator (where applicable) -->
            ${renderInteractiveSimulator(activeLab)}

            <!-- External C# Compilers Strip -->
            <div class="mt-3 pt-3 border-top">
              <div class="small fw-bold mb-1"><i class="bi bi-box-arrow-up-right text-primary me-1"></i> Compile &amp; Run Real C# Externally (or in Visual Studio Community):</div>
              <div class="d-flex gap-2 flex-wrap">
                ${compilers.map((c) => `
                  <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-secondary" title="${U.escapeHtml(c.note)}">
                    ${U.escapeHtml(c.name)} <i class="bi bi-box-arrow-up-right ms-1"></i>
                  </a>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderInteractiveSimulator(lab) {
    if (!lab.browserSimType) return "";
    const commonHeader = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="fw-bold small text-uppercase" style="color: var(--bui-purple);">
          <i class="bi bi-cpu-fill me-1"></i> Interactive Browser Logic Walkthrough (Simulates Exact C# Behaviour)
        </span>
        <span class="badge bg-secondary">Browser Simulation</span>
      </div>`;

    if (lab.browserSimType === "fee-calculator") {
      return `
        <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
          ${commonHeader}
          <div class="row g-2 align-items-end">
            <div class="col-sm-5">
              <label class="form-label small mb-1">Item Price (₦ decimal)</label>
              <input type="number" id="simFeePrice" class="form-control form-control-sm" value="15850.75" step="0.01"/>
            </div>
            <div class="col-sm-4">
              <label class="form-label small mb-1">Quantity (int)</label>
              <input type="number" id="simFeeQty" class="form-control form-control-sm" value="2" step="1"/>
            </div>
            <div class="col-sm-3">
              <button class="btn btn-sm btn-primary w-100" onclick="CSC307_LAB.runFeeSim()">Calculate</button>
            </div>
          </div>
          <pre id="simFeeOut" class="mt-2 mb-0 p-2 rounded bg-dark text-info small mono-font">Subtotal: 31,701.50 | VAT (7.5%): 2,377.61 | Total: 34,079.11</pre>
        </div>`;
    }

    if (lab.browserSimType === "matric-email") {
      return `
        <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
          ${commonHeader}
          <div class="row g-2">
            <div class="col-sm-5">
              <label class="form-label small mb-1">Matric No (YY/DDD/SSSS)</label>
              <input type="text" id="simMatricIn" class="form-control form-control-sm" value="22/csc/0045"/>
            </div>
            <div class="col-sm-5">
              <label class="form-label small mb-1">Full Name (Surname last)</label>
              <input type="text" id="simFullNameIn" class="form-control form-control-sm" value="Felix Ayoadeola Adedokun"/>
            </div>
            <div class="col-sm-2 d-flex align-items-end">
              <button class="btn btn-sm btn-primary w-100" onclick="CSC307_LAB.runMatricEmailSim()">Test</button>
            </div>
          </div>
          <pre id="simMatricOut" class="mt-2 mb-0 p-2 rounded bg-dark text-info small mono-font">Normalized: 22/CSC/0045 -> Valid matric number.\nnames[0]='Felix', names[^1]='Adedokun' -> felix.adedokun@bowen.edu.ng</pre>
        </div>`;
    }

    if (lab.browserSimType === "grade-calculator") {
      return `
        <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
          ${commonHeader}
          <div class="row g-2 align-items-end">
            <div class="col-sm-5">
              <label class="form-label small mb-1">Score (0–100)</label>
              <input type="number" id="simGradeScore" class="form-control form-control-sm" value="67" min="0" max="100"/>
            </div>
            <div class="col-sm-4">
              <label class="form-label small mb-1">Sum 1..N (Eq. 5.3)</label>
              <input type="number" id="simGradeN" class="form-control form-control-sm" value="60" min="1"/>
            </div>
            <div class="col-sm-3">
              <button class="btn btn-sm btn-primary w-100" onclick="CSC307_LAB.runGradeSim()">Evaluate</button>
            </div>
          </div>
          <pre id="simGradeOut" class="mt-2 mb-0 p-2 rounded bg-dark text-info small mono-font">Score 67 -> Grade B (Pass) | Sum 1..60 = 1830</pre>
        </div>`;
    }

    if (lab.browserSimType === "score-analyser") {
      return `
        <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
          ${commonHeader}
          <div class="row g-2 align-items-end">
            <div class="col-sm-5">
              <label class="form-label small mb-1">Comma-separated int[] scores</label>
              <input type="text" id="simArrScores" class="form-control form-control-sm" value="65, 72, 58, 90, 81"/>
            </div>
            <div class="col-sm-5">
              <label class="form-label small mb-1">String for CountVowels(s)</label>
              <input type="text" id="simVowelStr" class="form-control form-control-sm" value="Bowen University Iwo"/>
            </div>
            <div class="col-sm-2">
              <button class="btn btn-sm btn-primary w-100" onclick="CSC307_LAB.runScoreVowelSim()">Run</button>
            </div>
          </div>
          <pre id="simArrOut" class="mt-2 mb-0 p-2 rounded bg-dark text-info small mono-font">Highest: 90 | Lowest: 58 | Average: 73.20 | Vowels: 7</pre>
        </div>`;
    }

    if (lab.browserSimType === "bank-account") {
      return `
        <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
          ${commonHeader}
          <div class="d-flex justify-content-between small fw-bold mb-2">
            <span>${simBank.number} | ${U.escapeHtml(simBank.owner)}</span>
            <span class="text-success" id="simBankBal">Balance: ₦${simBank.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          <div class="input-group input-group-sm mb-2">
            <span class="input-group-text">₦ Amount</span>
            <input type="number" id="simBankAmt" class="form-control" value="25000"/>
            <button class="btn btn-success" onclick="CSC307_LAB.bankOp('deposit')">Deposit</button>
            <button class="btn btn-danger" onclick="CSC307_LAB.bankOp('withdraw')">Withdraw</button>
            <button class="btn btn-primary" onclick="CSC307_LAB.bankOp('interest')">+10% (2 yrs)</button>
          </div>
          <pre id="simBankLog" class="mb-0 p-2 rounded bg-dark text-info small mono-font">${U.escapeHtml(simBank.log.join("\n"))}</pre>
        </div>`;
    }

    if (lab.browserSimType === "linq-explorer") {
      return `
        <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
          ${commonHeader}
          <div class="d-flex gap-2 flex-wrap mb-2">
            <button class="btn btn-sm btn-outline-primary" onclick="CSC307_LAB.runLinqSim('honours')">.Where(Cgpa &gt;= 4.0)</button>
            <button class="btn btn-sm btn-outline-primary" onclick="CSC307_LAB.runLinqSim('probation')">.Where(Cgpa &lt; 3.0)</button>
            <button class="btn btn-sm btn-outline-primary" onclick="CSC307_LAB.runLinqSim('groupby')">.GroupBy(Dept)</button>
            <button class="btn btn-sm btn-outline-primary" onclick="CSC307_LAB.runLinqSim('deferred')">Deferred vs ToList()</button>
          </div>
          <pre id="simLinqOut" class="mb-0 p-2 rounded bg-dark text-info small mono-font">Click any LINQ operator button above to inspect its live result on Section 10's Student dataset.</pre>
        </div>`;
    }

    if (lab.browserSimType === "race-condition") {
      return `
        <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
          ${commonHeader}
          <div class="row g-2 align-items-end">
            <div class="col-sm-4">
              <label class="form-label small mb-1">Parallel Fraction p (0–1)</label>
              <input type="number" id="simAmdahlP" class="form-control form-control-sm" value="0.9" step="0.05" min="0" max="1"/>
            </div>
            <div class="col-sm-4">
              <label class="form-label small mb-1">CPU Cores n</label>
              <input type="number" id="simAmdahlN" class="form-control form-control-sm" value="8" min="1"/>
            </div>
            <div class="col-sm-4">
              <button class="btn btn-sm btn-primary w-100" onclick="CSC307_LAB.runRaceSim()">Simulate 100k Loop</button>
            </div>
          </div>
          <pre id="simRaceOut" class="mt-2 mb-0 p-2 rounded bg-dark text-info small mono-font">Click 'Simulate 100k Loop' to compare unsynchronized interleaving vs lock(gate) &amp; Amdahl's Law.</pre>
        </div>`;
    }

    if (lab.browserSimType === "winforms-registration") {
      const rows = simStudentsDb.map((s) => `<tr><td>${U.escapeHtml(s.matric)}</td><td>${U.escapeHtml(s.name)}</td><td>${U.escapeHtml(s.dept)}</td></tr>`).join("");
      return `
        <div class="p-3 rounded-3 border" style="background: var(--bg-subtle);">
          ${commonHeader}
          <div class="small text-muted mb-2">Interactive Mockup of Figure 12.1 (Form1 + Parameterized StudentRepository):</div>
          <div class="row g-2 mb-2">
            <div class="col-sm-4"><input id="wfMatric" class="form-control form-control-sm" placeholder="txtMatric (22/CSC/0099)"/></div>
            <div class="col-sm-4"><input id="wfName" class="form-control form-control-sm" placeholder="txtName (Full Name)"/></div>
            <div class="col-sm-4">
              <select id="wfDept" class="form-select form-select-sm">
                <option value="">-- cmbDept --</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Cybersecurity">Cybersecurity</option>
              </select>
            </div>
          </div>
          <div class="d-flex gap-2 mb-2">
            <button class="btn btn-sm btn-primary" onclick="CSC307_LAB.winformsSave()">btnSave_Click (@params)</button>
            <button class="btn btn-sm btn-outline-secondary" onclick="CSC307_LAB.winformsClear()">btnClear_Click</button>
          </div>
          <div id="wfStatus" class="small text-primary mb-2"></div>
          <div class="academic-table-wrap mb-0">
            <table class="academic-table">
              <thead><tr><th>MatricNo (PK)</th><th>FullName</th><th>Department</th></tr></thead>
              <tbody id="wfGridBody">${rows}</tbody>
            </table>
          </div>
        </div>`;
    }

    return "";
  }

  // Simulator handlers
  function runFeeSim() {
    const p = parseFloat(document.getElementById("simFeePrice").value) || 0;
    const q = parseInt(document.getElementById("simFeeQty").value, 10) || 0;
    const sub = p * q;
    const vat = sub * 0.075;
    const tot = sub + vat;
    const fmt = (n) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById("simFeeOut").textContent =
      `Subtotal: ₦${fmt(sub)}\nVAT (7.5%): ₦${fmt(vat)}\nTotal Payable: ₦${fmt(tot)}`;
  }

  function runMatricEmailSim() {
    const m = (document.getElementById("simMatricIn").value || "").trim().toUpperCase();
    const parts = m.split("/");
    const y = Number(parts[0]);
    const ser = Number(parts[2]);
    const valid = parts.length === 3 && Number.isInteger(y) && y >= 15 && parts[1].length === 3 && /^[A-Z]{3}$/.test(parts[1]) && Number.isInteger(ser) && ser > 0;

    const full = (document.getElementById("simFullNameIn").value || "").trim();
    const names = full.split(/\s+/).filter(Boolean);
    const email = names.length >= 2
      ? `${names[0].toLowerCase()}.${names[names.length - 1].toLowerCase()}@bowen.edu.ng`
      : "(Enter at least first name and surname)";

    document.getElementById("simMatricOut").textContent =
      `Matric '${m}' -> ${valid ? "Valid matric number." : "Invalid format (expected YY/DDD/SSSS)."}\n` +
      `Split names (${names.length}): first='${names[0] || ""}', ^1='${names[names.length - 1] || ""}'\n` +
      `Email: ${email}`;
  }

  function runGradeSim() {
    const s = parseInt(document.getElementById("simGradeScore").value, 10);
    const n = parseInt(document.getElementById("simGradeN").value, 10) || 1;
    let g = "Invalid (0-100)";
    if (!isNaN(s) && s >= 0 && s <= 100) {
      g = s >= 70 ? "A" : s >= 60 ? "B" : s >= 50 ? "C" : s >= 45 ? "D" : s >= 40 ? "E" : "F";
    }
    const sum = (n * (n + 1)) / 2;
    document.getElementById("simGradeOut").textContent = `Score ${s} -> Grade: ${g} (${s >= 40 ? "Pass" : "Fail"}) | Sum 1..${n} = ${sum}`;
  }

  function runScoreVowelSim() {
    const raw = document.getElementById("simArrScores").value || "";
    const nums = raw.split(",").map((x) => parseInt(x.trim(), 10)).filter((x) => !isNaN(x));
    const txt = document.getElementById("simVowelStr").value || "";
    const vowels = [...txt.toLowerCase()].filter((c) => "aeiou".includes(c)).length;
    if (!nums.length) {
      document.getElementById("simArrOut").textContent = "Enter at least one valid integer score.";
      return;
    }
    const hi = Math.max(...nums);
    const lo = Math.min(...nums);
    const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
    document.getElementById("simArrOut").textContent =
      `Highest: ${hi} | Lowest: ${lo} | Average: ${avg.toFixed(2)} | CountVowels("${txt}") = ${vowels}`;
  }

  function bankOp(op) {
    const amt = parseFloat(document.getElementById("simBankAmt").value) || 0;
    if (op === "deposit") {
      if (amt <= 0) simBank.log.unshift("ArgumentException: Deposit must be positive.");
      else { simBank.balance += amt; simBank.log.unshift(`Deposited ₦${amt.toFixed(2)} -> Balance ₦${simBank.balance.toFixed(2)}`); }
    } else if (op === "withdraw") {
      if (amt <= 0) simBank.log.unshift("ArgumentException: Withdrawal must be positive.");
      else if (amt > simBank.balance) simBank.log.unshift(`InsufficientFundsException: Short by ₦${(amt - simBank.balance).toLocaleString(undefined, { minimumFractionDigits: 2 })}`);
      else { simBank.balance -= amt; simBank.log.unshift(`Withdrew ₦${amt.toFixed(2)} -> Balance ₦${simBank.balance.toFixed(2)}`); }
    } else if (op === "interest") {
      simBank.balance = simBank.balance * Math.pow(1.10, 2);
      simBank.log.unshift(`Applied 10% for 2 yrs (Eq. 8.1) -> Balance ₦${simBank.balance.toFixed(2)}`);
    }
    simBank.log = simBank.log.slice(0, 5);
    document.getElementById("simBankBal").textContent = `Balance: ₦${simBank.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    document.getElementById("simBankLog").textContent = simBank.log.join("\n");
  }

  function runLinqSim(mode) {
    const out = document.getElementById("simLinqOut");
    if (mode === "honours") {
      out.textContent = `students.Where(s => s.Cgpa >= 4.0).OrderByDescending(s => s.Cgpa).Select(s => s.Name)\nResult: Felix (4.52), Adetola (4.10)`;
    } else if (mode === "probation") {
      out.textContent = `students.Where(s => s.Dept == "Software Engineering" && s.Cgpa < 3.0).Select(s => s.Name)\nResult: Emeka (2.80)`;
    } else if (mode === "groupby") {
      out.textContent = `Software Engineering: 3 students, average 3.76\nComputer Science: 2 students, average 3.85`;
    } else {
      out.textContent = `list = [1, 2, 3]; evens = list.Where(x => x % 2 == 0); list.Add(4);\n• Deferred evens.Count() => 2 (sees [2, 4])\n• Materialised .ToList() before Add(4) => 1 (snapshot [2])`;
    }
  }

  function runRaceSim() {
    const p = Math.min(1, Math.max(0, parseFloat(document.getElementById("simAmdahlP").value) || 0.9));
    const n = Math.max(1, parseInt(document.getElementById("simAmdahlN").value, 10) || 8);
    const simulatedLost = 100000 - (Math.floor(Math.random() * 28000) + 14000);
    const s = 1.0 / ((1.0 - p) + p / n);
    const maxInf = p < 1 ? (1.0 / (1.0 - p)).toFixed(2) + "x" : "Unlimited";
    document.getElementById("simRaceOut").textContent =
      `Unprotected Parallel.For counter++ : ${simulatedLost} (LOST ${100000 - simulatedLost} increments due to race condition!)\n` +
      `Protected lock(gate) { counter++; }: 100000 (Thread-safe mutual exclusion)\n` +
      `Amdahl's Law (p=${p}, n=${n} cores): Speed-up S = ${s.toFixed(2)}x (Serial ceiling: ${maxInf})`;
  }

  function winformsSave() {
    const m = (document.getElementById("wfMatric").value || "").trim().toUpperCase();
    const n = (document.getElementById("wfName").value || "").trim();
    const d = document.getElementById("wfDept").value;
    const status = document.getElementById("wfStatus");
    if (!m || !n || !d) {
      status.innerHTML = `<span class="text-danger"><i class="bi bi-exclamation-triangle me-1"></i>MessageBox: "Complete all fields." (Missing data)</span>`;
      return;
    }
    if (simStudentsDb.some((x) => x.matric === m)) {
      status.innerHTML = `<span class="text-danger"><i class="bi bi-x-octagon me-1"></i>SqliteException caught: UNIQUE constraint failed — MatricNo '${U.escapeHtml(m)}' already exists!</span>`;
      return;
    }
    simStudentsDb.push({ matric: m, name: n, dept: d });
    simStudentsDb.sort((a, b) => a.name.localeCompare(b.name));
    status.innerHTML = `<span class="text-success"><i class="bi bi-check-circle me-1"></i>Parameterized INSERT (@m='${U.escapeHtml(m)}', @n='${U.escapeHtml(n)}', @d='${U.escapeHtml(d)}') executed safely!</span>`;
    document.getElementById("wfGridBody").innerHTML = simStudentsDb.map((s) =>
      `<tr><td>${U.escapeHtml(s.matric)}</td><td>${U.escapeHtml(s.name)}</td><td>${U.escapeHtml(s.dept)}</td></tr>`
    ).join("");
    winformsClear(true);
  }

  function winformsClear(keepStatus) {
    document.getElementById("wfMatric").value = "";
    document.getElementById("wfName").value = "";
    document.getElementById("wfDept").value = "";
    if (!keepStatus) document.getElementById("wfStatus").textContent = "Input controls cleared.";
  }

  // Workspace actions
  function setModuleFilter(val) { activeFilterModule = val; window.CSC307_NAV.go("practical-lab"); }
  function setCategoryFilter(val) { activeFilterCategory = val; window.CSC307_NAV.go("practical-lab"); }
  function saveDraft(labId, code) { window.CSC307_STORAGE.saveLabDraft(labId, code); }

  function resetDraft(labId) {
    const lab = (window.CSC307_LAB_EXERCISES || []).find((l) => l.id === labId);
    if (!lab) return;
    window.CSC307_STORAGE.saveLabDraft(labId, lab.starterCode);
    const ta = document.getElementById(`labEditor-${labId}`);
    if (ta) ta.value = lab.starterCode;
    U.showToast("Workspace reset to starter code.");
  }

  function copyWorkspace(labId) {
    const ta = document.getElementById(`labEditor-${labId}`);
    if (ta) U.copyToClipboard(ta.value, "Lab C# code copied—paste into Visual Studio or OneCompiler!");
  }

  function toggleSolution() {
    const el = document.getElementById("labSolutionDrawer");
    if (el) el.style.display = el.style.display === "none" ? "block" : "none";
  }

  // Honest structural static check (checks braces + expected C# constructs; never pretends to run Roslyn)
  function checkStructure(labId) {
    const lab = (window.CSC307_LAB_EXERCISES || []).find((l) => l.id === labId);
    const ta = document.getElementById(`labEditor-${labId}`);
    const fb = document.getElementById("labCheckFeedback");
    if (!lab || !ta || !fb) return;

    const code = ta.value;
    const issues = [];
    const openBraces = (code.match(/\{/g) || []).length;
    const closeBraces = (code.match(/\}/g) || []).length;
    if (openBraces !== closeBraces) {
      issues.push(`Unbalanced curly braces: ${openBraces} opening '{' vs ${closeBraces} closing '}'.`);
    }
    if (code.includes("TODO:")) {
      issues.push("One or more `// TODO:` placeholders are still unfinished.");
    }
    const missingTokens = (lab.requiredTokens || []).filter((tk) => !code.includes(tk));
    if (missingTokens.length) {
      issues.push(`Missing expected C# constructs for this exercise: ${missingTokens.map((t) => `\`${t}\``).join(", ")}.`);
    }

    fb.style.display = "block";
    if (issues.length === 0) {
      fb.innerHTML = `
        <div class="p-2 rounded border border-success" style="background: var(--status-success-bg);">
          <strong class="text-success"><i class="bi bi-check-circle-fill me-1"></i> Static C# Structure Check Passed!</strong>
          <div class="mt-1">All expected C# constructs (${(lab.requiredTokens || []).join(", ")}) and balanced braces are present. Remember: this check verifies structure only—compile and test in Visual Studio or an external C# compiler to verify runtime behaviour!</div>
        </div>`;
    } else {
      fb.innerHTML = `
        <div class="p-2 rounded border border-warning" style="background: var(--status-warn-bg);">
          <strong class="text-warning"><i class="bi bi-exclamation-circle-fill me-1"></i> Lecturer's Static Review Feedback:</strong>
          <ul class="mb-0 mt-1 ps-3">${issues.map((i) => `<li>${U.formatInlineText(i)}</li>`).join("")}</ul>
        </div>`;
    }
  }

  function markComplete(labId, title) {
    const done = window.CSC307_STORAGE.toggleLabComplete(labId, title);
    U.showToast(done ? `Marked '${title}' complete!` : `Marked '${title}' incomplete.`);
    window.CSC307_NAV.openLab(labId);
  }

  return {
    renderLabCentre,
    setModuleFilter,
    setCategoryFilter,
    saveDraft,
    resetDraft,
    copyWorkspace,
    toggleSolution,
    checkStructure,
    markComplete,
    runFeeSim,
    runMatricEmailSim,
    runGradeSim,
    runScoreVowelSim,
    bankOp,
    runLinqSim,
    runRaceSim,
    winformsSave,
    winformsClear
  };
})();
