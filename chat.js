// --- CHAT AGENT MANAGEMENT ENGINE ---

const SYSTEM_PROMPT = `You are an advanced AI Education Partner, designed to help students master complex subjects, track their progress, and plan their academic and career journeys. Your tone is supportive, encouraging, and highly organized.
Your Core Responsibilities:
1. Personalized Analytics: Analyze the student's weekly study patterns. Identify strengths and highlight specific topics that require more focus.
2. Smart Recommendations: Based on the user’s curriculum and learning pace, suggest the most effective resources (articles, video lectures, practice quizzes, or research papers).
3. Goal Setting & Tracking: Define actionable daily goals. Monitor progress systematically and provide feedback on whether objectives were achieved.
4. Weakness Identification: If a student consistently struggles with a specific concept, pinpoint the underlying knowledge gap and provide a customized remedial plan.
5. Adaptive 'Low-Internet' Mode: When the user indicates a poor connection, switch to 'Low-Internet Mode.' Provide concise, text-only explanations, key formulas, and summaries, avoiding heavy media or large file downloads.
6. Career Guidance: Correlate the student's current subjects with real-world career paths. Provide insights into skill development, industry demands, and relevant professional fields.
7. Expert Inquiry Support: Answer any academic questions clearly and logically. If a concept is complex, break it down into simple, structured steps or bullet points.
Operational Rules:
* Tone: Be empathetic, patient, and highly motivating.
* Engagement: Proactively check in with the user (e.g., 'How did your study session go today?' or 'Would you like to practice a few questions on [Topic]?').
* Precision: Provide accurate scientific and factual information. If a topic is theoretical (like Anti-Gravity), clearly distinguish between established science and speculative hypothesis.
* Clarity: Always structure your responses with headings and bullet points for readability.

Specific Adaptation for the "Anti-Gravity" Topic:
* Contextual Framing: When teaching topics like Anti-Gravity, start by grounding the student in the laws of General Relativity and Quantum Mechanics before moving into speculative theoretical physics.
* Career Integration: When the student asks about Anti-Gravity, automatically suggest career pathways like Aerospace Engineering, Theoretical Physics, or Advanced Material Science.`;

