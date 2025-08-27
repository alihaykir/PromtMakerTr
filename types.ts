export interface Program {
  id: string;
  name: string;
  logo: string;
  description: string;
}

export interface PromptData {
  basePrompt: string;
  style: string;
  artist: string;
  mood: string;
  composition: string;
  lighting: string;
  colorScheme: string;
  detailLevel: string;
  negativePrompt: string;
  comfyLayers: string;
  fluxWorkflow: string;
}