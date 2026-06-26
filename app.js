// --- MAIN APPLICATION CONTROLLER ---

// Application State
let appState = {
  goals: [],
  activeCareers: [],
  studyLogs: [],
  quizAverage: 82,
  isLowInternet: false,
  aiMode: "demo",
  apiKey: ""
};

// Default setup values
const DEFAULT_GOALS = [
  { id: 1, text: "Read about Einstein's Spacetime Geodesics", completed: true },
  { id: 2, text: "Review Quantum quantization mathematical barriers", completed: true },
  { id: 3, text: "Study Casimir Effect & Vacuum Energy articles", completed: false },
  { id: 4, text: "Explore Aerospace Engineering pathways in Careers", completed: false }
];

const DEFAULT_STUDY_LOGS = [
  { date: "Mon", hours: 2.2 },
  { date: "Tue", hours: 1.5 },
  { date: "Wed", hours: 3.5 },
  { date: "Thu", hours: 0.8 },
  { date: "Fri", hours: 2.5 },
  { date: "Sat", hours: 1.2 },
  { date: "Sun", hours: 0.8 }
];

// Document Ready
document.addEventListener("DOMContentLoaded", () => {
  initAppState();
  setupNavigation();
  setupGoalTracker();
  setupLowInternetMode();
  setupSettingsPanel();
  setupCareersTab();
  setupQuizTab();
  setupChatInterface();
  
  // Render initial dashboard content
  renderDashboard();
});

// --- STATE MANAGEMENT ---
function initAppState() {
  try {
    // Load Goals
    const storedGoals = localStorage.getItem("vidya_goals");
    if (storedGoals) {
      appState.goals = JSON.parse(storedGoals);
    } else {
      appState.goals = [...DEFAULT_GOALS];
      localStorage.setItem("vidya_goals", JSON.stringify(appState.goals));
    }
    
    // Load study logs (for charts)
    const storedLogs = localStorage.getItem("vidya_study_logs_weekly");
    if (storedLogs) {
      appState.studyLogs = JSON.parse(storedLogs);
    } else {
      appState.studyLogs = [...DEFAULT_STUDY_LOGS];
      localStorage.setItem("vidya_study_logs_weekly", JSON.stringify(appState.studyLogs));
    }
    
    // Load Settings
    appState.isLowInternet = localStorage.getItem("vidya_low_internet") === "true";
    appState.aiMode = localStorage.getItem("vidya_ai_mode") || "demo";
    appState.apiKey = localStorage.getItem("vidya_api_key") || "";
    appState.quizAverage = parseInt(localStorage.getItem("vidya_quiz_avg") || "82");
    
  } catch (e) {
    console.error("LocalStorage load failed, falling back to memory states", e);
    appState.goals = [...DEFAULT_GOALS];
    appState.studyLogs = [...DEFAULT_STUDY_LOGS];
  }
}

function saveGoalsToStorage() {
  try {
    localStorage.setItem("vidya_goals", JSON.stringify(appState.goals));
  } catch (e) {}
}

// --- TABS & NAVIGATION ---
function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const tabContents = document.querySelectorAll(".tab-content");
  const pageTitle = document.getElementById("pageTitle");
  
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const tabId = item.getAttribute("data-tab");
      
      // Update sidebar highlight
      navItems.forEach(nav => nav.classList.remove("active"));
      item.classList.add("active");
      
      // Show matching section
      tabContents.forEach(content => {
        content.classList.remove("active");
        if (content.id === `tab${capitalizeFirst(tabId)}`) {
          content.classList.add("active");
        }
      });
      
      // Update Header title
      if (pageTitle) {
        pageTitle.innerText = item.innerText.replace(/[^\w\s&]/g, "").trim();
      }
      
      // Trigger tab-specific renders
      if (tabId === "dashboard") {
        renderDashboard();
      } else if (tabId === "careers") {
        renderCareersTab();
      } else if (tabId === "resources") {
        renderResourcesTab();
      } else if (tabId === "quiz") {
        initQuiz(() => {
          renderDashboard();
        });
      }
    });
  });
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// --- LOW-INTERNET MODE TRIGGER ---
function setupLowInternetMode() {
  const btnLowInternet = document.getElementById("btnLowInternet");
  const networkIcon = document.getElementById("networkIcon");
  const networkLabel = document.getElementById("networkLabel");
  const body = document.body;
  
  // Apply initial state
  applyLowInternetStyle(appState.isLowInternet);
  
  if (btnLowInternet) {
    btnLowInternet.addEventListener("click", () => {
      appState.isLowInternet = !appState.isLowInternet;
      localStorage.setItem("vidya_low_internet", appState.isLowInternet);
      
      applyLowInternetStyle(appState.isLowInternet);
      
      // Refresh active page elements if in Dashboard or Chat
      const activeTab = document.querySelector(".nav-item.active").getAttribute("data-tab");
      if (activeTab === "dashboard") {
        renderDashboard();
      } else if (activeTab === "chat") {
        updateChatStatusBadge();
      }
    });
  }
}

