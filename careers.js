// --- CAREER DATASET AND COMPONENT LOGIC ---

const CAREER_PATHWAYS = [
  {
    id: "aerospace",
    title: "Aerospace Engineering",
    icon: "🚀",
    description: "Design, develop, and test aircraft, spacecraft, satellites, and missiles. Explore advanced propulsion technologies and hypothetical gravity-assist configurations.",
    subjects: [
      "Aerodynamics & Propulsion Systems",
      "Orbital Mechanics & Astrodynamics",
      "Structural Analysis & Materials Science"
    ],
    demand: "High (SpaceX, NASA, ESA, Blue Origin, aerospace defense partners)",
    skills: "CAD, Fluid Dynamics, System Architecture, Mathematical Simulation",
    curriculumGoals: [
      "Calculate orbital velocity escape vectors",
      "Read paper on Electrohydrodynamic Propulsion",
      "Model a basic nozzle thrust curve"
    ]
  },
  {
    id: "physics",
    title: "Theoretical Physics",
    icon: "🔬",
    description: "Unify the fundamental forces of nature. Conduct research in General Relativity, Quantum Mechanics, String Theory, and investigate anti-gravitational fields.",
    subjects: [
      "Quantum Field Theory",
      "General Relativity & Cosmology",
      "Statistical Mechanics & Chaos Theory"
    ],
    demand: "Steady (Universities, research laboratories, private space companies)",
    skills: "Advanced Calculus, Tensor Math, Quantum Logic, Scientific Writing",
    curriculumGoals: [
      "Review the Alcubierre Metric equations",
      "Practice Tensor calculus derivatives",
      "Write summary on Higgs Boson gravity coupling"
    ]
  },
  {
    id: "materials",
    title: "Advanced Material Science",
    icon: "💎",
    description: "Discover and manipulate novel materials. Research metamaterials, superconductors, and carbon lattices engineered to alter heat, light, and magnetic fields.",
    subjects: [
      "Solid State Physics & Crystals",
      "Quantum Properties of Nanostructures",
      "Superconducting Electromagnetism"
    ],
    demand: "Very High (Semiconductor labs, energy sector, stealth tech, space agencies)",
    skills: "Spectroscopy, Nanofabrication, Microstructural modeling, Lab diagnostics",
    curriculumGoals: [
      "Analyze Room-Temperature Superconductors paper",
      "Diagram a magnetic levitation field array",
      "Compare Carbon Nanotube tensile limits"
    ]
  }
];

// Render Career Cards in Careers Grid
function renderCareers(containerId, onAddGoalsCallback) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = "";
  
  CAREER_PATHWAYS.forEach(career => {
    const card = document.createElement("div");
    card.className = "glass-card career-card";
    card.id = `career-card-${career.id}`;
    
    // Check if curriculum has been loaded
    const isAdded = checkCurriculumAdded(career.id);
    const buttonText = isAdded ? "✓ Enrolled in Path" : "Add Curriculum Goals";
    const buttonClass = isAdded ? "btn-secondary btn-career-action" : "btn-primary btn-career-action";
    const buttonDisabled = isAdded ? "disabled style='cursor: not-allowed; opacity: 0.65;'" : "";
    
    // Render subjects list
    const subjectsHTML = career.subjects.map(sub => `<li>${sub}</li>`).join("");
    
    card.innerHTML = `
      <div class="career-header">
        <h3 class="career-title">${career.title}</h3>
        <span class="career-icon-tag">${career.icon}</span>
      </div>
      <p class="career-description">${career.description}</p>
      
      <div class="career-meta">
        <div class="meta-item">
          <span class="meta-label">Core Subjects</span>
          <ul class="bullet-list-small">
            ${subjectsHTML}
          </ul>
        </div>
        <div class="meta-item">
          <span class="meta-label">Industry Demand</span>
          <span class="meta-value">${career.demand}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Key Competencies</span>
          <span class="meta-value">${career.skills}</span>
        </div>
      </div>
      
      <button class="${buttonClass}" id="btn-career-${career.id}" ${buttonDisabled}>
        ${buttonText}
      </button>
    `;
    
    container.appendChild(card);
    
    // Add Click listener to enroll button
    const enrollBtn = card.querySelector(`#btn-career-${career.id}`);
    if (enrollBtn && !isAdded) {
      enrollBtn.addEventListener("click", () => {
        // Callback to add goals to global state
        onAddGoalsCallback(career.id, career.curriculumGoals, career.title);
        // Refresh cards
        renderCareers(containerId, onAddGoalsCallback);
      });
    }
  });
}

// Check if this career's goals have already been added to state
function checkCurriculumAdded(careerId) {
  try {
    const activePaths = JSON.parse(localStorage.getItem("vidya_active_careers") || "[]");
    return activePaths.includes(careerId);
  } catch (e) {
    return false;
  }
}

// Mark career as added
function markCurriculumAdded(careerId) {
  try {
    const activePaths = JSON.parse(localStorage.getItem("vidya_active_careers") || "[]");
    if (!activePaths.includes(careerId)) {
      activePaths.push(careerId);
      localStorage.setItem("vidya_active_careers", JSON.stringify(activePaths));
    }
  } catch (e) {}
}

// Reset added careers
function resetCareersState() {
  localStorage.removeItem("vidya_active_careers");
}
