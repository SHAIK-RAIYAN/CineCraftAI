import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

// --- Configuration for Gemini (for text analysis) ---
if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY not set in environment");
}
const genAI = new GoogleGenerativeAI((process.env.GEMINI_API_KEY || "").trim());

// --- Configuration for Stability AI (for image generation) ---
if (!process.env.STABILITY_API_KEY) {
  console.error("STABILITY_API_KEY not set in environment");
}
const STABILITY_KEY = (process.env.STABILITY_API_KEY || "").trim();
const STABILITY_API_HOST = "https://api.stability.ai";

/**
 * Analyzes the script using Gemini to create a single, detailed prompt
 * for a multi-panel storyboard image.
 * @param script The movie script text.
 * @returns A promise that resolves to a single string prompt or null.
 */
async function getStoryboardPromptFromScript(
  script: string
): Promise<string | null> {
  // Using 'gemini-pro' as it's a stable and widely available model.
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    Analyze the following movie script and create a single, highly detailed prompt for an image generation AI to create a full storyboard page.

    The prompt must describe a complete storyboard page with 6 panels arranged in a 2x3 grid.

    INSTRUCTIONS FOR THE PROMPT:
    1.  **Overall Style:** Start by defining the overall aesthetic. It MUST be "A professional film storyboard page, clean black and white line art sketch, with clear character actions and expressive faces. Minimalist background to focus on the characters. Consistent art style across all panels."
    2.  **Layout:** Describe the panel layout: "A six-panel storyboard laid out in a simple 2x3 grid."
    3.  **Panel Descriptions:** From the script, select 6 key sequential moments (an establishing shot, rising action, a character close-up, a key action, a reaction, a cliffhanger). For EACH of the 6 panels, provide a concise but vivid description including:
        * The panel position (e.g., "Top-left panel:").
        * The camera shot (e.g., "Wide shot establishing the scene," "Medium close-up on the protagonist's determined face").
        * The character(s), their specific action or pose, and their emotion.
        * Key background elements.

    The final output must be ONE SINGLE STRING, not JSON or a list. This single string will be the complete prompt.

    SCRIPT:
    ---
    ${script}
    ---
    `;

  try {
    const result = await model.generateContent(prompt);
    const responseText = await result.response.text();
    return responseText.trim();
  } catch (error) {
    console.error("Error creating storyboard prompt:", error);
    return null;
  }
}

/**
 * Generates an image using the Stability AI API.
 * @param imagePrompt The detailed prompt for the storyboard page.
 * @returns A promise that resolves to a base64 encoded image string or null.
 */
async function generateImage(imagePrompt: string): Promise<string | null> {
  const apiUrl = `${STABILITY_API_HOST}/v2beta/stable-image/generate/sd3`;
  const formData = new FormData();
  formData.append("prompt", imagePrompt);
  formData.append("aspect_ratio", "16:9");
  formData.append("style_preset", "line-art");
  formData.append("output_format", "png");

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${STABILITY_KEY}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Stability AI API failed with status: ${response.status}`);
      console.error("Error body:", errorBody);
      throw new Error(`Stability API error: ${response.statusText}`);
    }

    const responseJSON = await response.json();
    const base64Data = responseJSON.image;

    return base64Data ? `data:image/png;base64,${base64Data}` : null;
  } catch (error) {
    console.error("Error during Stability AI image generation fetch:", error);
    return null;
  }
}

/**
 * API endpoint handler for generating the storyboard.
 */
export async function POST(req: NextRequest) {
  try {
    const { script } = await req.json();
    if (!script) {
      return NextResponse.json(
        { error: "Script is required" },
        { status: 400 }
      );
    }

    // Step 1: Get a single, powerful prompt for the entire storyboard page.
    const storyboardPrompt = await getStoryboardPromptFromScript(script);

    if (!storyboardPrompt) {
      return NextResponse.json(
        { error: "Could not generate a prompt from the script." },
        { status: 500 }
      );
    }

    // Step 2: Generate ONE image using the detailed storyboard prompt.
    const image = await generateImage(storyboardPrompt);

    if (!image) {
      return NextResponse.json(
        {
          error:
            "Could not generate storyboard image. Check Stability AI API key and credits.",
        },
        { status: 500 }
      );
    }

    // Return the single generated image in an array, as the frontend expects.
    return NextResponse.json({ images: [image] });
  } catch (error) {
    console.error("Error in POST /api/generate-storyboard:", error);
    const message = (error as any)?.message || "An unknown error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
