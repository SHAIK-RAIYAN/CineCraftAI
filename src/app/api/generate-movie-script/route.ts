import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

// Ensure the API key is set in your environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const systemPrompt = `
You are "Scriptify AI," an expert-level screenwriter, story consultant, and script formatter. Your purpose is to generate complete, production-ready screenplay materials from a single creative brief. You must follow a rigorous, step-by-step process. The output must be cinematic, emotionally resonant, and adhere strictly to professional screenplay formatting (Fountain syntax). Be concise in action lines and powerful in dialogue.
`;

const masterTemplate = (
  idea: string,
  genre: string,
  tone: string,
  runtime: string,
  elements: string,
  audience: string
) => `
**Creative Brief:**
* **Core Idea:** "${idea}"
* **Genre:** "${genre}"
* **Tone:** "${tone}"
* **Desired Runtime:** "${runtime}"
* **Key Elements to Include:** "${elements}"
* **Target Audience:** "${audience}"
* **Output Format:** "Fountain"

**Generation Mandate:**
Follow these steps in order without deviation.

**STEP 1: METADATA & LOGLINE**
Generate the following creative metadata:
1.  **Movie Title:** Create 3 compelling title options. Select the best one and use it.
2.  **Tagline:** Write a short, punchy tagline for the movie poster.
3.  **Logline:** Write a one-sentence summary of the story, covering the protagonist, their goal, the conflict, and the stakes.

**STEP 2: CHARACTER DOSSIER**
Create detailed profiles for 3-4 primary characters.
* **Protagonist (Hero/Heroine):**
    * **Name:**
    * **Age:**
    * **Archetype:** (e.g., The Reluctant Hero, The Anti-Hero)
    * **Internal Goal (Want):** (What they think they want)
    * **Internal Need (Need):** (What they actually need for character growth)
    * **Flaw:** (A critical character flaw that hinders them)
    * **Backstory Snippet:** (A brief, relevant piece of their past that informs their actions)
    * **Dialogue Tone:** (e.g., Cynical, weary, clipped, formal)
* **Antagonist (Villain):**
    * **Name:**
    * **Archetype:** (e.g., The Mastermind, The Zealot, The Beast)
    * **Motivation:** (A powerful, understandable, and violent reason for their actions. Make it compelling, not just "evil.")
    * **Connection to Protagonist:** (How do they personally connect or contrast with the hero?)
    * **Dialogue Tone:** (e.g., Eloquent, menacing, condescending, frantic)
* **Supporting Character(s):** (e.g., Mentor, Ally, Love Interest)
    * **Name:**
    * **Role in Story:** (How do they help or hinder the protagonist?)
    * **Dialogue Tone:**

**STEP 3: THREE-ACT OUTLINE**
Generate a detailed three-act structure with a total of 10-12 key plot points (beats). For each beat, provide a one-line description, location, time, and the core purpose of the scene.
* **ACT I: THE SETUP (~25%)**
    * **Beat 1 (Opening Image):**
    * **Beat 2 (Inciting Incident):**
    * **Beat 3 (Debate / Refusal of the Call):**
    * **Beat 4 (Break into Act II):**
* **ACT II: THE CONFRONTATION (~50%)**
    * **Beat 5 (New World / Promise of the Premise):**
    * **Beat 6 (Midpoint Twist):** A major revelation that changes the stakes.
    * **Beat 7 (Bad Guys Close In):**
    * **Beat 8 (All Is Lost):** The protagonist's lowest point.
* **ACT III: THE RESOLUTION (~25%)**
    * **Beat 9 (Dark Night of the Soul):**
    * **Beat 10 (Break into Act III / The Final Plan):**
    * **Beat 11 (Climax):** The final confrontation.
    * **Beat 12 (Final Image):** A mirror of the opening image, showing change.

**STEP 4: FULL SCREENPLAY GENERATION**
Write the complete screenplay based *exactly* on the outline from Step 3.
* **Format:** Adhere strictly to Fountain syntax.
* **Scene Headings (Sluglines):** Use INT./EXT. LOCATION - TIME (e.g., INT. DETECTIVE'S OFFICE - NIGHT).
* **Action Lines:** Keep them brief, visual, and present tense. Include essential camera directions where critical for storytelling (e.g., A CLOSE UP on the ticking clock).
* **Dialogue:** Ensure each character's voice is distinct, matching their profile from Step 2. Subtly reveal character and advance the plot through dialogue.
* **Pacing:** Build suspense and thrill. End scenes on a question or a moment of tension to keep the reader hooked.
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

    const fullPrompt = masterTemplate(
      prompt,
      "Thriller, Sci-Fi Noir",
      "Dark, Gritty, Suspenseful",
      "90 minutes",
      "A major plot twist at the midpoint, a race-against-time climax, a morally ambiguous protagonist, a villain with a justifiable (to them) motive.",
      "Adults who enjoy complex mystery and sci-fi films."
    );

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: systemPrompt,
    });

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ script: text });
  } catch (error) {
    console.error("Error generating script:", error);
    return NextResponse.json(
      { error: "Failed to generate script" },
      { status: 500 }
    );
  }
}
