
import { GoogleGenAI, Type } from "@google/genai";
import { SmartSolution } from "../types";

// Solves a complex mathematical or logical problem using the Gemini 3 Pro model.
export const solveSmartProblem = async (problem: string): Promise<SmartSolution> => {
  // Always initialize GoogleGenAI with the API key directly from environment variables.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Solve the following mathematical or logical problem: "${problem}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          result: {
            type: Type.STRING,
            description: "The final numerical or logical answer.",
          },
          explanation: {
            type: Type.STRING,
            description: "A concise summary of the solution logic.",
          },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Step-by-step breakdown of the solution.",
          },
        },
        required: ["result", "explanation", "steps"],
      },
    },
  });

  try {
    // Access the generated text using the .text property as per guidelines.
    const jsonStr = response.text?.trim() || '{}';
    const data = JSON.parse(jsonStr);
    return data as SmartSolution;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("I couldn't calculate that solution. Please try rephrasing.");
  }
};
