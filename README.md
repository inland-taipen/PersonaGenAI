# Scaler Minds — Persona AI Chatbot

> Chat with the founders and instructors of Scaler Academy — Anshuman Singh, Abhimanyu Saxena, and Kshitij Mishra — powered by Google Gemini.

![Scaler Minds Chatbot](./screenshot.png)

## 🚀 Live Demo

**[→ Live App on Vercel](https://scaler-minds.vercel.app)**

---

## 📖 Overview

Scaler Minds lets you have real, persona-faithful conversations with three of Scaler's most prominent figures. Each persona has a deeply researched system prompt with few-shot examples, chain-of-thought reasoning, and hard constraints — so the responses genuinely sound like the person.

| Persona | Role | Personality |
|---|---|---|
| **Anshuman Singh** | Co-founder, Scaler & InterviewBit | Direct, data-driven, startup mindset |
| **Abhimanyu Saxena** | Co-founder, Scaler & InterviewBit | Thoughtful, product-minded, philosophical |
| **Kshitij Mishra** | Head of Instructors, Scaler | Energetic teacher, Socratic method, DSA expert |

---

## ✨ Features

- 🎭 **3 fully-researched AI personas** with distinct voices and styles
- 💬 **Real conversations** via Google Gemini 1.5 Flash API
- 🔄 **Persona switcher** — switching resets context and re-renders the UI
- 💡 **Suggestion chips** — persona-specific quick-start questions
- ⌨️ **Typing indicator** while the API call is in progress
- ⚠️ **Graceful error handling** — user-friendly messages for API/network errors
- 📱 **Fully responsive** — works on mobile and desktop
- 🔑 **Secure key management** — API key stored in session storage, never committed to source

---

## 🛠 Tech Stack

- **Frontend:** Vanilla HTML, CSS (custom design system), JavaScript (ES Modules)
- **AI:** Google Gemini 1.5 Flash API
- **Deployment:** Vercel (static hosting)
- **No build step required** — pure browser-native code

---

## 🏃 Local Setup

### Prerequisites
- A [Google Gemini API key](https://aistudio.google.com/app/apikey) (free tier available)
- Any HTTP server (Python, Node `serve`, VS Code Live Server, etc.)

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/scaler-minds.git
cd scaler-minds

# 2. Copy the environment example (optional — key is entered at runtime)
cp .env.example .env

# 3. Serve the app locally
npx serve . -p 5173
# OR
python3 -m http.server 5173

# 4. Open http://localhost:5173 in your browser
# 5. Enter your Gemini API key in the modal that appears
```

> **Note:** The API key is entered in the browser UI at runtime and stored in `sessionStorage`. It is never written to disk or committed to the repository.

---

## 📁 Project Structure

```
scaler-minds/
├── index.html          # App shell, semantic HTML
├── style.css           # Complete design system (dark mode, CSS vars, responsive)
├── app.js              # Main controller — state, UI, event handlers
├── personas.js         # System prompts for all 3 personas
├── api.js              # Gemini API integration & error handling
├── .env.example        # Environment variable template (no real keys)
├── .gitignore          # Prevents .env and node_modules from being committed
├── prompts.md          # Annotated system prompts — design decisions explained
├── reflection.md       # 300–500 word reflection on the assignment
└── README.md           # This file
```

---

## 🔐 Security

- **No API key is hardcoded** in source code
- `.env` is listed in `.gitignore`
- The API key is passed at runtime via a browser modal and stored in `sessionStorage` (cleared when tab closes)
- `.env.example` contains only placeholder values

---

## 🚢 Deployment

This is a pure static site — no build step needed.

### Deploy to Vercel
```bash
npx vercel --prod
```

### Deploy to Netlify
Drag-and-drop the project folder to [app.netlify.com/drop](https://app.netlify.com/drop).

---

## 📚 Documentation

- [`prompts.md`](./prompts.md) — All three system prompts with inline annotations explaining every design choice
- [`reflection.md`](./reflection.md) — Personal reflection on what worked, GIGO lessons, and future improvements

---

## 🙏 Attribution

This project was built as Assignment 01 for the **Prompt Engineering** module at **Scaler Academy**.

The personas are based on publicly available information about real individuals (LinkedIn, YouTube talks, podcasts, Scaler blog). All conversations are clearly AI-generated and do not represent the actual views of Anshuman Singh, Abhimanyu Saxena, or Kshitij Mishra.
