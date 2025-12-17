import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPerfumeRecommendation = async (
  query: string,
  availableProducts: Product[]
): Promise<string> => {
  try {
    const productContext = availableProducts
      .map((p) => `- ${p.name} (${p.brand}): ${p.description}. Notes: ${p.notes.join(', ')}`)
      .join('\n');

    const prompt = `
      You are an expert Perfume Sommelier for a luxury boutique.
      
      User Request: "${query}"
      
      Available Inventory:
      ${productContext}
      
      Task: Recommend 1-2 perfumes from our inventory that best match the user's request. 
      Explain WHY you chose them based on the notes and mood. 
      If the user asks something unrelated to perfume, politely steer them back to fragrances.
      Keep the tone sophisticated, evocative, and helpful. Keep it under 100 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "I apologize, I couldn't find a perfect match at this moment. Please browse our collection.";
  } catch (error) {
    console.error("AI Service Error:", error);
    return "Our concierge is currently busy. Please explore our 'Floral' collection for popular choices.";
  }
};

export const getProductEnhancement = async (productName: string, notes: string[]) => {
    try {
        const prompt = `Write a short, poetic 1-sentence marketing hook for a perfume called "${productName}" containing notes of ${notes.join(', ')}.`;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (e) {
        return "";
    }
}
