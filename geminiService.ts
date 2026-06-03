
import { GoogleGenAI, Type } from "@google/genai";
import { ColorHSL, AIFeedback } from "./types";
import { hslToCss } from "./constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const evaluatePalette = async (
  palette: ColorHSL[], 
  challenge: string, 
  mood: string
): Promise<AIFeedback> => {
  const paletteStrings = palette.map(hslToCss).join(", ");
  const prompt = `
    你是一位資深的色彩設計大師。
    目前的挑戰任務是：${challenge}
    目標氛圍是：${mood}
    學生提供的配色方案（HSL 格式）：${paletteStrings}

    請根據色彩學原理（如對比度、調和感、情緒傳達）評估這組配色。
    請給出 0-100 的分數，並提供具體的中文點評與改進建議。
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "美感評分 (0-100)" },
          comments: { type: Type.STRING, description: "整體評價" },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "具體的改進建議清單"
          },
        },
        required: ["score", "comments", "suggestions"],
      },
    },
  });

  return JSON.parse(response.text);
};
