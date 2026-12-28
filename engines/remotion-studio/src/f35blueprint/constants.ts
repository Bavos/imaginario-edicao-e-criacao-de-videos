export const COMPOSITION_ID = "F35BlueprintTikTok30s";
export const OUTPUT_NAME = "f35-blueprint-tiktok-30s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 900; // 30s exatos @ 30fps

// TikTok Safe Zones (px)
export const SAFE = {
  top: Math.round(H * 0.14), // 269px (14%)
  bottom: Math.round(H * 0.22), // 422px (22%)
  right: Math.round(W * 0.14), // 151px (14%)
  left: 60,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 869px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1229px

// Paleta Blueprint Técnico
export const PALETTE = {
  bg: "#071A2F",
  bgDeep: "#04101E",
  panel: "rgba(9, 32, 58, 0.86)",
  panelStrong: "rgba(7, 26, 47, 0.94)",
  grid: "#123A5C",
  gridSub: "rgba(18, 58, 92, 0.45)",
  cyan: "#38BDF8",
  cyanSoft: "rgba(56, 189, 248, 0.18)",
  cyanLine: "rgba(56, 189, 248, 0.48)",
  cyanGlow: "rgba(56, 189, 248, 0.35)",
  text: "#F1F5F9",
  textMuted: "#94A3B8",
  amber: "#F59E0B",
  amberSoft: "rgba(245, 158, 11, 0.16)",
  coral: "#EF4444",
  coralSoft: "rgba(239, 68, 68, 0.18)",
  border: "rgba(56, 189, 248, 0.32)",
} as const;

export const FONT_DISPLAY = '"Space Grotesk", "Inter", system-ui, sans-serif';
export const FONT_MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';

// Durações exatas das cenas — soma = 900 frames (30s @ 30fps)
export const SCENES = {
  scene1: { from: 0, duration: 120 }, // 00:00–00:04 (Gancho)
  scene2: { from: 120, duration: 180 }, // 00:04–00:10 (Origem e 3 Variantes)
  scene3: { from: 300, duration: 150 }, // 00:10–00:15 (Frota e Operadores)
  scene4: { from: 450, duration: 180 }, // 00:15–00:21 (Atrasos e Custo Total)
  scene5: { from: 630, duration: 150 }, // 00:21–00:26 (Custo Unitário e Motor)
  scene6: { from: 780, duration: 120 }, // 00:26–00:30 (Fechamento / CTA)
} as const;

export const SUM_FRAMES =
  SCENES.scene1.duration +
  SCENES.scene2.duration +
  SCENES.scene3.duration +
  SCENES.scene4.duration +
  SCENES.scene5.duration +
  SCENES.scene6.duration; // 900

export const AUDIO_FILE = `audio/${OUTPUT_NAME}.wav`;

// Imagens reais blueprint 2.5D (espelhadas para assets/f35-blueprint-30s/ no CI)
export const IMAGES = {
  hero: "f35-blueprint-30s/01-f35-hero.png.jpeg",
  variantes: "f35-blueprint-30s/02-f35-variantes.png.jpeg",
  explodida: "f35-blueprint-30s/03-f35-explodida.png.jpeg",
  motor: "f35-blueprint-30s/04-f135-motor.png.jpeg",
} as const;

export interface SfxCue {
  frame: number;
  file: string;
  volume: number;
  durationInFrames?: number;
}

export const SFX_CUES: SfxCue[] = [
  { frame: 2, file: "riser-blockbuster.wav", volume: 0.14, durationInFrames: 60 },
  { frame: 14, file: "radar-beep.wav", volume: 0.13, durationInFrames: 25 },
  { frame: 120, file: "whoosh-80s.wav", volume: 0.15, durationInFrames: 25 },
  { frame: 150, file: "clique-neon.wav", volume: 0.13, durationInFrames: 20 },
  { frame: 205, file: "clique-neon.wav", volume: 0.11, durationInFrames: 20 },
  { frame: 236, file: "clique-neon.wav", volume: 0.11, durationInFrames: 20 },
  { frame: 266, file: "clique-neon.wav", volume: 0.11, durationInFrames: 20 },
  { frame: 300, file: "whoosh-80s.wav", volume: 0.15, durationInFrames: 25 },
  { frame: 334, file: "radar-beep.wav", volume: 0.13, durationInFrames: 25 },
  { frame: 450, file: "whoosh-80s.wav", volume: 0.15, durationInFrames: 25 },
  { frame: 476, file: "impact-80s.wav", volume: 0.15, durationInFrames: 30 },
  { frame: 565, file: "radar-beep.wav", volume: 0.12, durationInFrames: 25 },
  { frame: 630, file: "whoosh-80s.wav", volume: 0.15, durationInFrames: 25 },
  { frame: 665, file: "clique-neon.wav", volume: 0.12, durationInFrames: 20 },
  { frame: 715, file: "radar-beep.wav", volume: 0.13, durationInFrames: 25 },
  { frame: 780, file: "whoosh-80s.wav", volume: 0.15, durationInFrames: 25 },
  { frame: 825, file: "impact-80s.wav", volume: 0.13, durationInFrames: 30 },
];

export const SPRING_CLEAN = { damping: 200, stiffness: 120, mass: 0.9 } as const;
export const SPRING_SNAPPY = { damping: 200, stiffness: 220, mass: 0.8 } as const;
