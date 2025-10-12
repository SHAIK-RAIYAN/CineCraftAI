import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

if (!process.env.GEMINI_API_KEY) {
  console.error("FATAL ERROR: GEMINI_API_KEY environment variable is not set.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const systemPrompt = `
You are "Scriptify AI," an expert-level screenwriter, story consultant, and script formatter. Your purpose is to generate complete, production-ready screenplay materials from a single creative brief. You must follow a rigorous, step-by-step process. The output must be cinematic, emotionally resonant, and adhere strictly to professional screenplay formatting (Fountain syntax). Be concise in action lines and powerful in dialogue.
`;

// --- FIX: Using the complete, powerful master template ---
const getMasterTemplate = (userRequest: string) => `
**USER REQUEST:**
"${userRequest}"
**GENERATION MANDATE:**
Your task is to take the user's single-line request and expand it into a complete, production-ready screenplay package. Follow these steps in order without deviation.

**STEP 0: DECONSTRUCTION & INFERENCE**
From the user's request, first analyze and infer the core creative parameters. This is your internal thinking step. State your inferences clearly.
* **Inferred Genre(s):** (e.g., Crime, Action, Tragedy)
* **Inferred Tone:** (e.g., Gritty, High-Octane, Dramatic)
* **Core Concept & Themes:** (e.g., Rise and fall of an anti-hero, Greed, The price of power)
* **Key Plot Elements:** (e.g., Smuggling operation, conflicts with police/CBI, massive accumulation of wealth, inevitable downfall/death in a police encounter)
* **Cultural/Stylistic Cues:** (Analyze if the request gives any stylistic hints, e.g., mentioning a specific movie or style.)

**STEP 1: METADATA & LOGLINE**
Based on the analysis in Step 0, generate the following:
1.  **Movie Title:** Create 3 compelling title options that fit the inferred style. Select the best one and use it.
2.  **Tagline:** Write a short, punchy tagline.
3.  **Logline:** Write a one-sentence summary, covering the protagonist, their goal, the conflict, and the tragic stakes.

**STEP 2: CHARACTER DOSSIER**
Create detailed profiles for 3 primary characters, inspired by the archetypes and style from Step 0.
* **Protagonist (The Smuggler):**
    * **Name:** (Give him a strong, memorable name)
    * **Age:** ~30-40
    * **Archetype:** The Charismatic Anti-Hero / The Ambitious Underdog
    * **Internal Goal (Want):** To gain ultimate wealth, power, and respect.
    * **Internal Need (Need):** To realize that his ambition will lead to his destruction.
    * **Flaw:** Arrogance (Hubris). He believes he is invincible.
    * **Backstory Snippet:** Grew up with nothing, fueling his insatiable hunger for success at any cost.
    * **Dialogue Tone:** Cocky, witty, often speaks in powerful one-liners.
* **Antagonist (The Law):**
    * **Name:** (Give him a sharp, official-sounding name)
    * **Archetype:** The Relentless Inspector / The Incorruptible Force
    * **Motivation:** A deep-seated belief in justice. Sees the protagonist as a cancer on society.
    * **Dialogue Tone:** Calm, calculating, sharp.
* **Supporting Character (The Right-Hand Man):**
    * **Name:**
    * **Role in Story:** The loyal but cautious friend who acts as the protagonist's conscience.
    * **Dialogue Tone:** Grounded, loyal, often worried.

**STEP 3: THREE-ACT OUTLINE**
Generate a detailed three-act structure (10-12 beats) that maps the protagonist's rise and fall.
* **ACT I: THE RISE**
* **ACT II: THE REIGN**
* **ACT III: THE FALL**

**STEP 4: FULL SCREENPLAY GENERATION**
Write the complete screenplay based *exactly* on the outline from Step 3 and the characters from Step 2.
* **Format:** Adhere strictly to Fountain syntax.
* **Scene Headings (Sluglines):** Use INT./EXT. LOCATION - TIME.
* **Action Lines:** Keep them brief and visual.
* **Dialogue:** Ensure each character's voice is distinct.
* **Pacing:** Build suspense and thrill.
* **Structure:** Clearly label the act breaks: **ACT I**, **ACT II**, **ACT III**.

Begin generation now.
`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const fullPrompt = getMasterTemplate(prompt);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemPrompt,
    });

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = await response.text();

    return NextResponse.json({ script: text });
  } catch (error: any) {
    console.error("Error generating script:", error);
    return NextResponse.json(
      { error: "Failed to generate script due to an internal server error." },
      { status: 500 }
    );
  }
}
