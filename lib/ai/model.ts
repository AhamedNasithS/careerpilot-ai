import { google } from "@ai-sdk/google";

export const aiModel = google(
  process.env.GEMINI_MODEL || "gemini-3.8-flash"
);