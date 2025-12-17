import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDailyEcoTip = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a short, single sentence, actionable, and motivating eco-friendly tip for a daily habit tracker app. Do not use quotes.",
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error fetching tip:", error);
    return "Reuse your water bottle today to save plastic!";
  }
};

export const getPlanetFact = async (): Promise<{ fact: string; metric: string }> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: "Generate a global environmental stat of the day in JSON format with two keys: 'fact' (a short sentence) and 'metric' (a short number/value related to it, e.g. '400ppm' or '+1.5°C').",
        config: { responseMimeType: 'application/json' }
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching fact:", error);
    return { fact: "Global recycling rates vary significantly by country.", metric: "19%" };
  }
};

export const analyzeHabits = async (habitsList: string[]): Promise<string> => {
    if (habitsList.length === 0) return "Start logging habits to get AI insights!";
    
    try {
        const prompt = `I have completed these eco-habits today: ${habitsList.join(', ')}. Give me a 1-sentence encouraging feedback.`;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text.trim();
    } catch (e) {
        return "Great job making a difference today!";
    }
}
