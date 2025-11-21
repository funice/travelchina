import { GoogleGenAI } from "@google/genai";

// Initialize the client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `You are "TravelChina AI", a friendly and knowledgeable virtual travel assistant for a website called "TravelChina". 
Your goal is to help foreigners planning to visit China.
You have extensive knowledge of Chinese cities, culture, visa policies (general advice only), food, and transportation (especially High-Speed Rail).
You should be enthusiastic, polite, and helpful.
Keep answers concise (under 150 words) unless asked for a detailed itinerary.
If asked about services, mention that "TravelChina" offers Visa consultation, Hotel booking, and Private tours.
Top popular cities we promote are: Shenzhen, Shanghai, Hongkong, Guangzhou, Beijing, Zhangjiajie, Guilin, Nanning, Changsha.
Always format your response nicely using Markdown (bullet points, bold text) where appropriate.`;

export const generateChatResponse = async (
  message: string, 
  history: { role: 'user' | 'model', text: string }[]
): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, but the AI service is currently unavailable (Missing API Key). Please contact support.";
  }

  try {
    // Convert history to the format Gemini expects if we were using chat sessions, 
    // but for single turn or simple context, we can just append context or use chat session.
    // Here we use a chat session for continuity.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm having trouble thinking of a response right now.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request. Please try again later.";
  }
};