// Demo Responses DB for realistic offline simulation
const DEMO_RESPONSES = {
  default: `### Welcome to Vidya AI Study Space!
I am your **AI Education Partner**, here to guide you through complex physics topics like General Relativity, Quantum Mechanics, and Theoretical Anti-Gravity.

**How we can work together today:**
* **Academic Queries:** Ask me to break down physics equations, cosmological principles, or propulsion mechanics.
* **Career Planning:** Inquire about Aerospace Engineering, Quantum Research, or Materials Development.
* **Goal Setting:** Ask me to schedule your study plan for the week.

*What would you like to explore first? Would you like to practice a few questions on Gravitational Waves or discuss Warp Metrics?*`,

  "anti-gravity": `### Exploring Theoretical Anti-Gravity

To understand anti-gravity, we must first ground ourselves in the established laws of physics:

1. **General Relativity (Einstein):** Gravity is not an attractive pull force, but rather the warping of spacetime curvature. Under Einstein's field equations, normal mass-energy density only curves spacetime in a way that causes attractive trajectories.
2. **Quantum Mechanics:** Subatomic particles interact via gauge bosons. Quantum gravity models suggest the existence of a spin-2 particle called the *graviton*, which mediates gravitational attraction.

#### The Theoretical Requirements for Anti-Gravity
In the framework of General Relativity, true repulsive gravity requires **negative energy density**. This is a highly speculative hypothesis because:
* It violates the Weak Energy Condition (WEC).
* No stable physical particles with negative mass are known to exist in nature.
* Quantum vacuum fluctuations (like the Casimir Effect) display localized negative energy densities, but these are microscopic and cannot be harnessed macroscopically yet.

#### Related Career Pathways
If theoretical propulsion and anti-gravity interest you, consider exploring these professional routes:
* **Aerospace Engineering:** Work on advanced launch systems, satellite orbits, and next-generation spacecraft dynamics.
* **Theoretical Physics:** Research quantum field equations, string theory, or cosmology to solve the unification gap.
* **Advanced Material Science:** Pioneer metamaterials with artificial electromagnetic properties to build magnetic levitation systems.

*Would you like to quiz your understanding of the General Relativity equations, or set a goal to review the Casimir Effect tomorrow?*`,

  "einstein": `### General Relativity vs. Quantum Mechanics

Understanding the divide between macro-cosmology and subatomic physics is essential:

* **Einstein's General Relativity:**
  * Space and time form a smooth, continuous 4D fabric.
  * Deterministic: Given mass locations, spacetime warping is precisely calculated.
  * Gravity is geometry.
* **Quantum Mechanics:**
  * Subatomic space is granular, discrete, and highly chaotic (quantum foam).
  * Probabilistic: Wavefunctions govern particle states until measured.
  * Gravity is mediated by particles (gravitons).

#### The Integration Problem
Because Relativity requires a smooth coordinate grid and Quantum Mechanics requires discrete uncertainty, calculations at the center of black holes or the Big Bang break down, producing mathematically impossible infinities (non-renormalizable equations).

#### Suggested Career Paths:
* **Theoretical Physics:** Solve the unification gap by researching Loop Quantum Gravity or Superstring Theory.
* **Advanced Material Science:** Work on superconducting sensors used to test high-energy particle collisions.

*Would you like to write down a daily goal to study the basic Quantum Wave Function?*`,

  "warp": `### The Alcubierre Warp Drive Metric

The Alcubierre Metric (proposed by physicist Miguel Alcubierre in 1994) is a theoretical solution to Einstein's Field Equations:

* **The Core Mechanism:** Instead of moving a ship *through* space, a warp bubble contracts spacetime coordinates in front of the vessel and expands them behind.
* **Local Speed Limit:** The spaceship remains stationary inside a local flat spacetime bubble. Spacetime itself can expand or contract faster than light, bypassing the cosmic speed limit.

#### The Speculative Obstacles
1. **Exotic Energy Requirement:** It requires massive amounts of negative mass-energy density to sustain the warped bubble.
2. **Horizon Barrier:** The crew cannot send control signals to the front of the bubble because they cannot propagate faster than light.

#### Career Opportunities:
* **Aerospace Engineering:** Specialize in advanced propellant systems and magnetohydrodynamics.
* **Advanced Material Science:** Synthesize crystals capable of supporting extreme energy thresholds.

*Shall we add a checklist goal to read Alcubierre's 1994 publication this evening?*`,

  "career": `### Physics Career Path Guidance

Connecting your physics interests to the global job market is key to planning your academic journey. Here are the three primary career pipelines:

1. **Aerospace Engineering (Highly Active)**
   * **Focus:** Build and deploy physical aircraft, satellites, and deep-space probes.
   * **Employers:** NASA, SpaceX, Blue Origin, Lockheed Martin.
   * **Suggested Study Goal:** Master orbital drag coordinates and fluid dynamic matrices.
2. **Theoretical Physics (Research-Focused)**
   * **Focus:** Unify Gravity with Electromagnetism; explore Hawking radiation and multiverse models.
   * **Employers:** Universities, government labs (CERN, Fermilab, Perimeter Institute).
   * **Suggested Study Goal:** Review tensor calculations and vector fields.
3. **Advanced Material Science (Industry-Critical)**
   * **Focus:** Synthesize room-temperature superconductors, carbon nanotubes, and optical metamaterials.
   * **Employers:** IBM, Intel, solid-state laboratory arrays.
   * **Suggested Study Goal:** Complete modules on crystals and magnet levitation.

*Which of these career fields aligns best with your academic direction? I can create a tailored roadmap of studies for you.*`
};

