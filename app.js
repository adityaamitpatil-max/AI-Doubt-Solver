/**
 * Application Controller for AI Doubt Solver.
 * Manages UI state, route navigation, storage caching, and feedback loops.
 */

// STATE MANAGEMENT
let apiKey = localStorage.getItem("gemini_api_key") || window.DEFAULT_API_KEY || "";
let historyData = JSON.parse(localStorage.getItem("doubt_history")) || [];
let currentExplanation = null;
let currentQuiz = null;
let quizAnswers = [null, null, null, null, null];
let activeTopic = "";

// LOADING QUOTES CYCLER
const TUTOR_QUOTES = [
  "Consulting study guides...",
  "Structuring a clean explanation...",
  "Creating real-world analogies...",
  "Drafting interactive practice questions...",
  "Simplifying terms for younger students...",
  "Double-checking math formulas...",
  "Designing conceptual quiz questions..."
];
let loaderInterval = null;

// DOM ELEMENTS
const DOM = {
  // Screens
  screenHome: document.getElementById("screen-home"),
  screenAnswer: document.getElementById("screen-answer"),
  screenQuiz: document.getElementById("screen-quiz"),

  // Inputs
  doubtInput: document.getElementById("doubt-input"),
  apiKeyInput: document.getElementById("api-key-input"),

  // Buttons
  actionExplainBtn: document.getElementById("action-explain-btn"),
  actionQuizBtn: document.getElementById("action-quiz-btn"),
  backToHomeBtn: document.getElementById("back-to-home-btn"),
  backHomeBottomBtn: document.getElementById("back-home-bottom-btn"),
  genQuizFromAnswerBtn: document.getElementById("generate-quiz-from-answer-btn"),
  quizBackBtn: document.getElementById("quiz-back-btn"),
  logoBtn: document.getElementById("logo-btn"),

  // Toggle & Header details
  eliToggle: document.getElementById("eli10-toggle"),
  answerConceptTitle: document.getElementById("answer-concept-title"),
  answerSubjectBadge: document.getElementById("answer-subject-badge"),

  // Card Text Containers
  explanationText: document.getElementById("explanation-text"),
  exampleText: document.getElementById("example-text"),
  practiceQuestionText: document.getElementById("practice-question-text"),
  practiceOptions: document.getElementById("practice-options"),
  practiceExplanation: document.getElementById("practice-explanation"),
  keyPointsList: document.getElementById("key-points-list"),

  // Quiz details
  quizTitle: document.getElementById("quiz-title"),
  quizSubjectBadge: document.getElementById("quiz-subject-badge"),
  quizProgressText: document.getElementById("quiz-progress-text"),
  quizProgressBar: document.getElementById("quiz-progress-bar"),
  quizDeck: document.getElementById("quiz-deck"),
  quizFeedbackCard: document.getElementById("quiz-feedback-card"),
  feedbackScoreNum: document.getElementById("feedback-score-num"),
  feedbackStatusTitle: document.getElementById("feedback-status-title"),
  feedbackDescriptionText: document.getElementById("feedback-description-text"),
  feedbackHomeBtn: document.getElementById("feedback-home-btn"),
  feedbackRetryBtn: document.getElementById("feedback-retry-btn"),

  // History Drawer
  historyToggle: document.getElementById("history-toggle"),
  historyOverlay: document.getElementById("history-overlay"),
  historyDrawer: document.getElementById("history-drawer"),
  drawerClose: document.getElementById("drawer-close"),
  historyItemsContainer: document.getElementById("history-items-container"),
  clearHistoryBtn: document.getElementById("clear-history-btn"),

  // Settings Modal
  settingsToggle: document.getElementById("settings-toggle"),
  settingsModal: document.getElementById("settings-modal"),
  settingsClose: document.getElementById("settings-close"),
  settingsCancelBtn: document.getElementById("settings-cancel-btn"),
  settingsSaveBtn: document.getElementById("settings-save-btn"),

  // Loader
  loaderOverlay: document.getElementById("loader-overlay"),
  loaderMessageSubtitle: document.getElementById("loader-message-subtitle")
};

// INITIALIZE APP
function init() {
  // Initialize Theme
  const darkIcon = document.getElementById("theme-icon-dark");
  const lightIcon = document.getElementById("theme-icon-light");
  const savedTheme = localStorage.getItem("app_theme") || "light";
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    if (darkIcon && lightIcon) {
      darkIcon.style.display = "none";
      lightIcon.style.display = "block";
    }
  }

  // Pre-load API Key into settings input field
  DOM.apiKeyInput.value = apiKey;
  
  // Set up Event Listeners
  setupEventListeners();
  
  // Render History Drawer items
  renderHistory();
}

