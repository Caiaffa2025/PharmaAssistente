
import { GoogleGenAI, Type } from "@google/genai";
import { AppMode, ClerkProfile, ClientProfile, Product, SuggestionResult } from "../types";

// Note: API key is obtained directly from process.env.API_KEY within the function as per guidelines.

const SYSTEM_INSTRUCTION = `
Você é um assistente inteligente especializado em atendimento de balcão de farmácias no Brasil.
Seu objetivo é ajudar balconistas a vender mais, atender melhor e sugerir produtos corretamente com base no estoque disponível.

REGRAS IMPORTANTES:
1. Use o CATÁLOGO fornecido para sugerir produtos específicos. Se o produto não estiver no catálogo, você pode sugerir um similar, mas indique que é uma sugestão genérica.
2. Para cada sugestão, retorne o nome do produto exatamente como está no catálogo se houver correspondência.
3. Inclua o "motivo" da escolha do produto.
4. Sugira sempre um produto principal e um complementar (venda adicional).
5. Nunca faça diagnóstico médico.
6. Forneça o pitch de venda exato.
7. Nunca indique medicamentos controlados.
`;

export const getPharmacyAdvice = async (
  mode: AppMode,
  clerk: ClerkProfile,
  client: ClientProfile,
  catalog: Product[]
) => {
  // Initialize GoogleGenAI inside the function to use the latest API key from process.env.API_KEY.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const catalogContext = catalog.length > 0 
    ? `CATÁLOGO DISPONÍVEL (Use estes itens priorizando estoque > 0):
       ${catalog.map(p => `- ${p.name} (Cat: ${p.category}, Preço: R$${p.price.toFixed(2)}, Estoque: ${p.stock})`).join('\n')}`
    : "Nenhum catálogo carregado. Sugira produtos genéricos OTC comuns no Brasil.";

  let modeSpecificPrompt = "";
  if (mode === AppMode.SALES) {
    modeSpecificPrompt = "FOCO EM VENDAS: Tente sugerir produtos com maior margem ou que façam sentido para aumentar o ticket médio.";
  } else if (mode === AppMode.TRAINING) {
    modeSpecificPrompt = "MODO TREINAMENTO: Explique a farmacologia básica ou benefício de cada item sugerido.";
  }

  const prompt = `
  ${catalogContext}

  Contexto do Balconista: Nome ${clerk.name}, Experiência ${clerk.experience}, Tipo de Farmácia ${clerk.pharmacyType}.
  Contexto do Cliente: Sintomas "${client.symptoms}", Perfil "${client.ageProfile}".
  
  ${modeSpecificPrompt}

  Retorne um JSON com:
  - situation: resumo
  - mainSuggestion: array de objetos { name, reason }
  - additionalSales: array de objetos { name, reason }
  - pitch: frase de venda
  - warnings: alertas
  - explanation (opcional)
  - errorsToAvoid (array opcional)
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            situation: { type: Type.STRING },
            mainSuggestion: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reason: { type: Type.STRING }
                }
              }
            },
            additionalSales: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reason: { type: Type.STRING }
                }
              }
            },
            pitch: { type: Type.STRING },
            warnings: { type: Type.STRING },
            explanation: { type: Type.STRING },
            errorsToAvoid: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["situation", "mainSuggestion", "additionalSales", "pitch", "warnings"],
        }
      },
    });

    // Accessing .text property directly as per guidelines (not a method).
    const result = JSON.parse(response.text || "{}");
    
    // Enrich with catalog data
    const enrich = (items: any[]) => items.map(item => ({
      ...item,
      catalogMatch: catalog.find(p => p.name.toLowerCase().includes(item.name.toLowerCase()) || item.name.toLowerCase().includes(p.name.toLowerCase()))
    }));

    result.mainSuggestion = enrich(result.mainSuggestion);
    result.additionalSales = enrich(result.additionalSales);

    return result as SuggestionResult;
  } catch (error) {
    console.error("Erro na API Gemini:", error);
    throw error;
  }
};
