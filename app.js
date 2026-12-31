(function () {
  "use strict";

  const STORAGE_KEY = "db_revision_web_test_v1";

  // ==================== ERD SVG (Page 9) ====================
  const ERD_SVG = `
    <svg viewBox="0 0 760 190" width="740" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3-Table ERD: PATIENTS 1 to M APPOINTMENTS M to 1 DOCTORS">
      <defs>
        <style>
          .erd-box { fill: #ffffff; stroke: #334155; stroke-width: 1.5; }
          .erd-hdr { fill: #0f3d5e; }
          .erd-title { fill: #ffffff; font: 700 12px/1.2 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; letter-spacing: 0.5px; }
          .erd-col { fill: #1e293b; font: 500 11.5px/1.2 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
          .erd-pk { font-weight: 700; fill: #0f172a; }
          .erd-line { stroke: #0f3d5e; stroke-width: 1.8; fill: none; }
          .erd-card { fill: #0f172a; font: 700 11px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
        </style>
      </defs>

      <!-- PATIENTS -->
      <rect class="erd-box" x="15" y="18" width="175" height="150" rx="3" />
      <rect class="erd-hdr" x="15" y="18" width="175" height="30" rx="2" />
      <text class="erd-title" x="102.5" y="37" text-anchor="middle">PATIENTS</text>
      <text class="erd-col erd-pk" x="27" y="68">PatientID [PK]</text>
      <text class="erd-col" x="27" y="92">FirstName</text>
      <text class="erd-col" x="27" y="116">LastName</text>
      <text class="erd-col" x="27" y="140">PhoneNumber</text>

      <!-- Connector 1: PATIENTS (1) --- (M) APPOINTMENTS -->
      <line class="erd-line" x1="190" y1="88" x2="275" y2="88" />
      <!-- One bar near PATIENTS -->
      <line class="erd-line" x1="202" y1="78" x2="202" y2="98" />
      <!-- Crow's foot into APPOINTMENTS -->
      <line class="erd-line" x1="258" y1="88" x2="275" y2="78" />
      <line class="erd-line" x1="258" y1="88" x2="275" y2="98" />
      <text class="erd-card" x="200" y="70">1</text>
      <text class="erd-card" x="258" y="70">M</text>

      <!-- APPOINTMENTS -->
      <rect class="erd-box" x="275" y="18" width="210" height="150" rx="3" />
      <rect class="erd-hdr" x="275" y="18" width="210" height="30" rx="2" />
      <text class="erd-title" x="380" y="37" text-anchor="middle">APPOINTMENTS</text>
      <text class="erd-col erd-pk" x="288" y="68">AppointmentID [PK]</text>
      <text class="erd-col" x="288" y="92">AppointmentDate</text>
      <text class="erd-col erd-pk" x="288" y="116">PatientID [FK]</text>
      <text class="erd-col erd-pk" x="288" y="140">DoctorID [FK]</text>

      <!-- Connector 2: APPOINTMENTS (M) --- (1) DOCTORS -->
      <line class="erd-line" x1="485" y1="88" x2="570" y2="88" />
      <!-- Crow's foot into APPOINTMENTS -->
      <line class="erd-line" x1="502" y1="88" x2="485" y2="78" />
      <line class="erd-line" x1="502" y1="88" x2="485" y2="98" />
      <!-- One bar near DOCTORS -->
      <line class="erd-line" x1="558" y1="78" x2="558" y2="98" />
      <text class="erd-card" x="492" y="70">M</text>
      <text class="erd-card" x="554" y="70">1</text>

      <!-- DOCTORS -->
      <rect class="erd-box" x="570" y="18" width="175" height="150" rx="3" />
      <rect class="erd-hdr" x="570" y="18" width="175" height="30" rx="2" />
      <text class="erd-title" x="657.5" y="37" text-anchor="middle">DOCTORS</text>
      <text class="erd-col erd-pk" x="582" y="68">DoctorID [PK]</text>
      <text class="erd-col" x="582" y="92">DoctorName</text>
      <text class="erd-col" x="582" y="116">Specialty</text>
      <text class="erd-col" x="582" y="140">Phone</text>
    </svg>
  `;

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineCode(str) {
    const escaped = escapeHtml(str);
    return escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // ==================== STATE ====================
  const defaultState = {
    theme: "dark",
    activeTab: "test",
    // Test state
    testMode: "practice", // "practice" | "exam"
    testScope: "all",
    testTopic: "all",
    questionIds: window.MIXED_QUESTIONS.map((q) => q.id),
    currentIdx: 0,
    answers: {}, // { [id]: number | boolean | string }
    erdGrade: {}, // { [id]: "pass" | "fail" }
    erdRevealed: {}, // { [id]: boolean }
    flags: {}, // { [id]: boolean }
    examSubmitted: false,
    practiceFinished: false,
    reviewFilter: "all",
    elapsedSeconds: 0,
    // Guide state
    guideSearch: "",
    guideTopic: "all",
    guideFilter: "all",
    guideIdx: 0,
    guideLayout: "card", // "card" | "list"
    guideMastered: {} // { [id]: boolean }
  };

  let state = loadState();
  let timerInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return { ...structuredClone(defaultState), ...parsed };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // ==================== DOM REFS ====================
  const el = {
    tabTest: document.getElementById("tab-test"),
    tabGuide: document.getElementById("tab-guide"),
    viewTest: document.getElementById("view-test"),
    viewGuide: document.getElementById("view-guide"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),

    // Test controls
    testModeSelect: document.getElementById("test-mode-select"),
    testScopeSelect: document.getElementById("test-scope-select"),
    testTopicSelect: document.getElementById("test-topic-select"),
    shuffleBtn: document.getElementById("shuffle-btn"),
    resetTestBtn: document.getElementById("reset-test-btn"),
    submitExamBtn: document.getElementById("submit-exam-btn"),
    progressLabel: document.getElementById("progress-label"),
    scoreLiveLabel: document.getElementById("score-live-label"),
    progressFill: document.getElementById("progress-fill"),
    timerBadge: document.getElementById("timer-badge"),

    // Results
    resultsPanel: document.getElementById("results-panel"),
    resultsSummaryText: document.getElementById("results-summary-text"),
    resultsPct: document.getElementById("results-pct"),
    resultsBreakdown: document.getElementById("results-breakdown"),
    retakeWrongBtn: document.getElementById("retake-wrong-btn"),

    // Question card
    qNumberBadge: document.getElementById("q-number-badge"),
    qTypeBadge: document.getElementById("q-type-badge"),
    qSectionBadge: document.getElementById("q-section-badge"),
    flagBtn: document.getElementById("flag-btn"),
    qText: document.getElementById("q-text"),
    qErdContainer: document.getElementById("q-erd-container"),
    qOptions: document.getElementById("q-options"),
    qEssayArea: document.getElementById("q-essay-area"),
    qEssayInput: document.getElementById("q-essay-input"),
    revealErdBtn: document.getElementById("reveal-erd-btn"),
    erdSelfGrade: document.getElementById("erd-self-grade"),
    qFeedback: document.getElementById("q-feedback"),
    prevQBtn: document.getElementById("prev-q-btn"),
    nextQBtn: document.getElementById("next-q-btn"),
    navAnsweredCount: document.getElementById("nav-answered-count"),
    qNavGrid: document.getElementById("q-nav-grid"),

    // Guide controls
    guideSearch: document.getElementById("guide-search"),
    guideTopicSelect: document.getElementById("guide-topic-select"),
    guideFilterSelect: document.getElementById("guide-filter-select"),
    guideLayoutToggle: document.getElementById("guide-layout-toggle"),
    guideResetBtn: document.getElementById("guide-reset-btn"),
    guideProgressLabel: document.getElementById("guide-progress-label"),
    guideMasteredLabel: document.getElementById("guide-mastered-label"),
    guideProgressFill: document.getElementById("guide-progress-fill"),
    guideCardView: document.getElementById("guide-card-view"),
    guideListView: document.getElementById("guide-list-view"),
    gNumberBadge: document.getElementById("g-number-badge"),
    gSectionBadge: document.getElementById("g-section-badge"),
    gMasteredBadge: document.getElementById("g-mastered-badge"),
    gQuestion: document.getElementById("g-question"),
    gErdContainer: document.getElementById("g-erd-container"),
    gScratchpad: document.getElementById("g-scratchpad"),
    gRevealBtn: document.getElementById("g-reveal-btn"),
    gMasteryBtns: document.getElementById("g-mastery-btns"),
    gGotItBtn: document.getElementById("g-got-it-btn"),
    gReviewBtn: document.getElementById("g-review-btn"),
    gAnswerBox: document.getElementById("g-answer-box"),
    gPrevBtn: document.getElementById("g-prev-btn"),
    gRandomBtn: document.getElementById("g-random-btn"),
    gNextBtn: document.getElementById("g-next-btn")
  };

  // ==================== INITIALIZATION ====================
  function init() {
    applyTheme(state.theme);
    populateTopics();

    el.testModeSelect.value = state.testMode;
    el.testScopeSelect.value = state.testScope;
    el.testTopicSelect.value = state.testTopic;

    el.guideSearch.value = state.guideSearch;
    el.guideTopicSelect.value = state.guideTopic;
    el.guideFilterSelect.value = state.guideFilter;

    switchTab(state.activeTab, false);
    bindEvents();
    syncTimer();
    renderTest();
    renderGuide();
  }

  function populateTopics() {
    const testTopics = [...new Set(window.MIXED_QUESTIONS.map((q) => q.section))];
    testTopics.forEach((sec) => {
      const opt = document.createElement("option");
      opt.value = sec;
      opt.textContent = sec;
      el.testTopicSelect.appendChild(opt);
    });

    const guideTopics = [...new Set(window.ESSAY_GUIDE.map((q) => q.section))];
    guideTopics.forEach((sec) => {
      const opt = document.createElement("option");
      opt.value = sec;
      opt.textContent = sec;
      el.guideTopicSelect.appendChild(opt);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    el.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function switchTab(tab, save = true) {
    state.activeTab = tab;
    const isTest = tab === "test";
    el.tabTest.classList.toggle("active", isTest);
    el.tabGuide.classList.toggle("active", !isTest);
    el.tabTest.setAttribute("aria-selected", String(isTest));
    el.tabGuide.setAttribute("aria-selected", String(!isTest));
    el.viewTest.classList.toggle("hidden", !isTest);
    el.viewGuide.classList.toggle("hidden", isTest);
    if (save) saveState();
  }

  // ==================== TEST LOGIC ====================
  function getQuestionById(id) {
    return window.MIXED_QUESTIONS.find((q) => q.id === id);
  }

  function buildQuestionList(shuffle = false) {
    let pool = window.MIXED_QUESTIONS.slice();
    if (state.testScope === "mcq") pool = pool.filter((q) => q.type === "mcq");
    else if (state.testScope === "tf") pool = pool.filter((q) => q.type === "tf");
    else if (state.testScope === "erd") pool = pool.filter((q) => q.type === "erd");

    if (state.testTopic !== "all") {
      pool = pool.filter((q) => q.section === state.testTopic);
    }

    if (state.testScope === "quick20") {
      pool = shuffleArray(pool).slice(0, Math.min(20, pool.length));
    } else if (shuffle) {
      pool = shuffleArray(pool);
    }

    state.questionIds = pool.map((q) => q.id);
    state.currentIdx = 0;
  }

  function isResultsVisible() {
    return (
      (state.testMode === "exam" && state.examSubmitted) ||
      (state.testMode === "practice" && state.practiceFinished)
    );
  }

  function getActiveQuestionIds() {
    if (!isResultsVisible() || state.reviewFilter === "all") {
      return state.questionIds;
    }
    return state.questionIds.filter((id) => {
      const q = getQuestionById(id);
      if (state.reviewFilter === "flagged") return Boolean(state.flags[id]);
      if (state.reviewFilter === "wrong") return isQuestionCorrect(q) === false;
      return true;
    });
  }

  function isQuestionAnswered(q) {
    if (q.type === "erd") {
      return Boolean(state.erdGrade[q.id]) || Boolean((state.answers[q.id] || "").trim());
    }
    return state.answers[q.id] !== undefined;
  }

  function isQuestionCorrect(q) {
    if (q.type === "erd") {
      if (state.erdGrade[q.id] === "pass") return true;
      if (state.erdGrade[q.id] === "fail") return false;
      return null;
    }
    const ans = state.answers[q.id];
    if (ans === undefined) return null;
    return ans === q.answer;
  }

  function syncTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    const showTimer = state.testMode === "exam";
    el.timerBadge.classList.toggle("hidden", !showTimer);
    el.timerBadge.textContent = `⏱ ${formatTime(state.elapsedSeconds)}`;

    if (showTimer && !state.examSubmitted) {
      timerInterval = setInterval(() => {
        if (state.activeTab === "test" && state.testMode === "exam" && !state.examSubmitted) {
          state.elapsedSeconds += 1;
          el.timerBadge.textContent = `⏱ ${formatTime(state.elapsedSeconds)}`;
          if (state.elapsedSeconds % 5 === 0) saveState();
        }
      }, 1000);
    }
  }

  function renderTest() {
    const activeIds = getActiveQuestionIds();
    const total = activeIds.length;

    // Submit Exam button visibility
    el.submitExamBtn.classList.toggle(
      "hidden",
      !(state.testMode === "exam" && !state.examSubmitted && state.questionIds.length > 0)
    );

    if (total === 0) {
      el.progressLabel.textContent = "0 questions match this filter";
      el.progressFill.style.width = "0%";
      el.qText.textContent = "No questions match the current filter. Try resetting or changing the filter.";
      el.qOptions.innerHTML = "";
      el.qErdContainer.classList.add("hidden");
      el.qEssayArea.classList.add("hidden");
      el.qFeedback.classList.add("hidden");
      el.qNavGrid.innerHTML = "";
      return;
    }

    if (state.currentIdx >= total) state.currentIdx = 0;
    if (state.currentIdx < 0) state.currentIdx = 0;

    const currentId = activeIds[state.currentIdx];
    const q = getQuestionById(currentId);
    const showFeedbackNow =
      (state.testMode === "practice" && (q.type === "erd" ? state.erdRevealed[q.id] : state.answers[q.id] !== undefined)) ||
      (state.testMode === "exam" && state.examSubmitted);

    // Progress & Live Score
    el.progressLabel.textContent = `Question ${state.currentIdx + 1} of ${total}`;
    el.progressFill.style.width = `${Math.round(((state.currentIdx + 1) / total) * 100)}%`;

    const allQuestions = state.questionIds.map(getQuestionById);
    const answeredCount = allQuestions.filter(isQuestionAnswered).length;
    const graded = allQuestions.filter((item) => isQuestionCorrect(item) !== null);
    const correctCount = graded.filter((item) => isQuestionCorrect(item) === true).length;

    el.navAnsweredCount.textContent = `${answeredCount} / ${state.questionIds.length}`;
    if (state.testMode === "exam" && !state.examSubmitted) {
      el.scoreLiveLabel.textContent = `Answered: ${answeredCount} / ${state.questionIds.length}`;
    } else {
      el.scoreLiveLabel.textContent = `Score: ${correctCount} / ${graded.length}`;
    }

    // Card header
    el.qNumberBadge.textContent = `Q${q.id}`;
    el.qTypeBadge.textContent =
      q.type === "mcq" ? "Multiple Choice" : q.type === "tf" ? "True / False" : "ERD Diagram Essay";
    el.qSectionBadge.textContent = q.section;

    const isFlagged = Boolean(state.flags[q.id]);
    el.flagBtn.classList.toggle("flagged", isFlagged);
    el.flagBtn.textContent = isFlagged ? "⚑ Flagged" : "⚑ Flag";

    // Question body
    el.qText.innerHTML = formatInlineCode(q.question);

    // ERD Diagram
    if (q.type === "erd") {
      el.qErdContainer.innerHTML = ERD_SVG;
      el.qErdContainer.classList.remove("hidden");
    } else {
      el.qErdContainer.classList.add("hidden");
    }

    // Options vs Essay
    el.qOptions.innerHTML = "";
    el.qOptions.classList.toggle("tf-grid", q.type === "tf");

    if (q.type === "mcq") {
      el.qEssayArea.classList.add("hidden");
      const letters = ["A", "B", "C", "D"];
      const userAns = state.answers[q.id];

      q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span class="option-key">${letters[idx]}</span><span>${formatInlineCode(optText)}</span>`;

        if (userAns === idx) btn.classList.add("selected");
        if (showFeedbackNow) {
          if (idx === q.answer) btn.classList.add("correct");
          else if (userAns === idx && userAns !== q.answer) btn.classList.add("wrong");
          btn.disabled = true;
        }

        btn.addEventListener("click", () => selectMcqOption(q.id, idx));
        el.qOptions.appendChild(btn);
      });
    } else if (q.type === "tf") {
      el.qEssayArea.classList.add("hidden");
      const userAns = state.answers[q.id];
      const choices = [
        { label: "True", val: true, key: "T" },
        { label: "False", val: false, key: "F" }
      ];

      choices.forEach((c) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span class="option-key">${c.key}</span><span>${c.label}</span>`;

        if (userAns === c.val) btn.classList.add("selected");
        if (showFeedbackNow) {
          if (c.val === q.answer) btn.classList.add("correct");
          else if (userAns === c.val && userAns !== q.answer) btn.classList.add("wrong");
          btn.disabled = true;
        }

        btn.addEventListener("click", () => selectTfOption(q.id, c.val));
        el.qOptions.appendChild(btn);
      });
    } else if (q.type === "erd") {
      el.qEssayArea.classList.remove("hidden");
      el.qEssayInput.value = state.answers[q.id] || "";
      const isExamPending = state.testMode === "exam" && !state.examSubmitted;
      const revealed =
        (state.testMode === "practice" && Boolean(state.erdRevealed[q.id])) ||
        (state.testMode === "exam" && state.examSubmitted);

      el.revealErdBtn.classList.toggle("hidden", isExamPending || revealed);
      el.erdSelfGrade.classList.toggle("hidden", !revealed);

      const currentGrade = state.erdGrade[q.id];
      el.erdSelfGrade.querySelectorAll("[data-erd-grade]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.erdGrade === currentGrade);
      });
    }

    // Feedback box
    if (showFeedbackNow) {
      el.qFeedback.classList.remove("hidden", "correct", "wrong", "info");
      if (q.type === "erd") {
        el.qFeedback.classList.add("info");
        const rulesHtml = q.rules.map((r) => `<li>${formatInlineCode(r)}</li>`).join("");
        el.qFeedback.innerHTML = `
          <strong>Model Answer:</strong>
          <p style="margin:6px 0 8px">${formatInlineCode(q.modelAnswer)}</p>
          <strong>Quick Reading Rules:</strong>
          <ul>${rulesHtml}</ul>
        `;
      } else {
        const correct = isQuestionCorrect(q);
        el.qFeedback.classList.add(correct ? "correct" : "wrong");
        const answerText =
          q.type === "mcq"
            ? `${["A", "B", "C", "D"][q.answer]}) ${formatInlineCode(q.options[q.answer])}`
            : q.answer
            ? "True"
            : "False";
        const explHtml = q.explanation ? `<p style="margin:6px 0 0">${formatInlineCode(q.explanation)}</p>` : "";
        el.qFeedback.innerHTML = `
          <strong>${correct ? "✓ Correct!" : "✕ Incorrect."}</strong>
          <span> Correct Answer: ${answerText}</span>
          ${explHtml}
        `;
      }
    } else {
      el.qFeedback.classList.add("hidden");
    }

    // Prev / Next buttons
    el.prevQBtn.disabled = state.currentIdx === 0;
    const isLastQuestion = state.currentIdx >= total - 1;
    el.nextQBtn.disabled = false;
    if (isLastQuestion) {
      el.nextQBtn.textContent = isResultsVisible() ? "↑ View Results" : "✓ Finish & View Results";
    } else {
      el.nextQBtn.textContent = "Next →";
    }

    // Results panel
    if (isResultsVisible()) {
      renderResultsPanel();
    } else {
      el.resultsPanel.classList.add("hidden");
    }

    // Navigator grid
    renderNavigator(activeIds, currentId);
  }

  function renderNavigator(activeIds, currentId) {
    el.qNavGrid.innerHTML = "";
    activeIds.forEach((id, idx) => {
      const q = getQuestionById(id);
      const pill = document.createElement("button");
      pill.className = "nav-pill";
      pill.textContent = id;

      if (id === currentId) pill.classList.add("current");
      if (state.flags[id]) pill.classList.add("flagged");

      const showGraded =
        (state.testMode === "practice" && isQuestionCorrect(q) !== null) ||
        (state.testMode === "exam" && state.examSubmitted);

      if (showGraded) {
        const res = isQuestionCorrect(q);
        if (res === true) pill.classList.add("correct");
        else if (res === false) pill.classList.add("wrong");
      } else if (isQuestionAnswered(q)) {
        pill.classList.add("answered");
      }

      pill.addEventListener("click", () => {
        state.currentIdx = idx;
        saveState();
        renderTest();
      });
      el.qNavGrid.appendChild(pill);
    });
  }

  function renderResultsPanel() {
    el.resultsPanel.classList.remove("hidden");
    const qs = state.questionIds.map(getQuestionById);
    const mcqs = qs.filter((q) => q.type === "mcq");
    const tfs = qs.filter((q) => q.type === "tf");
    const erds = qs.filter((q) => q.type === "erd");

    const mcqOk = mcqs.filter((q) => isQuestionCorrect(q) === true).length;
    const tfOk = tfs.filter((q) => isQuestionCorrect(q) === true).length;
    const erdOk = erds.filter((q) => isQuestionCorrect(q) === true).length;

    const totalAuto = mcqs.length + tfs.length + (erds.length && state.erdGrade[erds[0].id] ? 1 : 0);
    const totalOk = mcqOk + tfOk + erdOk;
    const pct = totalAuto > 0 ? Math.round((totalOk / totalAuto) * 100) : 0;
    const wrongCount = qs.filter((q) => isQuestionCorrect(q) === false).length;

    const titleEl = el.resultsPanel.querySelector("h2");
    if (titleEl) {
      titleEl.textContent = state.testMode === "exam" ? "Overall Exam Results" : "Overall Practice Results";
    }

    el.resultsPct.textContent = `${pct}%`;
    el.resultsSummaryText.textContent =
      state.testMode === "exam"
        ? `You scored ${totalOk} out of ${totalAuto} graded questions in ${formatTime(state.elapsedSeconds)}.`
        : `You scored ${totalOk} out of ${totalAuto} graded questions.`;

    el.retakeWrongBtn.disabled = wrongCount === 0;

    const parts = [];
    if (mcqs.length) parts.push(`<div class="breakdown-item"><span class="muted">Part 1: MCQ</span><strong>${mcqOk} / ${mcqs.length}</strong></div>`);
    if (tfs.length) parts.push(`<div class="breakdown-item"><span class="muted">Part 2: True/False</span><strong>${tfOk} / ${tfs.length}</strong></div>`);
    if (erds.length) {
      const erdLabel = state.erdGrade[erds[0].id] === "pass" ? "Got It" : state.erdGrade[erds[0].id] === "fail" ? "Needs Review" : "Self-check below";
      parts.push(`<div class="breakdown-item"><span class="muted">Part 3: ERD Essay</span><strong>${erdLabel}</strong></div>`);
    }
    el.resultsBreakdown.innerHTML = parts.join("");

    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.reviewFilter === state.reviewFilter);
    });
  }

  function selectMcqOption(id, idx) {
    if (state.testMode === "exam" && state.examSubmitted) return;
    if (state.testMode === "practice" && state.answers[id] !== undefined) return;
    state.answers[id] = idx;
    saveState();
    renderTest();
  }

  function selectTfOption(id, val) {
    if (state.testMode === "exam" && state.examSubmitted) return;
    if (state.testMode === "practice" && state.answers[id] !== undefined) return;
    state.answers[id] = val;
    saveState();
    renderTest();
  }

  // ==================== STUDY GUIDE LOGIC ====================
  function getFilteredGuideItems() {
    const qLower = state.guideSearch.trim().toLowerCase();
    return window.ESSAY_GUIDE.filter((item) => {
      if (state.guideTopic !== "all" && item.section !== state.guideTopic) return false;
      const isMastered = Boolean(state.guideMastered[item.id]);
      if (state.guideFilter === "mastered" && !isMastered) return false;
      if (state.guideFilter === "unseen" && isMastered) return false;
      if (qLower) {
        const hay = `${item.id} ${item.section} ${item.question} ${item.answer}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }

  function renderGuide() {
    const items = getFilteredGuideItems();
    const masteredTotal = window.ESSAY_GUIDE.filter((i) => state.guideMastered[i.id]).length;

    el.guideMasteredLabel.textContent = `Mastered: ${masteredTotal} / ${window.ESSAY_GUIDE.length}`;
    el.guideProgressFill.style.width = `${Math.round((masteredTotal / window.ESSAY_GUIDE.length) * 100)}%`;

    el.guideLayoutToggle.textContent = state.guideLayout === "card" ? "☰ List View" : "🗂 Card View";
    el.guideCardView.classList.toggle("hidden", state.guideLayout !== "card");
    el.guideListView.classList.toggle("hidden", state.guideLayout !== "list");

    if (items.length === 0) {
      el.guideProgressLabel.textContent = "0 matching cards";
      if (state.guideLayout === "card") {
        el.gQuestion.textContent = "No study guide questions match your search/filter.";
        el.gErdContainer.classList.add("hidden");
        el.gAnswerBox.classList.add("hidden");
        el.gMasteryBtns.classList.add("hidden");
      } else {
        el.guideListView.innerHTML = `<div class="card guide-list-item">No study guide questions match your search/filter.</div>`;
      }
      return;
    }

    if (state.guideIdx >= items.length) state.guideIdx = 0;
    if (state.guideIdx < 0) state.guideIdx = 0;

    if (state.guideLayout === "card") {
      const item = items[state.guideIdx];
      el.guideProgressLabel.textContent = `Card ${state.guideIdx + 1} of ${items.length}`;
      el.gNumberBadge.textContent = `Q${item.id}`;
      el.gSectionBadge.textContent = item.section;
      el.gMasteredBadge.classList.toggle("hidden", !state.guideMastered[item.id]);
      el.gQuestion.innerHTML = formatInlineCode(item.question);
      el.gScratchpad.value = "";

      if (item.hasErd) {
        el.gErdContainer.innerHTML = ERD_SVG;
        el.gErdContainer.classList.remove("hidden");
      } else {
        el.gErdContainer.classList.add("hidden");
      }

      el.gAnswerBox.classList.add("hidden");
      el.gMasteryBtns.classList.add("hidden");
      el.gAnswerBox.innerHTML = `<strong>Model Answer:</strong><p style="margin:6px 0 0">${formatInlineCode(item.answer)}</p>`;

      el.gPrevBtn.disabled = state.guideIdx === 0;
      el.gNextBtn.disabled = state.guideIdx >= items.length - 1;
    } else {
      el.guideProgressLabel.textContent = `Showing ${items.length} of ${window.ESSAY_GUIDE.length} questions`;
      el.guideListView.innerHTML = items
        .map(
          (item) => `
          <article class="card guide-list-item">
            <div class="q-badges">
              <span class="badge badge-primary">Q${item.id}</span>
              <span class="badge badge-outline">${escapeHtml(item.section)}</span>
              ${state.guideMastered[item.id] ? '<span class="badge badge-success">✓ Mastered</span>' : ""}
            </div>
            <h3>${formatInlineCode(item.question)}</h3>
            ${item.hasErd ? `<div class="erd-container">${ERD_SVG}</div>` : ""}
            <div class="guide-list-answer">${formatInlineCode(item.answer)}</div>
          </article>
        `
        )
        .join("");
    }
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    el.tabTest.addEventListener("click", () => switchTab("test"));
    el.tabGuide.addEventListener("click", () => switchTab("guide"));

    el.themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme(state.theme);
      saveState();
    });

    el.testModeSelect.addEventListener("change", () => {
      state.testMode = el.testModeSelect.value;
      state.examSubmitted = false;
      state.practiceFinished = false;
      state.reviewFilter = "all";
      saveState();
      syncTimer();
      renderTest();
    });

    el.testScopeSelect.addEventListener("change", () => {
      state.testScope = el.testScopeSelect.value;
      state.examSubmitted = false;
      state.practiceFinished = false;
      state.reviewFilter = "all";
      buildQuestionList(false);
      saveState();
      renderTest();
    });

    el.testTopicSelect.addEventListener("change", () => {
      state.testTopic = el.testTopicSelect.value;
      state.examSubmitted = false;
      state.practiceFinished = false;
      state.reviewFilter = "all";
      buildQuestionList(false);
      saveState();
      renderTest();
    });

    el.shuffleBtn.addEventListener("click", () => {
      state.questionIds = shuffleArray(state.questionIds);
      state.currentIdx = 0;
      saveState();
      renderTest();
    });

    el.resetTestBtn.addEventListener("click", () => {
      state.answers = {};
      state.erdGrade = {};
      state.erdRevealed = {};
      state.flags = {};
      state.examSubmitted = false;
      state.practiceFinished = false;
      state.reviewFilter = "all";
      state.elapsedSeconds = 0;
      buildQuestionList(false);
      saveState();
      syncTimer();
      renderTest();
    });

    el.submitExamBtn.addEventListener("click", () => {
      state.examSubmitted = true;
      state.reviewFilter = "all";
      state.currentIdx = 0;
      saveState();
      syncTimer();
      renderTest();
    });

    el.flagBtn.addEventListener("click", () => {
      const activeIds = getActiveQuestionIds();
      const id = activeIds[state.currentIdx];
      if (!id) return;
      state.flags[id] = !state.flags[id];
      saveState();
      renderTest();
    });

    el.qEssayInput.addEventListener("input", () => {
      const activeIds = getActiveQuestionIds();
      const id = activeIds[state.currentIdx];
      if (!id) return;
      state.answers[id] = el.qEssayInput.value;
      saveState();
    });

    el.revealErdBtn.addEventListener("click", () => {
      const activeIds = getActiveQuestionIds();
      const id = activeIds[state.currentIdx];
      if (!id) return;
      state.erdRevealed[id] = true;
      saveState();
      renderTest();
    });

    document.querySelectorAll("[data-erd-grade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const activeIds = getActiveQuestionIds();
        const id = activeIds[state.currentIdx];
        if (!id) return;
        state.erdGrade[id] = btn.dataset.erdGrade;
        saveState();
        renderTest();
      });
    });

    el.prevQBtn.addEventListener("click", () => {
      if (state.currentIdx > 0) {
        state.currentIdx -= 1;
        saveState();
        renderTest();
      }
    });

    el.nextQBtn.addEventListener("click", () => {
      const total = getActiveQuestionIds().length;
      if (state.currentIdx < total - 1) {
        state.currentIdx += 1;
        saveState();
        renderTest();
      } else if (!isResultsVisible()) {
        if (state.testMode === "exam") {
          state.examSubmitted = true;
          syncTimer();
        } else {
          state.practiceFinished = true;
        }
        state.reviewFilter = "all";
        saveState();
        renderTest();
        el.resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        el.resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.reviewFilter;
        state.currentIdx = 0;
        saveState();
        renderTest();
      });
    });

    el.retakeWrongBtn.addEventListener("click", () => {
      const wrongIds = state.questionIds.filter((id) => isQuestionCorrect(getQuestionById(id)) === false);
      if (wrongIds.length === 0) return;
      wrongIds.forEach((id) => {
        delete state.answers[id];
        delete state.erdGrade[id];
        delete state.erdRevealed[id];
      });
      state.questionIds = wrongIds;
      state.currentIdx = 0;
      state.examSubmitted = false;
      state.practiceFinished = false;
      state.reviewFilter = "all";
      saveState();
      syncTimer();
      renderTest();
    });

    // Guide events
    el.guideSearch.addEventListener("input", () => {
      state.guideSearch = el.guideSearch.value;
      state.guideIdx = 0;
      saveState();
      renderGuide();
    });

    el.guideTopicSelect.addEventListener("change", () => {
      state.guideTopic = el.guideTopicSelect.value;
      state.guideIdx = 0;
      saveState();
      renderGuide();
    });

    el.guideFilterSelect.addEventListener("change", () => {
      state.guideFilter = el.guideFilterSelect.value;
      state.guideIdx = 0;
      saveState();
      renderGuide();
    });

    el.guideLayoutToggle.addEventListener("click", () => {
      state.guideLayout = state.guideLayout === "card" ? "list" : "card";
      saveState();
      renderGuide();
    });

    el.guideResetBtn.addEventListener("click", () => {
      state.guideMastered = {};
      saveState();
      renderGuide();
    });

    el.gRevealBtn.addEventListener("click", () => {
      el.gAnswerBox.classList.remove("hidden");
      el.gMasteryBtns.classList.remove("hidden");
    });

    el.gGotItBtn.addEventListener("click", () => {
      const items = getFilteredGuideItems();
      const item = items[state.guideIdx];
      if (!item) return;
      state.guideMastered[item.id] = true;
      if (state.guideIdx < items.length - 1) state.guideIdx += 1;
      saveState();
      renderGuide();
    });

    el.gReviewBtn.addEventListener("click", () => {
      const items = getFilteredGuideItems();
      const item = items[state.guideIdx];
      if (!item) return;
      delete state.guideMastered[item.id];
      if (state.guideIdx < items.length - 1) state.guideIdx += 1;
      saveState();
      renderGuide();
    });

    el.gPrevBtn.addEventListener("click", () => {
      if (state.guideIdx > 0) {
        state.guideIdx -= 1;
        saveState();
        renderGuide();
      }
    });

    el.gNextBtn.addEventListener("click", () => {
      const items = getFilteredGuideItems();
      if (state.guideIdx < items.length - 1) {
        state.guideIdx += 1;
        saveState();
        renderGuide();
      }
    });

    el.gRandomBtn.addEventListener("click", () => {
      const items = getFilteredGuideItems();
      if (items.length <= 1) return;
      state.guideIdx = Math.floor(Math.random() * items.length);
      saveState();
      renderGuide();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") {
        return;
      }
      if (state.activeTab !== "test") return;

      const activeIds = getActiveQuestionIds();
      const q = getQuestionById(activeIds[state.currentIdx]);
      if (!q) return;

      const key = e.key.toLowerCase();
      if (key === "arrowleft") el.prevQBtn.click();
      else if (key === "arrowright") el.nextQBtn.click();
      else if (q.type === "mcq") {
        const map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
        if (map[key] !== undefined) selectMcqOption(q.id, map[key]);
      } else if (q.type === "tf") {
        if (key === "t") selectTfOption(q.id, true);
        else if (key === "f") selectTfOption(q.id, false);
      }
    });
  }

  init();
})();
