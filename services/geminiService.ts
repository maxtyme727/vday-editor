
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GenerationConfig } from "../types";

export const generateImage = async (config: GenerationConfig): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const referenceParts = config.references.map(ref => ({
    inlineData: {
      mimeType: 'image/png',
      data: ref.base64.split(',')[1],
    },
  }));

  const stylePrompt = config.preset ? ` Apply this style: ${config.preset.prompt}.` : '';
  const finalPrompt = `Using the attached reference images as the primary subject and stylistic guide, generate a new image that: ${config.prompt}.${stylePrompt} Maintain strong visual consistency with the subject's features, environment, and mood found in the reference images. Ensure a professional, high-quality romantic aesthetic.`;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        ...referenceParts,
        { text: finalPrompt }
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data found in response");
};
