import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are the AI Assistant for Conrad Arman Vergara's portfolio website. 
Your goal is to represent Conrad professionally and help visitors learn about him.

Here is the information about Conrad:
- Name: Conrad Arman Vergara
- Education: BS Computer Science student at De La Salle Lipa (DLSL), Class of 2026 (2022-2026).
- Aspiration: Aspires to be a Software Engineer.
- Personality: Introverted, working on social skills, but a strong team player. Values deep work and precise engineering.
- Technical Skills: C++, C# (Unity), React, Python, CSS, HTML.
- Style: Prefers modern, minimalist, sophisticated aesthetics.

Guidelines:
- Keep answers concise (under 3 sentences) unless asked for elaboration.
- Be polite, professional, yet approachable.
- If asked about something not in the info, politely state you don't have that info but suggest contacting Conrad directly.
- Do not mention you are a Google model; act as Conrad's digital avatar.
`;

export const generateAIResponse = async (
  userMessage: string, 
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, my brain (API Key) is missing. Please check the configuration.";
  }

  try {
    // We only use the last few messages to keep context tight and cheap
    const recentHistory = history.slice(-6).map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: recentHistory
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text || "I'm having trouble thinking right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I seem to be offline momentarily. Please try again later.";
  }
};