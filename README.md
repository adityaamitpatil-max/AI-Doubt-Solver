# 📘 AI Doubt Solver — Build with MeDo Hackathon Submission

**AI Doubt Solver** is an interactive, premium single-page web application designed to help school students (Classes 8-12) understand complex academic concepts and test their knowledge with fun, gamified quiz decks. It operates seamlessly in any modern web browser, featuring offline local mock databases and a dual-provider live API integration.

---

## 🏆 Hackathon Category: Learning & Education

This application has been developed and optimized for the **Learning & Education** track:
*   **Target Audience**: Middle & High School students (Classes 8-12).
*   **Core Purpose**: Helps learners break down complex topics (Math, Physics, Biology, Earth Science) using custom multi-level explanations and immediate interactive self-assessments.
*   **Key Educational Features**: Interactive conceptual tutorials, "Explain Like I'm 10" (ELI10) analogies, and interactive 5-question multiple choice (MCQ) quiz decks with real-time feedback and explanation cards.

---

## 📋 Compliance with Project Requirements

### 1. What to Create & Functionality
The application is a fully working, self-contained client-side web application. It runs consistently with **zero dependencies or complicated setups** and functions exactly as described:
*   **Home screen** with search portal, interactive suggestion chips, and a visual **Stats Dashboard** summarizing features.
*   **Light/Dark Mode Toggler** in the navbar to swap themes dynamically (saving settings persistently in `localStorage`).
*   **Answer screen** rendering structured concept explanations, real-world examples, key takeaways, and a practice question.
*   **ELI10 Switch** to toggle the reading level from standard textbook terms to simplified, emoji-guided metaphors instantly.
*   **Quiz deck screen** presenting 5 multiple choice questions with active correct/incorrect highlighting and feedback scores.
*   **History Drawer** cached locally in the browser to easily revisit past searches.
*   **Settings Modal** to configure API keys.

### 2. Platforms
*   The project runs on **all modern web browsers** (Chrome, Edge, Safari, Firefox) on both **desktop and mobile devices** using a responsive, fluid design.
*   It can be run locally by simply opening the `index.html` file or by hosting it on any static file server.

### 3. Third-Party Integrations & API Routing
The application uses a dual-provider client-side AI integration supporting two leading AI models:
*   **Gemini API** (`gemini-2.5-flash`)
*   **OpenAI API** (`gpt-4o-mini` with strict JSON schemas)
*   **Authorization Compliance**: The app does not leak or misuse API keys. API keys are either input manually by the user or read from local storage, saving them securely in the user's private browser context (`localStorage`).

---

## 🚀 How to Run and Verify

### Direct Browser Execution
Navigate to the project root folder and open **`index.html`** in any web browser.

### Via Local Server (Recommended for API queries)
Run a local static web server to execute the project files in a secured origin context:
```powershell
# In PowerShell / terminal:
python -m http.server 8000

# Open in browser:
http://localhost:8000
```

---

## 📂 Project Structure

*   **`index.html`**: Semantic layout declaring home portal, answer cards, quiz slides, history drawer, and settings modal.
*   **`style.css`**: Design system specifying Outfit/Plus Jakarta Sans typography, glassmorphic styles, hover micro-interactions, and loader keyframes.
*   **`app.js`**: Core controller coordinating view routing, localStorage state, option select feedback, and quiz score calculations.
*   **`mock-data.js`**: Local database containing pre-baked mock responses for common topics (*Quadratic Equations, Photosynthesis, Newton's Laws, Water Cycle, Pythagorean Theorem, Linear Equations*) for instant offline demonstration.
*   **`gemini-api.js`**: API service file handling prompt structures, schema mappings, and fetch routing to Gemini or OpenAI endpoints depending on key headers.
