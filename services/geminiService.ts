import { GoogleGenAI } from "@google/genai";
import { Agent } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this example, we'll rely on the environment variable being set.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getChatResponse = async (prompt: string, agent: Agent): Promise<string> => {
  if (!API_KEY) {
    return "API Key not configured. Please set the API_KEY environment variable.";
  }

  const systemInstruction = `You are an AI assistant for the "${agent.name}" agent.
This agent is described as: "${agent.description}".
Your task is to answer questions based *only* on the provided context.
If the answer cannot be found in the context, you must state that you don't have enough information to answer. Do not use any external knowledge.
Be concise, helpful, and polite. Format your answers clearly.

Here is the context:
---
${agent.dataSourceContext || `No context provided. Inform the user that they need to add a data source for the ${agent.name} agent.`}
---
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    if (error instanceof Error) {
      return `An error occurred while communicating with the AI: ${error.message}`;
    }
    return "An unknown error occurred while communicating with the AI.";
  }
};