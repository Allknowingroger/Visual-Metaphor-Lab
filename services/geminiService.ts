
import { GoogleGenAI, Type } from "@google/genai";
import { MetaphorSuggestion } from "../types";

const API_KEY = process.env.API_KEY || "";

export const brainstormMetaphors = async (idea: string): Promise<MetaphorSuggestion[]> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Transform this complex idea into 3 distinct minimalist visual metaphors for a thought-leader post.
    Idea: "${idea}"
    
    The metaphors should be:
    - Minimalist
    - Symbolic
    - Emotionally resonant
    - High-performing for social media
    
    Provide each suggestion with a title, a brief description of the visual meaning, and a detailed image generation prompt.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            visualPrompt: { type: Type.STRING }
          },
          required: ["title", "description", "visualPrompt"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse JSON from Gemini", e);
    return [];
  }
};

export const generateVisual = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A professional, high-end, minimalist conceptual visual for a thought leadership post. ${prompt}. 
          Style: Zen-inspired, clean lines, high negative space, calm muted color palette (sage, slate, bone white, or soft beige). 
          Composition: Central focus, clear symbolism, no cluttered background. 
          Quality: 4k, photographic but stylized, ultra-sharp focus. 
          Aspect Ratio: 1:1 square.`
        }
      ]
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data found in response");
};
