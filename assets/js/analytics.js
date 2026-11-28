/**
 * BUI-CSC 307: Programming with C#
 * Learner Dashboard, Progress Analytics (Chart.js + Offline Fallback),
 * Course Overview, Notes/Bookmarks, Glossary/Reference & Learning Settings
 */

window.CSC307_ANALYTICS = (function () {
  const U = window.CSC307_UTILS;
  let chartInstances = [];
  let glossarySearchTerm = "";
  let glossaryCategory = "all";

  function destroyCharts() {
    chartInstances.forEach((c) => { try { c.destroy(); } catch (_) {} });
    chartInstances = [];
  }

  // 1. STUDENT LEARNING DASHBOARD
  function renderDashboard() {
    const st = window.CSC307_STORAGE.getState();
    const m = window.CSC307_PROGRESS.getCourseMetrics();
    const recs = window.CSC307_PROGRESS.getPersonalisedRecommendations();
    const meta = window.CSC307_META;

    const greetingName = st.studentName ? `, ${U.escapeHtml(st.studentName)}` : "";
    const lastMod = (window.CSC307_COURSE_MODULES || []).find((x) => x.id === st.currentModuleId) || window.CSC307_COURSE_MODULES[0];

    const recsHtml = recs.map((r) => `
      <div class="col-md-6">
        <div class="border rounded-3 p-3 h-100 d-flex flex-column justify-content-between" style="background: var(--bg-surface);">
          <div>
            <span class="badge bg-subtle text-primary border mb-1"><i class="bi ${r.icon} me-1"></i>${U.escapeHtml(r.tag)}</span>
            <h4 class="h6 fw-bold mb-1">${U.escapeHtml(r.title)}</h4>
            <p class="small text-secondary mb-2">${U.escapeHtml(r.detail)}</p>
          </div>
          <div>
            <button class="btn btn-sm btn-outline-primary"
                    onclick="CSC307_ANALYTICS.runRecAction('${r.actionType}', '${typeof r.actionTarget === "object" ? `${r.actionTarget.moduleId}:${r.actionTarget.lessonId}` : r.actionTarget}')">
              ${U.escapeHtml(r.actionLabel)} <i class="bi bi-arrow-right ms-1"></i>
            </button>
          </div>
        </div>
      </div>
    `).join("");

    return `
      <!-- Welcome Hero -->
      <div class="course-hero">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-3">
          <div style="max-width: 720px;">
            <span class="badge bg-info text-dark fw-bold mb-2">${U.escapeHtml(meta.courseCode)} &bull; ${meta.creditUnits} Credits (${meta.status})</span>
            <h2 class="h3 fw-bold mb-1">Welcome back${greetingName}!</h2>
            <p class="mb-2 opacity-90 small">
              <strong>Lecturer:</strong> ${U.escapeHtml(meta.lecturer)} &bull; ${U.escapeHtml(meta.department)}, ${U.escapeHtml(meta.institution)}
            </p>
            <p class="small mb-3 opacity-85 fst-italic">
              "Programming is a practical skill. Read each section with Visual Studio open—type every example, change it, break it, and repair it."
            </p>
            <div class="d-flex gap-2 flex-wrap">
              <button class="btn btn-light btn-sm fw-bold text-dark" onclick="CSC307_NAV.openLesson(${lastMod.id}, '${st.lastLessonId}')">
                <i class="bi bi-play-circle-fill text-primary me-1"></i> Resume ${U.escapeHtml(lastMod.code)}
              </button>
              <button class="btn btn-outline-light btn-sm" onclick="CSC307_NAV.go('practical-lab')">
                <i class="bi bi-terminal me-1"></i> Programming Lab
              </button>
              <button class="btn btn-outline-light btn-sm" onclick="CSC307_NAV.go('exam-centre')">
                <i class="bi bi-award me-1"></i> Exam Prep Centre
              </button>
              <button class="btn btn-outline-light btn-sm" onclick="CSC307_APP.openOnboarding()">
                <i class="bi bi-sliders me-1"></i> Style: ${U.escapeHtml(st.learningStyle.toUpperCase())} (${U.escapeHtml(st.learningDepth)})
              </button>
            </div>
          </div>

          <div class="p-3 rounded-3 text-end" style="background: rgba(255,255,255,0.12); min-width: 205px;">
            <div class="small text-uppercase opacity-75 fw-bold">Exam Readiness</div>
            <div class="display-6 fw-bold">${m.readinessScore}%</div>
            <span class="badge bg-${m.readinessClass}">${U.escapeHtml(m.readinessLabel)}</span>
          </div>
        </div>
      </div>

      <!-- KPI Row -->
      <div class="row g-3 mb-3">
        <div class="col-6 col-lg-3">
          <div class="kpi-card">
            <div class="kpi-value">${m.overallCompletionPct}%</div>
            <div class="kpi-label">Overall Course Progress</div>
            <div class="metric-bar-track mt-2"><div class="metric-bar-fill" style="width:${m.overallCompletionPct}%;"></div></div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="kpi-card">
            <div class="kpi-value">${m.completedModulesCount} / ${m.totalModules}</div>
            <div class="kpi-label">Completed Modules (${m.completedLessonsCount}/${m.totalLessons} Lessons)</div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="kpi-card">
            <div class="kpi-value">${m.completedLabsCount} / ${m.totalLabs}</div>
            <div class="kpi-label">Practical Portfolio Labs Done</div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="kpi-card">
            <div class="kpi-value">${m.overallAvgScore !== null ? m.overallAvgScore + "%" : "—"}</div>
            <div class="kpi-label">Avg Score (Practice: ${m.avgPracticeScore !== null ? m.avgPracticeScore + "%" : "—"} | Exam: ${m.avgExamScore !== null ? m.avgExamScore + "%" : "—"})</div>
          </div>
        </div>
      </div>

      <!-- Adaptive Lecturer Recommendations -->
      <div class="surface-card">
        <div class="surface-card-header">
          <h3 class="h6 fw-bold mb-0"><i class="bi bi-compass text-primary me-1"></i> Lecturer's Recommended Next Steps for You</h3>
          <span class="small text-muted">${m.remainingLessonsCount} lesson(s) yet to be studied</span>
        </div>
        <div class="row g-3">${recsHtml}</div>
      </div>

      <!-- 12 Modules Quick Progress Grid -->
      <div class="surface-card">
        <div class="surface-card-header">
          <h3 class="h6 fw-bold mb-0"><i class="bi bi-collection text-primary me-1"></i> Progressive 12-Module Syllabus Tracker</h3>
          <button class="btn btn-sm btn-link p-0 text-decoration-none" onclick="CSC307_NAV.go('analytics')">View Full Analytics &rarr;</button>
        </div>
        <div class="row g-2">
          ${m.moduleStats.map((ms) => `
            <div class="col-md-6 col-lg-4">
              <div class="border rounded-3 p-2 h-100 d-flex flex-column justify-content-between" style="cursor:pointer;"
                   onclick="CSC307_NAV.openLesson(${ms.moduleId})">
                <div class="d-flex justify-content-between align-items-center small fw-bold mb-1">
                  <span class="text-primary">${U.escapeHtml(ms.code)}</span>
                  ${ms.completed ? '<span class="badge bg-success">Done</span>' : `<span class="text-muted">${ms.doneLessons}/${ms.totalLessons}</span>`}
                </div>
                <div class="small fw-semibold mb-2">${U.escapeHtml(ms.shortTitle)}</div>
                <div class="metric-bar-track"><div class="metric-bar-fill" style="width:${ms.lessonPct}%;"></div></div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // 2. COURSE OVERVIEW
  function renderCourseOverview() {
    const meta = window.CSC307_META;
    const modules = window.CSC307_COURSE_MODULES || [];
    const st = window.CSC307_STORAGE.getState();

    return `
      <div class="surface-card">
        <span class="badge bg-primary mb-1">Official Course Specification</span>
        <h2 class="h4 fw-bold mb-2">${U.escapeHtml(meta.fullTitle)}</h2>
        <p class="small text-secondary mb-3">${U.escapeHtml(meta.courseDescription)}</p>

        <div class="row g-3 mb-3">
          <div class="col-md-6">
            <div class="academic-table-wrap my-0">
              <table class="academic-table">
                <tbody>
                  <tr><th>Course Code &amp; Units</th><td>${U.escapeHtml(meta.courseCode)} &bull; ${meta.creditUnits} Units (${meta.status})</td></tr>
                  <tr><th>Contact Hours</th><td>${meta.lectureHours} Lecture hrs + ${meta.practicalHours} Practical hrs</td></tr>
                  <tr><th>Pre-requisite</th><td>${U.escapeHtml(meta.prerequisite)}</td></tr>
                  <tr><th>Lecturer</th><td>${U.escapeHtml(meta.lecturer)}</td></tr>
                  <tr><th>Faculty &amp; Institution</th><td>${U.escapeHtml(meta.faculty)}, ${U.escapeHtml(meta.institution)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 rounded-3 border h-100" style="background: var(--bg-subtle);">
              <h3 class="h6 fw-bold">Course Learning Outcomes</h3>
              <ol class="small text-secondary mb-0 ps-3">
                ${meta.courseOutcomes.map((o) => `<li class="mb-1">${U.escapeHtml(o)}</li>`).join("")}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div class="surface-card">
        <h3 class="h5 fw-bold mb-3">Table P.1: Complete 12-Section Course Plan &amp; Direct Launch</h3>
        <div class="academic-table-wrap">
          <table class="academic-table">
            <thead>
              <tr><th>Section</th><th>Section Title &amp; Subsections</th><th>Practical Activity</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              ${modules.map((mod) => {
                const done = mod.lessons.filter((l) => st.completedLessons.includes(l.id)).length;
                const lab = (window.CSC307_LAB_EXERCISES || []).find((l) => l.module === mod.id);
                return `
                  <tr>
                    <td class="fw-bold text-nowrap">${U.escapeHtml(mod.code)}</td>
                    <td>
                      <div class="fw-semibold text-primary">${U.escapeHtml(mod.sectionTitle)}</div>
                      <div class="small text-muted">${mod.lessons.map((l) => U.escapeHtml(l.title)).join(" &bull; ")}</div>
                    </td>
                    <td class="small">${lab ? U.escapeHtml(lab.portfolioTitle) : ""}</td>
                    <td><span class="badge ${done === mod.lessons.length ? "bg-success" : "bg-secondary"}">${done}/${mod.lessons.length}</span></td>
                    <td><button class="btn btn-sm btn-primary" onclick="CSC307_NAV.openLesson(${mod.id})">Study</button></td>
                  </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="surface-card">
        <div class="row g-3">
          <div class="col-md-6">
            <h3 class="h6 fw-bold">Software &amp; ICT Laboratory Requirements</h3>
            <ul class="small text-secondary mb-0">
              ${meta.labRequirements.map((r) => `<li class="mb-1">${U.escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>
          <div class="col-md-6">
            <h3 class="h6 fw-bold">Recommended Course Textbooks</h3>
            <ul class="small text-secondary mb-0">
              ${meta.recommendedTextbooks.map((b) => `<li class="mb-1">${U.escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  // 3. PROGRESS ANALYTICS
  function renderProgressAnalytics() {
    const m = window.CSC307_PROGRESS.getCourseMetrics();
    const st = window.CSC307_STORAGE.getState();

    const unstudied = [];
    (window.CSC307_COURSE_MODULES || []).forEach((mod) => {
      mod.lessons.forEach((l) => {
        if (!st.completedLessons.includes(l.id)) {
          unstudied.push({ moduleId: mod.id, code: mod.code, title: l.title, lessonId: l.id });
        }
      });
    });

    return `
      <div class="surface-card">
        <span class="badge bg-primary mb-1">Learning Analytics &amp; Mastery Diagnostics</span>
        <h2 class="h4 fw-bold mb-1">Individual Learning Progress &amp; Performance Analytics</h2>
        <p class="small text-secondary mb-0">
          All analytics are persisted locally in this browser's <code>localStorage</code> (they remain private to your current device/browser and do not sync across separate devices unless exported as JSON).
        </p>
      </div>

      <div class="row g-3 mb-3">
        <div class="col-lg-7">
          <div class="surface-card h-100 mb-0">
            <h3 class="h6 fw-bold mb-3"><i class="bi bi-bar-chart-line text-primary me-1"></i> Module Completion &amp; Best Quiz Score (%)</h3>
            <div style="height: 250px; position: relative;">
              <canvas id="moduleAnalyticsChart"></canvas>
            </div>
            <div id="chartFallbackBars" style="display:none;">
              ${m.moduleStats.map((ms) => `
                <div class="mb-2 small">
                  <div class="d-flex justify-content-between"><span>${U.escapeHtml(ms.code)}: ${U.escapeHtml(ms.shortTitle)}</span><span>Lesson ${ms.lessonPct}% | Quiz ${ms.bestQuiz !== null ? ms.bestQuiz + "%" : "—"}</span></div>
                  <div class="metric-bar-track"><div class="metric-bar-fill" style="width:${ms.lessonPct}%;"></div></div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="surface-card h-100 mb-0">
            <h3 class="h6 fw-bold mb-2"><i class="bi bi-bullseye text-primary me-1"></i> Strong vs Weak Topics</h3>
            <div class="small fw-bold text-danger mt-2 mb-1">Topics Requiring Remediation (&lt; ${st.thresholds.guided}%):</div>
            ${m.weakTopics.length === 0
              ? `<div class="small text-muted mb-2">No weak topics flagged yet—keep taking module quizzes to diagnose gaps!</div>`
              : `<ul class="small mb-2">${m.weakTopics.slice(0, 5).map((t) =>
                  `<li><strong>${U.escapeHtml(t.topic)}</strong> (Module ${t.module}) — ${t.pct}% <a href="#" onclick="CSC307_NAV.openLesson(${t.module});return false;">Revise</a></li>`
                ).join("")}</ul>`}

            <div class="small fw-bold text-success mt-3 mb-1">Strong Topics (&ge; ${st.thresholds.reinforcement}%):</div>
            ${m.strongTopics.length === 0
              ? `<div class="small text-muted">Complete assessments at ${st.thresholds.reinforcement}%+ to populate strong topics.</div>`
              : `<ul class="small mb-0">${m.strongTopics.slice(0, 5).map((t) =>
                  `<li><strong>${U.escapeHtml(t.topic)}</strong> (Module ${t.module}) — ${t.pct}%</li>`
                ).join("")}</ul>`}
          </div>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-md-6">
          <div class="surface-card h-100 mb-0">
            <h3 class="h6 fw-bold mb-2"><i class="bi bi-hourglass-split text-primary me-1"></i> Topics Yet to Be Studied (${unstudied.length})</h3>
            ${unstudied.length === 0
              ? `<div class="small text-success fw-bold">Congratulations! You have studied every lesson across all 12 modules!</div>`
              : `<div style="max-height:240px; overflow-y:auto;" class="small">
                  ${unstudied.map((u) => `
                    <div class="d-flex justify-content-between align-items-center py-1 border-bottom">
                      <span><strong>${U.escapeHtml(u.code)}:</strong> ${U.escapeHtml(u.title)}</span>
                      <button class="btn btn-sm btn-link p-0" onclick="CSC307_NAV.openLesson(${u.moduleId}, '${u.lessonId}')">Open</button>
                    </div>
                  `).join("")}
                </div>`}
          </div>
        </div>

        <div class="col-md-6">
          <div class="surface-card h-100 mb-0">
            <h3 class="h6 fw-bold mb-2"><i class="bi bi-activity text-primary me-1"></i> Recent Study Activity Log</h3>
            ${st.studyLog.length === 0
              ? `<div class="small text-muted">Your completed lessons, labs, notes, and assessments will appear here.</div>`
              : `<div style="max-height:240px; overflow-y:auto;" class="small">
                  ${st.studyLog.slice(0, 15).map((item) => `
                    <div class="py-1 border-bottom d-flex justify-content-between gap-2">
                      <span>${U.escapeHtml(item.label)}</span>
                      <span class="text-muted text-nowrap">${new Date(item.timestamp).toLocaleDateString()}</span>
                    </div>
                  `).join("")}
                </div>`}
          </div>
        </div>
      </div>
    `;
  }

  function mountAnalyticsChart() {
    destroyCharts();
    const canvas = document.getElementById("moduleAnalyticsChart");
    const fallback = document.getElementById("chartFallbackBars");
    if (!canvas) return;

    if (!window.Chart) {
      canvas.parentElement.style.display = "none";
      if (fallback) fallback.style.display = "block";
      return;
    }

    const m = window.CSC307_PROGRESS.getCourseMetrics();
    const chart = new window.Chart(canvas, {
      type: "bar",
      data: {
        labels: m.moduleStats.map((x) => `M${x.moduleId}`),
        datasets: [
          {
            label: "Lesson Completion %",
            data: m.moduleStats.map((x) => x.lessonPct),
            backgroundColor: "#1d9bf0"
          },
          {
            label: "Best Quiz Score %",
            data: m.moduleStats.map((x) => x.bestQuiz || 0),
            backgroundColor: "#5b2c83"
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, max: 100 } }
      }
    });
    chartInstances.push(chart);
  }

  // 4. PERSONAL NOTES & BOOKMARKS
  function renderNotesAndBookmarks() {
    const st = window.CSC307_STORAGE.getState();
    const noteEntries = Object.entries(st.notes || {});
    const bookmarks = st.bookmarks || [];

    return `
      <div class="surface-card">
        <span class="badge bg-primary mb-1">Personal Study Notebook</span>
        <h2 class="h4 fw-bold mb-1">Saved Lesson Notes &amp; Bookmarks</h2>
        <p class="small text-secondary mb-0">Review all notes written during lectures and jump directly to bookmarked topics.</p>
      </div>

      <div class="row g-3">
        <div class="col-md-7">
          <div class="surface-card h-100">
            <h3 class="h6 fw-bold mb-3"><i class="bi bi-journal-text text-primary me-1"></i> Personal Lesson Notes (${noteEntries.length})</h3>
            ${noteEntries.length === 0
              ? `<div class="small text-muted py-3">You have not saved any lesson notes yet. Open any module lesson and type in the Personal Study Notes box at the bottom of the page.</div>`
              : noteEntries.map(([lessonId, n]) => {
                  const modNum = parseInt((lessonId.match(/^m(\d+)/) || [])[1], 10) || 1;
                  return `
                    <div class="border rounded-3 p-3 mb-2">
                      <div class="d-flex justify-content-between align-items-center mb-1">
                        <strong class="small text-primary">${U.escapeHtml(n.title || lessonId)}</strong>
                        <div class="d-flex gap-2">
                          <button class="btn btn-sm btn-link p-0" onclick="CSC307_NAV.openLesson(${modNum}, '${lessonId}')">Open Lesson</button>
                          <button class="btn btn-sm btn-link text-danger p-0" onclick="CSC307_ANALYTICS.deleteNote('${lessonId}')">Delete</button>
                        </div>
                      </div>
                      <div class="small" style="white-space: pre-wrap;">${U.escapeHtml(n.text)}</div>
                    </div>`;
                }).join("")}
          </div>
        </div>

        <div class="col-md-5">
          <div class="surface-card h-100">
            <h3 class="h6 fw-bold mb-3"><i class="bi bi-bookmarks text-warning me-1"></i> Bookmarked Lessons (${bookmarks.length})</h3>
            ${bookmarks.length === 0
              ? `<div class="small text-muted py-3">No bookmarks yet. Click the 'Bookmark' button inside any lesson to pin important topics here for quick revision.</div>`
              : bookmarks.map((b) => `
                  <div class="d-flex justify-content-between align-items-center border rounded-3 p-2 mb-2">
                    <span class="small fw-semibold">${U.escapeHtml(b.title)}</span>
                    <div class="d-flex gap-2">
                      <button class="btn btn-sm btn-outline-primary py-0" onclick="CSC307_NAV.openLesson(${b.module}, '${b.refId}')">Open</button>
                      <button class="btn btn-sm btn-outline-danger py-0" onclick="CSC307_ANALYTICS.removeBookmark('${b.id}')"><i class="bi bi-trash"></i></button>
                    </div>
                  </div>
                `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // 5. GLOSSARY & SYNTAX QUICK REFERENCE
  function renderGlossaryAndReference() {
    const gl = window.CSC307_GLOSSARY || [];
    const ref = window.CSC307_FORMULAS_AND_SYNTAX || { syntaxCards: [], equations: [] };
    const categories = [...new Set(gl.map((g) => g.category))].sort();

    const filtered = gl.filter((g) => {
      if (glossaryCategory !== "all" && g.category !== glossaryCategory) return false;
      if (glossarySearchTerm) {
        const q = glossarySearchTerm.toLowerCase();
        return g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q);
      }
      return true;
    }).sort((a, b) => a.term.localeCompare(b.term));

    return `
      <div class="surface-card">
        <span class="badge bg-primary mb-1">Glossary &amp; Quick Reference Centre</span>
        <h2 class="h4 fw-bold mb-1">Alphabetical C# / .NET Glossary &amp; Syntax Cheat-Sheet</h2>
        <p class="small text-secondary mb-3">Search ${gl.length} authoritative course terms or inspect ready-to-use C# 12 syntax patterns below.</p>

        <div class="row g-2">
          <div class="col-md-8">
            <input type="text" class="form-control form-control-sm" placeholder="Filter glossary terms or definitions (e.g., CLR, immutable, Polymorphism, TryParse)..."
                   value="${U.escapeHtml(glossarySearchTerm)}" oninput="CSC307_ANALYTICS.filterGlossary(this.value)"/>
          </div>
          <div class="col-md-4">
            <select class="form-select form-select-sm" onchange="CSC307_ANALYTICS.setGlossaryCat(this.value)">
              <option value="all" ${glossaryCategory === "all" ? "selected" : ""}>All Categories</option>
              ${categories.map((c) => `<option value="${c}" ${glossaryCategory === c ? "selected" : ""}>${U.escapeHtml(c)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div class="surface-card">
        <h3 class="h6 fw-bold mb-3">Glossary Terms (${filtered.length})</h3>
        <div class="row g-2" id="glossaryResultsGrid">
          ${filtered.map((item) => `
            <div class="col-md-6">
              <div class="border rounded-3 p-3 h-100">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <strong class="text-primary">${U.escapeHtml(item.term)}</strong>
                  <span class="badge bg-secondary">M${item.module} &bull; ${U.escapeHtml(item.category)}</span>
                </div>
                <div class="small text-secondary">${U.escapeHtml(item.definition)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="surface-card">
        <h3 class="h5 fw-bold mb-3"><i class="bi bi-braces text-primary me-1"></i> Essential C# 12 Syntax Reference Cards</h3>
        <div class="row g-3">
          ${ref.syntaxCards.map((sc) => `
            <div class="col-lg-6">
              <div class="code-workbench my-0 h-100">
                <div class="code-workbench-bar">
                  <span class="code-workbench-title">${U.escapeHtml(sc.title)}</span>
                  <span class="badge bg-dark border border-secondary">${U.escapeHtml(sc.module)}</span>
                </div>
                <pre class="code-highlighted-view"><code>${U.highlightCSharp(sc.code)}</code></pre>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // 6. LEARNING SETTINGS & DATA PORTABILITY
  function renderSettings() {
    const st = window.CSC307_STORAGE.getState();

    return `
      <div class="surface-card">
        <span class="badge bg-primary mb-1">Personalisation &amp; Local Storage Management</span>
        <h2 class="h4 fw-bold mb-1">Learner Profile, Adaptive Thresholds &amp; Data Backup</h2>
        <p class="small text-secondary mb-0">
          Important Notice: Your learning profile, progress, notes, and scores are stored locally inside this browser's <code>localStorage</code> on your current device. Data does NOT automatically synchronise across separate computers or phones—use <strong>Export Progress JSON</strong> below whenever you wish to back up or transfer your records.
        </p>
      </div>

      <div class="row g-3">
        <div class="col-lg-7">
          <div class="surface-card h-100">
            <h3 class="h6 fw-bold mb-3"><i class="bi bi-person-gear text-primary me-1"></i> Learner Identity &amp; Adaptive Study Preferences</h3>
            <div class="row g-3">
              <div class="col-sm-6">
                <label class="form-label small fw-bold">Display Name</label>
                <input type="text" id="setStudentName" class="form-control form-control-sm" value="${U.escapeHtml(st.studentName)}" placeholder="e.g., Felix Adedokun"/>
              </div>
              <div class="col-sm-6">
                <label class="form-label small fw-bold">Matriculation Number (Optional)</label>
                <input type="text" id="setMatricNo" class="form-control form-control-sm" value="${U.escapeHtml(st.matricNo)}" placeholder="e.g., 22/CSC/0045"/>
              </div>
              <div class="col-sm-6">
                <label class="form-label small fw-bold">Preferred Learning Approach</label>
                <select id="setStyle" class="form-select form-select-sm">
                  <option value="balanced" ${st.learningStyle === "balanced" ? "selected" : ""}>Balanced Learning (Recommended)</option>
                  <option value="conceptual" ${st.learningStyle === "conceptual" ? "selected" : ""}>Conceptual Learning</option>
                  <option value="practical" ${st.learningStyle === "practical" ? "selected" : ""}>Practical Coding First</option>
                  <option value="visual" ${st.learningStyle === "visual" ? "selected" : ""}>Visual Diagrams &amp; Tables</option>
                  <option value="exam" ${st.learningStyle === "exam" ? "selected" : ""}>Examination Preparation Focus</option>
                </select>
              </div>
              <div class="col-sm-6">
                <label class="form-label small fw-bold">Instructional Depth</label>
                <select id="setDepth" class="form-select form-select-sm">
                  <option value="beginner" ${st.learningDepth === "beginner" ? "selected" : ""}>Beginner (Extra Foundational Guides)</option>
                  <option value="intermediate" ${st.learningDepth === "intermediate" ? "selected" : ""}>Intermediate (Standard BUI-CSC 307)</option>
                  <option value="advanced" ${st.learningDepth === "advanced" ? "selected" : ""}>Advanced (Analytical Deep-Dives)</option>
                </select>
              </div>

              <div class="col-12 pt-2 border-top">
                <div class="small fw-bold mb-2">Configurable Adaptive Recommendation Thresholds (%)</div>
                <div class="row g-2">
                  <div class="col-sm-4">
                    <label class="form-label small mb-1">Foundational (&lt; %)</label>
                    <input type="number" id="thFound" class="form-control form-control-sm" value="${st.thresholds.foundational}" min="10" max="60"/>
                  </div>
                  <div class="col-sm-4">
                    <label class="form-label small mb-1">Guided Practice (&lt; %)</label>
                    <input type="number" id="thGuided" class="form-control form-control-sm" value="${st.thresholds.guided}" min="30" max="80"/>
                  </div>
                  <div class="col-sm-4">
                    <label class="form-label small mb-1">Mastery (&ge; %)</label>
                    <input type="number" id="thReinf" class="form-control form-control-sm" value="${st.thresholds.reinforcement}" min="60" max="95"/>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-3">
              <button class="btn btn-primary btn-sm" onclick="CSC307_ANALYTICS.saveProfileSettings()">
                <i class="bi bi-check2-circle me-1"></i> Save Learning Preferences
              </button>
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="surface-card h-100 d-flex flex-column justify-content-between">
            <div>
              <h3 class="h6 fw-bold mb-2"><i class="bi bi-hdd-network text-primary me-1"></i> Export, Import &amp; Reset Progress</h3>
              <p class="small text-secondary">Download a portable JSON backup of your completed lessons, lab drafts, personal notes, bookmarks, and assessment history, or restore a previous backup.</p>

              <div class="d-grid gap-2 mb-3">
                <button class="btn btn-outline-primary btn-sm" onclick="CSC307_STORAGE.exportJson()">
                  <i class="bi bi-download me-1"></i> Export Learning Progress (.json)
                </button>
                <label class="btn btn-outline-secondary btn-sm mb-0">
                  <i class="bi bi-upload me-1"></i> Import Learning Progress (.json)
                  <input type="file" accept=".json,application/json" style="display:none;" onchange="CSC307_ANALYTICS.handleImport(event)"/>
                </label>
              </div>
            </div>

            <div class="p-3 rounded-3 border border-danger" style="background: var(--status-danger-bg);">
              <div class="fw-bold small text-danger mb-1"><i class="bi bi-exclamation-octagon me-1"></i> Danger Zone: Reset Local Progress</div>
              <p class="small text-secondary mb-2">Erases all saved lessons, quiz attempts, lab drafts, notes, and bookmarks from this browser.</p>
              <button class="btn btn-danger btn-sm" onclick="CSC307_ANALYTICS.confirmReset()">
                <i class="bi bi-trash3 me-1"></i> Reset All Progress...
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Helper actions
  function runRecAction(type, target) {
    if (type === "module") window.CSC307_NAV.openLesson(Number(target));
    else if (type === "lesson") {
      const [mId, lId] = String(target).split(":");
      window.CSC307_NAV.openLesson(Number(mId), lId);
    } else if (type === "lab") window.CSC307_NAV.openLab(target);
    else if (type === "view") window.CSC307_NAV.go(target);
  }

  function deleteNote(lessonId) {
    window.CSC307_STORAGE.saveNote(lessonId, "", "");
    U.showToast("Note deleted.");
    window.CSC307_NAV.go("notes-bookmarks", true);
  }

  function removeBookmark(bmId) {
    window.CSC307_STORAGE.toggleBookmark({ id: bmId });
    U.showToast("Bookmark removed.");
    window.CSC307_NAV.go("notes-bookmarks", true);
  }

  function filterGlossary(val) {
    glossarySearchTerm = val;
    const gl = window.CSC307_GLOSSARY || [];
    const filtered = gl.filter((g) => {
      if (glossaryCategory !== "all" && g.category !== glossaryCategory) return false;
      if (glossarySearchTerm) {
        const q = glossarySearchTerm.toLowerCase();
        return g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q);
      }
      return true;
    }).sort((a, b) => a.term.localeCompare(b.term));

    const grid = document.getElementById("glossaryResultsGrid");
    if (grid) {
      grid.innerHTML = filtered.map((item) => `
        <div class="col-md-6">
          <div class="border rounded-3 p-3 h-100">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <strong class="text-primary">${U.escapeHtml(item.term)}</strong>
              <span class="badge bg-secondary">M${item.module} &bull; ${U.escapeHtml(item.category)}</span>
            </div>
            <div class="small text-secondary">${U.escapeHtml(item.definition)}</div>
          </div>
        </div>
      `).join("");
    }
  }

  function setGlossaryCat(cat) {
    glossaryCategory = cat;
    window.CSC307_NAV.go("glossary", true);
  }

  function saveProfileSettings() {
    const name = document.getElementById("setStudentName").value.trim();
    const matric = document.getElementById("setMatricNo").value.trim().toUpperCase();
    const style = document.getElementById("setStyle").value;
    const depth = document.getElementById("setDepth").value;
    const f = Math.max(10, Math.min(70, parseInt(document.getElementById("thFound").value, 10) || 40));
    const g = Math.max(f + 5, Math.min(85, parseInt(document.getElementById("thGuided").value, 10) || 60));
    const r = Math.max(g + 5, Math.min(98, parseInt(document.getElementById("thReinf").value, 10) || 80));

    window.CSC307_STORAGE.update({
      studentName: name,
      matricNo: matric,
      learningStyle: style,
      learningDepth: depth,
      thresholds: { foundational: f, guided: g, reinforcement: r }
    });
    U.showToast("Learning preferences saved!");
    window.CSC307_NAV.go("settings", true);
  }

  function handleImport(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const st = window.CSC307_STORAGE.importJson(reader.result);
        document.documentElement.setAttribute("data-theme", st.theme || "light");
        U.showToast("Learning progress imported successfully!");
        window.CSC307_NAV.refreshSidebarBadges();
        window.CSC307_NAV.go("dashboard", true);
      } catch (err) {
        alert("Could not import JSON file: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  function confirmReset() {
    const ok = window.confirm("Are you sure you want to permanently erase all saved BUI-CSC 307 progress, notes, bookmarks, and quiz scores from this browser?");
    if (!ok) return;
    window.CSC307_STORAGE.resetAll();
    U.showToast("All local learning progress has been reset.");
    window.CSC307_NAV.refreshSidebarBadges();
    window.CSC307_NAV.go("dashboard", true);
  }

  return {
    renderDashboard,
    renderCourseOverview,
    renderProgressAnalytics,
    mountAnalyticsChart,
    renderNotesAndBookmarks,
    renderGlossaryAndReference,
    renderSettings,
    runRecAction,
    deleteNote,
    removeBookmark,
    filterGlossary,
    setGlossaryCat,
    saveProfileSettings,
    handleImport,
    confirmReset
  };
})();