// ROUTING / SCREEN MANAGEMENT
function showScreen(screenId) {
  // Hide all screens
  [DOM.screenHome, DOM.screenAnswer, DOM.screenQuiz].forEach(screen => {
    screen.classList.remove("active");
  });
  
  // Show target screen
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// LOADER UTILITIES
function showLoader(title = "Thinking...") {
  document.getElementById("loader-message-title").innerText = title;
  DOM.loaderOverlay.classList.add("active");
  
  let i = 0;
  DOM.loaderMessageSubtitle.innerText = TUTOR_QUOTES[0];
  loaderInterval = setInterval(() => {
    i = (i + 1) % TUTOR_QUOTES.length;
    DOM.loaderMessageSubtitle.innerText = TUTOR_QUOTES[i];
  }, 1800);
}

function hideLoader() {
  DOM.loaderOverlay.classList.remove("active");
  if (loaderInterval) {
    clearInterval(loaderInterval);
  }
}

// SMART MATCHING QUERY TO LOCAL MOCK DATABASE
function findMockMatch(query) {
  const cleanQuery = query.toLowerCase().trim();
  
  // Look for keywords in the queries
  if (cleanQuery.includes("quadratic")) {
    return mockData["quadratic equation"];
  }
  if (cleanQuery.includes("photosynthesis") || cleanQuery.includes("chloroplast") || cleanQuery.includes("chlorophyll")) {
    return mockData["photosynthesis"];
  }
  if (cleanQuery.includes("newton") || cleanQuery.includes("laws of motion") || cleanQuery.includes("inertia") || cleanQuery.includes("action and reaction")) {
    return mockData["newton's laws of motion"];
  }
  if (cleanQuery.includes("water cycle") || cleanQuery.includes("evaporation") || cleanQuery.includes("condensation") || cleanQuery.includes("precipitation") || cleanQuery.includes("transpiration")) {
    return mockData["water cycle"];
  }
  if (cleanQuery.includes("pythagorean") || cleanQuery.includes("pythagoras") || cleanQuery.includes("hypotenuse")) {
    return mockData["pythagorean theorem"];
  }
  if (cleanQuery.includes("linear") || (cleanQuery.includes("equation") && !cleanQuery.includes("quadratic"))) {
    return mockData["linear equation"];
  }
  
  return null;
}

// SAVE TO HISTORY
function saveToHistory(query, type, data) {
  const cleanQuery = query.trim();
  // Avoid duplicate entries of the same concept in history
  const duplicateIndex = historyData.findIndex(item => item.query.toLowerCase() === cleanQuery.toLowerCase());
  if (duplicateIndex !== -1) {
    historyData.splice(duplicateIndex, 1);
  }
  
  const historyItem = {
    query: cleanQuery,
    type: type, // 'explain' or 'quiz'
    subject: data.subject || "General",
    title: data.title || cleanQuery,
    data: data,
    timestamp: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  };
  
  historyData.unshift(historyItem);
  
  // Keep only the last 20 queries to prevent storage bloat
  if (historyData.length > 20) {
    historyData.pop();
  }
  
  localStorage.setItem("doubt_history", JSON.stringify(historyData));
  renderHistory();
}

// EVENT LISTENERS REGISTER
function setupEventListeners() {
  // Theme Toggle Actions
  const themeToggleBtn = document.getElementById("theme-toggle");
  const darkIcon = document.getElementById("theme-icon-dark");
  const lightIcon = document.getElementById("theme-icon-light");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      if (document.body.classList.contains("dark-theme")) {
        document.body.classList.remove("dark-theme");
        localStorage.setItem("app_theme", "light");
        darkIcon.style.display = "block";
        lightIcon.style.display = "none";
      } else {
        document.body.classList.add("dark-theme");
        localStorage.setItem("app_theme", "dark");
        darkIcon.style.display = "none";
        lightIcon.style.display = "block";
      }
    });
  }

  // Navbar & Logo
  DOM.logoBtn.addEventListener("click", () => {
    DOM.doubtInput.value = "";
    showScreen("screen-home");
  });

  // Suggestion Chips
  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", (e) => {
      DOM.doubtInput.value = e.target.getAttribute("data-topic");
      // Auto-trigger explanation on chip tap
      handleExplainSubmit();
    });
  });

  // Home Screen Submission
  DOM.actionExplainBtn.addEventListener("click", handleExplainSubmit);
  DOM.actionQuizBtn.addEventListener("click", handleQuizSubmit);
  DOM.doubtInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleExplainSubmit();
    }
  });

  // ELI10 Toggle change listener
  DOM.eliToggle.addEventListener("change", () => {
    if (currentExplanation) {
      renderAnswerContent();
    }
  });

  // Back Button controls
  DOM.backToHomeBtn.addEventListener("click", () => showScreen("screen-home"));
  DOM.backHomeBottomBtn.addEventListener("click", () => showScreen("screen-home"));
  DOM.quizBackBtn.addEventListener("click", () => {
    if (currentExplanation) {
      showScreen("screen-answer");
    } else {
      showScreen("screen-home");
    }
  });

  // Quiz creation from Explanation Screen
  DOM.genQuizFromAnswerBtn.addEventListener("click", () => {
    if (currentExplanation) {
      loadQuizFromData(currentExplanation);
    }
  });

  // Modal Setting Actions
  DOM.settingsToggle.addEventListener("click", () => DOM.settingsModal.classList.add("active"));
  DOM.settingsClose.addEventListener("click", () => DOM.settingsModal.classList.remove("active"));
  DOM.settingsCancelBtn.addEventListener("click", () => DOM.settingsModal.classList.remove("active"));
  DOM.settingsSaveBtn.addEventListener("click", () => {
    apiKey = DOM.apiKeyInput.value.trim();
    localStorage.setItem("gemini_api_key", apiKey);
    DOM.settingsModal.classList.remove("active");
  });

  // History Drawer Actions
  DOM.historyToggle.addEventListener("click", () => {
    DOM.historyDrawer.classList.add("active");
    DOM.historyOverlay.style.display = "block";
  });
  const closeHistory = () => {
    DOM.historyDrawer.classList.remove("active");
    DOM.historyOverlay.style.display = "none";
  };
  DOM.drawerClose.addEventListener("click", closeHistory);
  DOM.historyOverlay.addEventListener("click", closeHistory);
  
  DOM.clearHistoryBtn.addEventListener("click", () => {
    historyData = [];
    localStorage.removeItem("doubt_history");
    renderHistory();
  });

  // Quiz Final Panel Feedback Button
  DOM.feedbackHomeBtn.addEventListener("click", () => {
    DOM.doubtInput.value = "";
    showScreen("screen-home");
  });
  DOM.feedbackRetryBtn.addEventListener("click", () => {
    if (currentQuiz) {
      startQuizDeck(currentQuiz);
    }
  });
}

