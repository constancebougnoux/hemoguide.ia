
import { GoogleGenAI, Type } from "@google/genai";
import { ClinicalData, AnalysisResult } from "./types";

export const analyzeTEG = async (imageData: string, clinicalData: ClinicalData): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Tu es un expert mondial en hémostase chirurgicale (Chirurgie Cardiaque).
    Analyse ce résultat de viscoélasticité (TEG 6s, ROTEM Sigma/Delta ou Quantra).
    
    CONTEXTE PATIENT :
    - Poids : ${clinicalData.weight}kg
    - Sexe : ${clinicalData.sex}
    - INR pré-op : ${clinicalData.preOpINR || 'Non renseigné'}
    - Plaquettes pré-op : ${clinicalData.preOpPlatelets || 'Non renseigné'} G/L
    - Délai depuis administration protamine : ${clinicalData.timeSinceProtamine || 'Non renseigné'} minutes
    - Urgence : ${clinicalData.isEmergency ? 'OUI' : 'NON'}

    TES MISSIONS :
    1. Identifier les paramètres (R/CT, K/CFT, Alpha, MA/MCF, LY30/ML).
    2. Si c'est un ROTEM, adapte tes seuils (ex: MCF au lieu de MA).
    3. Evaluer le besoin en : Fibrinogène, Plaquettes, PFC/CCP, Protamine.
    4. Calculer les doses précises basées sur le poids de ${clinicalData.weight}kg.
    
    RÉPONSE JSON UNIQUEMENT.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: {
      parts: [
        { text: prompt },
        { inlineData: { mimeType: "image/png", data: imageData.split(',')[1] } }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          extractedParams: {
            type: Type.OBJECT,
            properties: {
              rTime_CT: { type: Type.STRING, description: "R (TEG) ou CT (ROTEM)" },
              kTime_CFT: { type: Type.STRING, description: "K (TEG) ou CFT (ROTEM)" },
              alphaAngle: { type: Type.STRING },
              ma_MCF: { type: Type.STRING, description: "MA (TEG) ou MCF (ROTEM)" },
              ly30_ML: { type: Type.STRING, description: "LY30 (TEG) ou ML (ROTEM)" }
            }
          },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                product: { type: Type.STRING },
                recommended: { type: Type.BOOLEAN },
                dose: { type: Type.STRING },
                rationale: { type: Type.STRING }
              }
            }
          },
          globalSummary: { type: Type.STRING }
        }
      }
    }
  });

  return JSON.parse(response.text || "{}");
};
