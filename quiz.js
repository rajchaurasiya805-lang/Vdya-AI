// --- QUIZ DATASET AND STATE CONTROLLER ---

const QUIZ_QUESTIONS = [
  {
    id: 1,
    category: "General Relativity",
    question: "How does Einstein's theory of General Relativity explain gravitational attraction?",
    options: [
      { id: "A", text: "As an attractive pull force that acts instantaneously across infinite distances." },
      { id: "B", text: "As the warping of spacetime caused by the presence of mass and energy." },
      { id: "C", text: "As a quantum force field mediated by the exchange of spin-1 vector gluons." },
      { id: "D", text: "As a thermodynamic fluid pressure difference in the vacuum ether." }
    ],
    correctAnswer: "B",
    explanation: "Under General Relativity, mass and energy warp the fabric of spacetime. Objects moving through this curved spacetime follow paths called geodesics, which we perceive as the 'pull' of gravity. It is not an active force vector pulling on objects, but geometry.",
    weaknessTopic: "Spacetime Geometry"
  },
  {
    id: 2,
    category: "Quantum Mechanics",
    question: "Why is gravity difficult to reconcile with Quantum Field Theory at high energies?",
    options: [
      { id: "A", text: "General Relativity is deterministic, whereas Quantum Mechanics is probabilistic." },
      { id: "B", text: "Standard quantization of gravity leads to non-renormalizable infinities." },
      { id: "C", text: "Quantum particles do not possess mass and therefore cannot emit gravitons." },
      { id: "D", text: "Both A and B are core mathematical and philosophical barriers." }
    ],
    correctAnswer: "D",
    explanation: "Reconciling the deterministic geometry of Einstein's relativity with the probabilistic wave-particle duality of QM is a major hurdle. Mathematically, applying QFT quantization to gravity results in infinities that cannot be resolved (non-renormalizable), preventing a unified theory.",
    weaknessTopic: "Quantum Gravity Barriers"
  },
  {
    id: 3,
    category: "Theoretical Anti-Gravity",
    question: "What is the theoretical requirement for creating repulsive gravity (anti-gravity) in General Relativity?",
    options: [
      { id: "A", text: "A material with negative mass-energy density, violating the Weak Energy Condition." },
      { id: "B", text: "A massive rotating cylinder spinning at exactly the speed of light." },
      { id: "C", text: "Applying extreme electrostatic charges to superconductive materials." },
      { id: "D", text: "Cooling an element past absolute zero to induce a gravitational Bose-Einstein condensate." }
    ],
    correctAnswer: "A",
    explanation: "In General Relativity, repulsive gravity requires negative energy density (exotic matter). This is a highly speculative concept that violates the energy conditions of Einstein's equations, although it is mathematically required for theoretical mechanisms like wormholes and warp drives.",
    weaknessTopic: "Speculative Physics Metrics"
  },
  {
    id: 4,
    category: "Advanced Materials",
    question: "How do metamaterials play a role in advanced electromagnetic propulsion designs?",
    options: [
      { id: "A", text: "By acting as a gravitational shielding plate that repels gravitons." },
      { id: "B", text: "By creating artificial negative refractive indices to manipulate electromagnetic fields." },
      { id: "C", text: "By absorbing 100% of cosmic radiation to generate kinetic heat thrust." },
      { id: "D", text: "By changing their atomic weight when exposed to high-frequency currents." }
    ],
    correctAnswer: "B",
    explanation: "Metamaterials are engineered structures that can manipulate light and electromagnetic waves in ways natural materials cannot (e.g., negative refraction). They are proposed in advanced concepts to build electromagnetic waveguides or reflective radiation sails, not for gravitational shielding.",
    weaknessTopic: "Electromagnetism in Materials"
  },
  {
    id: 5,
    category: "Astrophysics & Propulsion",
    question: "Which theoretical metric describes a method of bending spacetime to achieve faster-than-light propulsion?",
    options: [
      { id: "A", text: "The Schwarzschild Metric" },
      { id: "B", text: "The Alcubierre Metric" },
      { id: "C", text: "The Kerr Black Hole Solution" },
      { id: "D", text: "The Friedmann–Lemaître–Robertson–Walker Metric" },
    ],
    correctAnswer: "B",
    explanation: "The Alcubierre Metric is a theoretical solution to Einstein's field equations. It proposes contracting spacetime in front of a spacecraft and expanding it behind, allowing a wave bubble to move faster than light relative to distant objects without violating local relativity.",
    weaknessTopic: "Alcubierre Metric & Warp Math"
  }
];

