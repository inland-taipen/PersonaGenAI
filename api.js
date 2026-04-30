/**
 * api.js — Supports Gemini (Google) and Groq as providers
 * Switch providers in config.js by changing PROVIDER = "gemini" | "groq"
 */

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.1-8b-instant"; // 14,400 req/day free

/**
 * Main entry point — routes to the right provider
 */
export async function callAPI(provider, systemPrompt, history, userMessage, apiKey) {
  if (provider === "groq") {
    return callGroqAPI(systemPrompt, history, userMessage, apiKey);
  }
  return callGeminiAPI(systemPrompt, history, userMessage, apiKey);
}

// ────────────────────────────────────────────────
// Gemini
// ────────────────────────────────────────────────
async function callGeminiAPI(systemPrompt, history, userMessage, apiKey) {
  const contents = [];

  for (const msg of history) {
    contents.push({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    });
  }
  contents.push({ role: "user", parts: [{ text: userMessage }] });

  const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.85,
        topP: 0.92,
        maxOutputTokens: 250,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(friendlyError(response.status, err?.error?.message));
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty response from AI. Please try again.");
  return text.trim();
}

// ────────────────────────────────────────────────
// Groq (OpenAI-compatible endpoint)
// ────────────────────────────────────────────────
async function callGroqAPI(systemPrompt, history, userMessage, apiKey) {
  const messages = [{ role: "system", content: systemPrompt }];

  for (const msg of history) {
    messages.push({ role: msg.role === "assistant" ? "assistant" : "user", content: msg.content });
  }
  messages.push({ role: "user", content: userMessage });

  const response = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      temperature: 0.85,
      max_tokens: 250,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(friendlyError(response.status, err?.error?.message));
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty response from AI. Please try again.");
  return text.trim();
}

// ────────────────────────────────────────────────
// Shared error formatting
// ────────────────────────────────────────────────
function friendlyError(status, raw) {
  if (status === 401 || status === 403) return "API key is invalid. Check your config.js.";
  if (status === 429) return "Rate limit reached. Wait a minute or switch to Groq in config.js.";
  if (status >= 500) return "AI service is temporarily down. Please try again shortly.";
  return raw || `API error (${status})`;
}

export function validateApiKeyFormat(key) {
  return typeof key === "string" && key.trim().length > 10;
}
