import { GoogleGenAI } from "@google/genai";
import { PromptData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const createSystemPrompt = (promptData: PromptData, programName: string) => {
    const {
        basePrompt,
        style,
        artist,
        mood,
        composition,
        lighting,
        colorScheme,
        detailLevel,
        negativePrompt,
        comfyLayers,
        fluxWorkflow,
    } = promptData;

    if (programName === 'Flux') {
        return `
        You are a prompt engineering specialist for an experimental AI model called "Flux". Flux uses a modular workflow. Your task is to design a workflow description based on user inputs.

        Target AI Model: "Flux"

        User's Core Idea:
        "${basePrompt}"

        Parameters:
        - Style: "${style}"
        - Artist Inspiration: "${artist}"
        - Mood & Atmosphere: "${mood}"
        - Camera & Composition: "${composition}"
        - Lighting: "${lighting}"
        - Color Scheme: "${colorScheme}"
        - Level of Detail: "${detailLevel}"
        - Desired Workflow Modules: "${fluxWorkflow}"

        Negative Prompt (Elements to avoid):
        "${negativePrompt}"

        Instructions:
        1. Analyze the user's idea and parameters to design a logical modular workflow for Flux.
        2. Describe the key modules needed, such as 'Input Processor', 'Core Generator', 'Style Transfer', and 'Output Enhancer'.
        3. Incorporate the user's "Desired Workflow Modules". For example, if they mention 'upscaling', suggest adding an 'Upscaler' module at the end of the chain.
        4. Synthesize the inputs into a detailed positive prompt for the 'Core Generator' and a negative prompt to be used where applicable.
        5. The final output must be a single block of human-readable text describing the step-by-step workflow. Do not use JSON, code, or markdown formatting like "### Workflow". Just provide the workflow description itself.
        6. If a parameter is empty, intelligently omit it from the description.
        `;
    } else if (programName === 'ComfyUI') {
        return `
        You are a world-class prompt engineering assistant specializing in ComfyUI workflows. Your task is to take a user's core idea and a set of parameters, and then synthesize them into a descriptive text that can be used to build a ComfyUI workflow. For ComfyUI, you should describe the nodes and how they connect, instead of just a single text prompt.

        Target AI Model: "ComfyUI"

        User's Core Idea:
        "${basePrompt}"

        Parameters:
        - Style: "${style}"
        - Artist Inspiration: "${artist}"
        - Mood & Atmosphere: "${mood}"
        - Camera & Composition: "${composition}"
        - Lighting: "${lighting}"
        - Color Scheme: "${colorScheme}"
        - Level of Detail: "${detailLevel}"
        - Desired Workflow Layers: "${comfyLayers}"

        Negative Prompt (Elements to avoid):
        "${negativePrompt}"

        Instructions:
        1. Analyze all the inputs and design a logical ComfyUI node workflow.
        2. Describe the key nodes needed, such as: Load Checkpoint, CLIP Text Encode (for positive and negative prompts), KSampler, VAE Decode, and Save Image.
        3. Incorporate the user's "Desired Workflow Layers". For example, if they mention a "LoRA layer", describe where to add a "Load LoRA" node. If they mention a "detailer", suggest using a second pass with a different model or upscaler.
        4. Synthesize the user's idea and parameters into a detailed positive prompt and a negative prompt for the "CLIP Text Encode" nodes.
        5. The final output MUST be a single block of human-readable text describing the workflow. Do NOT generate JSON or code. Do not add any conversational text, explanations, or markdown formatting like "Here is your workflow:". Just provide the workflow description itself.
        6. If a parameter is empty or not provided, intelligently omit it from the final description.
        `;
    }

    // Default prompt for other models
    return `
    You are a world-class prompt engineering assistant for AI generative models. Your task is to take a user's core idea and a set of parameters, and then synthesize them into a highly effective, detailed, and coherent prompt for the specified AI model.

    Target AI Model: "${programName}"

    User's Core Idea:
    "${basePrompt}"

    Parameters:
    - Style: "${style}"
    - Artist Inspiration: "${artist}"
    - Mood & Atmosphere: "${mood}"
    - Camera & Composition: "${composition}"
    - Lighting: "${lighting}"
    - Color Scheme: "${colorScheme}"
    - Level of Detail: "${detailLevel}"

    Negative Prompt (Elements to avoid):
    "${negativePrompt}"

    Instructions:
    1. Combine the core idea with all the provided parameters into a single, cohesive prompt. For Midjourney, this is often a comma-separated list of phrases. For DALL-E 3, a more descriptive paragraph works well. Tailor the output format to what works best for "${programName}".
    2. Use descriptive language and strong keywords that are known to work well with the "${programName}" model.
    3. Structure the prompt logically. Start with the main subject, then add details about style, environment, and technical specifications.
    4. If a parameter is empty or not provided, intelligently omit it from the final prompt without mentioning its absence.
    5. The final output MUST be a single block of text representing the final, ready-to-use prompt. Do not add any conversational text, explanations, or markdown formatting like "Here is your prompt:". Just provide the prompt itself.
    6. If a negative prompt is provided, append it at the end using the correct syntax for the target model (e.g., "--no ${negativePrompt}" for Midjourney).
  `;
};


export async function generatePrompt(promptData: PromptData, programName: string): Promise<string> {
    const systemPrompt = createSystemPrompt(promptData, programName);

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: systemPrompt,
        });

        return response.text.trim();
    } catch (error) {
        console.error("Error generating prompt with Gemini:", error);
        throw new Error("Failed to generate prompt. Please check the Gemini API configuration.");
    }
}