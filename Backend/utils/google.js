import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
// console.log(process.env.GEMINI_API_KEY);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const getAIResponse = async (message) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
    });

    return response.text;
  } catch (err) {
    console.error(err);
    return "Something went wrong";
  }
};

export default getAIResponse;