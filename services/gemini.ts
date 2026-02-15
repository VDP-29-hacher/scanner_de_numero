
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PhoneAnalysis } from "../types";

export interface AIInsightResult {
  text: string;
  sources: { title: string; uri: string }[];
}

export const getAIInsight = async (analysis: PhoneAnalysis): Promise<AIInsightResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Agissez en tant qu'expert en cybersécurité et conformité RGPD. 
    Effectuez une recherche en ligne pour voir si ce numéro de téléphone est associé à des arnaques connues, des entreprises légitimes ou des bases de données de spam.
    
    Données techniques du numéro :
    Numéro: ${analysis.number_e164}
    Pays: ${analysis.country}
    Type: ${analysis.lineType}
    Score de Spam Interne: ${analysis.spamScore}/100
    Niveau de Risque: ${analysis.riskLevel}
    Signalements: ${analysis.fraudReports}
    
    Instructions :
    1. Vérifiez la présence du numéro sur des forums de signalement (ex: Pages Jaunes, Tellows, WhoCallsMe).
    2. Identifiez si c'est un numéro de service client officiel.
    3. Fournissez un résumé de sécurité professionnel (max 4 phrases).
    4. Citez vos sources via le mécanisme de grounding.
    
    Répondez en Français.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.2,
      }
    });

    const text = response.text || "Analyse IA non disponible.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = chunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || "Source Web",
        uri: chunk.web?.uri || ""
      }))
      .filter(s => s.uri !== "");

    return { text, sources };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "L'IA n'a pas pu générer de rapport détaillé pour le moment.", sources: [] };
  }
};

export const extractPhoneFromImage = async (base64Image: string): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    // Fix: Explicitly wrap multimodal parts in a contents object per SDK requirements
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image.split(',')[1],
            },
          },
          {
            text: "Extrayez uniquement le numéro de téléphone visible dans cette image. Répondez uniquement avec le numéro au format international (ex: +33612345678). Si aucun numéro n'est trouvé, répondez 'NONE'.",
          },
        ],
      },
    });

    const result = response.text?.trim();
    return result && result !== 'NONE' ? result : null;
  } catch (error) {
    console.error("OCR Error:", error);
    return null;
  }
};
