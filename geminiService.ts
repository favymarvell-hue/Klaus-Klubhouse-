
import { GoogleGenAI, Type } from "@google/genai";
import { StoryAnalysis, Character, Panel } from "../types";

// Note: API key is now handled directly in the function calls as per guidelines

export const analyzeStory = async (text: string): Promise<StoryAnalysis> => {
  // Always initialize GoogleGenAI with a named parameter using process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following story excerpt and convert it into a high-drama Manhwa (webtoon) storyboard. 
    Focus on capturing the aesthetic, emotional intensity, and character dynamics typical of premium romance manhwa.
    Break the story into 5-8 vivid panels. 
    
    Story: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          characters: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                visualTraits: { type: Type.STRING, description: "Key visual features for AI image generation consistency" }
              },
              required: ["name", "description", "visualTraits"]
            }
          },
          panels: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                description: { type: Type.STRING },
                visualPrompt: { type: Type.STRING, description: "A detailed prompt for generating a manhwa-style illustration" },
                dialogue: { type: Type.STRING },
                narrative: { type: Type.STRING }
              },
              required: ["id", "description", "visualPrompt"]
            }
          }
        },
        required: ["title", "summary", "characters", "panels"]
      }
    }
  });

  try {
    // Extracting text output using the .text property as per guidelines
    const jsonStr = response.text;
    if (!jsonStr) throw new Error("No response text from Gemini");
    const data = JSON.parse(jsonStr.trim());
    return data as StoryAnalysis;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Failed to analyze story");
  }
};

export const generateManhwaImage = async (panel: Panel, characters: Character[]): Promise<string> => {
  // Always initialize GoogleGenAI with a named parameter using process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Build a character context to ensure visual consistency
  const characterContext = characters.map(c => `${c.name}: ${c.visualTraits}`).join(", ");
  
  const fullPrompt = `High-quality Manhwa art style, webtoon aesthetic, digital painting, vibrant lighting, emotional atmosphere. 
  Scene: ${panel.visualPrompt}. 
  Characters involved: ${characterContext}. 
  Style: Sharp lines, soft gradients, Korean webtoon aesthetic. 
  No text in the image. High resolution.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: fullPrompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "9:16", // Classic webtoon vertical feel
      }
    }
  });

  // Iterate through parts to find the image part as per guidelines
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      const base64EncodeString: string = part.inlineData.data;
      return `data:image/png;base64,${base64EncodeString}`;
    }
  }

  throw new Error("No image data returned from Gemini");
};
