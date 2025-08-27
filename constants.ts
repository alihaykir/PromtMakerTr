import { Program } from './types';

export const PROGRAMS: Program[] = [
  {
    id: 'midjourney',
    name: 'Midjourney',
    logo: 'https://img.icons8.com/fluency/48/000000/galaxy.png',
    description: 'Sanatsal ve stilize edilmiş, yüksek kaliteli görseller oluşturur.',
  },
  {
    id: 'dalle3',
    name: 'DALL-E 3',
    logo: 'https://img.icons8.com/plasticine/100/paint-palette.png',
    description: 'Doğal dil girdilerini anlayan yaratıcı ve esnek bir model.',
  },
  {
    id: 'stablediffusion',
    name: 'Stable Diffusion',
    logo: 'https://img.icons8.com/pulsar-line/48/brain.png',
    description: 'Açık kaynaklı, özelleştirilebilir ve çok çeşitli stiller üretebilir.',
  },
  {
    id: 'comfyui',
    name: 'ComfyUI',
    logo: 'https://img.icons8.com/wired/64/FFFFFF/flow-chart.png',
    description: 'Düğüm tabanlı arayüzüyle karmaşık ve tekrarlanabilir iş akışları oluşturun.',
  },
  {
    id: 'flux',
    name: 'Flux',
    logo: 'https://img.icons8.com/plasticine/100/gears.png',
    description: 'Deneysel ve modüler bir yapıya sahip, esnek ve güçlü bir AI modeli.',
  },
];

export const PROMPT_SUGGESTIONS = {
  style: ['Photorealistic', 'Anime', 'Cyberpunk', 'Steampunk', 'Impressionism', 'Abstract', 'Minimalist', 'Fantasy Art', 'Concept Art'],
  artist: ['Van Gogh', 'Salvador Dali', 'H.R. Giger', 'Hayao Miyazaki', 'Greg Rutkowski', 'Artgerm', 'Alphonse Mucha'],
  mood: ['Mysterious', 'Joyful', 'Melancholic', 'Serene', 'Chaotic', 'Epic', 'Dreamlike', 'Ominous'],
  composition: ['Close-up', 'Wide shot', 'Eye-level', 'Low-angle', 'Dutch angle', 'Symmetrical', 'Asymmetrical', 'Rule of thirds'],
  lighting: ['Cinematic lighting', 'Studio lighting', 'Soft light', 'Hard light', 'Volumetric lighting', 'Rim lighting', 'Neon glow', 'Golden hour'],
  colorScheme: ['Vibrant', 'Monochromatic', 'Pastel', 'Dark and moody', 'Complementary colors', 'Analogous colors', 'Triadic colors'],
  detailLevel: ['Highly detailed', 'Intricate details', '8k resolution', 'Sharp focus', 'Simple', 'Clean lines'],
};