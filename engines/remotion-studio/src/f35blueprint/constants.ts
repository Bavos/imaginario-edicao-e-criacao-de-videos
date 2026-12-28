export const COMPOSITION_ID = "F35BlueprintTikTok30s";
export const OUTPUT_NAME = "f35-blueprint-tiktok-30s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 900; // 30s exatos @ 30fps

// TikTok Safe Zones rígidas (px)
export const SAFE = {
  top: 150,
  bottom: 380,
  right: 150,
  left: 56,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 874px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1390px

// Paleta Blueprint Técnico (com alto contraste mobile)
export const PALETTE = {
  bg: "#071A2F",
  bgDeep: "#04101E",
  panel: "rgba(7, 26, 47, 0.90)",
  panelStrong: "rgba(5, 20, 38, 0.94)",
  grid: "#123A5C",
  gridSub: "rgba(18, 58, 92, 0.42)",
  cyan: "#38BDF8",
  cyanLight: "#BAE6FD",
  cyanSoft: "rgba(56, 189, 248, 0.18)",
  cyanLine: "rgba(56, 189, 248, 0.52)",
  cyanGlow: "rgba(56, 189, 248, 0.35)",
  text: "#F1F5F9",
  textSoft: "#E2E8F0",
  textMuted: "#CBD5E1",
  amber: "#F59E0B",
  amberSoft: "rgba(245, 158, 11, 0.18)",
  coral: "#EF4444",
  coralSoft: "rgba(239, 68, 68, 0.20)",
  border: "rgba(56, 189, 248, 0.38)",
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

// SFX calibrados em 0.14–0.20 (nunca estourando em cima da narração a 0.72)
export const SFX_CUES: SfxCue[] = [
  { frame: 2, file: "riser-blockbuster.wav", volume: 0.14, durationInFrames: 54 },
  { frame: 18, file: "radar-beep.wav", volume: 0.15, durationInFrames: 24 },
  { frame: 120, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 150, file: "clique-neon.wav", volume: 0.16, durationInFrames: 18 },
  { frame: 205, file: "clique-neon.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 236, file: "clique-neon.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 266, file: "clique-neon.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 300, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 334, file: "radar-beep.wav", volume: 0.14, durationInFrames: 24 },
  { frame: 450, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 476, file: "impact-80s.wav", volume: 0.15, durationInFrames: 26 },
  { frame: 565, file: "radar-beep.wav", volume: 0.14, durationInFrames: 24 },
  { frame: 630, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 665, file: "clique-neon.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 710, file: "radar-beep.wav", volume: 0.15, durationInFrames: 24 },
  { frame: 780, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 825, file: "impact-80s.wav", volume: 0.14, durationInFrames: 26 },
];

export const SPRING_CLEAN = { damping: 200, stiffness: 120, mass: 0.9 } as const;
