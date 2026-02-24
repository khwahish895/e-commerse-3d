import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getProductRecommendation(cartItems: string[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user has the following items in their cart: ${cartItems.join(', ')}. 
      Recommend one more product type (e.g., Headphones, Smart Watch, Desk Lamp) that would complement these items. 
      Provide a catchy 1-sentence reason why. Return as JSON: { "recommendation": "Product Name", "reason": "Catchy reason" }`,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Error:", error);
    return { recommendation: "Premium Accessories", reason: "Elevate your collection with our latest drops." };
  }
}
