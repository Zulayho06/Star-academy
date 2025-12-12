import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIContent = async (prompt: string, language: string): Promise<string> => {
  try {
    const modelId = 'gemini-2.5-flash';
    
    // Enrich prompt with system context
    const enrichedPrompt = `
      You are an intelligent assistant for "Star Academy", an educational center. 
      The project author is Xolmurodov Elyorjon.
      Please respond in the following language: ${language}.
      
      User Request: ${prompt}
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: enrichedPrompt,
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Error connecting to Star Academy AI. Please try again later.";
  }
};
