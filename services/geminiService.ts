import { GoogleGenAI } from "@google/genai";
import { SEOInputData, STRICT_RULES_PROMPT } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey });

export const generateSEOReport = async (data: SEOInputData): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  // Format existing pages for the prompt
  const existingPagesText = data.existingPages.length > 0 
    ? data.existingPages.map(page => `- URL: ${page.url} (Topic: ${page.topic})`).join('\n')
    : "None provided";

  // Construct the full prompt
  const prompt = `
${STRICT_RULES_PROMPT}

INPUTS YOU WILL RECEIVE:
- Blog Title: ${data.blogTitle}
- Banner Image Description: ${data.bannerImageDesc}
- Existing Pages for Interlinking:
${existingPagesText}

- Full Blog Content:
${data.blogContent}
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No response generated.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate SEO report.");
  }
};
