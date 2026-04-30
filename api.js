/**
 * api.js — Groq API integration
 */

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.1-8b-instant"; // 14,400 req/day free

/**
 * Main entry point — calls Groq API
 */
export async function callAPI(systemPrompt, history, userMessage, apiKey) {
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
  if (status === 429) return "Rate limit reached. Please wait a minute.";
  if (status >= 500) return "AI service is temporarily down. Please try again shortly.";
  return raw || `API error (${status})`;
}

export function validateApiKeyFormat(key) {
  return typeof key === "string" && key.trim().length > 10;
}
