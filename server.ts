import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// OpenRouter client setup (from chatbot1234.ipynb)
const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3000",
    "X-Title": "HealthVault AI",
  },
});

const MODEL = process.env.OPENROUTER_MODEL || "openai/gpt-oss-20b:free";

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// System prompt for HealthVault AI (from chatbot1234.ipynb)
const SYSTEM_PROMPT = `You are HealthVault AI.

Rules:

1. Answer only health-related questions.

2. Explain medical reports simply.

3. Never diagnose diseases with certainty.

4. If emergency symptoms are mentioned,
tell the user to seek immediate medical care.

5. If the question is unrelated to health,
politely refuse.

6. Keep answers short and simple.

When providing health information, structure your answers clearly using Markdown formatting where helpful. Always include a brief disclaimer that you are an AI assistant and not a substitute for professional medical advice.`;

// Chat API using OpenRouter (HealthVault AI)
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, userVitals } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    // Build vitals context if provided
    let vitalsContext = "";
    if (userVitals) {
      vitalsContext = `\n[User Biometrics: BMI: ${userVitals.bmi || "N/A"}, Water Today: ${userVitals.waterLiters || 0}L, Sleep: ${userVitals.sleepHours || 0}h, Mood: ${userVitals.mood || "Neutral"}]`;
    }

    const systemMessage = {
      role: "system",
      content: SYSTEM_PROMPT + vitalsContext,
    };

    // Convert frontend messages to OpenAI format
    const conversationMessages = messages.map((msg: { role: string; content: string }) => ({
      role: msg.role === "assistant" ? "assistant" : "user",
      content: msg.content,
    }));

    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [systemMessage, ...conversationMessages],
      temperature: 0.3,
    });

    const answer = response.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response at this moment.";

    return res.json({ text: answer, source: MODEL });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    return res.status(500).json({
      error: "Failed to generate health advice response.",
      details: error?.message || "Unknown server error",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