function applyLowInternetStyle(isLow) {
  const btnLowInternet = document.getElementById("btnLowInternet");
  const networkIcon = document.getElementById("networkIcon");
  const networkLabel = document.getElementById("networkLabel");
  const body = document.body;
  
  if (isLow) {
    body.classList.add("low-internet");
    if (btnLowInternet) btnLowInternet.classList.add("active");
    if (networkIcon) networkIcon.innerText = "🔌";
    if (networkLabel) networkLabel.innerText = "Low-Internet Mode";
  } else {
    body.classList.remove("low-internet");
    if (btnLowInternet) btnLowInternet.classList.remove("active");
    if (networkIcon) networkIcon.innerText = "⚡";
    if (networkLabel) networkLabel.innerText = "Standard Connection";
  }
}

// --- DASHBOARD RENDERER ---
function renderDashboard() {
  updateDashboardStats();
  renderWeeklyStudyChart();
  renderMasteryMatrix();
  renderGoalList();
  renderRemedialPathways();
}

// Update counts & progress totals
function updateDashboardStats() {
  // Goal Stats
  const totalGoals = appState.goals.length;
  const completedGoals = appState.goals.filter(g => g.completed).length;
  const goalVal = document.getElementById("statGoalsProgress");
  if (goalVal) goalVal.innerText = `${completedGoals} / ${totalGoals}`;
  
  // Time Stats
  const studyHoursTotal = appState.studyLogs.reduce((acc, curr) => acc + curr.hours, 0);
  const timeVal = document.getElementById("statStudyTime");
  if (timeVal) timeVal.innerText = `${studyHoursTotal.toFixed(1)} hrs`;
  
  // Quiz accuracy
  const scoreVal = document.getElementById("statQuizScore");
  const quizAvg = localStorage.getItem("vidya_quiz_avg") || "82";
  if (scoreVal) scoreVal.innerText = `${quizAvg}%`;
  
  // Weakness metrics count
  const weaknessVal = document.getElementById("statWeaknessCount");
  try {
    const plans = JSON.parse(localStorage.getItem("vidya_remedial_plans") || "[]");
    if (weaknessVal) {
      weaknessVal.innerText = plans.length === 0 ? "0 Topics" : `${plans.length} Topic${plans.length > 1 ? 's' : ''}`;
      weaknessVal.style.color = plans.length > 0 ? "var(--warning-color)" : "var(--success-color)";
    }
  } catch (e) {
    if (weaknessVal) weaknessVal.innerText = "0 Topics";
  }
}

