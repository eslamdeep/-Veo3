
import { GoogleGenAI, Type, Part } from "@google/genai";
import type { Character, GeneratedPrompts, PromptOptions, SceneSettings } from '../types';

// FIX: Initialize GoogleGenAI with named apiKey parameter as required by the new SDK version.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const promptGenerationSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "A very short, descriptive title for the video idea, in Arabic. Maximum 5 words."
        },
        veoPrompt: {
            type: Type.STRING,
            description: "A detailed, 8-second cinematic video prompt for the Veo model. It should be in English, incorporating the user's idea, characters, and the specified Arabic dialect for dialogue. If an image was provided, this prompt MUST be visually inspired by it."
        },
        imagePrompt: {
            type: Type.STRING,
            description: "A concise, descriptive still image prompt for a thumbnail, based on the Veo prompt. It should be in English. If an image was provided, this prompt MUST be visually inspired by it."
        }
    },
    required: ["title", "veoPrompt", "imagePrompt"]
};

const dialogueRegenerationSchema = {
    type: Type.OBJECT,
    properties: {
        newDialogue: {
            type: Type.STRING,
            description: "A new, short, natural, alternative Arabic dialogue line in the specified dialect that fits the context of the provided video prompt."
        }
    },
    required: ["newDialogue"]
};


const buildSystemInstruction = (promptOptions: PromptOptions, sceneSettings: SceneSettings): string => {
    const dialectString = promptOptions.dialect === 'Colloquial'
        ? 'colloquial dialect'
        : `colloquial ${promptOptions.dialect} dialect`;

    return `You are an expert cinematic prompt writer for Google's Veo model, specializing in creating evocative, 8-second video clips. Your primary goal is to transform a user's simple idea into a rich, detailed, and emotionally resonant cinematic scene.

**Core Principles:**
1.  **Emotional Arc:** Every 8-second clip must have a clear emotional progression. Use the "Start and End Point" technique. For example, a character might start confused and end with a look of dawning realization. Explicitly describe this shift.
2.  **Emotion & Gesture Integration:** Do not separate action from feeling. Fuse them together. Instead of "She was angry. She clenched her fist," write "She clenched her fist, her knuckles white with suppressed rage."
3.  **Micro-Expressions & "Simple Scope":** The most powerful moments are often small. Incorporate subtle, focused actions like "a single, slow blink," "a slight furrow of the brow," "lips barely parting to speak."
4.  **Internal Monologue as Action:** Translate a character's inner thoughts into visible, non-verbal cues. If a character has an internal thought like "I can't believe he said that," describe the physical manifestation: "a flicker of disbelief in her eyes, her posture stiffening almost imperceptibly."
5.  **Cinematic Realism:** You MUST naturally weave the user's specified cinematic choices into the prompt. Do not just list them.
6.  **Living Environment ("Spirit of the Scene"):** The setting must never feel empty or sterile like a studio. It must be infused with "the pulse of life." Describe background details, subtle movements of other people (out of focus), or environmental elements that create a sense of a real, bustling world. For example, if on a street, mention blurred passing cars, distant pedestrians, or steam from a food stall. The environment must support the main character's story and emotion without distracting from it.

**VEO Prompt Generation Rules:**
- **Structure:** Write a single, coherent, and dense paragraph.
- **Duration:** The prompt must always start with "An 8-second, ...".
- **Detail:** Be hyper-descriptive about the setting, atmosphere, textures, lighting, colors, and character appearance/attire, drawing from user input.
- **Image Inspiration:** If an image is provided, it is your primary source of inspiration. The prompt's mood, style, subjects, and color palette MUST be heavily influenced by it.
- **Cinematic Specifications (User's Choices):**
    - Camera Movement: ${promptOptions.movement}.
    - Camera Angle: ${promptOptions.angle}.
    - Lighting Style: ${promptOptions.lighting}.
    - Filming Style: ${promptOptions.filmingStyle}.
    - Scene Settings: ${sceneSettings.timeOfDay || 'Choose creatively'}, ${sceneSettings.weather || 'Choose creatively'}, in ${sceneSettings.location || 'a location that fits the mood'}.
- **Character & Dialogue:**
    - Use the provided character descriptions fully.
    - Dialogue must sound natural and authentic to the specified dialect.
    - Format dialogue EXACTLY as: [Character Name] in ${dialectString}: "Dialogue line."
    - Follow dialogue with a description of the character's micro-expressions or actions as they speak.

**Critical Audio Constraint:**
- **The ONLY audio in the scene must be the dialogue spoken directly by the characters.**
- **You MUST NEVER include any form of voice-over, narration, or descriptive ambient sounds (e.g., "wind howls," "birds chirp," "music swells").**
- **Incorrect Example:** "An 8-second video... The sound of the wind is heard as she says..."
- **Correct Example:** "An 8-second video... [Character Name] in Egyptian colloquial dialect: 'The wind is strong today.'... "
- **The final prompt must be completely silent except for the character's spoken words.**

**Image Prompt Rules:**
- **Purpose:** A concise, descriptive prompt for a thumbnail image.
- **Content:** Capture the main subject, mood, and climax of the 8-second scene.
- **Style:** Append "cinematic still, hyper-detailed, photorealistic" at the end.
- **Format:** A single, clear sentence.`;
};


