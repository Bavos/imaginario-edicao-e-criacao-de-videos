export const COMPOSITION_ID = "ImaginarioStudio45s";
export const OUTPUT_NAME = "imaginario-studio-45s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1350; // 45.0s exatos @ 30fps

// Safe zones mobile (TikTok / Reels)
export const SAFE = {
  left: 56,
  right: 150,
  top: 150,
  bottom: 380,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 874px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1390px

export const PALETTE = {
  night: "#0B1020",
  nightCard: "rgba(17, 26, 46, 0.92)",
  cream: "#FFFDF7",
  white: "#FFFFFF",
  ink: "#0F172A",
  inkSoft: "#334155",
  blue: "#2563EB",
  sky: "#0EA5E9",
  yellow: "#FACC15",
  coral: "#FF5E3A",
  violet: "#7C3AED",
  mint: "#10B981",
  borderLight: "rgba(15, 23, 42, 0.12)",
  borderDark: "rgba(148, 163, 184, 0.28)",
} as const;

export const FONT_DISPLAY = "'Space Grotesk', 'Inter', sans-serif";
export const FONT_BODY = "'Inter', sans-serif";

export const SCENES = {
  scene1: { from: 0, duration: 225 },     // 00:00–00:07.5 (7.5s) — A Ideia Presa
  scene2: { from: 225, duration: 195 },   // 00:07.5–00:14.0 (6.5s) — A Revelação do Imaginário
  scene3: { from: 420, duration: 300 },   // 00:14.0–00:24.0 (10.0s) — Os 5 Agentes do Swarm
  scene4: { from: 720, duration: 315 },   // 00:24.0–00:34.5 (10.5s) — Remotion + HyperFrames + Nano Banana 3
  scene5: { from: 1035, duration: 180 },  // 00:34.5–00:40.5 (6.0s) — Estilos & Você no Controle
  scene6: { from: 1215, duration: 135 },  // 00:40.5–00:45.0 (4.5s) — Fechamento Emocional
} as const;

// Garantia em tempo de módulo: soma exata = 1350 frames
const _sum =
  SCENES.scene1.duration +
  SCENES.scene2.duration +
  SCENES.scene3.duration +
  SCENES.scene4.duration +
  SCENES.scene5.duration +
  SCENES.scene6.duration;
if (_sum !== TOTAL_FRAMES) {
  throw new Error(`Soma das cenas (${_sum}) != TOTAL_FRAMES (${TOTAL_FRAMES})`);
}

export const IMAGES = {
  ideiaFaisca: "imaginario-studio-45s/01-ideia-faisca.png",
  claqueteEstudio: "imaginario-studio-45s/02-claquete-estudio.png",
  vitrineNanoBanana: "imaginario-studio-45s/03-vitrine-nanobanana.png",
  cenaPapercraft: "imaginario-studio-45s/04-cena-papercraft.jpg",
} as const;

export const AUDIO_FILE = "audio/imaginario-studio-45s.wav";
export const VOICE_VOLUME = 0.75;

export interface SfxCue {
  frame: number;
  file: string;
  volume: number;
  durationInFrames: number;
}

export const SFX_CUES: SfxCue[] = [
  { frame: 10, file: "chime-aprovacao.wav", volume: 0.14, durationInFrames: 20 },
  { frame: 218, file: "riser-blockbuster.wav", volume: 0.15, durationInFrames: 20 },
  { frame: 226, file: "impact-80s.wav", volume: 0.15, durationInFrames: 20 },
  { frame: 420, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 465, file: "pop-blockbuster.wav", volume: 0.14, durationInFrames: 14 },
  { frame: 515, file: "clique-neon.wav", volume: 0.14, durationInFrames: 12 },
  { frame: 565, file: "clique-neon.wav", volume: 0.14, durationInFrames: 12 },
  { frame: 615, file: "clique-neon.wav", volume: 0.14, durationInFrames: 12 },
  { frame: 665, file: "chime-aprovacao.wav", volume: 0.15, durationInFrames: 18 },
  { frame: 720, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 815, file: "pop-blockbuster.wav", volume: 0.15, durationInFrames: 14 },
  { frame: 900, file: "chime-aprovacao.wav", volume: 0.16, durationInFrames: 18 },
  { frame: 1035, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 1110, file: "impact-80s.wav", volume: 0.14, durationInFrames: 18 },
  { frame: 1165, file: "chime-aprovacao.wav", volume: 0.16, durationInFrames: 18 },
  { frame: 1210, file: "riser-blockbuster.wav", volume: 0.15, durationInFrames: 22 },
  { frame: 1235, file: "chime-aprovacao.wav", volume: 0.18, durationInFrames: 24 },
];
