/**
 * BUI-CSC 307: Programming with C#
 * Progress Computation, Adaptive Recommendations & Readiness Engine
 */

window.CSC307_PROGRESS = (function () {
  function getCourseMetrics() {
    const st = window.CSC307_STORAGE.getState();
    const modules = window.CSC307_COURSE_MODULES || [];
    const labs = window.CSC307_LAB_EXERCISES || [];

    let totalLessons = 0;
    let completedModulesCount = 0;
    const moduleStats = modules.map((m) => {
      const lessonIds = m.lessons.map((l) => l.id);
      totalLessons += lessonIds.length;
      const doneCount = lessonIds.filter((id) => st.completedLessons.includes(id)).length;
      const pct = lessonIds.length ? Math.round((doneCount / lessonIds.length) * 100) : 0;
      if (pct === 100) completedModulesCount++;

      // Module quiz attempts (distinct from mock exam simulations)
      const modQuizzes = st.assessmentAttempts.filter((a) => a.kind !== "exam" && Number(a.module) === m.id);
      const bestQuiz = modQuizzes.length ? Math.max(...modQuizzes.map((a) => a.percentage)) : null;
      const avgQuiz = modQuizzes.length
        ? Math.round(modQuizzes.reduce((s, a) => s + a.percentage, 0) / modQuizzes.length)
        : null;

      return {
        moduleId: m.id,
        code: m.code,
        shortTitle: m.shortTitle,
        sectionTitle: m.sectionTitle,
        totalLessons: lessonIds.length,
        doneLessons: doneCount,
        lessonPct: pct,
        completed: pct === 100,
        quizCount: modQuizzes.length,
        bestQuiz,
        avgQuiz
      };
    });

    const completedLessonsCount = st.completedLessons.length;
    const lessonCompletionPct = totalLessons ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;
    const completedLabsCount = st.completedLabs.length;
    const labCompletionPct = labs.length ? Math.round((completedLabsCount / labs.length) * 100) : 0;

    // Separate Practice/Module Quiz scores from Mock Examination Simulation scores
    const practiceAttempts = st.assessmentAttempts.filter((a) => a.kind !== "exam");
    const examAttempts = st.assessmentAttempts.filter((a) => a.kind === "exam");

    const avgPracticeScore = practiceAttempts.length
      ? Math.round(practiceAttempts.reduce((s, a) => s + a.percentage, 0) / practiceAttempts.length)
      : null;

    const avgExamScore = examAttempts.length
      ? Math.round(examAttempts.reduce((s, a) => s + a.percentage, 0) / examAttempts.length)
      : null;

    const allAttempts = st.assessmentAttempts;
    const overallAvgScore = allAttempts.length
      ? Math.round(allAttempts.reduce((s, a) => s + a.percentage, 0) / allAttempts.length)
      : null;

    // Overall course completion blends lessons (65%) + labs (35%)
    const overallCompletionPct = Math.round(lessonCompletionPct * 0.65 + labCompletionPct * 0.35);

    // Weak & strong topics from recorded attempts
    const topicPerformance = {};
    allAttempts.forEach((att) => {
      (att.topicResults || []).forEach((tr) => {
        if (!topicPerformance[tr.topic]) {
          topicPerformance[tr.topic] = { topic: tr.topic, module: tr.module, correct: 0, total: 0 };
        }
        topicPerformance[tr.topic].correct += tr.correct ? 1 : 0;
        topicPerformance[tr.topic].total += 1;
      });
    });

    const topicList = Object.values(topicPerformance).map((t) => ({
      ...t,
      pct: Math.round((t.correct / t.total) * 100)
    }));

    const weakTopics = topicList.filter((t) => t.pct < st.thresholds.guided).sort((a, b) => a.pct - b.pct);
    const strongTopics = topicList.filter((t) => t.pct >= st.thresholds.reinforcement).sort((a, b) => b.pct - a.pct);

    // Examination Readiness Indicator (0 - 100)
    const scoreFactor = overallAvgScore !== null ? overallAvgScore : 0;
    const readinessScore = Math.round(lessonCompletionPct * 0.4 + labCompletionPct * 0.2 + scoreFactor * 0.4);
    let readinessLabel = "Early Preparation";
    let readinessClass = "warning";
    if (readinessScore >= 80 && completedModulesCount >= 8) {
      readinessLabel = "Examination Ready";
      readinessClass = "success";
    } else if (readinessScore >= 55) {
      readinessLabel = "Developing Competence";
      readinessClass = "info";
    }

    return {
      totalModules: modules.length,
      completedModulesCount,
      totalLessons,
      completedLessonsCount,
      remainingLessonsCount: Math.max(0, totalLessons - completedLessonsCount),
      lessonCompletionPct,
      totalLabs: labs.length,
      completedLabsCount,
      labCompletionPct,
      overallCompletionPct,
      practiceAttempts,
      examAttempts,
      avgPracticeScore,
      avgExamScore,
      overallAvgScore,
      moduleStats,
      weakTopics,
      strongTopics,
      readinessScore,
      readinessLabel,
      readinessClass
    };
  }

  // Adaptive recommendation based on configurable score thresholds
  function getAdaptiveBand(percentage) {
    const th = window.CSC307_STORAGE.getState().thresholds;
    if (percentage < th.foundational) {
      return {
        level: "Foundational Revision Recommended",
        badgeClass: "bg-danger",
        lecturerAdvice: "Let us strengthen your foundation before rushing ahead. Re-read the core definitions and Beginner foundational notes in this section, walk through the interactive code trace line-by-line, and attempt the Guided Practice exercise."
      };
    }
    if (percentage < th.guided) {
      return {
        level: "Additional Explanations & Guided Practice",
        badgeClass: "bg-warning text-dark",
        lecturerAdvice: "You grasp part of this topic, but important details still slip through. Review the misconception notes on missed questions, inspect the comparison tables, and complete the module's Guided Practice lab."
      };
    }
    if (percentage < th.reinforcement) {
      return {
        level: "Reinforcement Exercises Recommended",
        badgeClass: "bg-info text-dark",
        lecturerAdvice: "Good effort! You have a working grasp of the fundamentals. Reinforce your mastery by tackling the Independent Practice lab and testing edge cases without looking at hints."
      };
    }
    return {
      level: "Mastery Achieved — Ready for Advanced Applications",
      badgeClass: "bg-success",
      lecturerAdvice: "Commendable work! You demonstrate solid command of this section. Try switching Learning Depth to 'Advanced', complete the Challenge lab, or proceed confidently to the next module."
    };
  }

  function getPersonalisedRecommendations() {
    const st = window.CSC307_STORAGE.getState();
    const metrics = getCourseMetrics();
    const recs = [];

    // 1. Weak topic remediation first
    if (metrics.weakTopics.length > 0) {
      const wt = metrics.weakTopics[0];
      recs.push({
        icon: "bi-bandaid",
        tag: "Targeted Remediation",
        title: `Revise "${wt.topic}" (Module ${wt.module} — ${wt.pct}% accuracy)`,
        detail: "Your recent quiz answers show a knowledge gap here. Review the lecturer walkthrough and attempt a focused practice set.",
        actionLabel: `Open Module ${wt.module}`,
        actionType: "module",
        actionTarget: wt.module
      });
    }

    // 2. Next uncompleted lesson in progression
    const modules = window.CSC307_COURSE_MODULES || [];
    for (const m of modules) {
      const nextLesson = m.lessons.find((l) => !st.completedLessons.includes(l.id));
      if (nextLesson) {
        recs.push({
          icon: "bi-journal-code",
          tag: "Next Lecture Step",
          title: `${m.code}: ${nextLesson.title}`,
          detail: `Continue your lecturer-guided pathway (${st.learningStyle.toUpperCase()} mode, ${st.learningDepth} depth).`,
          actionLabel: "Study Lesson",
          actionType: "lesson",
          actionTarget: { moduleId: m.id, lessonId: nextLesson.id }
        });
        break;
      }
    }

    // 3. Next uncompleted Practical Lab
    const labs = window.CSC307_LAB_EXERCISES || [];
    const nextLab = labs.find((l) => !st.completedLabs.includes(l.id));
    if (nextLab) {
      recs.push({
        icon: "bi-terminal",
        tag: "Practical Laboratory",
        title: `Portfolio #${nextLab.portfolioStep}: ${nextLab.portfolioTitle}`,
        detail: nextLab.objective,
        actionLabel: "Open Lab",
        actionType: "lab",
        actionTarget: nextLab.id
      });
    }

    // 4. Examination readiness prompt
    if (metrics.examAttempts.length === 0) {
      recs.push({
        icon: "bi-award",
        tag: "Examination Readiness",
        title: "Take a Diagnostic Mock Examination",
        detail: "Establish a baseline across all 12 sections in the Examination Preparation Centre.",
        actionLabel: "Open Exam Centre",
        actionType: "view",
        actionTarget: "exam-centre"
      });
    }

    return recs;
  }

  return {
    getCourseMetrics,
    getAdaptiveBand,
    getPersonalisedRecommendations
  };
})();
