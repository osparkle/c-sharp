/**
 * BUI-CSC 307: Programming with C#
 * Application Bootstrap, Theme Switcher & Personalised Onboarding Modal
 */

window.CSC307_APP = (function () {
  const U = window.CSC307_UTILS;
  let tempStyle = "balanced";
  let tempDepth = "intermediate";

  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    const icon = document.getElementById("themeToggleIcon");
    if (icon) icon.className = t === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  }

  function toggleTheme() {
    const st = window.CSC307_STORAGE.getState();
    const next = st.theme === "dark" ? "light" : "dark";
    window.CSC307_STORAGE.update({ theme: next });
    applyTheme(next);
  }

  function openOnboarding() {
    const st = window.CSC307_STORAGE.getState();
    tempStyle = st.learningStyle || "balanced";
    tempDepth = st.learningDepth || "intermediate";

    const nameIn = document.getElementById("onboardName");
    const matIn = document.getElementById("onboardMatric");
    if (nameIn) nameIn.value = st.studentName || "";
    if (matIn) matIn.value = st.matricNo || "";

    highlightOnboardingCards();
    const bd = document.getElementById("onboardingBackdrop");
    if (bd) bd.classList.add("show");
  }

  function selectStyle(style) {
    tempStyle = style;
    highlightOnboardingCards();
  }

  function selectDepth(depth) {
    tempDepth = depth;
    highlightOnboardingCards();
  }

  function highlightOnboardingCards() {
    document.querySelectorAll("[data-style-choice]").forEach((el) => {
      el.classList.toggle("selected", el.getAttribute("data-style-choice") === tempStyle);
    });
    document.querySelectorAll("[data-depth-choice]").forEach((el) => {
      el.classList.toggle("selected", el.getAttribute("data-depth-choice") === tempDepth);
    });
  }

  function completeOnboarding() {
    const nameIn = document.getElementById("onboardName");
    const matIn = document.getElementById("onboardMatric");
    window.CSC307_STORAGE.update({
      onboarded: true,
      studentName: nameIn ? nameIn.value.trim() : "",
      matricNo: matIn ? matIn.value.trim().toUpperCase() : "",
      learningStyle: tempStyle,
      learningDepth: tempDepth
    });
    const bd = document.getElementById("onboardingBackdrop");
    if (bd) bd.classList.remove("show");
    U.showToast(`Welcome! Pathway set to ${tempStyle.toUpperCase()} (${tempDepth}).`);
    window.CSC307_NAV.go(window.CSC307_STORAGE.getState().currentView || "dashboard", true);
  }

  function dismissOnboarding() {
    window.CSC307_STORAGE.update({ onboarded: true });
    const bd = document.getElementById("onboardingBackdrop");
    if (bd) bd.classList.remove("show");
  }

  function init() {
    const st = window.CSC307_STORAGE.getState();
    applyTheme(st.theme || "light");

    // Close search dropdown when clicking outside
    document.addEventListener("click", (e) => {
      const wrap = document.querySelector(".topbar-search-wrap");
      const dd = document.getElementById("globalSearchDropdown");
      if (dd && wrap && !wrap.contains(e.target)) {
        dd.classList.remove("open");
      }
    });

    window.CSC307_NAV.renderSidebar();
    window.CSC307_NAV.go(st.currentView || "dashboard", true);

    if (!st.onboarded) {
      openOnboarding();
    }
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    toggleTheme,
    openOnboarding,
    selectStyle,
    selectDepth,
    completeOnboarding,
    dismissOnboarding
  };
})();
