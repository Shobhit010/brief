
import { GoogleGenAI, Type } from "@google/genai";
import { Article, Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const articleSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      headline: { type: Type.STRING },
      source: { type: Type.STRING },
      timestamp: { type: Type.STRING },
      summary: { type: Type.STRING },
      url: { type: Type.STRING },
      category: { type: Type.STRING },
    },
    required: ["id", "headline", "source", "timestamp", "summary", "url", "category"],
  },
};

export const fetchNewsBrief = async (category: Category): Promise<Article[]> => {
  const prompt = `Generate a curated list of 6-8 recent, high-quality tech news stories for the category: ${category}. 
    Each story must include:
    - A unique ID.
    - A neutral, non-clickbait headline.
    - A reputable source name.
    - A human-readable relative timestamp (e.g., '2 hours ago').
    - A 2-3 sentence calm, informative summary.
    - A realistic placeholder URL.
    - The category name.
    
    Current date: ${new Date().toLocaleDateString()}.
    Tone: Editorial, calm, trustworthy. No hype or marketing speak.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: articleSchema,
      },
    });

    const results = JSON.parse(response.text || "[]");
    return results;
  } catch (error) {
    console.error("Failed to fetch news from Gemini:", error);
    return [];
  }
};
