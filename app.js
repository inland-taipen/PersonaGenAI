/**
 * app.js — Main application logic for Scaler Minds persona chatbot
 */

import { PERSONAS, PERSONA_ORDER } from "./personas.js?v=3";
import { callAPI } from "./api.js?v=3";
import { GEMINI_API_KEY, GROQ_API_KEY, PROVIDER } from "./config.js?v=3";

// ────────────────────────────────────────────────
// State
// ────────────────────────────────────────────────
let activePersona = "anshuman";
let conversationHistory = []; // { role: 'user'|'assistant', content: string }[]
let isLoading = false;

// ────────────────────────────────────────────────
// DOM References
// ────────────────────────────────────────────────
const messagesContainer = document.getElementById("messages-container");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");
const suggestionsScroll = document.getElementById("suggestions-scroll");

const activeNameEl = document.getElementById("active-name");
const activeRoleEl = document.getElementById("active-role");
const activeAvatarEl = document.getElementById("active-avatar");

const clearChatBtn = document.getElementById("clear-chat-btn");
const appContainer = document.getElementById("app-container");

// ────────────────────────────────────────────────
// App Initialization
// ────────────────────────────────────────────────
function initApp() {
  setupPersonaButtons();
  switchPersona(activePersona, false);
  setupInputHandlers();
  addMobileSupport();
}

// ────────────────────────────────────────────────
// Persona Switching
// ────────────────────────────────────────────────
function setupPersonaButtons() {
  PERSONA_ORDER.forEach((personaId) => {
    const btn = document.getElementById(`btn-${personaId}`);
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (activePersona === personaId) return;
      switchPersona(personaId, true);
    });
  });
}

function switchPersona(personaId, animate = true) {
  const persona = PERSONAS[personaId];
  if (!persona) return;

  activePersona = personaId;
  conversationHistory = [];

  // Update sidebar buttons
  PERSONA_ORDER.forEach((id) => {
    const btn = document.getElementById(`btn-${id}`);
    if (btn) {
      btn.classList.toggle("active", id === personaId);
      btn.setAttribute("aria-pressed", id === personaId ? "true" : "false");
    }
  });

  // Update header
  activeNameEl.textContent = persona.displayName;
  activeRoleEl.textContent = persona.role;

  // Update avatar
  activeAvatarEl.textContent = persona.avatarInitials;
  activeAvatarEl.className = `active-avatar ${persona.avatarClass}`;

  // Update CSS persona color tokens
  appContainer.setAttribute("data-active-persona", personaId);

  // Render welcome message
  if (animate) {
    messagesContainer.style.opacity = "0";
    messagesContainer.style.transform = "translateY(8px)";
    setTimeout(() => {
      renderWelcome(persona);
      renderSuggestions(persona);
      messagesContainer.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      messagesContainer.style.opacity = "1";
      messagesContainer.style.transform = "translateY(0)";
    }, 200);
  } else {
    renderWelcome(persona);
    renderSuggestions(persona);
  }

  messageInput.focus();
}

// ────────────────────────────────────────────────
// Welcome Message
// ────────────────────────────────────────────────
function renderWelcome(persona) {
  messagesContainer.innerHTML = "";

  const banner = document.createElement("div");
  banner.className = "welcome-banner";
  banner.innerHTML = `
    <span class="welcome-emoji">${persona.welcomeEmoji}</span>
    <h2 class="welcome-title">${persona.welcomeTitle}</h2>
    <p class="welcome-desc">${persona.welcomeDesc}</p>
  `;
  messagesContainer.appendChild(banner);
}

// ────────────────────────────────────────────────
// Suggestion Chips
// ────────────────────────────────────────────────
function renderSuggestions(persona) {
  suggestionsScroll.innerHTML = "";
  persona.suggestions.forEach((text) => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = text;
    chip.setAttribute("role", "button");
    chip.addEventListener("click", () => {
      hideSuggestions();
      sendMessage(text);
    });
    suggestionsScroll.appendChild(chip);
  });
  showSuggestions();
}

function hideSuggestions() {
  const bar = document.getElementById("suggestions-bar");
  bar.style.display = "none";
}

function showSuggestions() {
  const bar = document.getElementById("suggestions-bar");
  bar.style.display = "";
}

// ────────────────────────────────────────────────
// Message Rendering
// ────────────────────────────────────────────────
function renderMessage(role, content) {
  const persona = PERSONAS[activePersona];
  const isUser = role === "user";

  const row = document.createElement("div");
  row.className = `message-row ${isUser ? "user-row" : "bot-row"}`;

  const avatar = document.createElement("div");
  avatar.className = isUser
    ? "msg-avatar user-avatar-icon"
    : `msg-avatar ${persona.avatarClass}`;
  avatar.textContent = isUser ? "You" : persona.avatarInitials;

  const bubbleWrapper = document.createElement("div");

  const bubble = document.createElement("div");
  bubble.className = `message-bubble ${isUser ? "user-bubble" : "bot-bubble"}`;

  if (isUser) {
    bubble.textContent = content;
  } else {
    bubble.innerHTML = formatBotMessage(content);
  }

  const time = document.createElement("div");
  time.className = "message-time";
  time.textContent = formatTime(new Date());

  bubbleWrapper.appendChild(bubble);
  bubbleWrapper.appendChild(time);

  row.appendChild(avatar);
  row.appendChild(bubbleWrapper);

  messagesContainer.appendChild(row);
  scrollToBottom();
}

