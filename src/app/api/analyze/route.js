import { NextResponse } from 'next/server';
import { GoogleGenAI, Type, Schema } from '@google/genai';

/**
 * ============================================================================
 * ARCHITECTURE & DESIGN NOTES: ECO-RECEIPT AGENT BACKEND
 * ============================================================================
 * This Next.js API Route serves as the primary Agentic Execution Engine.
 * 
 * Key Course Concepts Demonstrated:
 * 1. Multimodal Inputs: We process raw unstructured image data (receipts) 
 *    directly using Gemini 2.5's vision capabilities.
 * 2. Structured Outputs: We enforce a deterministic `responseSchema`. By binding
 *    the LLM to a strict JSON structure, we ensure the frontend receives
 *    reliably parsable data, a critical pattern for robust AI applications.
 * 3. Security: Implements MIME type validation, 5MB file limits, and API Key
 *    structure validation to secure the backend against malicious inputs.
 * ============================================================================
 */

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('receipt');

    if (!file) {
      return NextResponse.json({ error: 'No receipt file provided' }, { status: 400 });
    }

    // SECURITY FEATURE: Input Validation (MIME type checking)
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type. Only JPEG, PNG, and WEBP are allowed.' }, { status: 400 });
    }

    // SECURITY FEATURE: Input Validation (File size limiting to 5MB)
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File size exceeds the 5MB limit.' }, { status: 413 });
    }

    // SECURITY FEATURE: API Key structure validation
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || (!apiKey.startsWith('AIza') && !apiKey.startsWith('AQ.'))) {
      return NextResponse.json({ error: 'Server configuration error: Invalid API key format.' }, { status: 500 });
    }

    // Initialize the new Google Gen AI SDK
    const ai = new GoogleGenAI({ apiKey: apiKey });
    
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
