export const COMPOSITION_ID = "LightCopacabanaLowPoly30s";
export const OUTPUT_NAME = "light-copacabana-lowpoly-30s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 900; // 30.0s exatos @ 30fps

// Safe zones rígidas TikTok / Reels
export const SAFE = {
  left: 56,
  right: 150,
  top: 150,
  bottom: 380,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 874px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1390px

export const PALETTE = {
  studioBg: "#0B1220",
  studioWall: "#172235",
  studioPanel: "#1E2D45",
  deskTop: "#24344D",
  deskFront: "#111A2B",
  frameDark: "#0F172A",
  cyan: "#38BDF8",
  amber: "#F59E0B",
  orange: "#F97316",
  teal: "#0D9488",
  red: "#EF4444",
  green: "#10B981",
  ambient: "#CBD5E1",
  white: "#FFFFFF",
  slateLight: "#E2E8F0",
  skinAnalyst: "#E8BE9E",
  skinCitizen: "#D9A077",
  hairDark: "#2D211A",
  glassesDark: "#0F172A",
} as const;

export const FONT_DISPLAY = "'Space Grotesk', 'Inter', sans-serif";
export const FONT_BODY = "'Inter', sans-serif";

export const SCENES = {
  scene1: { from: 0, duration: 150 },   // 00:00–00:05.0 (5.0s) — Apagão pós-Réveillon
  scene2: { from: 150, duration: 180 }, // 00:05–00:11.0 (6.0s) — O Dobro no Rio
  scene3: { from: 330, duration: 165 }, // 00:11–00:16.5 (5.5s) — O Motivo Alegado
  scene4: { from: 495, duration: 165 }, // 00:16.5–00:22.0 (5.5s) — Prejuízo ao Comércio
  scene5: { from: 660, duration: 240 }, // 00:22.0–00:30.0 (8.0s) — Ressarcimento + CTA
} as const;

const _sum =
  SCENES.scene1.duration +
  SCENES.scene2.duration +
  SCENES.scene3.duration +
  SCENES.scene4.duration +
  SCENES.scene5.duration;
if (_sum !== TOTAL_FRAMES) {
  throw new Error(`Soma das cenas (${_sum}) != TOTAL_FRAMES (${TOTAL_FRAMES})`);
}

// Dados factuais exatos (g1 Rio / Light / Abrasel-RJ • 01 jan 2027)
export const DATA = {
  dataHora: "01 JAN 2027 • 12h15",
  copacabanaSemLuz: 18431,
  copacabanaQuinta: "~1 mil clientes",
  rioOntemLabel: "31 DEZ (13h40)",
  rioOntem: 16068,
  rioHojeLabel: "01 JAN (12h15)",
  rioHoje: 38840,
  variacaoPct: "+141,7%",
  variacaoAbs: "+22.772",
  top5: "Copacabana 18.431 • Recreio 5.943 (era 303) • Centro 1.494 • Barra 1.187 • Leme 976",
  tempPico: "40ºC em 31/12",
  tempNota: "3ª tarde mais quente de 2026",
  lightEquipes: "2 mil+ prof. • 350 geradores",
  prejuizoDia: "ATÉ R$ 10 MILHÕES / DIA",
  telefone: "0800 021 0196",
  agencias: "37 agências",
  fonte: "Fonte: g1 Rio / Light / Abrasel-RJ • 01 jan 2027",
} as const;

export const AUDIO_FILE = "audio/light-copacabana-lowpoly-30s.wav";
export const VOICE_VOLUME = 0.75;

export interface SfxCue {
  frame: number;
  file: string;
  volume: number;
  durationInFrames: number;
}

export const SFX_CUES: SfxCue[] = [
  { frame: 2, file: "radar-beep.wav", volume: 0.15, durationInFrames: 18 },
  { frame: 150, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 225, file: "pop-blockbuster.wav", volume: 0.15, durationInFrames: 14 },
  { frame: 330, file: "whoosh-80s.wav", volume: 0.16, durationInFrames: 18 },
  { frame: 395, file: "clique-neon.wav", volume: 0.14, durationInFrames: 12 },
  { frame: 495, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 560, file: "radar-beep.wav", volume: 0.15, durationInFrames: 16 },
  { frame: 660, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 20 },
  { frame: 730, file: "clique-neon.wav", volume: 0.14, durationInFrames: 12 },
  { frame: 830, file: "chime-aprovacao.wav", volume: 0.16, durationInFrames: 20 },
];