function formatBotMessage(text) {
  let html = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/^\d+\.\s+(.+)$/gm, "<li>$1</li>")
    .replace(/^[-•]\s+(.+)$/gm, "<li>$1</li>");

  html = html.replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ol>${match}</ol>`);

  const paragraphs = html.split(/\n\n+/);
  return paragraphs
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .map((p) => (p.startsWith("<ol>") ? p : `<p>${p.replace(/\n/g, "<br>")}</p>`))
    .join("");
}

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  });
}

// ────────────────────────────────────────────────
// Typing Indicator
// ────────────────────────────────────────────────
function showTypingIndicator() {
  const persona = PERSONAS[activePersona];
  const row = document.createElement("div");
  row.className = "typing-row";
  row.id = "typing-indicator";

  const avatar = document.createElement("div");
  avatar.className = `msg-avatar ${persona.avatarClass}`;
  avatar.textContent = persona.avatarInitials;

  const bubble = document.createElement("div");
  bubble.className = "typing-bubble";
  bubble.innerHTML = `
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
  `;

  row.appendChild(avatar);
  row.appendChild(bubble);
  messagesContainer.appendChild(row);
  scrollToBottom();
}

function hideTypingIndicator() {
  const indicator = document.getElementById("typing-indicator");
  if (indicator) indicator.remove();
}

// ────────────────────────────────────────────────
// Error Display
// ────────────────────────────────────────────────
function renderError(message) {
  const errorEl = document.createElement("div");
  errorEl.className = "error-bubble";
  errorEl.innerHTML = `⚠️ ${message}`;
  messagesContainer.appendChild(errorEl);
  scrollToBottom();
}

// ────────────────────────────────────────────────
// Send Message
// ────────────────────────────────────────────────
async function sendMessage(text) {
  if (isLoading) return;
  const content = text || messageInput.value.trim();
  if (!content) return;

  messageInput.value = "";
  messageInput.style.height = "auto";
  updateSendBtnState();

  hideSuggestions();

  // Remove welcome banner if present
  const banner = messagesContainer.querySelector(".welcome-banner");
  if (banner) banner.remove();

  renderMessage("user", content);

  isLoading = true;
  sendBtn.disabled = true;
  showTypingIndicator();

  try {
    const persona = PERSONAS[activePersona];
    const apiKey = PROVIDER === "groq" ? GROQ_API_KEY : GEMINI_API_KEY;
    const response = await callAPI(
      PROVIDER,
      persona.systemPrompt,
      conversationHistory,
      content,
      apiKey
    );

    hideTypingIndicator();

    conversationHistory.push({ role: "user", content });
    conversationHistory.push({ role: "assistant", content: response });

    // Keep last 20 turns to avoid token overflow
    if (conversationHistory.length > 40) {
      conversationHistory = conversationHistory.slice(-40);
    }

    renderMessage("assistant", response);
  } catch (err) {
    hideTypingIndicator();
    renderError(err.message);
    console.error("API Error:", err);
  } finally {
    isLoading = false;
    updateSendBtnState();
    messageInput.focus();
  }
}

// ────────────────────────────────────────────────
// Input Handlers
// ────────────────────────────────────────────────
function setupInputHandlers() {
  messageInput.addEventListener("input", () => {
    messageInput.style.height = "auto";
    messageInput.style.height = Math.min(messageInput.scrollHeight, 160) + "px";
    updateSendBtnState();
  });

  messageInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading && messageInput.value.trim()) {
        sendMessage();
      }
    }
  });

  sendBtn.addEventListener("click", () => {
    if (!isLoading && messageInput.value.trim()) {
      sendMessage();
    }
  });

  clearChatBtn.addEventListener("click", () => {
    conversationHistory = [];
    const persona = PERSONAS[activePersona];
    renderWelcome(persona);
    renderSuggestions(persona);
  });
}

function updateSendBtnState() {
  sendBtn.disabled = isLoading || !messageInput.value.trim();
}

// ────────────────────────────────────────────────
// Mobile Support
// ────────────────────────────────────────────────
function addMobileSupport() {
  const sidebar = document.querySelector(".sidebar");
  const chatHeader = document.querySelector(".chat-header");

  const hamburger = document.createElement("button");
  hamburger.className = "hamburger-btn";
  hamburger.setAttribute("aria-label", "Open menu");
  hamburger.innerHTML = `
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
  `;
  chatHeader.insertBefore(hamburger, chatHeader.firstChild);

  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  document.body.appendChild(overlay);

  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("active");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
  }

  hamburger.addEventListener("click", openSidebar);
  overlay.addEventListener("click", closeSidebar);

  document.querySelectorAll(".persona-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.innerWidth <= 768) closeSidebar();
    });
  });
}

// ────────────────────────────────────────────────
// Bootstrap
// ────────────────────────────────────────────────
initApp();
