/**
 * BUI-CSC 307: Programming with C#
 * Interactive Assessment Engine & Examination Preparation Centre
 * Supports:
 *  - Module Assessments (Modules 1..12)
 *  - Practice Mode (immediate feedback after each answer)
 *  - Revision Mode (explanations & section references accompany questions)
 *  - Examination Mode (timed mock exam across all 12 modules, no immediate feedback until submission)
 *  - Challenge Mode (advanced analytical, code-tracing, debugging & programming questions)
 */

window.CSC307_ASSESSMENTS = (function () {
  const U = window.CSC307_UTILS;

  let activeSession = null;
  let examTimerHandle = null;
  let examCentreTab = "mock"; // mock | section-rev | syntax-compare | flashcards
  let flashcardIdx = 0;
  let flashcardFlipped = false;

  function clearTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Build balanced question list across all 12 modules for Mock Exam
  function buildBalancedExamPool(count, mode) {
    const all = window.CSC307_QUESTIONS || [];
    const objectiveFirst = mode === "exam"
      ? all.filter((q) => q.type !== "programming")
      : mode === "challenge"
        ? all.filter((q) => q.difficulty !== "beginner" || q.type === "output" || q.type === "debug" || q.type === "programming")
        : all;

    const byMod = {};
    for (let m = 1; m <= 12; m++) {
      byMod[m] = shuffle(objectiveFirst.filter((q) => q.module === m));
    }

    const picked = [];
    let round = 0;
    while (picked.length < count && round < 10) {
      for (let m = 1; m <= 12 && picked.length < count; m++) {
        if (byMod[m][round]) picked.push(byMod[m][round]);
      }
      round++;
    }
    return picked;
  }

  function startModuleAssessment(moduleId, mode = "practice") {
    clearTimer();
    const all = (window.CSC307_QUESTIONS || []).filter((q) => q.module === Number(moduleId));
    const mod = (window.CSC307_COURSE_MODULES || []).find((m) => m.id === Number(moduleId));
    activeSession = {
      kind: "module",
      mode, // practice | revision | exam
      module: Number(moduleId),
      label: mod ? `${mod.code}: ${mod.shortTitle}` : `Module ${moduleId}`,
      questions: all,
      currentIndex: 0,
      answers: {},       // { qId: value }
      checkedMap: {},    // { qId: true } for practice mode immediate check
      reviewScreen: false,
      submitted: false,
      startedAt: Date.now(),
      durationLimitSec: 0,
      remainingSec: 0
    };
    window.CSC307_NAV.go("assessments", true);
  }

  function startConfiguredExam(mode, count, durationMins) {
    clearTimer();
    const questions = buildBalancedExamPool(Number(count) || 24, mode);
    const limitSec = mode === "exam" || mode === "challenge" ? (Number(durationMins) || 35) * 60 : 0;

    activeSession = {
      kind: mode === "exam" ? "exam" : "practice",
      mode,
      module: null,
      label: mode === "exam"
        ? `Mock Examination (${questions.length} Qs)`
        : mode === "challenge"
          ? `Challenge Assessment (${questions.length} Qs)`
          : mode === "revision"
            ? `Guided Revision Set (${questions.length} Qs)`
            : `Comprehensive Practice (${questions.length} Qs)`,
      questions,
      currentIndex: 0,
      answers: {},
      checkedMap: {},
      reviewScreen: false,
      submitted: false,
      startedAt: Date.now(),
      durationLimitSec: limitSec,
      remainingSec: limitSec
    };

    if (limitSec > 0) {
      examTimerHandle = setInterval(() => {
        if (!activeSession || activeSession.submitted) {
          clearTimer();
          return;
        }
        activeSession.remainingSec--;
        const el = document.getElementById("liveExamTimer");
        if (el) el.textContent = U.formatSeconds(activeSession.remainingSec);
        if (activeSession.remainingSec <= 0) {
          clearTimer();
          U.showToast("Time is up! Submitting your examination automatically.");
          submitSession();
        }
      }, 1000);
    }

    window.CSC307_NAV.go("assessments", true);
  }

  // Render Module Assessment Hub OR Active Quiz Session
  function renderAssessmentHub() {
    if (activeSession) {
      return activeSession.submitted
        ? renderSubmittedReport()
        : activeSession.reviewScreen
          ? renderPreSubmitReview()
          : renderActiveQuestion();
    }

    const modules = window.CSC307_COURSE_MODULES || [];
    const st = window.CSC307_STORAGE.getState();
    const qCounts = {};
    (window.CSC307_QUESTIONS || []).forEach((q) => { qCounts[q.module] = (qCounts[q.module] || 0) + 1; });

    const cardsHtml = modules.map((m) => {
      const attempts = st.assessmentAttempts.filter((a) => a.kind !== "exam" && Number(a.module) === m.id);
      const best = attempts.length ? Math.max(...attempts.map((a) => a.percentage)) : null;
      return `
        <div class="col-md-6 col-xl-4">
          <div class="surface-card h-100 d-flex flex-column justify-content-between mb-0">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="badge bg-primary">${U.escapeHtml(m.code)}</span>
                ${best !== null
                  ? `<span class="badge ${best >= 70 ? "bg-success" : best >= 50 ? "bg-info text-dark" : "bg-warning text-dark"}">Best: ${best}%</span>`
                  : `<span class="badge bg-secondary">Not Attempted</span>`}
              </div>
              <h3 class="h6 fw-bold mb-1">${U.escapeHtml(m.shortTitle)}</h3>
              <p class="small text-muted mb-2">${qCounts[m.id] || 0} varied questions (MCQ, True/False, Fill-in, Output Trace, Debugging &amp; Coding)</p>
            </div>
            <div class="d-flex gap-2 mt-2">
              <button class="btn btn-sm btn-primary flex-grow-1" onclick="CSC307_ASSESSMENTS.startModuleAssessment(${m.id}, 'practice')">
                <i class="bi bi-play-fill me-1"></i>Practice Quiz
              </button>
              <button class="btn btn-sm btn-outline-secondary" title="Timed without hints" onclick="CSC307_ASSESSMENTS.startModuleAssessment(${m.id}, 'exam')">
                Test Mode
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="surface-card">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <span class="badge bg-primary mb-1">Formative Assessment Engine</span>
            <h2 class="h4 fw-bold mb-1">Module-by-Module Assessments (${(window.CSC307_QUESTIONS || []).length} Question Pool)</h2>
            <p class="small text-secondary mb-0">
              Select any module below to test your mastery across Multiple-Choice, True/False, Fill-in-the-Gap, Predict-the-Output, Debugging, Numerical, and C# Programming questions. Looking for full 12-module timed mock exams? Visit the <a href="#" onclick="CSC307_NAV.go('exam-centre');return false;">Examination Preparation Centre</a>.
            </p>
          </div>
          <button class="btn btn-outline-primary btn-sm" onclick="CSC307_NAV.go('exam-centre')">
            <i class="bi bi-award me-1"></i> Open Exam Prep Centre
          </button>
        </div>
      </div>

      <div class="row g-3">${cardsHtml}</div>
    `;
  }

  function renderActiveQuestion() {
    const s = activeSession;
    const q = s.questions[s.currentIndex];
    const total = s.questions.length;
    const progressPct = Math.round(((s.currentIndex + 1) / total) * 100);
    const ans = s.answers[q.id];
    const isChecked = Boolean(s.checkedMap[q.id]);

    const typeBadges = {
      mcq: "Multiple Choice",
      tf: "True / False",
      fill: "Fill in the Gap",
      output: "Predict the Output",
      debug: "Error Identification & Debugging",
      numerical: "Numerical / Formula Computation",
      scenario: "Scenario Application",
      programming: "C# Programming & Short Answer (Model Rubric)"
    };

    // Input controls by question type
    let controlsHtml = "";
    if (q.options) {
      controlsHtml = q.options.map((opt, idx) => {
        const selected = ans === idx;
        let stateCls = selected ? "selected" : "";
        if (isChecked && s.mode !== "exam") {
          if (idx === q.correctIndex) stateCls = "correct";
          else if (selected) stateCls = "wrong";
        }
        return `
          <button type="button" class="option-choice-btn ${stateCls}"
                  onclick="CSC307_ASSESSMENTS.selectOption('${q.id}', ${idx})">
            <span class="badge bg-light text-dark border me-2">${String.fromCharCode(65 + idx)}</span>
            ${U.formatInlineText(opt)}
          </button>`;
      }).join("");
    } else if (q.type === "fill" || q.type === "numerical") {
      controlsHtml = `
        <div class="mb-2">
          <label class="form-label small fw-semibold">Type your exact answer:</label>
          <input type="text" class="form-control mono-font" value="${U.escapeHtml(ans || "")}"
                 placeholder="Enter answer here..."
                 oninput="CSC307_ASSESSMENTS.setTextAnswer('${q.id}', this.value)"/>
        </div>`;
    } else if (q.type === "programming") {
      const val = ans !== undefined ? ans : (q.starterCode || "");
      controlsHtml = `
        <div class="small text-muted mb-1">
          <i class="bi bi-info-circle me-1"></i> Subjective C# Programming Question: Write your solution below. Upon checking/submission, you will compare your code against the Lecturer's Model Answer and Marking Criteria (not falsely auto-compiled).
        </div>
        <div class="code-workbench my-2">
          <textarea class="code-editor-textarea mono-font" style="min-height:190px;" spellcheck="false"
                    oninput="CSC307_ASSESSMENTS.setTextAnswer('${q.id}', this.value)">${U.escapeHtml(val)}</textarea>
        </div>`;
    }

    // Immediate feedback / Revision companion panel
    let feedbackHtml = "";
    if (s.mode === "revision" || (isChecked && s.mode !== "exam")) {
      const ev = evaluateSingleQuestion(q, ans);
      feedbackHtml = `
        <div class="mt-3 p-3 rounded-3 border ${q.type === "programming" ? "border-info" : ev.correct ? "border-success" : "border-warning"}" style="background: var(--bg-subtle);">
          ${q.type !== "programming" ? `
            <div class="fw-bold ${ev.correct ? "text-success" : "text-danger"} mb-1">
              ${s.mode === "revision" && ans === undefined ? "Revision Study Companion:" : ev.correct ? "Correct Answer!" : `Incorrect — Correct Answer: ${U.escapeHtml(ev.correctDisplay)}`}
            </div>
          ` : `<div class="fw-bold text-primary mb-1">Lecturer's Model Solution &amp; Marking Criteria:</div>`}
          <div class="small mb-1">${U.formatInlineText(q.explanation)}</div>
          ${q.misconception ? `<div class="small text-muted"><strong>Common Misconception:</strong> ${U.formatInlineText(q.misconception)}</div>` : ""}
          ${q.modelAnswer ? `
            <div class="code-workbench my-2">
              <pre class="code-highlighted-view"><code>${U.highlightCSharp(q.modelAnswer)}</code></pre>
            </div>
            <ul class="small mb-2">${(q.rubric || []).map((r) => `<li>${U.escapeHtml(r)}</li>`).join("")}</ul>
          ` : ""}
        </div>`;
    }

    // Navigator dots
    const navDots = s.questions.map((item, idx) => {
      const hasAns = s.answers[item.id] !== undefined && String(s.answers[item.id]).trim() !== "";
      return `<button class="q-nav-dot ${idx === s.currentIndex ? "active" : ""} ${hasAns ? "answered" : ""}"
                      onclick="CSC307_ASSESSMENTS.jumpTo(${idx})">${idx + 1}</button>`;
    }).join("");

    return `
      <div class="surface-card">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
          <div>
            <span class="badge ${s.kind === "exam" ? "bg-danger" : "bg-primary"} me-1">${U.escapeHtml(s.mode.toUpperCase())} MODE</span>
            <strong>${U.escapeHtml(s.label)}</strong>
          </div>
          <div class="d-flex align-items-center gap-3">
            ${s.durationLimitSec > 0 ? `
              <span class="badge bg-dark fs-6 mono-font"><i class="bi bi-stopwatch me-1 text-warning"></i><span id="liveExamTimer">${U.formatSeconds(s.remainingSec)}</span></span>
            ` : ""}
            <button class="btn btn-sm btn-outline-danger" onclick="CSC307_ASSESSMENTS.exitSession()">Exit</button>
          </div>
        </div>

        <div class="metric-bar-track mb-3">
          <div class="metric-bar-fill" style="width:${progressPct}%;"></div>
        </div>

        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2 small text-muted">
          <span>Question <strong>${s.currentIndex + 1}</strong> of <strong>${total}</strong> &bull; Module ${q.module} (${U.escapeHtml(q.topic)})</span>
          <span class="badge bg-secondary">${typeBadges[q.type] || q.type}</span>
        </div>

        <h3 class="h5 fw-bold mb-3">${U.formatInlineText(q.prompt)}</h3>

        ${q.code ? `
          <div class="code-workbench my-2">
            <pre class="code-highlighted-view"><code>${U.highlightCSharp(q.code)}</code></pre>
          </div>
        ` : ""}

        <div class="my-3">${controlsHtml}</div>

        ${feedbackHtml}

        <!-- Question Action Bar -->
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-4 pt-3 border-top">
          <button class="btn btn-outline-secondary btn-sm" ${s.currentIndex === 0 ? "disabled" : ""}
                  onclick="CSC307_ASSESSMENTS.jumpTo(${s.currentIndex - 1})">
            <i class="bi bi-arrow-left me-1"></i> Previous
          </button>

          <div class="d-flex gap-2">
            ${s.mode === "practice" ? `
              <button class="btn btn-outline-primary btn-sm" onclick="CSC307_ASSESSMENTS.checkCurrent('${q.id}')">
                <i class="bi bi-check2-circle me-1"></i> Check Answer Now
              </button>
            ` : ""}
            <button class="btn btn-outline-dark btn-sm" onclick="CSC307_ASSESSMENTS.openReview()">
              <i class="bi bi-list-check me-1"></i> Review All (${Object.keys(s.answers).length}/${total})
            </button>
            ${s.currentIndex < total - 1
              ? `<button class="btn btn-primary btn-sm" onclick="CSC307_ASSESSMENTS.jumpTo(${s.currentIndex + 1})">Next <i class="bi bi-arrow-right ms-1"></i></button>`
              : `<button class="btn btn-success btn-sm" onclick="CSC307_ASSESSMENTS.openReview()">Review &amp; Submit <i class="bi bi-send-check ms-1"></i></button>`}
          </div>
        </div>
      </div>

      <!-- Question Palette -->
      <div class="surface-card py-3">
        <div class="small fw-bold mb-2">Question Navigator (Green outline = answered):</div>
        <div class="d-flex flex-wrap gap-1">${navDots}</div>
      </div>
    `;
  }

  function renderPreSubmitReview() {
    const s = activeSession;
    const rows = s.questions.map((q, i) => {
      const hasAns = s.answers[q.id] !== undefined && String(s.answers[q.id]).trim() !== "";
      return `
        <tr>
          <td>Q${i + 1}</td>
          <td>Module ${q.module}: ${U.escapeHtml(q.topic)}</td>
          <td><span class="badge ${hasAns ? "bg-success" : "bg-warning text-dark"}">${hasAns ? "Answered" : "Unanswered"}</span></td>
          <td><button class="btn btn-sm btn-link p-0" onclick="CSC307_ASSESSMENTS.returnFromReview(${i})">Edit Answer</button></td>
        </tr>`;
    }).join("");

    return `
      <div class="surface-card">
        <h3 class="h5 fw-bold mb-2"><i class="bi bi-clipboard-check text-primary me-1"></i> Review Your Answers Before Final Submission</h3>
        <p class="small text-secondary">Check for any unanswered questions below. Once submitted, objective questions are scored automatically and full explanations are unlocked.</p>
        <div class="academic-table-wrap">
          <table class="academic-table">
            <thead><tr><th>#</th><th>Module &amp; Topic</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="d-flex justify-content-between mt-3">
          <button class="btn btn-outline-secondary" onclick="CSC307_ASSESSMENTS.returnFromReview(${s.currentIndex})">
            <i class="bi bi-arrow-left me-1"></i> Back to Questions
          </button>
          <button class="btn btn-success" onclick="CSC307_ASSESSMENTS.submitSession()">
            <i class="bi bi-check2-all me-1"></i> Submit Assessment Now
          </button>
        </div>
      </div>
    `;
  }

  function evaluateSingleQuestion(q, ans) {
    if (q.type === "programming") {
      return {
        gradable: false,
        answered: Boolean(ans && String(ans).trim() && String(ans).trim() !== (q.starterCode || "").trim()),
        correct: null,
        correctDisplay: "Compare with Model Answer & Rubric"
      };
    }
    if (ans === undefined || ans === null || String(ans).trim() === "") {
      const disp = q.options ? q.options[q.correctIndex] : q.displayAnswer;
      return { gradable: true, answered: false, correct: false, correctDisplay: disp };
    }
    if (q.options) {
      return {
        gradable: true,
        answered: true,
        correct: Number(ans) === q.correctIndex,
        correctDisplay: `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`
      };
    }
    const clean = String(ans).trim().toLowerCase();
    const ok = (q.acceptedAnswers || []).some((a) => a.trim().toLowerCase() === clean);
    return {
      gradable: true,
      answered: true,
      correct: ok,
      correctDisplay: q.displayAnswer
    };
  }

  function submitSession() {
    clearTimer();
    const s = activeSession;
    if (!s || s.submitted) return;

    const elapsedSec = Math.max(1, Math.round((Date.now() - s.startedAt) / 1000));
    let objectiveTotal = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    const bySection = {};
    const topicResults = [];

    const detailed = s.questions.map((q) => {
      const ev = evaluateSingleQuestion(q, s.answers[q.id]);
      if (ev.gradable) {
        objectiveTotal++;
        if (!bySection[q.module]) bySection[q.module] = { module: q.module, correct: 0, total: 0 };
        bySection[q.module].total++;
        if (!ev.answered) unansweredCount++;
        else if (ev.correct) {
          correctCount++;
          bySection[q.module].correct++;
        } else {
          incorrectCount++;
        }
        topicResults.push({ topic: q.topic, module: q.module, correct: Boolean(ev.correct) });
      }
      return { q, userAns: s.answers[q.id], ev };
    });

    const pct = objectiveTotal > 0 ? Math.round((correctCount / objectiveTotal) * 100) : 100;
    s.submitted = true;
    s.report = {
      correctCount,
      incorrectCount,
      unansweredCount,
      objectiveTotal,
      percentage: pct,
      elapsedSec,
      bySection: Object.values(bySection),
      detailed
    };

    window.CSC307_STORAGE.recordAssessment({
      kind: s.kind, // 'exam' vs 'module'/'practice'
      mode: s.mode,
      module: s.module,
      label: s.label,
      score: correctCount,
      total: objectiveTotal,
      percentage: pct,
      durationSec: elapsedSec,
      sectionBreakdown: Object.values(bySection),
      topicResults
    });

    window.CSC307_NAV.go("assessments", true);
  }

  function renderSubmittedReport() {
    const s = activeSession;
    const r = s.report;
    const band = window.CSC307_PROGRESS.getAdaptiveBand(r.percentage);

    const weakSections = r.bySection.filter((sec) => Math.round((sec.correct / sec.total) * 100) < 60);
    const secRows = r.bySection.map((sec) => {
      const mod = (window.CSC307_COURSE_MODULES || []).find((m) => m.id === sec.module);
      const p = Math.round((sec.correct / sec.total) * 100);
      return `
        <tr>
          <td>Module ${sec.module}: ${mod ? U.escapeHtml(mod.shortTitle) : ""}</td>
          <td>${sec.correct} / ${sec.total}</td>
          <td>
            <div class="d-flex align-items-center gap-2">
              <div class="metric-bar-track flex-grow-1"><div class="metric-bar-fill" style="width:${p}%;"></div></div>
              <span class="fw-bold small">${p}%</span>
            </div>
          </td>
          <td><button class="btn btn-sm btn-outline-primary py-0" onclick="CSC307_NAV.openLesson(${sec.module})">Revise Section</button></td>
        </tr>`;
    }).join("");

    const reviewCards = r.detailed.map(({ q, userAns, ev }, idx) => `
      <div class="border rounded-3 p-3 mb-2">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-1 mb-1">
          <span class="fw-bold small">Q${idx + 1} &bull; Module ${q.module} (${U.escapeHtml(q.topic)})</span>
          ${ev.gradable
            ? `<span class="badge ${ev.correct ? "bg-success" : !ev.answered ? "bg-secondary" : "bg-danger"}">${ev.correct ? "Correct" : !ev.answered ? "Unanswered" : "Incorrect"}</span>`
            : `<span class="badge bg-info text-dark">Self-Check vs Model Rubric</span>`}
        </div>
        <div class="fw-semibold mb-2">${U.formatInlineText(q.prompt)}</div>
        ${q.code ? `<div class="code-workbench my-2"><pre class="code-highlighted-view"><code>${U.highlightCSharp(q.code)}</code></pre></div>` : ""}
        ${ev.gradable ? `
          <div class="small mb-1">
            <strong>Your Answer:</strong> ${ev.answered ? U.escapeHtml(q.options ? q.options[userAns] : userAns) : "<em>(Blank)</em>"}
            ${!ev.correct ? `<br/><strong class="text-success">Correct Answer:</strong> ${U.escapeHtml(ev.correctDisplay)}` : ""}
          </div>
        ` : `
          <div class="small mb-1"><strong>Your C# Draft:</strong></div>
          <pre class="p-2 rounded bg-dark text-light small mono-font">${U.escapeHtml(userAns || "(No code submitted)")}</pre>
          <div class="small fw-bold text-primary mt-2">Lecturer's Model Answer &amp; Marking Criteria:</div>
          <div class="code-workbench my-1"><pre class="code-highlighted-view"><code>${U.highlightCSharp(q.modelAnswer)}</code></pre></div>
          <ul class="small mb-1">${(q.rubric || []).map((rb) => `<li>${U.escapeHtml(rb)}</li>`).join("")}</ul>
        `}
        <div class="small text-secondary mt-1"><strong>Explanation:</strong> ${U.formatInlineText(q.explanation)}</div>
        ${q.misconception ? `<div class="small text-muted"><strong>Common Misconception:</strong> ${U.formatInlineText(q.misconception)}</div>` : ""}
      </div>
    `).join("");

    return `
      <div class="surface-card">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
          <div>
            <span class="badge ${s.kind === "exam" ? "bg-danger" : "bg-primary"} mb-1">
              ${s.kind === "exam" ? "Official Examination Simulation Report" : "Practice & Module Assessment Report"}
            </span>
            <h2 class="h4 fw-bold mb-0">${U.escapeHtml(s.label)} — Results</h2>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-secondary btn-sm" onclick="CSC307_ASSESSMENTS.exitSession()">Back to Assessment Hub</button>
            <button class="btn btn-primary btn-sm" onclick="CSC307_NAV.go('exam-centre')">Exam Prep Centre</button>
          </div>
        </div>

        <div class="row g-3 mb-3">
          <div class="col-6 col-md-3"><div class="kpi-card"><div class="kpi-value text-primary">${r.percentage}%</div><div class="kpi-label">Objective Score (${r.correctCount}/${r.objectiveTotal})</div></div></div>
          <div class="col-6 col-md-3"><div class="kpi-card"><div class="kpi-value text-success">${r.correctCount}</div><div class="kpi-label">Correct Answers</div></div></div>
          <div class="col-6 col-md-3"><div class="kpi-card"><div class="kpi-value text-danger">${r.incorrectCount}</div><div class="kpi-label">Incorrect (${r.unansweredCount} Unanswered)</div></div></div>
          <div class="col-6 col-md-3"><div class="kpi-card"><div class="kpi-value">${U.formatSeconds(r.elapsedSec)}</div><div class="kpi-label">Time Used</div></div></div>
        </div>

        <!-- Lecturer's Adaptive Recommendation -->
        <div class="lecturer-callout mb-3">
          <div class="lecturer-avatar">SAA</div>
          <div>
            <div class="lecturer-meta">Lecturer's Adaptive Feedback &mdash; <span class="badge ${band.badgeClass}">${U.escapeHtml(band.level)}</span></div>
            <p class="mb-1 small">${U.escapeHtml(band.lecturerAdvice)}</p>
            ${weakSections.length
              ? `<div class="small text-danger fw-semibold">Sections requiring immediate revision: ${weakSections.map((w) => `Module ${w.module}`).join(", ")}.</div>`
              : `<div class="small text-success fw-semibold">Strong performance across tested sections!</div>`}
          </div>
        </div>

        <h3 class="h6 fw-bold mb-2">Performance Breakdown by Course Section</h3>
        <div class="academic-table-wrap mb-4">
          <table class="academic-table">
            <thead><tr><th>Section</th><th>Score</th><th>Accuracy</th><th>Recommended Action</th></tr></thead>
            <tbody>${secRows}</tbody>
          </table>
        </div>

        <h3 class="h6 fw-bold mb-2">Question-by-Question Marking &amp; Explanations</h3>
        ${reviewCards}
      </div>
    `;
  }

  // =======================================================================
  // EXAMINATION PREPARATION CENTRE
  // =======================================================================
  function renderExamCentre() {
    const metrics = window.CSC307_PROGRESS.getCourseMetrics();
    const cards = window.CSC307_FLASHCARDS || [];
    const currentCard = cards[flashcardIdx] || cards[0];
    const refData = window.CSC307_FORMULAS_AND_SYNTAX || { equations: [], syntaxCards: [], comparisons: [] };

    return `
      <div class="surface-card">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <span class="badge bg-purple mb-1" style="background: var(--bui-purple);">Examination Preparation Centre</span>
            <h2 class="h4 fw-bold mb-1">Comprehensive BUI-CSC 307 Revision &amp; Mock Examination Suite</h2>
            <p class="small text-secondary mb-0">
              Prepare systematically across all 12 sections using timed Mock Examinations, Practice/Revision/Challenge modes, Section-by-Section Revision Summaries, Interactive Comparison Tables, Equations, and Flashcards.
            </p>
          </div>
          <div class="text-end">
            <span class="badge bg-${metrics.readinessClass} fs-6">${metrics.readinessLabel} (${metrics.readinessScore}%)</span>
            <div class="small text-muted mt-1">
              Practice Avg: <strong>${metrics.avgPracticeScore !== null ? metrics.avgPracticeScore + "%" : "—"}</strong> &bull;
              Mock Exam Avg: <strong>${metrics.avgExamScore !== null ? metrics.avgExamScore + "%" : "—"}</strong>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2 flex-wrap mt-3 pt-3 border-top">
          <button class="btn btn-sm ${examCentreTab === "mock" ? "btn-primary" : "btn-outline-secondary"}" onclick="CSC307_ASSESSMENTS.setExamTab('mock')">
            <i class="bi bi-stopwatch me-1"></i>1. Mock Examinations &amp; Modes
          </button>
          <button class="btn btn-sm ${examCentreTab === "section-rev" ? "btn-primary" : "btn-outline-secondary"}" onclick="CSC307_ASSESSMENTS.setExamTab('section-rev')">
            <i class="bi bi-journal-check me-1"></i>2. 12-Section Revision Digest
          </button>
          <button class="btn btn-sm ${examCentreTab === "syntax-compare" ? "btn-primary" : "btn-outline-secondary"}" onclick="CSC307_ASSESSMENTS.setExamTab('syntax-compare')">
            <i class="bi bi-table me-1"></i>3. Comparisons, Formulas &amp; Syntax
          </button>
          <button class="btn btn-sm ${examCentreTab === "flashcards" ? "btn-primary" : "btn-outline-secondary"}" onclick="CSC307_ASSESSMENTS.setExamTab('flashcards')">
            <i class="bi bi-card-heading me-1"></i>4. Interactive Flashcards (${cards.length})
          </button>
        </div>
      </div>

      ${examCentreTab === "mock" ? `
        <div class="row g-3">
          <div class="col-lg-7">
            <div class="surface-card h-100">
              <h3 class="h5 fw-bold mb-2"><i class="bi bi-sliders text-primary me-1"></i> Configure Examination or Revision Session</h3>
              <p class="small text-secondary mb-3">Questions are sampled with balanced distribution across all 12 modules. Note that Practice/Revision scores and Timed Examination Simulation scores are tracked separately on your dashboard.</p>

              <div class="row g-3 mb-3">
                <div class="col-md-6">
                  <label class="form-label small fw-bold">Select Assessment Mode</label>
                  <select id="examModeSelect" class="form-select">
                    <option value="exam">Examination Mode (Timed, no immediate hints)</option>
                    <option value="practice">Practice Mode (Immediate feedback per answer)</option>
                    <option value="revision">Revision Mode (Explanations shown alongside)</option>
                    <option value="challenge">Challenge Mode (Advanced analytical &amp; coding)</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <label class="form-label small fw-bold">Question Count</label>
                  <select id="examCountSelect" class="form-select">
                    <option value="12">12 Questions (1/sec)</option>
                    <option value="24" selected>24 Questions (2/sec)</option>
                    <option value="36">36 Questions (3/sec)</option>
                    <option value="48">48 Questions (Full)</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <label class="form-label small fw-bold">Duration (Mins)</label>
                  <select id="examDurationSelect" class="form-select">
                    <option value="20">20 mins</option>
                    <option value="35" selected>35 mins</option>
                    <option value="60">60 mins</option>
                    <option value="90">90 mins</option>
                  </select>
                </div>
              </div>

              <button class="btn btn-primary" onclick="CSC307_ASSESSMENTS.launchFromForm()">
                <i class="bi bi-rocket-takeoff me-1"></i> Launch Configured Session
              </button>
            </div>
          </div>

          <div class="col-lg-5">
            <div class="surface-card h-100">
              <h3 class="h6 fw-bold mb-2"><i class="bi bi-clock-history text-primary me-1"></i> Recent Mock Exam vs Practice History</h3>
              ${metrics.examAttempts.length === 0 && metrics.practiceAttempts.length === 0
                ? `<div class="small text-muted py-3">No completed sessions yet. Launch a 12-question diagnostic or 24-question mock exam to benchmark your readiness!</div>`
                : `<div class="small">
                    ${window.CSC307_STORAGE.getState().assessmentAttempts.slice(0, 6).map((a) => `
                      <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                        <div>
                          <span class="badge ${a.kind === "exam" ? "bg-danger" : "bg-info text-dark"} me-1">${a.kind === "exam" ? "EXAM SIM" : "PRACTICE"}</span>
                          <span>${U.escapeHtml(a.label)}</span>
                        </div>
                        <strong>${a.percentage}%</strong>
                      </div>
                    `).join("")}
                  </div>`}
            </div>
          </div>
        </div>
      ` : ""}

      ${examCentreTab === "section-rev" ? `
        <div class="surface-card">
          <h3 class="h5 fw-bold mb-3">Section-by-Section High-Yield Revision Digest (Modules 1 – 12)</h3>
          ${(window.CSC307_COURSE_MODULES || []).map((m) => `
            <details class="border rounded-3 p-3 mb-2">
              <summary class="fw-bold" style="cursor:pointer;">${U.escapeHtml(m.sectionTitle)}</summary>
              <div class="mt-2 small text-secondary">
                <p class="mb-2"><strong>Core Summary:</strong> ${U.formatInlineText(m.summary)}</p>
                <div class="fw-semibold mb-1">Key Learning Outcomes Checklist:</div>
                <ul class="mb-2">${m.learningOutcomes.map((o) => `<li>${U.escapeHtml(o)}</li>`).join("")}</ul>
                <div class="d-flex gap-2">
                  <button class="btn btn-sm btn-outline-primary" onclick="CSC307_NAV.openLesson(${m.id})">Open Lecture</button>
                  <button class="btn btn-sm btn-outline-success" onclick="CSC307_ASSESSMENTS.startModuleAssessment(${m.id}, 'practice')">Module ${m.id} Quiz</button>
                </div>
              </div>
            </details>
          `).join("")}
        </div>
      ` : ""}

      ${examCentreTab === "syntax-compare" ? `
        <div class="surface-card">
          <h3 class="h5 fw-bold mb-3"><i class="bi bi-intersect text-primary me-1"></i> Conceptual Comparison Tables (Frequently Tested Principles)</h3>
          ${refData.comparisons.map((cmp) => `
            <div class="mb-4">
              <div class="fw-bold small text-uppercase mb-1" style="color: var(--bui-purple);">Module ${cmp.module} &mdash; ${U.escapeHtml(cmp.title)}</div>
              <div class="academic-table-wrap">
                <table class="academic-table">
                  <thead><tr>${cmp.headers.map((h) => `<th>${U.escapeHtml(h)}</th>`).join("")}</tr></thead>
                  <tbody>${cmp.rows.map((r) => `<tr>${r.map((c) => `<td>${U.formatInlineText(c)}</td>`).join("")}</tr>`).join("")}</tbody>
                </table>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="surface-card">
          <h3 class="h5 fw-bold mb-3"><i class="bi bi-calculator text-primary me-1"></i> Course Equations &amp; C# Translation Reference</h3>
          <div class="row g-3">
            ${refData.equations.map((eq) => `
              <div class="col-md-6">
                <div class="border rounded-3 p-3 h-100">
                  <div class="d-flex justify-content-between small fw-bold text-primary mb-1">
                    <span>${U.escapeHtml(eq.number)} (Module ${eq.module})</span>
                    <span>${U.escapeHtml(eq.title)}</span>
                  </div>
                  <div class="fw-bold mb-2">${U.escapeHtml(eq.formula)}</div>
                  <pre class="p-2 rounded bg-dark text-info small mono-font mb-1">${U.escapeHtml(eq.csharp)}</pre>
                  <div class="small text-muted">${U.escapeHtml(eq.notes)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${examCentreTab === "flashcards" && currentCard ? `
        <div class="surface-card">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fw-bold">Flashcard ${flashcardIdx + 1} of ${cards.length} &bull; Module ${currentCard.module} (${U.escapeHtml(currentCard.category)})</span>
            <span class="small text-muted">Click the card to flip between Question and Lecturer's Answer</span>
          </div>

          <div class="flashcard-box mb-3" onclick="CSC307_ASSESSMENTS.flipCard()">
            <div class="small text-uppercase opacity-75 fw-bold mb-2">
              ${flashcardFlipped ? "Lecturer's Answer & Key Distinctions" : "Concept / Syntax Prompt (Click to Flip)"}
            </div>
            <div class="${flashcardFlipped ? "fs-6" : "h5 fw-bold"}" style="white-space: pre-line;">
              ${U.escapeHtml(flashcardFlipped ? currentCard.back : currentCard.front)}
            </div>
          </div>

          <div class="d-flex justify-content-between">
            <button class="btn btn-outline-secondary btn-sm" onclick="CSC307_ASSESSMENTS.stepCard(-1)"><i class="bi bi-arrow-left me-1"></i>Previous Card</button>
            <button class="btn btn-primary btn-sm" onclick="CSC307_ASSESSMENTS.flipCard()"><i class="bi bi-arrow-repeat me-1"></i>Flip Card</button>
            <button class="btn btn-outline-secondary btn-sm" onclick="CSC307_ASSESSMENTS.stepCard(1)">Next Card <i class="bi bi-arrow-right ms-1"></i></button>
          </div>
        </div>
      ` : ""}
    `;
  }

  // Interactive session mutators
  function selectOption(qId, idx) {
    if (!activeSession || activeSession.submitted) return;
    activeSession.answers[qId] = idx;
    if (activeSession.mode === "practice") {
      activeSession.checkedMap[qId] = true;
    }
    window.CSC307_NAV.go("assessments", true);
  }

  function setTextAnswer(qId, val) {
    if (!activeSession || activeSession.submitted) return;
    activeSession.answers[qId] = val;
  }

  function checkCurrent(qId) {
    if (!activeSession) return;
    activeSession.checkedMap[qId] = true;
    window.CSC307_NAV.go("assessments", true);
  }

  function jumpTo(idx) {
    if (!activeSession) return;
    activeSession.currentIndex = Math.max(0, Math.min(activeSession.questions.length - 1, idx));
    activeSession.reviewScreen = false;
    window.CSC307_NAV.go("assessments", true);
  }

  function openReview() {
    if (!activeSession) return;
    activeSession.reviewScreen = true;
    window.CSC307_NAV.go("assessments", true);
  }

  function returnFromReview(idx) {
    if (!activeSession) return;
    activeSession.reviewScreen = false;
    activeSession.currentIndex = idx;
    window.CSC307_NAV.go("assessments", true);
  }

  function exitSession() {
    clearTimer();
    activeSession = null;
    window.CSC307_NAV.go("assessments", true);
  }

  function setExamTab(tab) {
    examCentreTab = tab;
    window.CSC307_NAV.go("exam-centre", true);
  }

  function launchFromForm() {
    const mode = document.getElementById("examModeSelect").value;
    const count = parseInt(document.getElementById("examCountSelect").value, 10) || 24;
    const mins = parseInt(document.getElementById("examDurationSelect").value, 10) || 35;
    startConfiguredExam(mode, count, mins);
  }

  function flipCard() {
    flashcardFlipped = !flashcardFlipped;
    window.CSC307_NAV.go("exam-centre", true);
  }

  function stepCard(delta) {
    const cards = window.CSC307_FLASHCARDS || [];
    if (!cards.length) return;
    flashcardIdx = (flashcardIdx + delta + cards.length) % cards.length;
    flashcardFlipped = false;
    window.CSC307_NAV.go("exam-centre", true);
  }

  return {
    startModuleAssessment,
    startConfiguredExam,
    renderAssessmentHub,
    renderExamCentre,
    selectOption,
    setTextAnswer,
    checkCurrent,
    jumpTo,
    openReview,
    returnFromReview,
    submitSession,
    exitSession,
    setExamTab,
    launchFromForm,
    flipCard,
    stepCard
  };
})();
