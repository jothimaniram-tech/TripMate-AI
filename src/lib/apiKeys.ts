export function getGeminiKey(): string | null {
  return import.meta.env.VITE_GEMINI_API_KEY || null;
}

export function getSerpApiKey(): string | null {
  return import.meta.env.VITE_SERPAPI_API_KEY || null;
}
