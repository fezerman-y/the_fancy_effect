import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCreativeText = async (topic: string, style: string): Promise<string> => {
  try {
    const prompt = `Write a short, punchy, and visually evocative phrase or sentence (max 15 words) about "${topic}". 
    The style should be "${style}". 
    Do not use quotes. Just the text. 
    Examples:
    - "Wake up, Neo."
    - "The system is broken."
    - "Dream in code."
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || "System Error: Inspiration not found.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection lost. Reconnecting...";
  }
};
