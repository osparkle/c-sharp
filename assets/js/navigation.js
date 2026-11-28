/**
 * BUI-CSC 307: Programming with C#
 * Navigation Controller, Sidebar Renderer, Mobile Drawer & Global Search
 */

window.CSC307_NAV = (function () {
  const U = window.CSC307_UTILS;

  function renderSidebar() {
    const sb = document.getElementById("appSidebar");
    if (!sb) return;
    const st = window.CSC307_STORAGE.getState();
    const metrics = window.CSC307_PROGRESS.getCourseMetrics();
    const curView = st.currentView;

    const topItems = [
      { id: "dashboard", icon: "bi-speedometer2", label: "Learner Dashboard" },
      { id: "course-overview", icon: "bi-journal-bookmark", label: "Course Overview" },
      { id: "practical-lab", icon: "bi-terminal", label: "Programming Lab", badge: `${st.completedLabs.length}/12` },
      { id: "assessments", icon: "bi-ui-checks", label: "Assessment Centre" },
      { id: "exam-centre", icon: "bi-award", label: "Exam Prep Centre" },
      { id: "analytics", icon: "bi-graph-up-arrow", label: "Progress Analytics" },
      { id: "notes-bookmarks", icon: "bi-bookmarks", label: "Notes & Bookmarks" },
      { id: "glossary", icon: "bi-book-half", label: "Glossary & Reference" },
      { id: "settings", icon: "bi-sliders", label: "Learning Settings" }
    ];

    const topHtml = topItems.map((it) => `
      <button class="nav-item-btn ${curView === it.id ? "active" : ""}" onclick="CSC307_NAV.go('${it.id}')">
        <span class="nav-item-left">
          <i class="bi ${it.icon}"></i>
          <span class="truncate">${U.escapeHtml(it.label)}</span>
        </span>
        ${it.badge ? `<span class="badge bg-secondary" style="font-size:0.68rem;">${it.badge}</span>` : ""}
      </button>
    `).join("");

    const modsHtml = metrics.moduleStats.map((ms) => {
      const isActive = curView === "lesson" && Number(st.currentModuleId) === ms.moduleId;
      return `
        <button class="nav-item-btn ${isActive ? "active" : ""}" onclick="CSC307_NAV.openLesson(${ms.moduleId})"
                title="${U.escapeHtml(ms.sectionTitle)}">
          <span class="nav-item-left">
            <span class="module-num-pill">${ms.moduleId}</span>
            <span class="truncate">${U.escapeHtml(ms.shortTitle)}</span>
          </span>
          ${ms.completed
            ? `<i class="bi bi-check-circle-fill ${isActive ? "text-white" : "text-success"}"></i>`
            : `<span class="small opacity-75" style="font-size:0.7rem;">${ms.doneLessons}/${ms.totalLessons}</span>`}
        </button>`;
    }).join("");

    sb.innerHTML = `
      <div class="px-2 pb-2 mb-1 border-bottom">
        <div class="d-flex justify-content-between align-items-center small fw-bold mb-1">
          <span>Course Mastery</span>
          <span class="text-primary">${metrics.overallCompletionPct}%</span>
        </div>
        <div class="metric-bar-track"><div class="metric-bar-fill" style="width:${metrics.overallCompletionPct}%;"></div></div>
      </div>

      <div class="sidebar-section-label">Platform Hubs</div>
      ${topHtml}

      <div class="sidebar-section-label mt-2">12 Lecture Modules</div>
      ${modsHtml}
    `;
  }

  function refreshSidebarBadges() {
    renderSidebar();
  }

  function closeMobileSidebar() {
    const sb = document.getElementById("appSidebar");
    const bd = document.getElementById("sidebarBackdrop");
    if (sb) sb.classList.remove("mobile-open");
    if (bd) bd.classList.remove("show");
  }

  function toggleMobileSidebar() {
    const sb = document.getElementById("appSidebar");
    const bd = document.getElementById("sidebarBackdrop");
    if (!sb || !bd) return;
    const open = sb.classList.toggle("mobile-open");
    bd.classList.toggle("show", open);
  }

  function go(viewId, preserveScroll) {
    closeMobileSidebar();
    window.CSC307_STORAGE.update({ currentView: viewId });
    const main = document.getElementById("mainContentContainer");
    if (!main) return;

    if (viewId === "dashboard") main.innerHTML = window.CSC307_ANALYTICS.renderDashboard();
    else if (viewId === "course-overview") main.innerHTML = window.CSC307_ANALYTICS.renderCourseOverview();
    else if (viewId === "lesson") {
      const st = window.CSC307_STORAGE.getState();
      main.innerHTML = window.CSC307_LESSONS.renderModuleLesson(st.currentModuleId, st.lastLessonId);
    } else if (viewId === "practical-lab") main.innerHTML = window.CSC307_LAB.renderLabCentre();
    else if (viewId === "assessments") main.innerHTML = window.CSC307_ASSESSMENTS.renderAssessmentHub();
    else if (viewId === "exam-centre") main.innerHTML = window.CSC307_ASSESSMENTS.renderExamCentre();
    else if (viewId === "analytics") {
      main.innerHTML = window.CSC307_ANALYTICS.renderProgressAnalytics();
      setTimeout(() => window.CSC307_ANALYTICS.mountAnalyticsChart(), 30);
    } else if (viewId === "notes-bookmarks") main.innerHTML = window.CSC307_ANALYTICS.renderNotesAndBookmarks();
    else if (viewId === "glossary") main.innerHTML = window.CSC307_ANALYTICS.renderGlossaryAndReference();
    else if (viewId === "settings") main.innerHTML = window.CSC307_ANALYTICS.renderSettings();

    renderSidebar();
    if (!preserveScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLesson(moduleId, lessonId) {
    closeMobileSidebar();
    const mod = (window.CSC307_COURSE_MODULES || []).find((m) => m.id === Number(moduleId));
    const targetLessonId = lessonId || (mod && mod.lessons[0] && mod.lessons[0].id);
    window.CSC307_STORAGE.update({
      currentView: "lesson",
      currentModuleId: Number(moduleId),
      lastLessonId: targetLessonId
    });
    const main = document.getElementById("mainContentContainer");
    if (main) main.innerHTML = window.CSC307_LESSONS.renderModuleLesson(Number(moduleId), targetLessonId);
    renderSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLab(labId) {
    closeMobileSidebar();
    window.CSC307_STORAGE.update({ currentView: "practical-lab" });
    const main = document.getElementById("mainContentContainer");
    if (main) main.innerHTML = window.CSC307_LAB.renderLabCentre(labId);
    renderSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startModuleQuiz(moduleId) {
    window.CSC307_ASSESSMENTS.startModuleAssessment(Number(moduleId), "practice");
  }

  // Global Search across Modules, Lessons, Glossary & Labs
  function handleGlobalSearch(query) {
    const dd = document.getElementById("globalSearchDropdown");
    if (!dd) return;
    const q = (query || "").trim().toLowerCase();
    if (q.length < 2) {
      dd.classList.remove("open");
      dd.innerHTML = "";
      return;
    }

    const hits = [];
    (window.CSC307_COURSE_MODULES || []).forEach((m) => {
      m.lessons.forEach((l) => {
        const bodyTxt = (l.blocks || []).map((b) => `${b.heading} ${b.body || ""} ${(b.bullets || []).join(" ")}`).join(" ");
        if (l.title.toLowerCase().includes(q) || bodyTxt.toLowerCase().includes(q)) {
          hits.push({
            tag: m.code,
            title: l.title,
            sub: m.shortTitle,
            action: `CSC307_NAV.openLesson(${m.id}, '${l.id}')`
          });
        }
      });
    });

    (window.CSC307_LAB_EXERCISES || []).forEach((lab) => {
      if (lab.title.toLowerCase().includes(q) || lab.description.toLowerCase().includes(q)) {
        hits.push({
          tag: `Lab M${lab.module}`,
          title: lab.portfolioTitle,
          sub: lab.title,
          action: `CSC307_NAV.openLab('${lab.id}')`
        });
      }
    });

    (window.CSC307_GLOSSARY || []).forEach((g) => {
      if (g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)) {
        hits.push({
          tag: "Glossary",
          title: g.term,
          sub: g.definition.slice(0, 75) + "...",
          action: `CSC307_NAV.go('glossary')`
        });
      }
    });

    if (hits.length === 0) {
      dd.innerHTML = `<div class="p-3 small text-muted">No matching lessons, labs, or glossary terms for "${U.escapeHtml(query)}".</div>`;
    } else {
      dd.innerHTML = hits.slice(0, 10).map((h) => `
        <div class="search-hit-item" onclick="${h.action}; document.getElementById('globalSearchDropdown').classList.remove('open');">
          <div class="d-flex justify-content-between align-items-center">
            <strong class="small">${U.escapeHtml(h.title)}</strong>
            <span class="badge bg-primary" style="font-size:0.65rem;">${U.escapeHtml(h.tag)}</span>
          </div>
          <div class="small text-muted">${U.escapeHtml(h.sub)}</div>
        </div>
      `).join("");
    }
    dd.classList.add("open");
  }

  return {
    renderSidebar,
    refreshSidebarBadges,
    toggleMobileSidebar,
    closeMobileSidebar,
    go,
    openLesson,
    openLab,
    startModuleQuiz,
    handleGlobalSearch
  };
})();