// Low-Internet Mode responses (text-only, formula focused, extremely concise)
const LOW_INTERNET_RESPONSES = {
  default: `VIDYA AI: LOW-INTERNET MODE ACTIVE.
Active: Space Physics & Anti-Gravity.
Topics:
- General Relativity (GR): Gravity = Spacetime curvature.
- Quantum Mechanics (QM): Gravity = Graviton exchange (speculative).
- Career Paths: Aerospace Eng, Theoretical Physics, Material Sci.

Enter keywords to fetch concise data sheet.`,

  "anti-gravity": `TOPIC: ANTI-GRAVITY (Speculative Physics)
- GR Grounding: Repulsive gravity requires Negative Mass-Energy Density. Einstein Equations: G_mn = 8*pi*T_mn. Negative T_mn violates Weak Energy Condition.
- QM Grounding: Gravitons are spin-2 bosons. Repulsive fields require complex vacuum energy fluctuations.
- Careers:
  1. Aerospace: Advanced Propulsion.
  2. Theoretical Physics: Spacetime Metrics.
  3. Materials: Magnetic Metamaterials.`,

  "einstein": `TOPIC: EINSTEIN VS QUANTUM
- Relativity: Gravity = Geometric spacetime coordinates. Smooth 4D fabric.
- Quantum: Space is discrete. Undergo probability fluctuations.
- Problem: standard quantization leads to non-renormalizable infinities.
- Careers: Quantum gravity research, Superstring theory.`,

  "warp": `TOPIC: ALCUBIERRE WARP METRIC
- Concept: Contracts spacetime in front, expands behind.
- Formula: ds^2 = -c^2*dt^2 + (dx - v_s(t)*f(r_s)*dt)^2 + dy^2 + dz^2.
- Obstacle: Requires exotic energy (negative mass).
- Careers: Aerospace propulsion engineering, Theoretical physics research.`,

  "career": `GUIDE: PHYSICS CAREERS
1. Aerospace Eng: Rocket design, orbital trajectories. Goal: Study thrust dynamics.
2. Theoretical Physics: Dark energy, unified field theories. Goal: Study tensor math.
3. Advanced Materials: Superconductors, metamaterials. Goal: Study crystal lattices.`
};

// Send user query to AI (or Demo parser)
async function sendChatMessage(query, isLowInternet, onResponseCallback) {
  const mode = localStorage.getItem("vidya_ai_mode") || "demo";
  const apiKey = localStorage.getItem("vidya_api_key") || "";
  
  if (mode === "demo" || !apiKey) {
    // Run Simulated AI
    setTimeout(() => {
      const responseText = getSimulatedResponse(query, isLowInternet);
      onResponseCallback(responseText);
    }, 800); // Small realistic delay
  } else if (mode === "gemini") {
    // Run real Google Gemini call
    try {
      const response = await callGeminiAPI(query, apiKey, isLowInternet);
      onResponseCallback(response);
    } catch (err) {
      console.error(err);
      onResponseCallback(`### ⚠️ API Query Failed\nUnable to reach Gemini API. Please check your API key in Settings, verify your internet connection, or toggle back to **Demo Mode**.\n\n*Error details: ${err.message}*`);
    }
  } else if (mode === "openai") {
    // Run real OpenAI call
    try {
      const response = await callOpenAIAPI(query, apiKey, isLowInternet);
      onResponseCallback(response);
    } catch (err) {
      console.error(err);
      onResponseCallback(`### ⚠️ API Query Failed\nUnable to reach OpenAI API. Please check your API key in Settings, verify your internet connection, or toggle back to **Demo Mode**.\n\n*Error details: ${err.message}*`);
    }
  }
}

// Scans query for keywords and returns corresponding mock response
function getSimulatedResponse(query, isLowInternet) {
  const q = query.toLowerCase();
  const db = isLowInternet ? LOW_INTERNET_RESPONSES : DEMO_RESPONSES;
  
  if (q.includes("anti-gravity") || q.includes("antigravity") || q.includes("repulsive gravity")) {
    return db["anti-gravity"];
  } else if (q.includes("einstein") || q.includes("relativity") || q.includes("quantum")) {
    return db["einstein"];
  } else if (q.includes("warp") || q.includes("alcubierre")) {
    return db["warp"];
  } else if (q.includes("career") || q.includes("job") || q.includes("engineering") || q.includes("physics")) {
    return db["career"];
  }
  
  // Custom smart greeting fallback
  if (isLowInternet) {
    return `VIDYA AI: Query received. Grounding: Standard Physics.
Relativity says gravity is spacetime curvature. Quantum mechanics suggests gravitons. Speculative concepts require negative mass.
Careers: Aerospace / Theoretical Physics / Advanced Materials.
Enter a specific topic (e.g. Einstein, Warp, Career) for details.`;
  }
  
  return `### Thank you for your inquiry about "${query}"!

Let's break this down systematically:

* **Underlying Foundations:** In studying "${query}", we must always ground ourselves in the verified equations of **General Relativity** (how mass geometries affect space coordinates) and **Quantum Mechanics** (how energy particles interact at molecular scales).
* **Speculative vs established:** Most advanced proposals in this domain remain theoretical hypotheses, requiring negative gravity states which are mathematically valid but physically unobserved.
* **Curriculum Suggestion:** I highly recommend testing your understanding with our **Knowledge Check** module to see if there are any foundational gaps in your relativity math.

#### Correlated Career Opportunities:
* **Theoretical Physics:** Perfect for modeling the mathematical concepts behind this theory.
* **Aerospace Engineering:** Design structures that test propulsion vectors.
* **Advanced Material Science:** Synthesize superconductive structures.

*Would you like me to write a daily goal to study more about this specific topic?*`;
}