const REMEDIAL_PLANS = {
  "Spacetime Geometry": {
    topic: "General Relativity & Spacetime Geometry",
    description: "Your quiz results suggest you struggle with geometric concepts of gravity and the metric tensor.",
    steps: [
      "Read: 'Einstein Gravity in a Nutshell' (Chapter 1 & 2)",
      "Watch: PBS Space Time - 'The Geometry of Relativity'",
      "Complete Quiz: Solve 3 basic spacetime metric differential tensors"
    ]
  },
  "Quantum Gravity Barriers": {
    topic: "Quantum Field Theory & Gravity Integration",
    description: "You missed questions relating to the mathematical barriers between the macro-geometric gravity and sub-atomic quantization.",
    steps: [
      "Read: 'Three Roads to Quantum Gravity' by Lee Smolin",
      "Watch: World Science Festival - 'The Trouble with Gravity'",
      "Practice: List the differences between renormalizable and non-renormalizable physics fields"
    ]
  },
  "Speculative Physics Metrics": {
    topic: "Theoretical Energy Conditions & Exotic Matter",
    description: "You had difficulty distinguishing between speculative ideas (anti-gravity shields) and Einsteinian mathematical constructs (exotic energy).",
    steps: [
      "Read: Article - 'Energy Conditions in General Relativity'",
      "Watch: 'Exotic Matter and Negative Mass' lecture by Kip Thorne",
      "Review: Write down the definition of the Weak Energy Condition (WEC)"
    ]
  },
  "Electromagnetism in Materials": {
    topic: "Advanced Metamaterials & Quantum Nanostructures",
    description: "You missed details on the role of engineered materials and electromagnetic fields in advanced propulsion research.",
    steps: [
      "Read: 'Metamaterials: Physics and Engineering Explorations' (Intro Chapter)",
      "Explore: MIT OpenCourseWare - 'Nanophotonics & Metamaterials'",
      "Diagram: Sketch a negative index of refraction bending light"
    ]
  },
  "Alcubierre Metric & Warp Math": {
    topic: "Alcubierre Metrics & Spacetime Expansion Mechanics",
    description: "You had trouble with theoretical equations that compress and expand spacetime coordinates.",
    steps: [
      "Read: Miguel Alcubierre's original 1994 paper 'The Warp Drive: Hyper-fast travel within general relativity'",
      "Watch: Sabine Hossenfelder - 'Is Warp Drive possible?'",
      "Analyze: Summarize how negative energy is distributed in a warp bubble"
    ]
  }
};

let currentQuestionIndex = 0;
let userAnswers = {}; // { questionId: selectedOptionId }
let quizSubmitted = false;

function initQuiz(onCompleteCallback) {
  currentQuestionIndex = 0;
  userAnswers = {};
  quizSubmitted = false;
  
  const quizCard = document.getElementById("quizCard");
  const quizResultCard = document.getElementById("quizResultCard");
  
  if (quizCard && quizResultCard) {
    quizCard.classList.remove("hidden");
    quizResultCard.classList.add("hidden");
  }
  
  renderCurrentQuestion();
  
  // Set up footer buttons
  const btnSubmit = document.getElementById("btnSubmitQuiz");
  const btnNext = document.getElementById("btnNextQuiz");
  
  if (btnSubmit) {
    btnSubmit.classList.remove("hidden");
    btnSubmit.disabled = true;
    btnSubmit.onclick = () => submitCurrentAnswer();
  }
  
  if (btnNext) {
    btnNext.classList.add("hidden");
    btnNext.onclick = () => {
      currentQuestionIndex++;
      renderCurrentQuestion();
    };
  }

  // Set up result buttons
  const btnRetake = document.getElementById("btnRetakeQuiz");
  if (btnRetake) {
    btnRetake.onclick = () => initQuiz(onCompleteCallback);
  }
}

function renderCurrentQuestion() {
  const q = QUIZ_QUESTIONS[currentQuestionIndex];
  
  // Update header text
  document.getElementById("quizProgressText").innerText = `Question ${currentQuestionIndex + 1} of ${QUIZ_QUESTIONS.length}`;
  document.getElementById("quizCategoryText").innerText = q.category;
  document.getElementById("quizQuestion").innerText = q.question;
  
  // Reset buttons
  const btnSubmit = document.getElementById("btnSubmitQuiz");
  const btnNext = document.getElementById("btnNextQuiz");
  btnSubmit.classList.remove("hidden");
  btnSubmit.disabled = true;
  btnNext.classList.add("hidden");
  
  // Hide explanation box
  document.getElementById("quizExplanationBox").classList.add("hidden");
  
  // Render options
  const optionsContainer = document.getElementById("quizOptions");
  optionsContainer.innerHTML = "";
  
  q.options.forEach(opt => {
    const optDiv = document.createElement("div");
    optDiv.className = "quiz-option";
    optDiv.setAttribute("data-option-id", opt.id);
    optDiv.onclick = () => selectOption(opt.id);
    
    optDiv.innerHTML = `
      <span class="option-marker">${opt.id}</span>
      <span class="option-text">${opt.text}</span>
    `;
    
    optionsContainer.appendChild(optDiv);
  });
}