// 1. PROCESS EXPLAIN ACTIONS
async function handleExplainSubmit() {
  const query = DOM.doubtInput.value.trim();
  if (!query) return;

  activeTopic = query;
  
  // Check if we have mock data
  const mockMatch = findMockMatch(query);
  if (mockMatch) {
    showLoader("Consulting study guides...");
    // Artificial timeout to allow smooth UI loaders to render
    setTimeout(() => {
      currentExplanation = mockMatch;
      // Reset ELI10 Toggle
      DOM.eliToggle.checked = false;
      renderAnswerContent();
      saveToHistory(query, "explain", mockMatch);
      hideLoader();
      showScreen("screen-answer");
    }, 700);
  } else {
    // Requires live API call
    if (!apiKey) {
      DOM.settingsModal.classList.add("active");
      alert("No pre-baked mock found for this topic. Please insert your Gemini API Key to resolve custom school doubts in real-time.");
      return;
    }
    
    showLoader("Tuning into Gemini API...");
    try {
      const response = await apiGenerateExplanation(query, apiKey);
      currentExplanation = response;
      DOM.eliToggle.checked = false;
      renderAnswerContent();
      saveToHistory(query, "explain", response);
      showScreen("screen-answer");
    } catch (err) {
      console.error(err);
      alert(`Oops, tutor ran into an error: ${err.message}`);
    } finally {
      hideLoader();
    }
  }
}

// 2. PROCESS QUIZ SUBMIT
async function handleQuizSubmit() {
  const query = DOM.doubtInput.value.trim();
  if (!query) return;

  activeTopic = query;
  
  // Check if we have mock data
  const mockMatch = findMockMatch(query);
  if (mockMatch) {
    showLoader("Preparing test cards...");
    setTimeout(() => {
      loadQuizFromData(mockMatch);
      saveToHistory(query, "quiz", mockMatch);
      hideLoader();
    }, 700);
  } else {
    // Live API call
    if (!apiKey) {
      DOM.settingsModal.classList.add("active");
      alert("Please add your Gemini API Key to generate dynamic quizzes on custom academic topics.");
      return;
    }
    
    showLoader("Generating 5-MCQ Quiz...");
    try {
      const questions = await apiGenerateQuiz(query, apiKey);
      const structuredMock = {
        title: query,
        subject: "Dynamic Quiz",
        quiz: questions
      };
      loadQuizFromData(structuredMock);
      saveToHistory(query, "quiz", structuredMock);
    } catch (err) {
      console.error(err);
      alert(`Oops, quiz generator ran into an error: ${err.message}`);
    } finally {
      hideLoader();
    }
  }
}

