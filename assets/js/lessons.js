/**
 * BUI-CSC 307: Programming with C#
 * Interactive Lecturer-Led Lesson Workspace
 */

window.CSC307_LESSONS = (function () {
  const U = window.CSC307_UTILS;

  function renderModuleLesson(moduleId, requestedLessonId) {
    const modules = window.CSC307_COURSE_MODULES || [];
    const mod = modules.find((m) => m.id === Number(moduleId)) || modules[0];
    if (!mod) return `<div class="surface-card">Module not found.</div>`;

    const st = window.CSC307_STORAGE.getState();
    const activeLesson = mod.lessons.find((l) => l.id === requestedLessonId) || mod.lessons[0];

    window.CSC307_STORAGE.update({
      currentModuleId: mod.id,
      lastLessonId: activeLesson.id
    });

    const lessonIndex = mod.lessons.findIndex((l) => l.id === activeLesson.id);
    const isCompleted = st.completedLessons.includes(activeLesson.id);
    const bookmarkId = `bm-lesson-${activeLesson.id}`;
    const isBookmarked = window.CSC307_STORAGE.isBookmarked(bookmarkId);
    const existingNote = (st.notes[activeLesson.id] && st.notes[activeLesson.id].text) || "";

    const styleBannerMap = {
      conceptual: { icon: "bi-book", label: "Conceptual Pathway Active: Detailed definitions, academic rationale, and comparisons expanded." },
      practical: { icon: "bi-code-slash", label: "Practical Pathway Active: C# code workbenches, line traces, and lab links highlighted." },
      visual: { icon: "bi-diagram-3", label: "Visual Pathway Active: Interactive architecture diagrams, flowcharts, and comparison tables prominent." },
      exam: { icon: "bi-award", label: "Examination Prep Pathway Active: Key checkpoints, SAQs, and high-yield distinctions spotlighted." },
      balanced: { icon: "bi-layers", label: "Balanced Pathway Active: Blending lecturer explanations, diagrams, C# code demos, and checkpoints." }
    };
    const styleInfo = styleBannerMap[st.learningStyle] || styleBannerMap.balanced;

    const lessonTabsHtml = mod.lessons.map((l, idx) => {
      const done = st.completedLessons.includes(l.id);
      const active = l.id === activeLesson.id;
      return `
        <button class="btn btn-sm ${active ? "btn-primary" : "btn-outline-secondary"} d-inline-flex align-items-center gap-1"
                onclick="CSC307_NAV.openLesson(${mod.id}, '${l.id}')">
          ${done ? '<i class="bi bi-check-circle-fill text-success"></i>' : `<span class="badge bg-secondary">${idx + 1}</span>`}
          <span>${U.escapeHtml(l.code)}</span>
        </button>`;
    }).join("");

    // Render content blocks (expandable accordions)
    const blocksHtml = (activeLesson.blocks || []).map((b, bIdx) => `
      <details class="mb-3 border rounded-3 p-3" open>
        <summary class="fw-bold" style="cursor:pointer; color: var(--bui-navy);">
          <i class="bi bi-chevron-down me-1 text-primary"></i> ${U.escapeHtml(b.heading)}
        </summary>
        <div class="mt-2 text-secondary">
          ${b.body ? `<p class="mb-2">${U.formatInlineText(b.body)}</p>` : ""}
          ${b.bullets ? `<ul class="mb-0 ps-3">${b.bullets.map((li) => `<li class="mb-1">${U.formatInlineText(li)}</li>`).join("")}</ul>` : ""}
        </div>
      </details>
    `).join("");

    // Supplementary Beginner / Advanced depth callout (clearly distinguished per Section 3 rule)
    let depthExtraHtml = "";
    if (st.learningDepth === "beginner" && activeLesson.beginnerExtra) {
      depthExtraHtml = `
        <div class="p-3 rounded-3 mb-3 border" style="background: var(--bg-subtle);">
          <span class="supplementary-badge"><i class="bi bi-lightbulb me-1"></i>Supplementary Foundational Guide (Beginner Depth)</span>
          <div class="small">${U.formatInlineText(activeLesson.beginnerExtra)}</div>
        </div>`;
    } else if (st.learningDepth === "advanced" && activeLesson.advancedExtra) {
      depthExtraHtml = `
        <div class="p-3 rounded-3 mb-3 border" style="background: var(--bg-subtle);">
          <span class="supplementary-badge"><i class="bi bi-cpu me-1"></i>Supplementary Analytical Note (Advanced Depth)</span>
          <div class="small">${U.formatInlineText(activeLesson.advancedExtra)}</div>
        </div>`;
    } else if (activeLesson.beginnerExtra || activeLesson.advancedExtra) {
      depthExtraHtml = `
        <details class="mb-3 small border rounded-3 p-2" style="background: var(--bg-subtle);">
          <summary class="fw-semibold" style="cursor:pointer;">
            <i class="bi bi-plus-circle me-1 text-primary"></i> Supplementary Foundations &amp; Analytical Deep-Dive (Distinguished from Core Lecture Text)
          </summary>
          <div class="pt-2 px-2">
            ${activeLesson.beginnerExtra ? `<p class="mb-1"><strong>Foundational Analogy:</strong> ${U.formatInlineText(activeLesson.beginnerExtra)}</p>` : ""}
            ${activeLesson.advancedExtra ? `<p class="mb-0"><strong>Analytical Insight:</strong> ${U.formatInlineText(activeLesson.advancedExtra)}</p>` : ""}
          </div>
        </details>`;
    }

    // Tables
    const tablesHtml = (activeLesson.tables || []).map((t) => `
      <div class="my-3">
        <div class="fw-bold small text-uppercase mb-1" style="color: var(--bui-purple);">
          <i class="bi bi-table me-1"></i> ${U.escapeHtml(t.caption)}
        </div>
        <div class="academic-table-wrap">
          <table class="academic-table">
            <thead>
              <tr>${t.headers.map((h) => `<th>${U.escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${t.rows.map((r) => `<tr>${r.map((cell) => `<td>${U.formatInlineText(cell)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `).join("");

    // Interactive C# Code Workbenches
    const codeDemosHtml = (activeLesson.codeDemos || []).map((d) => renderCodeWorkbench(d)).join("");

    // Knowledge Checkpoint
    const checkpointPassed = Boolean(st.completedCheckpoints[activeLesson.id]);
    const cp = activeLesson.checkpoint;
    const checkpointHtml = cp ? `
      <div class="checkpoint-box" id="cp-box-${activeLesson.id}">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
          <span class="fw-bold"><i class="bi bi-patch-question-fill text-primary me-1"></i> Lecturer's Knowledge Checkpoint</span>
          <span class="badge ${checkpointPassed ? "bg-success" : "bg-secondary"}" id="cp-status-${activeLesson.id}">
            ${checkpointPassed ? "Completed" : "Attempt Required"}
          </span>
        </div>
        <p class="mb-3 fw-semibold">${U.formatInlineText(cp.question)}</p>
        <div id="cp-options-${activeLesson.id}">
          ${cp.options.map((opt, idx) => `
            <button type="button" class="option-choice-btn"
                    onclick="CSC307_LESSONS.answerCheckpoint('${activeLesson.id}', ${idx}, ${cp.correctIndex})">
              <span class="badge bg-light text-dark border me-2">${String.fromCharCode(65 + idx)}</span>
              ${U.formatInlineText(opt)}
            </button>
          `).join("")}
        </div>
        <div id="cp-feedback-${activeLesson.id}" class="mt-2 small" style="display:none;"></div>
      </div>
    ` : "";

    // Diagram block (shown on first lesson or always in Visual/Balanced style)
    const showDiagram = lessonIndex === 0 || st.learningStyle === "visual" || st.learningStyle === "balanced";
    const diagramSvg = showDiagram && mod.diagramId ? U.renderDiagramSVG(mod.diagramId) : "";
    const diagramSection = diagramSvg ? `
      <div class="diagram-stage">
        <div class="fw-bold small mb-2" style="color: var(--bui-purple);">
          <i class="bi bi-bezier2 me-1"></i> ${U.escapeHtml(mod.diagramTitle)}
        </div>
        ${diagramSvg}
        <div class="small text-muted mt-2">${U.escapeHtml(mod.diagramCaption)}</div>
      </div>
    ` : "";

    // Self-Assessment Questions (SAQs) + Summary + References on Module Footer
    const saqsHtml = (mod.saqs || []).map((item, i) => `
      <div class="border rounded-3 p-3 mb-2">
        <div class="fw-semibold mb-2">${U.formatInlineText(item.q)}</div>
        <button class="btn btn-sm btn-outline-primary" type="button"
                onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
          <i class="bi bi-eye me-1"></i> Toggle Lecturer's Model Answer
        </button>
        <div class="mt-2 p-2 rounded small" style="display:none; background: var(--bg-subtle);">
          <pre class="mb-0" style="white-space: pre-wrap; font-family: inherit;">${U.escapeHtml(item.a)}</pre>
        </div>
      </div>
    `).join("");

    const refs = (window.CSC307_META && window.CSC307_META.moduleReferences[mod.id]) || [];

    // Navigation prev/next
    const prevLesson = lessonIndex > 0 ? mod.lessons[lessonIndex - 1] : null;
    const nextLesson = lessonIndex < mod.lessons.length - 1 ? mod.lessons[lessonIndex + 1] : null;
    const nextMod = modules.find((m) => m.id === mod.id + 1);
    const modLab = (window.CSC307_LAB_EXERCISES || []).find((l) => l.module === mod.id);

    return `
      <!-- Breadcrumbs -->
      <nav aria-label="breadcrumb" class="mb-2">
        <ol class="breadcrumb small mb-1">
          <li class="breadcrumb-item"><a href="#" onclick="CSC307_NAV.go('dashboard');return false;">Dashboard</a></li>
          <li class="breadcrumb-item"><a href="#" onclick="CSC307_NAV.go('course-overview');return false;">Modules</a></li>
          <li class="breadcrumb-item active" aria-current="page">${U.escapeHtml(mod.code)}: ${U.escapeHtml(mod.shortTitle)}</li>
        </ol>
      </nav>

      <!-- Module Header Card -->
      <div class="surface-card">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <span class="badge bg-primary mb-1">${U.escapeHtml(mod.code)} &bull; ~${mod.estimatedMinutes} mins</span>
            <h2 class="h4 fw-bold mb-1">${U.escapeHtml(mod.sectionTitle)}</h2>
            <div class="small text-muted">${U.escapeHtml(mod.prerequisiteNote)}</div>
          </div>
          <div class="d-flex gap-2 flex-wrap">
            ${modLab ? `<button class="btn btn-sm btn-outline-primary" onclick="CSC307_NAV.openLab('${modLab.id}')"><i class="bi bi-terminal me-1"></i>Module Practical Lab</button>` : ""}
            <button class="btn btn-sm btn-outline-success" onclick="CSC307_NAV.startModuleQuiz(${mod.id})"><i class="bi bi-Ui-checks me-1"></i>Take Module ${mod.id} Quiz</button>
          </div>
        </div>

        <hr class="my-3"/>
        <div class="small d-flex align-items-center justify-content-between flex-wrap gap-2">
          <span><i class="bi ${styleInfo.icon} text-primary me-1"></i> ${styleInfo.label}</span>
          <div class="d-flex gap-1 flex-wrap">${lessonTabsHtml}</div>
        </div>
      </div>

      <!-- Lecturer's Opening Presence & Outcomes -->
      <div class="lecturer-callout">
        <div class="lecturer-avatar" title="Simeon A. Adedokun">SAA</div>
        <div class="flex-grow-1">
          <div class="lecturer-meta">Lecturer's Guidance &mdash; Simeon A. Adedokun</div>
          <p class="mb-2">${U.formatInlineText(lessonIndex === 0 ? mod.lecturerIntro : activeLesson.lecturerNote)}</p>
          ${lessonIndex === 0 ? `<div class="small text-muted"><strong>Connection to Prior Knowledge:</strong> ${U.formatInlineText(mod.connectionToPrior)}</div>` : ""}
        </div>
      </div>

      ${lessonIndex === 0 ? `
      <details class="surface-card py-3" open>
        <summary class="fw-bold" style="cursor:pointer;">
          <i class="bi bi-bullseye text-primary me-1"></i> Section Learning Outcomes (By the end of this section, you will be able to:)
        </summary>
        <ol class="mt-2 mb-0 small text-secondary">
          ${mod.learningOutcomes.map((o) => `<li class="mb-1">${U.escapeHtml(o)}</li>`).join("")}
        </ol>
      </details>` : ""}

      <!-- Active Lesson Content Card -->
      <div class="surface-card">
        <div class="surface-card-header">
          <div>
            <span class="badge bg-secondary me-1">Lesson ${lessonIndex + 1} of ${mod.lessons.length}</span>
            <h3 class="h5 fw-bold d-inline mb-0">${U.escapeHtml(activeLesson.title)}</h3>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-sm ${isBookmarked ? "btn-warning" : "btn-outline-secondary"}"
                    onclick="CSC307_LESSONS.toggleLessonBookmark(${mod.id}, '${activeLesson.id}', '${U.escapeHtml(activeLesson.title).replace(/'/g, "\\'")}')">
              <i class="bi ${isBookmarked ? "bi-bookmark-fill" : "bi-bookmark"} me-1"></i>${isBookmarked ? "Bookmarked" : "Bookmark"}
            </button>
            <button class="btn btn-sm ${isCompleted ? "btn-success" : "btn-outline-success"}"
                    onclick="CSC307_LESSONS.toggleComplete(${mod.id}, '${activeLesson.id}', '${U.escapeHtml(mod.shortTitle).replace(/'/g, "\\'")}')">
              <i class="bi ${isCompleted ? "bi-check-circle-fill" : "bi-check2-circle"} me-1"></i>${isCompleted ? "Completed" : "Mark Complete"}
            </button>
          </div>
        </div>

        ${lessonIndex > 0 ? `<p class="small fst-italic text-secondary border-start border-3 border-primary ps-3 mb-3">"${U.formatInlineText(activeLesson.lecturerNote)}"</p>` : ""}

        ${st.learningStyle === "practical" ? codeDemosHtml : ""}
        ${diagramSection}
        ${blocksHtml}
        ${depthExtraHtml}
        ${tablesHtml}
        ${st.learningStyle !== "practical" ? codeDemosHtml : ""}
        ${checkpointHtml}

        <!-- Lesson Navigation Footer -->
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-4 pt-3 border-top">
          <div>
            ${prevLesson
              ? `<button class="btn btn-outline-secondary btn-sm" onclick="CSC307_NAV.openLesson(${mod.id}, '${prevLesson.id}')"><i class="bi bi-arrow-left me-1"></i>Previous: ${U.escapeHtml(prevLesson.code)}</button>`
              : `<button class="btn btn-outline-secondary btn-sm" onclick="CSC307_NAV.go('course-overview')"><i class="bi bi-grid me-1"></i>All Modules</button>`}
          </div>
          <div class="d-flex gap-2">
            ${nextLesson
              ? `<button class="btn btn-primary btn-sm" onclick="CSC307_NAV.openLesson(${mod.id}, '${nextLesson.id}')">Next Lesson: ${U.escapeHtml(nextLesson.code)} <i class="bi bi-arrow-right ms-1"></i></button>`
              : `
                ${modLab ? `<button class="btn btn-outline-primary btn-sm" onclick="CSC307_NAV.openLab('${modLab.id}')">Practise in Lab <i class="bi bi-terminal ms-1"></i></button>` : ""}
                <button class="btn btn-success btn-sm" onclick="CSC307_NAV.startModuleQuiz(${mod.id})">Assess Module ${mod.id} <i class="bi bi-check2-square ms-1"></i></button>
                ${nextMod ? `<button class="btn btn-primary btn-sm" onclick="CSC307_NAV.openLesson(${nextMod.id})">Proceed to Module ${nextMod.id} <i class="bi bi-arrow-right ms-1"></i></button>` : ""}
              `}
          </div>
        </div>
      </div>

      <!-- Personal Notes for This Lesson -->
      <div class="surface-card">
        <div class="fw-bold mb-2"><i class="bi bi-journal-text text-primary me-1"></i> Personal Study Notes (${U.escapeHtml(activeLesson.code)})</div>
        <textarea id="lessonNoteInput-${activeLesson.id}" class="form-control form-control-sm mb-2" rows="3"
                  placeholder="Jot down key takeaways, syntax reminders, or questions for revision...">${U.escapeHtml(existingNote)}</textarea>
        <div class="d-flex justify-content-between align-items-center">
          <small class="text-muted">Saved locally in your browser against this lesson.</small>
          <button class="btn btn-sm btn-primary"
                  onclick="CSC307_LESSONS.saveLessonNote('${activeLesson.id}', '${U.escapeHtml(mod.code + " " + activeLesson.title).replace(/'/g, "\\'")}')">
            <i class="bi bi-save me-1"></i> Save Note
          </button>
        </div>
      </div>

      <!-- Original Section Summary, SAQs & Academic References -->
      <div class="surface-card">
        <h4 class="h6 fw-bold text-uppercase mb-2" style="color: var(--bui-purple);">
          <i class="bi bi-card-checklist me-1"></i> Section ${mod.id} Summary &amp; Self-Assessment Questions (SAQs)
        </h4>
        <p class="small text-secondary mb-3"><strong>Section Summary:</strong> ${U.formatInlineText(mod.summary)}</p>
        <div class="small text-muted mb-2 fst-italic">Lecturer's instruction: Attempt every Self-Assessment Question on your own before toggling the model answer!</div>
        ${saqsHtml}

        ${refs.length ? `
        <details class="mt-3 small">
          <summary class="fw-semibold text-secondary" style="cursor:pointer;">Section ${mod.id} Academic References</summary>
          <ul class="mt-2 mb-0 text-muted">
            ${refs.map((r) => `<li>${U.escapeHtml(r)}</li>`).join("")}
          </ul>
        </details>` : ""}
      </div>
    `;
  }

  function renderCodeWorkbench(demo) {
    window._csc307DemoRegistry = window._csc307DemoRegistry || {};
    window._csc307DemoRegistry[demo.id] = demo;

    return `
      <div class="code-workbench" id="wb-${demo.id}">
        <div class="code-workbench-bar">
          <div class="code-workbench-title">
            <i class="bi bi-file-earmark-code text-info"></i>
            <span>${U.escapeHtml(demo.title)}</span>
            <span class="badge bg-dark border border-secondary text-light" style="font-size:0.68rem;">C# 12 / .NET</span>
          </div>
          <div class="d-flex gap-1 flex-wrap">
            <button class="btn btn-sm btn-outline-info py-0 px-2" style="font-size:0.76rem;"
                    onclick="CSC307_LESSONS.toggleEditCode('${demo.id}')">
              <i class="bi bi-pencil-square me-1"></i>Edit / Experiment
            </button>
            <button class="btn btn-sm btn-outline-light py-0 px-2" style="font-size:0.76rem;"
                    onclick="CSC307_LESSONS.copyDemoCode('${demo.id}')">
              <i class="bi bi-clipboard me-1"></i>Copy
            </button>
            <button class="btn btn-sm btn-outline-warning py-0 px-2" style="font-size:0.76rem;"
                    onclick="CSC307_LESSONS.resetDemoCode('${demo.id}')">
              <i class="bi bi-arrow-counterclockwise me-1"></i>Reset
            </button>
            <button class="btn btn-sm btn-success py-0 px-2" style="font-size:0.76rem;"
                    onclick="CSC307_LESSONS.runSimulatedWalkthrough('${demo.id}')">
              <i class="bi bi-play-fill me-1"></i>Simulated Walkthrough
            </button>
          </div>
        </div>

        <pre class="code-highlighted-view" id="wb-pre-${demo.id}"><code>${U.highlightCSharp(demo.code)}</code></pre>
        <textarea class="code-editor-textarea mono-font" id="wb-edit-${demo.id}" style="display:none;" spellcheck="false">${U.escapeHtml(demo.code)}</textarea>

        <div class="output-console" id="wb-out-${demo.id}">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-1">
            <span class="output-console-label"><i class="bi bi-terminal me-1"></i>Expected Console Output (Simulated Walkthrough — Not Live Browser .NET Compilation)</span>
            <a href="https://onecompiler.com/csharp" target="_blank" rel="noopener noreferrer" class="small text-info text-decoration-none">
              Run in External C# Compiler <i class="bi bi-box-arrow-up-right"></i>
            </a>
          </div>
          ${demo.sampleInput ? `<div class="small text-warning mb-1">Sample Keyboard Input: <code>${U.escapeHtml(demo.sampleInput.replace(/\n/g, " ↵ "))}</code></div>` : ""}
          <pre class="mb-0 text-light mono-font" style="white-space: pre-wrap; font-size:0.82rem;">${U.escapeHtml(demo.expectedOutput)}</pre>
          <div id="wb-trace-${demo.id}" class="mt-2 pt-2 border-top border-secondary" style="display:none;"></div>
        </div>
      </div>
    `;
  }

  function toggleEditCode(demoId) {
    const pre = document.getElementById(`wb-pre-${demoId}`);
    const ta = document.getElementById(`wb-edit-${demoId}`);
    if (!pre || !ta) return;
    if (ta.style.display === "none") {
      ta.style.display = "block";
      pre.style.display = "none";
      ta.focus();
    } else {
      pre.innerHTML = `<code>${U.highlightCSharp(ta.value)}</code>`;
      ta.style.display = "none";
      pre.style.display = "block";
    }
  }

  function copyDemoCode(demoId) {
    const demo = (window._csc307DemoRegistry || {})[demoId];
    const ta = document.getElementById(`wb-edit-${demoId}`);
    const code = ta && ta.style.display !== "none" ? ta.value : (demo ? demo.code : "");
    U.copyToClipboard(code, "C# example copied to clipboard!");
  }

  function resetDemoCode(demoId) {
    const demo = (window._csc307DemoRegistry || {})[demoId];
    if (!demo) return;
    const pre = document.getElementById(`wb-pre-${demoId}`);
    const ta = document.getElementById(`wb-edit-${demoId}`);
    if (ta) {
      ta.value = demo.code;
      ta.style.display = "none";
    }
    if (pre) {
      pre.innerHTML = `<code>${U.highlightCSharp(demo.code)}</code>`;
      pre.style.display = "block";
    }
    U.showToast("Code reset to original lecture example.");
  }

  function runSimulatedWalkthrough(demoId) {
    const demo = (window._csc307DemoRegistry || {})[demoId];
    const traceEl = document.getElementById(`wb-trace-${demoId}`);
    if (!demo || !traceEl) return;

    if (traceEl.style.display === "block") {
      traceEl.style.display = "none";
      return;
    }

    const linesHtml = (demo.lineExplanations || []).map((exp) => `<li class="mb-1 text-light">${U.escapeHtml(exp)}</li>`).join("");
    const stepsHtml = (demo.traceSteps || []).map((st, idx) =>
      `<div class="small text-info">Step ${idx + 1} (Line ${st.line}): <code>${U.escapeHtml(st.state)}</code> &mdash; <span class="text-light">${U.escapeHtml(st.note)}</span></div>`
    ).join("");

    traceEl.innerHTML = `
      <div class="fw-bold text-warning small mb-1"><i class="bi bi-Footprints me-1"></i> Lecturer's Line-by-Line Code Walkthrough:</div>
      <ul class="small mb-2 ps-3">${linesHtml}</ul>
      ${stepsHtml ? `<div class="mt-1">${stepsHtml}</div>` : ""}
      <div class="small text-muted mt-2">Tip: Copy this code into Visual Studio Community or click 'Run in External C# Compiler' above to compile with Roslyn.</div>
    `;
    traceEl.style.display = "block";
  }

  function answerCheckpoint(lessonId, chosenIdx, correctIdx) {
    const modules = window.CSC307_COURSE_MODULES || [];
    let cp = null;
    for (const m of modules) {
      const l = m.lessons.find((x) => x.id === lessonId);
      if (l && l.checkpoint) { cp = l.checkpoint; break; }
    }
    if (!cp) return;

    const wrap = document.getElementById(`cp-options-${lessonId}`);
    const fb = document.getElementById(`cp-feedback-${lessonId}`);
    const badge = document.getElementById(`cp-status-${lessonId}`);
    if (!wrap || !fb) return;

    const buttons = wrap.querySelectorAll("button");
    buttons.forEach((btn, idx) => {
      btn.classList.remove("selected", "correct", "wrong");
      if (idx === correctIdx) btn.classList.add("correct");
      else if (idx === chosenIdx) btn.classList.add("wrong");
    });

    const isRight = chosenIdx === correctIdx;
    window.CSC307_STORAGE.markCheckpointPassed(lessonId);
    if (badge) {
      badge.className = "badge bg-success";
      badge.textContent = "Answered";
    }

    fb.style.display = "block";
    fb.innerHTML = `
      <div class="p-2 rounded ${isRight ? "border border-success" : "border border-warning"}" style="background: var(--bg-surface);">
        <strong class="${isRight ? "text-success" : "text-warning"}">
          ${isRight ? "Correct! Lecturer's Feedback:" : "Not quite — Let us review why:"}
        </strong>
        <div class="mt-1">${U.formatInlineText(cp.explanation)}</div>
      </div>
    `;
  }

  function toggleComplete(moduleId, lessonId, modTitle) {
    const nowDone = window.CSC307_STORAGE.toggleLessonComplete(lessonId, modTitle);
    U.showToast(nowDone ? "Lesson marked complete!" : "Lesson marked incomplete.");
    window.CSC307_NAV.openLesson(moduleId, lessonId);
    window.CSC307_NAV.refreshSidebarBadges();
  }

  function toggleLessonBookmark(moduleId, lessonId, title) {
    const added = window.CSC307_STORAGE.toggleBookmark({
      id: `bm-lesson-${lessonId}`,
      type: "lesson",
      module: moduleId,
      refId: lessonId,
      title: `Module ${moduleId}: ${title}`
    });
    U.showToast(added ? "Added to your bookmarks." : "Removed from bookmarks.");
    window.CSC307_NAV.openLesson(moduleId, lessonId);
  }

  function saveLessonNote(lessonId, title) {
    const ta = document.getElementById(`lessonNoteInput-${lessonId}`);
    if (!ta) return;
    window.CSC307_STORAGE.saveNote(lessonId, title, ta.value);
    U.showToast("Personal note saved locally.");
  }

  return {
    renderModuleLesson,
    toggleEditCode,
    copyDemoCode,
    resetDemoCode,
    runSimulatedWalkthrough,
    answerCheckpoint,
    toggleComplete,
    toggleLessonBookmark,
    saveLessonNote
  };
})();