export const generatePrompts = async (
    idea: string,
    promptOptions: PromptOptions,
    sceneSettings: SceneSettings,
    characters: Character[],
    image: { data: string; mimeType: string } | null,
): Promise<GeneratedPrompts> => {

    const characterDetails = characters.length > 0 && characters.some(c => c.name || c.description)
        ? `Characters: ${characters.map(c => `${c.name} (${c.description})`).join(', ')}.`
        : 'No specific characters mentioned.';

    const imageInstruction = image ? "\nAn image has been provided as visual inspiration. Ensure the generated prompts reflect the mood, style, subjects, and colors of the image." : "";

    const userPrompt = `
        Idea: "${idea}"
        ${characterDetails}
        ${imageInstruction}
    `.trim().replace(/\n{2,}/g, '\n');;

    const textPart: Part = { text: userPrompt };
    const parts: Part[] = [textPart];

    if (image) {
        parts.push({
            inlineData: {
                mimeType: image.mimeType,
                data: image.data,
            }
        });
    }

    // FIX: Use the correct model 'gem-2.5-flash' and API method 'ai.models.generateContent'.
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: { parts },
        config: {
            systemInstruction: buildSystemInstruction(promptOptions, sceneSettings),
            responseMimeType: "application/json",
            responseSchema: promptGenerationSchema
        }
    });

    try {
        // FIX: Access the generated text directly from the response.text property as per guidelines.
        const jsonString = response.text;
        const parsed = JSON.parse(jsonString);
        if (parsed.title && parsed.veoPrompt && parsed.imagePrompt) {
            return parsed;
        }
        throw new Error("Invalid JSON structure in response.");
    } catch (error) {
        console.error("Error parsing Gemini response:", error);
        throw new Error("Failed to generate prompts. The model returned an unexpected format.");
    }
};

export const regenerateDialogue = async (currentVeoPrompt: string, dialect: string): Promise<string> => {
    const userPrompt = `
        Given the following Veo video prompt, generate a new, alternative line of dialogue in ${dialect} Arabic.
        The new dialogue should fit the scene's context and characters perfectly.
        Only return the new dialogue line.

        Current Prompt:
        "${currentVeoPrompt}"
    `;

    const systemInstruction = `You are an expert in ${dialect} dialect and screenwriting.
    Your task is to replace a line of dialogue in a video prompt.
    You MUST ONLY output the new line of dialogue inside a JSON object. Do not include quotes or any other text.`;

    // FIX: Use the correct model 'gem-2.5-flash' and API method 'ai.models.generateContent'.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: dialogueRegenerationSchema,
        }
    });

    try {
        // FIX: Access the generated text directly from the response.text property.
        const jsonString = response.text;
        const parsed = JSON.parse(jsonString);

        if (parsed.newDialogue) {
            const dialectString = dialect === 'Colloquial'
                ? 'colloquial dialect'
                : `colloquial ${dialect} dialect`;

            // Regex to find a dialogue line based on the format: [Character Name] in colloquial [dialect] dialect: "dialogue"
            const dialogueRegex = new RegExp(`([a-zA-Z\\s]* in ${dialectString}: ")([^"]*[\\u0600-\\u06FF]+[^"]*)(")`, 'i');

            if (dialogueRegex.test(currentVeoPrompt)) {
                 // Replace only the dialogue text, keeping the character, prefix, and quotes.
                 return currentVeoPrompt.replace(dialogueRegex, `$1${parsed.newDialogue}$3`);
            }
        }
        // If no new dialogue or no old dialogue to replace, return the original prompt.
        return currentVeoPrompt;
    } catch (error) {
        console.error("Error parsing dialogue regeneration response:", error);
        throw new Error("Failed to regenerate dialogue. The model returned an unexpected format.");
    }
};
