export const COMPOSITION_ID = "F35IsoArmas30s";
export const OUTPUT_NAME = "f35-iso-armas-30s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 900; // 30s exatos @ 30fps

// Safe Zones rígidas do TikTok (px)
export const SAFE = {
  top: 150,
  bottom: 380,
  right: 150,
  left: 56,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 874px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1390px

// Paleta Estúdio Técnico Claro (Alto Contraste)
export const PALETTE = {
  bg: "#E8ECF1",
  bgSoft: "#F3F6F9",
  card: "rgba(255, 255, 255, 0.90)",
  cardSolid: "rgba(255, 255, 255, 0.96)",
  border: "#CBD5E1",
  grid: "rgba(15, 23, 42, 0.055)",
  text: "#0F172A",
  textSub: "#334155",
  orange: "#EA580C",
  orangeLight: "#FB923C",
  orangeSoft: "rgba(234, 88, 12, 0.12)",
  steel: "#1E3A5F",
  steelSoft: "rgba(30, 58, 95, 0.10)",
  white: "#FFFFFF",
} as const;

export const FONT_DISPLAY = '"Space Grotesk", "Inter", system-ui, sans-serif';

// Cenas exatas — soma = 900 frames (30s @ 30fps)
export const SCENES = {
  scene1: { from: 0, duration: 120 }, // 00:00–00:04 (Hero + dimensões)
  scene2: { from: 120, duration: 150 }, // 00:04–00:09 (3 Variantes A/B/C)
  scene3: { from: 270, duration: 180 }, // 00:09–00:15 (Motor + Sensores)
  scene4: { from: 450, duration: 180 }, // 00:15–00:21 (Modo Furtivo)
  scene5: { from: 630, duration: 165 }, // 00:21–00:26.5 (Modo Fera)
  scene6: { from: 795, duration: 105 }, // 00:26.5–00:30 (Furtivo x Fera + CTA)
} as const;

export const AUDIO_FILE = `audio/${OUTPUT_NAME}.wav`;

// Os 5 arquivos reais em assets/f35-iso-30s/ (espelhados no CI)
export const IMAGES = {
  hero: "f35-iso-30s/01-f35-iso-hero.png.jpeg",
  variantes: "f35-iso-30s/02-f35-iso-variantes.png.jpeg",
  motorSensores: "f35-iso-30s/03-f35-iso-motor-sensores.png.jpeg",
  furtivo: "f35-iso-30s/04-f35-iso-furtivo.png.jpeg",
  fera: "f35-iso-30s/05-f35-iso-fera.png.jpeg",
} as const;

export const RADIAL_SOFT_MASK =
  "radial-gradient(ellipse 76% 74% at 50% 50%, #000 52%, rgba(0,0,0,0.72) 74%, transparent 100%)";

export const EDGE_SIDE_MASK =
  "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)";

export interface SfxCue {
  frame: number;
  file: string;
  volume: number;
  durationInFrames?: number;
}

// SFX calibrados em 0.14–0.16 (nunca encobrindo a voz a 0.75)
export const SFX_CUES: SfxCue[] = [
  { frame: 120, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 148, file: "clique-neon.wav", volume: 0.15, durationInFrames: 18 },
  { frame: 182, file: "clique-neon.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 216, file: "clique-neon.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 270, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 308, file: "clique-neon.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 450, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 484, file: "clique-neon.wav", volume: 0.15, durationInFrames: 18 },
  { frame: 630, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 656, file: "impact-80s.wav", volume: 0.15, durationInFrames: 26 },
  { frame: 795, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
];

export const SPRING_CLEAN = { damping: 200, stiffness: 130, mass: 0.9 } as const;
