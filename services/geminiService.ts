import { GoogleGenAI } from "@google/genai";

// NOTE: In a real app, never expose keys on client side. This assumes a secure env or proxy.
// For this demo, we use the environment variable if available.
const API_KEY = process.env.API_KEY || ''; 

const createClient = () => {
    if (!API_KEY) return null;
    return new GoogleGenAI({ apiKey: API_KEY });
};

export const generateCoachingTip = async (context: string): Promise<string> => {
  const ai = createClient();
  if (!ai) return "AI Coaching unavailable. Please configure API Key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Act as a compassionate leadership coach for the Humanthinking Growth App. 
      Context: ${context}. 
      Provide a brief, actionable, and empathetic coaching tip (max 2 sentences) for a manager dealing with this context.`,
    });
    return response.text || "Keep up the good work!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate coaching tip at this moment.";
  }
};

export const improveOKR = async (objective: string): Promise<string> => {
    const ai = createClient();
    if (!ai) return "AI Service unavailable.";
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analyze this objective: "${objective}". 
        Rewrite it to be more aspirational, inspiring, and clear, following OKR best practices. 
        Return only the rewritten objective text.`,
      });
      return response.text || objective;
    } catch (error) {
      console.error("Gemini Error:", error);
      return objective;
    }
  };