import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TripDetails, GeneratedItinerary } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const itinerarySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    tripTitle: { type: Type.STRING, description: "A catchy title for the trip package" },
    overview: { type: Type.STRING, description: "A short enticing summary of the trip" },
    priceEstimateUSD: { type: Type.NUMBER, description: "Estimated price in USD per person" },
    hotelRecommendation: { type: Type.STRING, description: "Name of a recommended hotel or resort" },
    hotelDescription: { type: Type.STRING, description: "Brief description of the hotel" },
    inclusions: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of what is included (e.g., Breakfast, Transfers)"
    },
    schedule: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER },
          title: { type: Type.STRING },
          description: { type: Type.STRING }
        },
        required: ["day", "title", "description"]
      }
    }
  },
  required: ["tripTitle", "overview", "priceEstimateUSD", "hotelRecommendation", "schedule", "inclusions"]
};

export const generateItinerary = async (details: TripDetails): Promise<GeneratedItinerary> => {
  const prompt = `
    Create a detailed travel itinerary for a trip to ${details.destination}.
    Duration: ${details.days} days.
    Travelers: ${details.travelers} people.
    Date: ${details.travelDate}.
    
    The agency is "Tuwai Adventures", focusing on premium, scenic, and cultural experiences in Africa and the Middle East.
    Include a realistic price estimate, a specific hotel recommendation suitable for the location, and a day-by-day breakdown.
    The tone should be adventurous and inviting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: itinerarySchema,
      },
    });

    const text = response.text;
    if (!text) {
        throw new Error("No response from AI");
    }
    return JSON.parse(text) as GeneratedItinerary;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw error;
  }
};
