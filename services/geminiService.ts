
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GeneratedPaletteResponse, ChatMessage, Palette } from "../types";

// Initialize Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePaletteFromMood = async (mood: string): Promise<GeneratedPaletteResponse> => {
  const model = "gemini-2.5-flash";
  
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      paletteName: { type: Type.STRING, description: "A creative name for the palette" },
      description: { type: Type.STRING, description: "A short description of the vibe" },
      colors: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING, description: "Hex color code" },
        description: "An array of 5 hex color codes"
      }
    },
    required: ["paletteName", "description", "colors"]
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: `Generate a cohesive color palette of 5 hex codes based on the mood, style, or theme: "${mood}". 
      Ensure the colors work well together.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(text) as GeneratedPaletteResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback in case of error to keep UI functional
    return {
      paletteName: "Error Fallback",
      description: "Could not generate palette. Using default fallback.",
      colors: ["#FF5733", "#C70039", "#900C3F", "#581845", "#2C0424"]
    };
  }
};

export const chatWithColorBot = async (history: ChatMessage[], newMessage: ChatMessage, activePalette?: Palette | null): Promise<string> => {
    const model = "gemini-2.5-flash";
    
    // Helper to format a message part
    const formatPart = (msg: ChatMessage) => {
        const parts: any[] = [];
        if (msg.text) parts.push({ text: msg.text });
        
        if (msg.image) {
            // Strip data url prefix for API
            const base64Data = msg.image.split(',')[1];
            parts.push({
                inlineData: {
                    mimeType: 'image/png', // Assuming png/jpeg compatible
                    data: base64Data
                }
            });
        }

        if (msg.audio) {
            const [header, base64Data] = msg.audio.split(',');
            // Extract mime type from "data:audio/webm;base64" or default to mp3
            const mimeType = header.match(/:(.*?);/)?.[1] || 'audio/mp3';
            
            parts.push({
                inlineData: {
                    mimeType: mimeType,
                    data: base64Data
                }
            });
        }
        return parts;
    };

    let systemInstruction = "You are Color Bot, a helpful AI assistant specializing in color theory, web design, and accessibility. You can analyze images for color palettes and listen to audio requests. Keep answers concise, helpful, and professional.";

    if (activePalette) {
        systemInstruction += `\n\n[Current Context Palette]\nName: "${activePalette.name}"\nColors: [${activePalette.colors.join(', ')}]\nDescription: ${activePalette.description || 'User selected palette'}.\n\nThe user is currently looking at or working with this palette. Use this context to answer questions about specific colors, harmony, or usage.`;
    }

    // Format history for the API
    const contents = [
        { 
            role: 'user', 
            parts: [{ text: systemInstruction }] 
        },
        ...history.map(msg => ({
            role: msg.role,
            parts: formatPart(msg)
        })),
        { role: 'user', parts: formatPart(newMessage) }
    ];

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: contents
        });
        return response.text || "I'm not sure how to answer that color question right now.";
    } catch (error) {
        console.error("Chat Error:", error);
        return "I'm having trouble connecting to the color spectrum right now. Please try again.";
    }
};
