import { GoogleGenAI } from "@google/genai";

// Initialize the client. 
// Note: In a production Telegram Mini App, the API Key should ideally be proxied 
// through your backend to prevent exposure, or restricted heavily if used client-side.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateImageWithGemini = async (prompt: string): Promise<string> => {
  try {
    // Using gemini-2.5-flash-image as the efficient model for this task
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        // Nano banana models don't use responseMimeType or responseSchema for images
        // We rely on inlineData in the response
      }
    });

    // Iterate through parts to find the image data
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts || parts.length === 0) {
      throw new Error("Контент не сгенерирован. Возможно, модель перегружена или запрос был отфильтрован.");
    }

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        const base64EncodeString = part.inlineData.data;
        // Construct the data URL
        return `data:image/png;base64,${base64EncodeString}`;
      }
    }

    // If no image was found, check if the model returned a text explanation (e.g., safety refusal)
    const textPart = parts.find(p => p.text);
    if (textPart && textPart.text) {
      throw new Error(`Генерация заблокирована: ${textPart.text}`);
    }

    throw new Error("В ответе не найдено изображение");

  } catch (error: any) {
    console.error("Gemini Image Generation Error:", error);
    // Re-throw the error with a clean message for the UI
    throw new Error(error.message || "Не удалось сгенерировать изображение");
  }
};