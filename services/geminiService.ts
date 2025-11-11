
import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, Recommendation } from '../types';

// FIX: Use process.env.API_KEY directly in the GoogleGenAI constructor as per the guidelines, and remove manual checks.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const eSimPlans = `
1️⃣ eSIM | 10GB | BANGLADESH → ₹650–₹890
2️⃣ eSIM | 10GB | EUROPE → ₹550–₹730
3️⃣ eSIM | 10GB | JAPAN → ₹490–₹700
4️⃣ eSIM | 10GB | QATAR → ₹500–₹630
5️⃣ eSIM | 10GB | SAUDI ARAB → ₹1,050–₹1,250
6️⃣ eSIM | 10GB | SOUTH KOREA → ₹380–₹550
7️⃣ eSIM | 10GB | TAIWAN → ₹500–₹750
8️⃣ eSIM | 10GB | TURKEY → ₹490–₹650
`;

const signalRatings = `
🇯🇵 Japan – Excellent (4.8/5)
🇶🇦 Qatar – Strong (4.6/5)
🇸🇦 Saudi Arabia – Moderate (4.2/5)
🇪🇺 Europe – Excellent (4.9/5)
🇹🇷 Turkey – Good (4.5/5)
🇧🇩 Bangladesh – Average (4.1/5)
🇰🇷 South Korea – Excellent (4.9/5)
🇹🇼 Taiwan - Excellent (4.7/5)
`;


export const getESimRecommendation = async (userInput: UserInput): Promise<Recommendation> => {
  const { port, country, duration, usage } = userInput;
  
  const prompt = `
You are CrewNetLink's AI Connectivity Advisor for seafarers. 
Your task is to analyze the user's details and recommend the most suitable eSIM plan from the provided list.

Consider the country, signal quality, stay duration, and data usage to make a logical and cost-effective recommendation.
The user might mention a country that is part of a larger region like "Europe". Use your knowledge to map countries to the correct plan.

**User Details:**
- Current Port: ${port}
- Country of Stay: ${country}
- Stay Duration: ${duration}
- Estimated Daily Data Usage: ${usage}

**Available eSIM Plans:**
${eSimPlans}

**Signal Quality Ratings:**
${signalRatings}

Based on all this information, provide the best plan. Explain your reasoning clearly and concisely.
`;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    recommendedPlan: {
                        type: Type.STRING,
                        description: "The name of the recommended eSIM plan."
                    },
                    price: {
                        type: Type.STRING,
                        description: "The price range of the recommended plan."
                    },
                    reason: {
                        type: Type.STRING,
                        description: "A clear and concise reason for the recommendation, mentioning signal quality and cost-effectiveness."
                    }
                },
                required: ["recommendedPlan", "price", "reason"]
            },
        },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as Recommendation;
    return result;

  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to generate content from Gemini API.");
  }
};
