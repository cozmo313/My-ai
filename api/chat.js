import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction:
          "You are my helpful personal AI assistant. Reply clearly, directly, and in the same language the user speaks.",
      },
    });

    return res.status(200).json({ reply: response.text });
  } catch (error) {
    console.error("Gemini API error:", error);
    return res.status(500).json({ error: "Failed to generate response" });
  }
}
