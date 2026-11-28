/**
 * BUI-CSC 307: Programming with C#
 * Browser LocalStorage Persistence, JSON Import/Export & Reset Engine
 * Note: Stored strictly on this browser/device (no backend server required).
 */

window.CSC307_STORAGE = (function () {
  const STORAGE_KEY = "bui_csc307_learner_state_v1";

  function defaultState() {
    return {
      version: 1,
      onboarded: false,
      studentName: "",
      matricNo: "",
      theme: "light",
      learningStyle: "balanced", // conceptual | practical | visual | exam | balanced
      learningDepth: "intermediate", // beginner | intermediate | advanced
      thresholds: {
        foundational: 40,
        guided: 60,
        reinforcement: 80
      },
      currentView: "dashboard",
      currentModuleId: 1,
      lastLessonId: "m1-l1",
      completedLessons: [],     // ["m1-l1", ...]
      completedCheckpoints: {}, // { "m1-l1": true }
      completedLabs: [],        // ["lab-m1-hello", ...]
      savedLabCode: {},         // { "lab-m1-hello": "..." }
      bookmarks: [],            // [{ id, type, title, module, refId, createdAt }]
      notes: {},                // { "m1-l1": { text, updatedAt } }
      assessmentAttempts: [],   // [{ id, kind: 'module'|'practice'|'exam', mode, module, score, total, percentage, durationSec, weakTopics, sectionBreakdown, timestamp }]
      studyLog: []              // [{ action, label, timestamp }]
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        thresholds: Object.assign(defaultState().thresholds, parsed.thresholds || {})
      });
    } catch (_) {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("LocalStorage quota or privacy restriction:", e);
    }
  }

  function getState() {
    return state;
  }

  function update(patch) {
    Object.assign(state, patch);
    save();
    return state;
  }

  function logActivity(action, label) {
    state.studyLog.unshift({
      action,
      label,
      timestamp: new Date().toISOString()
    });
    if (state.studyLog.length > 50) state.studyLog.length = 50;
    save();
  }

  function toggleLessonComplete(lessonId, moduleTitle) {
    const idx = state.completedLessons.indexOf(lessonId);
    if (idx >= 0) {
      state.completedLessons.splice(idx, 1);
    } else {
      state.completedLessons.push(lessonId);
      logActivity("lesson", `Completed lesson ${lessonId.toUpperCase()} (${moduleTitle || ""})`);
    }
    save();
    return state.completedLessons.includes(lessonId);
  }

  function markCheckpointPassed(lessonId) {
    state.completedCheckpoints[lessonId] = true;
    save();
  }

  function toggleLabComplete(labId, labTitle) {
    const idx = state.completedLabs.indexOf(labId);
    if (idx >= 0) {
      state.completedLabs.splice(idx, 1);
    } else {
      state.completedLabs.push(labId);
      logActivity("lab", `Completed practical exercise: ${labTitle}`);
    }
    save();
    return state.completedLabs.includes(labId);
  }

  function saveLabDraft(labId, code) {
    state.savedLabCode[labId] = code;
    save();
  }

  function saveNote(key, title, text) {
    if (!text || !text.trim()) {
      delete state.notes[key];
    } else {
      state.notes[key] = {
        title,
        text: text.trim(),
        updatedAt: new Date().toISOString()
      };
      logActivity("note", `Saved personal note on ${title}`);
    }
    save();
  }

  function toggleBookmark(item) {
    const idx = state.bookmarks.findIndex((b) => b.id === item.id);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
      save();
      return false;
    }
    state.bookmarks.unshift(Object.assign({}, item, { createdAt: new Date().toISOString() }));
    logActivity("bookmark", `Bookmarked: ${item.title}`);
    save();
    return true;
  }

  function isBookmarked(id) {
    return state.bookmarks.some((b) => b.id === id);
  }

  function recordAssessment(attempt) {
    const entry = Object.assign({
      id: "att-" + Date.now(),
      timestamp: new Date().toISOString()
    }, attempt);
    state.assessmentAttempts.unshift(entry);
    logActivity(
      attempt.kind === "exam" ? "exam" : "quiz",
      `${attempt.kind === "exam" ? "Mock Exam" : "Assessment"} (${attempt.label}): ${attempt.percentage}%`
    );
    save();
    return entry;
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = (state.studentName || "student").replace(/[^a-z0-9_-]/gi, "_");
    a.href = url;
    a.download = `BUI-CSC307-Progress-${safeName}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function importJson(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.completedLessons)) {
      throw new Error("Invalid BUI-CSC 307 progress JSON file.");
    }
    state = Object.assign(defaultState(), parsed);
    save();
    return state;
  }

  function resetAll() {
    state = defaultState();
    save();
    return state;
  }

  return {
    getState,
    update,
    logActivity,
    toggleLessonComplete,
    markCheckpointPassed,
    toggleLabComplete,
    saveLabDraft,
    saveNote,
    toggleBookmark,
    isBookmarked,
    recordAssessment,
    exportJson,
    importJson,
    resetAll
  };
})();
