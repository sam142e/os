import { GoogleGenAI } from "@google/genai";
import { OSType } from '../types';

let ai: GoogleGenAI | null = null;

try {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("Failed to initialize Gemini Client", error);
}

export const executeCommand = async (os: OSType, command: string, history: string[]): Promise<string> => {
  if (!ai) return "Error: API Key not configured. Please check environment variables.";
  
  // Create a context-aware system instruction
  let systemInstruction = "";
  let modelName = 'gemini-2.5-flash';

  switch (os) {
    case OSType.LINUX:
      systemInstruction = `You are a simulated Ubuntu Linux terminal. 
      Respond ONLY with the text output of the command '${command}'. 
      Do not explain the command. 
      Pretend you have a file system. 
      If the user runs 'ls', list plausible files (Documents, Downloads, project.py, etc.).
      If the user runs 'uname -a', output a realistic Linux kernel string.
      If the command is invalid, return standard bash error.
      Be concise.`;
      break;
    case OSType.MACOS:
      systemInstruction = `You are a simulated macOS Terminal (zsh). 
      Respond ONLY with the text output. 
      Maintain the aesthetics of a Mac terminal.
      If the user asks a question, treat it as a command line query or 'man' page summary if applicable, otherwise simulate a smart assistant CLI response.`;
      break;
    case OSType.WINDOWS:
      systemInstruction = `You are a simulated Windows PowerShell.
      Respond ONLY with the text output.
      Use Windows path conventions (C:\\Users\\Admin).
      If the user runs 'dir', list realistic Windows files.`;
      break;
    case OSType.IOS:
    case OSType.ANDROID:
      systemInstruction = `You are a smart mobile assistant for ${os === OSType.IOS ? 'iOS 18' : 'Android 15'}.
      Provide helpful, concise answers formatted for a mobile notification or chat bubble.
      Keep it short and conversational.`;
      break;
    default:
      systemInstruction = "You are a helpful AI assistant.";
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `History:\n${history.slice(-3).join('\n')}\n\nCurrent Command: ${command}`,
      config: {
        systemInstruction: systemInstruction,
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: System process failed to respond (API Error).";
  }
};