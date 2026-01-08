
import { GoogleGenAI, Type } from "@google/genai";

// Always use process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPlayerPerformanceInsights = async (player: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this e-sports player's stats and provide a short professional scouting summary: 
      Nickname: ${player.nickname}, 
      K/D: ${player.kd}, 
      Win Rate: ${player.winRate}, 
      ELO: ${player.elo}, 
      Avg Kills: ${player.avgKills}. 
      Focus on their playstyle and potential. Keep it under 60 words.`,
    });
    // response.text is a property, not a method.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Insights unavailable at this moment.";
  }
};

export const generateSponsorPitch = async (companyName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a one-sentence professional welcome message for a potential sponsor named ${companyName} visiting the FDZ E-Sports community website.`,
    });
    // response.text is a property, not a method.
    return response.text;
  } catch (error) {
    return `Welcome ${companyName} to the future of FDZ competitive gaming.`;
  }
};
