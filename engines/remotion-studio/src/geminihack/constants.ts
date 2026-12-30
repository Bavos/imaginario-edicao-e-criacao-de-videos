export const COMPOSITION_ID = "GeminiHackHudTatico30s";
export const OUTPUT_NAME = "gemini-hack-hud-tatico-30s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 900; // 30s exatos @ 30fps

// Safe Zones rígidas do TikTok (px)
export const SAFE = {
  left: 56,
  right: 150,
  top: 150,
  bottom: 380,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 874px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1390px
export const CAPTION_RESERVE_H = 175;

// Paleta HUD Tático de alto contraste mobile
export const PALETTE = {
  bg: "#090E1A",
  grid: "#172238",
  card: "rgba(17, 26, 46, 0.94)",
  border: "#2A3B5C",
  borderCap: "#334155",
  text: "#F8FAFC",
  textSub: "#CBD5E1",
  alert: "#EF4444",
  alertSoft: "rgba(239, 68, 68, 0.16)",
  warn: "#F59E0B",
  warnSoft: "rgba(245, 158, 11, 0.18)",
  safe: "#10B981",
  safeSoft: "rgba(16, 185, 129, 0.16)",
  accent: "#38BDF8",
  accentSoft: "rgba(56, 189, 248, 0.16)",
  white: "#FFFFFF",
} as const;

export const FONT_DISPLAY = '"Space Grotesk", "Inter", system-ui, sans-serif';
export const FONT_BODY = '"Inter", "Space Grotesk", system-ui, sans-serif';

// Cenas exatas — soma = 900 frames (30s @ 30fps)
export const SCENES = {
  scene1: { from: 0, duration: 120 },   // 00:00–00:04.0 (Alerta Inicial)
  scene2: { from: 120, duration: 165 }, // 00:04.0–00:09.5 (Alvos e Integridade)
  scene3: { from: 285, duration: 225 }, // 00:09.5–00:17.0 (Código x Pesos)
  scene4: { from: 510, duration: 240 }, // 00:17.0–00:25.0 (Riscos e Contexto)
  scene5: { from: 750, duration: 150 }, // 00:25.0–00:30.0 (Fechamento / CTA)
} as const;

export const AUDIO_FILE = `audio/${OUTPUT_NAME}.wav`;
export const VOICE_VOLUME = 0.75;

export const SPRING_HUD = { damping: 200, stiffness: 150, mass: 0.9 } as const;

export interface SfxCue {
  frame: number;
  file: string;
  volume: number;
  durationInFrames: number;
}

// SFX discretos (0.14–0.20, nunca cobrindo a voz em 0.75)
export const SFX_CUES: SfxCue[] = [
  { frame: 2, file: "impact-80s.wav", volume: 0.16, durationInFrames: 22 },
  { frame: 24, file: "radar-beep.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 120, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 152, file: "clique-neon.wav", volume: 0.14, durationInFrames: 14 },
  { frame: 205, file: "chime-aprovacao.wav", volume: 0.15, durationInFrames: 18 },
  { frame: 285, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 345, file: "radar-beep.wav", volume: 0.15, durationInFrames: 18 },
  { frame: 510, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 556, file: "clique-neon.wav", volume: 0.14, durationInFrames: 14 },
  { frame: 750, file: "whoosh-80s.wav", volume: 0.18, durationInFrames: 20 },
  { frame: 790, file: "riser-blockbuster.wav", volume: 0.14, durationInFrames: 24 },
  { frame: 815, file: "impact-80s.wav", volume: 0.16, durationInFrames: 20 },
];