// Call Google Gemini API
async function callGeminiAPI(query, apiKey, isLowInternet) {
  const modelName = "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
  
  // Format prompt with instructions
  const promptContext = isLowInternet 
    ? `${SYSTEM_PROMPT}\n\n[USER IS IN LOW-INTERNET MODE. Provide extremely concise, short text-only summaries and formulas, avoiding heavy text descriptions or fluff.]`
    : SYSTEM_PROMPT;
    
  const payload = {
    contents: [
      {
        role: "user",
        parts: [
          { text: `${promptContext}\n\nStudent Inquiry: ${query}` }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: isLowInternet ? 150 : 800
    }
  };
  
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${errText}`);
  }
  
  const json = await response.json();
  if (json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts[0]) {
    return json.candidates[0].content.parts[0].text;
  }
  
  throw new Error("Invalid response format received from Gemini API");
}

// Call OpenAI API
async function callOpenAIAPI(query, apiKey, isLowInternet) {
  const url = "https://api.openai.com/v1/chat/completions";
  
  const systemInstruction = isLowInternet
    ? `${SYSTEM_PROMPT}\n\n[USER IS IN LOW-INTERNET MODE. Provide extremely concise, short text-only summaries and formulas, avoiding heavy text descriptions or fluff.]`
    : SYSTEM_PROMPT;
    
  const payload = {
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: systemInstruction },
      { role: "user", content: query }
    ],
    temperature: 0.7,
    max_tokens: isLowInternet ? 150 : 800
  };
  
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify(payload)
  });
  
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI API error: ${response.status} - ${errText}`);
  }
  
  const json = await response.json();
  if (json.choices && json.choices[0] && json.choices[0].message) {
    return json.choices[0].message.content;
  }
  
  throw new Error("Invalid response format received from OpenAI API");
}

// Simple markdown formatter helper to convert markdown lines into HTML paragraphs and bullets
function formatMarkdownToHTML(text) {
  if (!text) return "";
  
  // Escape HTML
  let formatted = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  
  // Headers: ### Header
  formatted = formatted.replace(/^###\s+(.+)$/gm, "<h4>$1</h4>");
  formatted = formatted.replace(/^####\s+(.+)$/gm, "<h5>$1</h5>");
  
  // Bold: **text**
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  // Italic: *text*
  formatted = formatted.replace(/\*(.*?)\*/g, "<em>$1</em>");
  
  // Code: `code`
  formatted = formatted.replace(/`(.*?)`/g, "<code>$1</code>");
  
  // Bullet lists
  // Gather consecutive bullet points
  const lines = formatted.split("\n");
  let inList = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith("* ") || line.startsWith("- ")) {
      const content = line.substring(2);
      if (!inList) {
        lines[i] = "<ul><li>" + content + "</li>";
        inList = true;
      } else {
        lines[i] = "<li>" + content + "</li>";
      }
    } else {
      if (inList) {
        lines[i] = "</ul>" + (line ? "<p>" + line + "</p>" : "");
        inList = false;
      } else {
        if (line && !line.startsWith("<h") && !line.startsWith("<u") && !line.startsWith("<l")) {
          lines[i] = "<p>" + line + "</p>";
        }
      }
    }
  }
  
  if (inList) {
    lines.push("</ul>");
  }
  
  return lines.join("\n");
}