// LOAD QUIZ FROM STRUCTURED CONCEPT OBJECT
function loadQuizFromData(data) {
  currentQuiz = data.quiz;
  DOM.quizTitle.innerText = `Quiz: ${data.title}`;
  DOM.quizSubjectBadge.innerText = data.subject || "Tutor Quiz";
  startQuizDeck(data.quiz);
  showScreen("screen-quiz");
}

// RENDER EXPLANATION DETAILS
function renderAnswerContent() {
  const isEli10 = DOM.eliToggle.checked;
  
  DOM.answerConceptTitle.innerText = currentExplanation.title;
  DOM.answerSubjectBadge.innerText = currentExplanation.subject || "General";
  
  // Toggle standard vs age 10 text representations
  DOM.explanationText.innerText = isEli10 ? currentExplanation.simplifiedExplanation : currentExplanation.explanation;
  DOM.exampleText.innerText = isEli10 ? currentExplanation.simplifiedExample : currentExplanation.example;
  
  // Render Key Points
  DOM.keyPointsList.innerHTML = "";
  const points = isEli10 ? currentExplanation.simplifiedKeyPoints : currentExplanation.keyPoints;
  points.forEach(point => {
    const li = document.createElement("li");
    li.innerText = point;
    DOM.keyPointsList.appendChild(li);
  });
  
  // Render Practice Question
  const practice = currentExplanation.practiceQuestion;
  DOM.practiceQuestionText.innerText = practice.question;
  DOM.practiceExplanation.style.display = "none";
  DOM.practiceExplanation.innerText = `💡 Explanation: ${practice.explanation}`;
  DOM.practiceOptions.innerHTML = "";
  
  practice.options.forEach((option, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `<span class="option-badge">${String.fromCharCode(65 + idx)}</span> <span class="option-label"></span>`;
    btn.querySelector(".option-label").innerText = option;
    
    btn.addEventListener("click", () => {
      // Deactivate all option buttons in practice question
      const allOptionBtns = DOM.practiceOptions.querySelectorAll(".option-btn");
      allOptionBtns.forEach((oBtn, oIdx) => {
        oBtn.classList.add("disabled");
        if (oIdx === practice.correctAnswerIndex) {
          oBtn.classList.add("correct");
        }
      });
      
      // If clicked incorrect, style it red
      if (idx !== practice.correctAnswerIndex) {
        btn.classList.add("wrong");
      }
      
      // Show explain box
      DOM.practiceExplanation.style.display = "block";
    });
    
    DOM.practiceOptions.appendChild(btn);
  });
}

// RENDER AND EXECUTE 5-MCQ QUIZ DECK
function startQuizDeck(quizQuestions) {
  quizAnswers = [null, null, null, null, null];
  DOM.quizDeck.innerHTML = "";
  DOM.quizFeedbackCard.style.display = "none";
  
  // Build cards for all 5 questions
  quizQuestions.forEach((q, qIdx) => {
    const card = document.createElement("div");
    card.className = `card quiz-card ${qIdx === 0 ? 'active' : ''}`;
    card.id = `quiz-card-${qIdx}`;
    
    const qTitle = document.createElement("h3");
    qTitle.className = "card-title";
    qTitle.innerText = `Q${qIdx + 1}. ${q.question}`;
    card.appendChild(qTitle);
    
    const optionsGrid = document.createElement("div");
    optionsGrid.className = "options-grid";
    
    const expBox = document.createElement("div");
    expBox.className = "explanation-box";
    expBox.style.display = "none";
    expBox.innerText = `💡 Explanation: ${q.explanation}`;
    
    q.options.forEach((option, optIdx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML = `<span class="option-badge">${String.fromCharCode(65 + optIdx)}</span> <span class="option-label"></span>`;
      btn.querySelector(".option-label").innerText = option;
      
      btn.addEventListener("click", () => {
        if (quizAnswers[qIdx] !== null) return; // Already answered
        
        quizAnswers[qIdx] = optIdx;
        
        // Disable other options, style correct option green
        const btns = optionsGrid.querySelectorAll(".option-btn");
        btns.forEach((b, bIdx) => {
          b.classList.add("disabled");
          if (bIdx === q.correctAnswerIndex) {
            b.classList.add("correct");
          }
        });
        
        // If wrong, style selected option red
        if (optIdx !== q.correctAnswerIndex) {
          btn.classList.add("wrong");
        }
        
        // Show explanation box
        expBox.style.display = "block";
        
        // Delay navigation to the next card or final feedback
        setTimeout(() => {
          advanceQuiz(qIdx);
        }, 1800);
      });
      
      optionsGrid.appendChild(btn);
    });
    
    card.appendChild(optionsGrid);
    card.appendChild(expBox);
    DOM.quizDeck.appendChild(card);
  });
  
  updateQuizProgress(0);
}