function selectOption(optionId) {
  // Can only select before submitting
  const isAnswered = document.getElementById("quizExplanationBox").classList.contains("hidden") === false;
  if (isAnswered) return;
  
  // Clear other selections
  const options = document.querySelectorAll(".quiz-option");
  options.forEach(opt => opt.classList.remove("selected"));
  
  // Mark current
  const activeOpt = document.querySelector(`.quiz-option[data-option-id="${optionId}"]`);
  if (activeOpt) {
    activeOpt.classList.add("selected");
  }
  
  // Save answer
  userAnswers[QUIZ_QUESTIONS[currentQuestionIndex].id] = optionId;
  
  // Enable submit button
  document.getElementById("btnSubmitQuiz").disabled = false;
}

function submitCurrentAnswer() {
  const q = QUIZ_QUESTIONS[currentQuestionIndex];
  const selectedAnswer = userAnswers[q.id];
  
  const options = document.querySelectorAll(".quiz-option");
  options.forEach(opt => {
    const optId = opt.getAttribute("data-option-id");
    
    // Highlight correct
    if (optId === q.correctAnswer) {
      opt.classList.add("correct");
    }
    
    // Highlight selected if incorrect
    if (optId === selectedAnswer && selectedAnswer !== q.correctAnswer) {
      opt.classList.add("incorrect");
    }
    
    // Clear normal selected styling
    opt.classList.remove("selected");
  });
  
  // Show explanation
  const expBox = document.getElementById("quizExplanationBox");
  const expText = document.getElementById("quizExplanationText");
  expText.innerText = q.explanation;
  expBox.classList.remove("hidden");
  
  // Swap buttons
  const btnSubmit = document.getElementById("btnSubmitQuiz");
  const btnNext = document.getElementById("btnNextQuiz");
  
  btnSubmit.classList.add("hidden");
  btnNext.classList.remove("hidden");
  
  // Change next button to "Finish Quiz" if on last question
  if (currentQuestionIndex === QUIZ_QUESTIONS.length - 1) {
    btnNext.innerText = "Finish Quiz & Check Gaps";
    btnNext.onclick = () => showQuizResults();
  } else {
    btnNext.innerText = "Next Question";
    btnNext.onclick = () => {
      currentQuestionIndex++;
      renderCurrentQuestion();
    };
  }
}

function showQuizResults() {
  const quizCard = document.getElementById("quizCard");
  const quizResultCard = document.getElementById("quizResultCard");
  
  quizCard.classList.add("hidden");
  quizResultCard.classList.remove("hidden");
  
  // Calculate score
  let score = 0;
  let missedTopics = [];
  
  QUIZ_QUESTIONS.forEach(q => {
    const userAns = userAnswers[q.id];
    if (userAns === q.correctAnswer) {
      score++;
    } else {
      missedTopics.push(q.weaknessTopic);
    }
  });
  
  const accuracy = Math.round((score / QUIZ_QUESTIONS.length) * 100);
  
  // Render score details
  document.getElementById("resultScore").innerText = `Score: ${score} / ${QUIZ_QUESTIONS.length} (${accuracy}%)`;
  
  // Set up local storage stats
  saveQuizStats(accuracy);
  
  // Show Weakness Alert and generate remedial plans
  const weaknessAlert = document.getElementById("quizWeaknessAlert");
  const weaknessText = document.getElementById("quizWeaknessText");
  
  if (missedTopics.length > 0) {
    weaknessAlert.classList.remove("hidden");
    const uniqueTopics = [...new Set(missedTopics)];
    weaknessText.innerHTML = `Our diagnostics scan identified knowledge gaps in: <strong>${uniqueTopics.join(", ")}</strong>. Customized remedial plans have been drafted and pushed to your Dashboard.`;
    
    // Write remedial plans into localStorage
    generateRemedialPlans(uniqueTopics);
  } else {
    weaknessAlert.classList.add("hidden");
    // Clear remedial plans since 100% score
    clearAllRemedialPlans();
  }
  
  // Update dashboard stats elements if they exist
  if (window.updateDashboardStats) {
    window.updateDashboardStats();
  }
}

// Write to LocalStorage for remedial pathways
function generateRemedialPlans(topics) {
  try {
    let plans = [];
    topics.forEach(topic => {
      if (REMEDIAL_PLANS[topic]) {
        plans.push(REMEDIAL_PLANS[topic]);
      }
    });
    localStorage.setItem("vidya_remedial_plans", JSON.stringify(plans));
  } catch (e) {
    console.error("Failed to save remedial plans to storage", e);
  }
}

function clearAllRemedialPlans() {
  localStorage.removeItem("vidya_remedial_plans");
}

function saveQuizStats(accuracy) {
  try {
    localStorage.setItem("vidya_quiz_avg", accuracy);
    
    // Push new study logs for analytic charts
    let logs = JSON.parse(localStorage.getItem("vidya_study_logs") || "[]");
    logs.push({
      date: new Date().toISOString().split("T")[0],
      activity: "Completed Quiz",
      score: accuracy
    });
    localStorage.setItem("vidya_study_logs", JSON.stringify(logs));
  } catch (e) {}
}
