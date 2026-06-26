# Vidya AI - Your Space Physics & Anti-Gravity Education Partner

**Vidya AI** is a premium, single-page educational application designed to help students master advanced space physics, General Relativity, Quantum Mechanics, and theoretical Anti-Gravity. 

The application is built with vanilla HTML5, CSS3, and JavaScript, ensuring a highly responsive, zero-dependency, and fast-loading experience that runs directly in the browser out-of-the-box (even via the `file://` protocol).

---

## 🗺️ Application Architecture & Data Flow

Below is the flowchart representing how the core modules, localStorage, and external APIs communicate within Vidya AI:

```mermaid
graph TD
    %% Node Stylings
    classDef default fill:#14102d,stroke:#ffffff,stroke-width:1px,color:#ffffff;
    classDef start fill:#8a2be2,stroke:#00ffff,stroke-width:2px,color:#ffffff;
    classDef page fill:#0d0b26,stroke:#8a2be2,stroke-width:2px,color:#ffffff;
    classDef action fill:#0a2a4a,stroke:#00ffff,stroke-width:1px,color:#ffffff;
    classDef storage fill:#26233a,stroke:#888888,stroke-dasharray: 4 4,color:#ffffff;

    Start(["User Launches Vidya AI (index.html)"]) --> Init["Init App State (app.js)"]
    Init --> LoadDB[("Local Storage DB")]:::storage
    
    Init --> Sidebar{"Sidebar Navigation"}
    
    %% Tab Dashboard
    Sidebar -->|Dashboard| Dash["Dashboard & Analytics View"]:::page
    Dash --> SVG["Custom SVG Weekly Bar Chart"]
    Dash --> Mastery["Subject Mastery Progress Bars"]
    Dash --> Goals["Daily Goals Checklist"]
    Dash --> Remedial["Remedial Learning Pathways"]
    
    %% Tab Chat
    Sidebar -->|AI Study Partner| Chat["AI Tutor Chat Workspace"]:::page
    Chat --> Toggle{"Low-Internet Mode?"}
    Toggle -->|Yes| LowInt["Apply Monochrome CSS & Concise text/formula responses"]:::action
    Toggle -->|No| StdInt["Apply Space-Dark CSS & Full Markdown explanations"]:::action
    
    LowInt --> ChatEngine{"AI Response Engine (chat.js)"}
    StdInt --> ChatEngine
    
    ChatEngine -->|Demo Mode| MockEngine["Simulated Heuristics (Local keyword database)"]
    ChatEngine -->|Live Mode| ExternalAPI["External HTTPS API (Gemini/OpenAI)"]
    ExternalAPI --> APIKeys[("API Keys (localStorage)")]:::storage
    
    %% Tab Career
    Sidebar -->|Career Navigator| Careers["Career Pathways (careers.js)"]:::page
    Careers --> Enroll["Enroll in a Pathway (Aerospace/Physics/Materials)"]:::action
    Enroll -->|Pushes study goals| Goals
    
    %% Tab Quiz
    Sidebar -->|Knowledge Check| Quiz["Physics MCQ Check (quiz.js)"]:::page
    Quiz --> Grade["Score Evaluation"]:::action
    Grade --> Diagnose{"Found gaps?"}
    Diagnose -->|Yes| RemedialPlan["Generate Remedial Plan"]:::action
    RemedialPlan -->|Save plan to localStorage| LoadDB
    RemedialPlan -->|Render on Dashboard| Remedial
    
    %% Tab Settings
    Sidebar -->|Settings| Config["Settings Configuration"]:::page
    Config --> SaveKeys["Save API Keys / Toggle Engine Mode"]:::action
    SaveKeys --> LoadDB
    Config --> Reset["Reset Workspace Data"]:::action
    Reset -->|Wipes storage| LoadDB
    
    class Start start;
    class Dash,Chat,Careers,Quiz,Config page;
    class Init,Enroll,Grade,RemedialPlan,SaveKeys,Reset,LowInt,StdInt action;
```

---

## ✨ Features

- **📊 Personalized Analytics Dashboard:** Uses a custom programmatic SVG bar chart to track weekly study hours. Features progress tracking indicators for subject mastery and a checklist for daily goals.
- **💬 Dual-Mode AI Tutor:**
  - *Demo Mode (Default):* Uses simulated dialogue trees designed to ground complex gravity inquiries into General Relativity and Quantum Mechanics, recommend resources, and tie concepts back to career opportunities.
  - *Live Mode:* Connects directly to Google Gemini or OpenAI API models. (API keys are stored securely inside the browser's `localStorage` and never sent to external servers).
- **📝 Physics MCQ Quiz & Gap Diagnosis:** A knowledge check module that evaluates answers and details formulas. If diagnostic weaknesses are detected, the app automatically compiles a custom remedial study plan and pushes it to the dashboard.
- **⚡ Adaptive Low-Internet Mode:** A one-click toggle in the header that swaps the space-dark gradient UI with a flat monochrome design, disables all transitions, and commands the AI to output concise text-only formulas to conserve bandwidth.
- **🚀 Career Navigator:** Bridges academic studies with career fields like Aerospace Engineering, Theoretical Physics, and Advanced Material Science, allowing users to automatically add relevant study modules to their dashboard checklist.

---

## 🛠️ Installation & Setup

No compilation, local servers, or package installations are required!

1. Clone this repository:
   ```bash
   git clone https://github.com/rajchaurasiya805-lang/Vdya-AI.git
   ```
2. Double-click `index.html` or drag it into any modern web browser to run the application immediately.
3. (Optional) Run a lightweight local HTTP server inside the project directory:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx http-server -p 8000
   ```

---

## 📁 File Structure

- `index.html` - Core HTML layout and structure.
- `style.css` - UI Design tokens, premium cosmic dark styling, and monochrome overrides.
- `app.js` - Main application logic, goal management, and dynamic SVG chart renderer.
- `chat.js` - AI chat partner controller (Simulated heuristics, Low-Internet formatting, API payloads).
- `quiz.js` - Physics multiple choice database, score evaluations, and diagnostic remedial plans generator.
- `careers.js` - Scientific career maps and study goal injectors.
- `.gitignore` - Standard Windows/macOS operating system file ignore rules.