// ADVANCE ACTIVE QUIZ QUESTION
function advanceQuiz(currentIndex) {
  const activeCard = document.getElementById(`quiz-card-${currentIndex}`);
  if (activeCard) {
    activeCard.classList.remove("active");
  }
  
  const nextIndex = currentIndex + 1;
  if (nextIndex < 5) {
    const nextCard = document.getElementById(`quiz-card-${nextIndex}`);
    if (nextCard) {
      nextCard.classList.add("active");
    }
    updateQuizProgress(nextIndex);
  } else {
    // Show Final Grade Page
    renderQuizFeedback();
  }
}

// UPDATE QUIZ PROGRESS BAR
function updateQuizProgress(index) {
  const percentage = ((index + 1) / 5) * 100;
  DOM.quizProgressBar.style.width = `${percentage}%`;
  DOM.quizProgressText.innerText = `Question ${index + 1} of 5`;
}

// GRADE & SHOW PERFORMANCE FEEDBACK CARD
function renderQuizFeedback() {
  DOM.quizProgressText.innerText = "Quiz Completed!";
  DOM.quizProgressBar.style.width = "100%";
  
  let score = 0;
  currentQuiz.forEach((q, qIdx) => {
    if (quizAnswers[qIdx] === q.correctAnswerIndex) {
      score++;
    }
  });
  
  DOM.feedbackScoreNum.innerText = score;
  
  const statusTitle = DOM.feedbackStatusTitle;
  const descriptionText = DOM.feedbackDescriptionText;
  
  statusTitle.className = "feedback-status";
  
  if (score >= 4) {
    statusTitle.innerText = "Good understanding!";
    statusTitle.classList.add("excellent");
    descriptionText.innerText = "You have shown excellent knowledge of this topic. You have grasped the concepts thoroughly and are ready for exams!";
  } else if (score >= 2) {
    statusTitle.innerText = "Decent start, but room to grow!";
    statusTitle.classList.add("average");
    descriptionText.innerText = "You understand the basics, but you may need to revise this topic to strengthen your grip on the key areas. Read the concept notes again!";
  } else {
    statusTitle.innerText = "You may need to revise this topic!";
    statusTitle.classList.add("poor");
    descriptionText.innerText = "This topic seems tricky for you. Let's go back to the concept explanation, review the core points, and try again. Don't give up!";
  }
  
  DOM.quizFeedbackCard.style.display = "flex";
  DOM.quizFeedbackCard.style.animation = "slideInUp 0.5s ease";
}

// RENDER DRAWER SAVED HISTORY ITEMS
function renderHistory() {
  DOM.historyItemsContainer.innerHTML = "";
  
  if (historyData.length === 0) {
    DOM.historyItemsContainer.innerHTML = `<div class="drawer-empty-state">No doubts searched yet. Start asking questions above!</div>`;
    return;
  }
  
  historyData.forEach(item => {
    const card = document.createElement("div");
    card.className = "history-item";
    
    card.innerHTML = `
      <div class="history-item-title">${item.title}</div>
      <div class="history-item-meta">
        <span class="history-item-subject">${item.subject}</span>
        <span>${item.timestamp}</span>
      </div>
    `;
    
    card.addEventListener("click", () => {
      // Close drawer
      DOM.historyDrawer.classList.remove("active");
      DOM.historyOverlay.style.display = "none";
      
      // Restore appropriate view
      activeTopic = item.query;
      DOM.doubtInput.value = item.query;
      
      if (item.type === "explain") {
        currentExplanation = item.data;
        DOM.eliToggle.checked = false;
        renderAnswerContent();
        showScreen("screen-answer");
      } else {
        loadQuizFromData(item.data);
      }
    });
    
    DOM.historyItemsContainer.appendChild(card);
  });
}

// RUN APPLICATION
window.addEventListener("DOMContentLoaded", init);
