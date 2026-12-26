import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

interface SignalScoringResult {
  score: number;
  reasoning: string;
  sentiment: string;
}

/**
 * AI Scoring Layer for Trading Signals
 * Uses Gemini Pro 3.1 to validate quant setups against market context.
 */
export const scoreSignal = async (
  symbol: string, 
  type: 'BUY' | 'SELL', 
  price: number,
  indicators: any,
  marketContext: string
): Promise<SignalScoringResult> => {
  try {
    const prompt = `
      As a Senior Quantitative Hedge Fund Trader, analyze the following trading setup:
      
      Symbol: ${symbol}
      Type: ${type}
      Entry: ${price}
      Indicators: ${JSON.stringify(indicators)}
      Market Context: ${marketContext}
      
      Rules:
      1. Score from 0-100 based on setup quality.
      2. Factor in trend alignment (EMA 50/200), momentum (MACD/RSI), and volatility.
      3. Be highly critical. Reject setups with poor risk/reward or counter-trend characteristics.
      
      Output JSON format:
      {
        "score": number,
        "reasoning": "detailed explanation of why the setup was accepted or rejected",
        "sentiment": "BULLISH" | "BEARISH" | "NEUTRAL"
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
            sentiment: { type: Type.STRING }
          },
          required: ["score", "reasoning", "sentiment"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Gemini Scoring Error:", error);
    return {
      score: 50,
      reasoning: "AI analysis unavailable. Technical base score utilized.",
      sentiment: "NEUTRAL"
    };
  }
};
