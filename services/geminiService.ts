
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AdContent, AspectRatio } from "../types";

export const generateAdCopy = async (productName: string, description: string): Promise<AdContent> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Create high-converting ad copy for this product:
    Name: ${productName}
    Description: ${description}
    
    Provide a punchy headline, a brief subheadline, a clear CTA, a detailed visual prompt for an image generator (aesthetic, photorealistic), and suggested theme colors (Hex).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING },
          subheadline: { type: Type.STRING },
          cta: { type: Type.STRING },
          imagePrompt: { type: Type.STRING },
          accentColor: { type: Type.STRING, description: "A vibrant hex color for the CTA button" },
          textColor: { type: Type.STRING, description: "Suggested text hex color, usually #FFFFFF or #000000" }
        },
        required: ["headline", "subheadline", "cta", "imagePrompt", "accentColor", "textColor"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateHeroImage = async (prompt: string, aspectRatio: AspectRatio, usePro: boolean = false): Promise<string> => {
  // Always create a new instance to ensure the most up-to-date API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Use gemini-2.5-flash-image for standard/free tier, and gemini-3-pro-image-preview for pro/paid tier
  const model = usePro ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
  
  const response = await ai.models.generateContent({
    model: model,
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio,
        // imageSize 1K/2K/4K is only supported for pro model
        ...(usePro ? { imageSize: "1K" } : {})
      }
    }
  });

  let imageUrl = '';
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  if (!imageUrl) throw new Error("No image was generated");
  return imageUrl;
};
