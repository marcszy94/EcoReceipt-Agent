import { NextResponse } from 'next/server';
import { GoogleGenAI, Type, Schema } from '@google/genai';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('receipt');

    if (!file) {
      return NextResponse.json({ error: 'No receipt file provided' }, { status: 400 });
    }

    // Initialize the new Google Gen AI SDK
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // Convert file to base64
    const buffer = await file.arrayBuffer();
    const base64Data = Buffer.from(buffer).toString('base64');
    
    // Build the Part object for the new SDK
    const inlineDataPart = {
      inlineData: {
        data: base64Data,
        mimeType: file.type,
      }
    };

    // Define the structured output schema
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        totalCo2e: {
          type: Type.NUMBER,
          description: "The estimated total carbon footprint in kg CO2e of all items."
        },
        items: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the item" },
              category: { type: Type.STRING, description: "Category (e.g., Produce, Dairy, Meat, Packaged Goods)" },
              co2e: { type: Type.NUMBER, description: "Estimated carbon footprint in kg CO2e for this item" },
              sustainableAlternative: { type: Type.STRING, description: "A realistic, brief suggestion for a more sustainable alternative" }
            },
            required: ["name", "category", "co2e"]
          }
        },
        vibeCheckMessage: {
          type: Type.STRING,
          description: "A personalized, encouraging message analyzing their shopping habits. Suggest 1-2 major areas of improvement for sustainability."
        }
      },
      required: ["totalCo2e", "items", "vibeCheckMessage"]
    };

    const prompt = `
      You are the EcoReceipt Agent, an expert in environmental science and sustainable consumerism.
      I have uploaded an image of a grocery receipt.
      1. Extract all the food/grocery items purchased.
      2. Estimate the carbon footprint (CO2e in kg) for each item based on average emissions data (e.g., beef is high, local veggies are low).
      3. Sum the total carbon footprint.
      4. For high-impact items, suggest a sustainable alternative.
      5. Provide an encouraging 'Vibe Check' message summarizing the user's impact.
    `;

    // Call Gemini with Structured Output
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: [
        inlineDataPart,
        prompt
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.2,
      }
    });

    const resultText = response.text;
    const resultJson = JSON.parse(resultText);

    return NextResponse.json(resultJson);
  } catch (error) {
    console.error('Error analyzing receipt:', error);
    return NextResponse.json(
      { error: 'Failed to analyze receipt. Please ensure GEMINI_API_KEY is set and valid.' },
      { status: 500 }
    );
  }
}