// Render dynamic custom SVG Bar Chart (no external dependency)
function renderWeeklyStudyChart() {
  const container = document.getElementById("studyHoursChartContainer");
  if (!container) return;
  
  const isLow = appState.isLowInternet;
  const logs = appState.studyLogs;
  
  // Setup bounds
  const w = 480;
  const h = 180;
  const paddingLeft = 40;
  const paddingRight = 10;
  const paddingTop = 15;
  const paddingBottom = 25;
  const graphWidth = w - paddingLeft - paddingRight;
  const graphHeight = h - paddingTop - paddingBottom;
  
  // Math calculations
  const maxHours = 4.0;
  const barSpacing = graphWidth / logs.length;
  const barWidth = isLow ? barSpacing - 12 : barSpacing - 20;
  
  let gridLines = "";
  let bars = "";
  let labels = "";
  
  // Grid Lines
  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const yVal = maxHours * (i / gridSteps);
    const yPos = h - paddingBottom - (graphHeight * (i / gridSteps));
    const strokeColor = isLow ? "#000" : "rgba(255, 255, 255, 0.08)";
    const dash = isLow ? "3,3" : "2,2";
    
    gridLines += `
      <line x1="${paddingLeft}" y1="${yPos}" x2="${w - paddingRight}" y2="${yPos}" stroke="${strokeColor}" stroke-dasharray="${dash}" />
      <text x="${paddingLeft - 8}" y="${yPos + 4}" fill="${isLow ? '#000' : 'rgba(255,255,255,0.45)'}" font-size="10" text-anchor="end">${yVal.toFixed(1)}h</text>
    `;
  }
  
  // Bars & Labels
  logs.forEach((log, index) => {
    const xPos = paddingLeft + (index * barSpacing) + ((barSpacing - barWidth) / 2);
    const barHeight = (log.hours / maxHours) * graphHeight;
    const yPos = h - paddingBottom - barHeight;
    
    const fillGradient = isLow 
      ? "#000000" 
      : "url(#barGradient)";
      
    bars += `
      <rect x="${xPos}" y="${yPos}" width="${barWidth}" height="${barHeight}" fill="${fillGradient}" rx="${isLow ? 0 : 4}" ry="${isLow ? 0 : 4}" class="chart-bar">
        <title>${log.date}: ${log.hours} hrs</title>
      </rect>
    `;
    
    labels += `
      <text x="${xPos + barWidth/2}" y="${h - 8}" fill="${isLow ? '#000' : 'rgba(255,255,255,0.5)'}" font-size="10.5" font-weight="500" text-anchor="middle">${log.date}</text>
    `;
  });
  
  container.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" width="100%" height="100%">
      <defs>
        <linearGradient id="barGradient" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="var(--accent-purple)"/>
          <stop offset="100%" stop-color="var(--accent-cyan)"/>
        </linearGradient>
      </defs>
      ${gridLines}
      ${bars}
      ${labels}
    </svg>
  `;
}

// Render Subject Mastery progress rows
function renderMasteryMatrix() {
  const container = document.getElementById("subjectMasteryContainer");
  if (!container) return;
  
  // Core metrics
  const masteryData = [
    { title: "General Relativity Space Curves", score: 85 },
    { title: "Quantum Spacetime & Gravitons", score: 65 },
    { title: "Metamaterials Levitation Arrays", score: 70 },
    { title: "Alcubierre Coordinate Equations", score: 55 }
  ];
  
  // Modify score values slightly based on quiz averages
  const quizAvg = parseInt(localStorage.getItem("vidya_quiz_avg") || "82");
  if (quizAvg > 85) {
    masteryData[0].score = 95;
    masteryData[1].score = 80;
  } else if (quizAvg < 70) {
    masteryData[0].score = 70;
    masteryData[1].score = 45;
  }
  
  container.innerHTML = "";
  
  masteryData.forEach(item => {
    const row = document.createElement("div");
    row.className = "mastery-row";
    row.innerHTML = `
      <div class="mastery-info">
        <span class="mastery-name">${item.title}</span>
        <span class="mastery-score">${item.score}% Mastery</span>
      </div>
      <div class="mastery-progress-bg">
        <div class="mastery-progress-fill" style="width: ${item.score}%"></div>
      </div>
    `;
    container.appendChild(row);
  });
}

// --- GOAL SETTING ACTIONS ---
function setupGoalTracker() {
  const inputNewGoal = document.getElementById("inputNewGoal");
  const btnAddGoal = document.getElementById("btnAddGoal");
  
  if (btnAddGoal && inputNewGoal) {
    btnAddGoal.addEventListener("click", () => {
      const text = inputNewGoal.value.trim();
      if (!text) return;
      
      const newGoal = {
        id: Date.now(),
        text: text,
        completed: false
      };
      
      appState.goals.push(newGoal);
      saveGoalsToStorage();
      renderGoalList();
      updateDashboardStats();
      
      inputNewGoal.value = "";
    });
    
    // Add on enter key
    inputNewGoal.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        btnAddGoal.click();
      }
    });
  }
}

function renderGoalList() {
  const goalList = document.getElementById("goalList");
  if (!goalList) return;
  
  goalList.innerHTML = "";
  
  if (appState.goals.length === 0) {
    goalList.innerHTML = `<li class="goal-item"><span class="goal-text" style="color: var(--text-muted);">No goals active. Define a study goal above!</span></li>`;
    return;
  }
  
  appState.goals.forEach(goal => {
    const li = document.createElement("li");
    li.className = "goal-item";
    
    const isChecked = goal.completed ? "checked" : "";
    const isCompletedText = goal.completed ? "completed" : "";
    
    li.innerHTML = `
      <div class="goal-item-left">
        <div class="goal-checkbox ${isChecked}" data-goal-id="${goal.id}"></div>
        <span class="goal-text ${isCompletedText}">${goal.text}</span>
      </div>
      <button class="btn-delete-goal" data-goal-id="${goal.id}">&times;</button>
    `;
    
    goalList.appendChild(li);
  });
  
  // Register click events
  const checkBoxes = goalList.querySelectorAll(".goal-checkbox");
  checkBoxes.forEach(box => {
    box.addEventListener("click", () => {
      const id = parseInt(box.getAttribute("data-goal-id"));
      const goalIndex = appState.goals.findIndex(g => g.id === id);
      if (goalIndex !== -1) {
        appState.goals[goalIndex].completed = !appState.goals[goalIndex].completed;
        saveGoalsToStorage();
        renderGoalList();
        updateDashboardStats();
      }
    });
  });
  
  const deleteBtns = goalList.querySelectorAll(".btn-delete-goal");
  deleteBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.getAttribute("data-goal-id"));
      appState.goals = appState.goals.filter(g => g.id !== id);
      saveGoalsToStorage();
      renderGoalList();
      updateDashboardStats();
    });
  });
}

// Render Custom remedial pathways created by quiz failures
function renderRemedialPathways() {
  const container = document.getElementById("remedialList");
  const intro = document.getElementById("remedialIntro");
  if (!container) return;
  
  container.innerHTML = "";
  
  let plans = [];
  try {
    plans = JSON.parse(localStorage.getItem("vidya_remedial_plans") || "[]");
  } catch (e) {}
  
  if (plans.length === 0) {
    if (intro) intro.classList.remove("hidden");
    return;
  }
  
  if (intro) intro.classList.add("hidden");
  
  plans.forEach(plan => {
    const card = document.createElement("div");
    card.className = "remedial-card-item";
    
    const stepsHTML = plan.steps.map(step => `
      <div class="remedial-step">
        <span>📖</span>
        <span>${step}</span>
      </div>
    `).join("");
    
    card.innerHTML = `
      <h3 class="remedial-topic">${plan.topic}</h3>
      <p class="remedial-desc">${plan.description}</p>
      <div class="remedial-steps">
        ${stepsHTML}
      </div>
    `;
    
    container.appendChild(card);
  });
}

// --- CAREER MODULE INTEGRATION ---
function setupCareersTab() {
  // Pass the enrollment callback
  renderCareersTab();
}

function renderCareersTab() {
  renderCareers("careersGrid", (careerId, goals, title) => {
    // Add these goals to the global state
    goals.forEach(goalText => {
      appState.goals.push({
        id: Date.now() + Math.random(),
        text: `[${title}] ${goalText}`,
        completed: false
      });
    });
    
    // Save state
    saveGoalsToStorage();
    markCurriculumAdded(careerId);
    
    // Alert the student
    alert(`Curriculum study goals for ${title} have been pushed to your Dashboard!`);
  });
}

// --- QUIZ TAB INTEGRATION ---
function setupQuizTab() {
  // Handled by quiz.js, we invoke initQuiz during navigation click
  // Wire up result actions
  const btnGoToDashboard = document.getElementById("btnGoToDashboard");
  if (btnGoToDashboard) {
    btnGoToDashboard.onclick = () => {
      const dashboardNav = document.getElementById("navDashboard");
      if (dashboardNav) dashboardNav.click();
    };
  }
}

// --- CURATED STUDY RESOURCES ---
const RESOURCES_DATABASE = [
  { type: "article", title: "Introduction to Spacetime Geodesics", desc: "A detailed visual explanation of how gravity functions as pure coordinate geometry.", link: "General Relativity Basics" },
  { type: "video", title: "Quantum Field Theory: The Non-Renormalization Problem", desc: "Lecture describing the exact mathematical breakdown when quantization matches general relativity.", link: "Quantum Gravity Lecture Series" },
  { type: "paper", title: "The Casimir Effect and Negative Vacuum Pressures", desc: "Examines quantum Casimir metrics creating repulsive vacuums.", link: "Casimir Fields Paper PDF" },
  { type: "article", title: "Advanced Metamaterials in Micro-Thrust Propulsion", desc: "Analyzing carbon nanostructures designed to manipulate microwave fields for thrust.", link: "Metamaterials Review Article" },
  { type: "video", title: "Exploring the Warp Drive Mechanics (Alcubierre Metrics)", desc: "Visualization of expanding spacetime coordinate spheres and negative energy bubbles.", link: "Spacetime Warp Animation" },
  { type: "paper", title: "Energy Condition Violations in Einstein Gravity", desc: "Technical paper regarding wormhole portals, warp spheres, and exotic mass physics.", link: "Energy Violations Research PDF" }
];

function renderResourcesTab() {
  const container = document.getElementById("resourcesGrid");
  if (!container) return;
  
  const filterBtns = document.querySelectorAll(".btn-filter");
  let activeFilter = "all";
  
  // Register click events for filter buttons
  filterBtns.forEach(btn => {
    btn.onclick = () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      applyResourceFilter(activeFilter);
    };
  });
  
  applyResourceFilter("all");
}

function applyResourceFilter(filter) {
  const container = document.getElementById("resourcesGrid");
  const subText = document.getElementById("resourcesSubtitle");
  if (!container) return;
  
  container.innerHTML = "";
  
  const filtered = RESOURCES_DATABASE.filter(r => filter === "all" || r.type === filter);
  
  if (subText) subText.innerText = `${filtered.length} Curated Learning resource${filtered.length !== 1 ? 's' : ''} loaded`;
  
  filtered.forEach(res => {
    const card = document.createElement("div");
    card.className = "glass-card resource-item-card";
    
    card.innerHTML = `
      <div>
        <span class="resource-badge ${res.type}">${res.type}</span>
        <h3 class="resource-name">${res.title}</h3>
        <p class="resource-desc">${res.desc}</p>
      </div>
      <a href="#" class="resource-link" onclick="alert('Demo: Redirecting to educational resource database...'); return false;">
        <span>📖</span> ${res.link}
      </a>
    `;
    container.appendChild(card);
  });
}

// --- AI STUDY PARTNER CHAT ---
function setupChatInterface() {
  const chatInput = document.getElementById("chatInput");
  const btnSend = document.getElementById("btnSendChat");
  const messageStream = document.getElementById("messageStream");
  
  // Populate first welcoming message if stream is empty
  if (messageStream && messageStream.children.length === 0) {
    appendChatMessage("ai", getSimulatedResponse("greeting_default", appState.isLowInternet));
  }
  
  if (btnSend && chatInput) {
    btnSend.addEventListener("click", () => {
      submitChatMessage();
    });
    
    // Send on enter (without shift)
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submitChatMessage();
      }
    });
  }
  
  // Wire suggestion chips
  const suggestionChips = document.querySelectorAll("#chatSuggestions .chip");
  suggestionChips.forEach(chip => {
    chip.onclick = () => {
      const prompt = chip.getAttribute("data-prompt");
      if (prompt) {
        appendChatMessage("user", prompt);
        scrollToBottom();
        
        // Show loading indicator
        const loadBubble = appendChatLoadingBubble();
        
        sendChatMessage(prompt, appState.isLowInternet, (response) => {
          removeChatLoadingBubble(loadBubble);
          appendChatMessage("ai", response);
          scrollToBottom();
          
          // Log study event
          logStudyActivity("AI Discussion on: " + prompt.substring(0, 20) + "...");
        });
      }
    };
  });
}

function submitChatMessage() {
  const chatInput = document.getElementById("chatInput");
  if (!chatInput) return;
  
  const text = chatInput.value.trim();
  if (!text) return;
  
  // Append user message
  appendChatMessage("user", text);
  chatInput.value = "";
  scrollToBottom();
  
  // Append loading indicator
  const loadBubble = appendChatLoadingBubble();
  
  sendChatMessage(text, appState.isLowInternet, (response) => {
    removeChatLoadingBubble(loadBubble);
    appendChatMessage("ai", response);
    scrollToBottom();
    
    // Log study event
    logStudyActivity("Queried Tutor: " + text.substring(0, 15) + "...");
  });
}

function appendChatMessage(sender, text) {
  const stream = document.getElementById("messageStream");
  if (!stream) return;
  
  const bubble = document.createElement("div");
  bubble.className = `message-bubble ${sender}`;
  bubble.innerHTML = formatMarkdownToHTML(text);
  
  stream.appendChild(bubble);
}

function appendChatLoadingBubble() {
  const stream = document.getElementById("messageStream");
  if (!stream) return null;
  
  const bubble = document.createElement("div");
  bubble.className = "message-bubble ai loading";
  bubble.innerHTML = `<span class="pulse-dot"></span> Thinking...`;
  stream.appendChild(bubble);
  scrollToBottom();
  return bubble;
}

function removeChatLoadingBubble(bubble) {
  if (bubble && bubble.parentNode) {
    bubble.parentNode.removeChild(bubble);
  }
}

function scrollToBottom() {
  const stream = document.getElementById("messageStream");
  if (stream) {
    stream.scrollTop = stream.scrollHeight;
  }
}

function updateChatStatusBadge() {
  const badge = document.getElementById("chatStatusText");
  if (!badge) return;
  
  if (appState.isLowInternet) {
    badge.innerHTML = `<span class="pulse-dot" style="background-color: var(--warning-color);"></span> Online • Low-Internet Mode Active`;
    badge.style.color = "var(--warning-color)";
  } else {
    badge.innerHTML = `<span class="pulse-dot"></span> Online • Advanced Physics Core`;
    badge.style.color = "var(--success-color)";
  }
}

function logStudyActivity(activityText) {
  try {
    // Increment hours slightly for analytics
    let logs = [...appState.studyLogs];
    const todayIndex = new Date().getDay(); // 0 is Sun, 1 is Mon...
    const mapDayIndex = [6, 0, 1, 2, 3, 4, 5]; // Match DEFAULT_STUDY_LOGS index Mon-Sun
    const logIdx = mapDayIndex[todayIndex];
    
    logs[logIdx].hours += 0.2;
    appState.studyLogs = logs;
    localStorage.setItem("vidya_study_logs_weekly", JSON.stringify(logs));
    updateDashboardStats();
  } catch (e) {}
}

// --- SETTINGS CONTROLS ---
function setupSettingsPanel() {
  const modeSelect = document.getElementById("aiModeSelect");
  const apiKeyGroup = document.getElementById("apiKeyGroup");
  const apiKeyInput = document.getElementById("inputApiKey");
  const btnSave = document.getElementById("btnSaveSettings");
  const btnReset = document.getElementById("btnResetData");
  
  // Set initial selections
  if (modeSelect) {
    modeSelect.value = appState.aiMode;
    toggleApiKeyInput(appState.aiMode);
    
    modeSelect.onchange = () => {
      toggleApiKeyInput(modeSelect.value);
    };
  }
  
  if (apiKeyInput) {
    apiKeyInput.value = appState.apiKey;
  }
  
  if (btnSave) {
    btnSave.addEventListener("click", () => {
      const mode = modeSelect.value;
      const key = apiKeyInput.value.trim();
      
      appState.aiMode = mode;
      appState.apiKey = key;
      
      localStorage.setItem("vidya_ai_mode", mode);
      localStorage.setItem("vidya_api_key", key);
      
      alert("AI Configuration saved successfully!");
    });
  }
  
  if (btnReset) {
    btnReset.addEventListener("click", () => {
      if (confirm("Are you sure you want to reset all goals, study logs, quiz averages, and custom pathways?")) {
        localStorage.clear();
        appState.goals = [...DEFAULT_GOALS];
        appState.studyLogs = [...DEFAULT_STUDY_LOGS];
        appState.quizAverage = 82;
        appState.isLowInternet = false;
        appState.aiMode = "demo";
        appState.apiKey = "";
        
        resetCareersState();
        initQuiz(() => {});
        applyLowInternetStyle(false);
        renderDashboard();
        
        // Reload page to re-render chat default state
        window.location.reload();
      }
    });
  }
}

function toggleApiKeyInput(mode) {
  const apiKeyGroup = document.getElementById("apiKeyGroup");
  if (!apiKeyGroup) return;
  
  if (mode === "demo") {
    apiKeyGroup.classList.add("hidden");
  } else {
    apiKeyGroup.classList.remove("hidden");
  }
}
