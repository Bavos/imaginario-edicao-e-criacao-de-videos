export const COMPOSITION_ID = "EsperoQueSenhorMeninoCollage65s";
export const OUTPUT_NAME = "espero-que-senhor-menino-collage-65s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1950; // 65.0s exatos @ 30fps

// Safe zones rígidas Reels / TikTok
export const SAFE = {
  left: 56,
  right: 150,
  top: 150,
  bottom: 380,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 874px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1390px

export const PALETTE = {
  paperLight: "#E8E3D9",
  paperWall: "#9B958B",
  charcoal: "#1A1A1D",
  polaroid: "#F7F2E7",
  tape: "rgba(235, 220, 185, 0.78)",
  gold: "#D99B43",
  amber: "#C87D44",
  sage: "#6B8E78",
  horizonBlue: "#5B7C99",
  white: "#FFFFFF",
} as const;

export const FONT_EDITORIAL = "'Inter', sans-serif";
export const FONT_HAND = "'Caveat', cursive";

export const SCENES = {
  scene1: { from: 0, duration: 195 },    // 00:00.0–00:06.5 (6.5s) — Voz A
  scene2: { from: 195, duration: 165 },  // 00:06.5–00:12.0 (5.5s) — Voz A
  scene3: { from: 360, duration: 180 },  // 00:12.0–00:18.0 (6.0s) — Voz B
  scene4: { from: 540, duration: 180 },  // 00:18.0–00:24.0 (6.0s) — Voz A
  scene5: { from: 720, duration: 225 },  // 00:24.0–00:31.5 (7.5s) — Voz B
  scene6: { from: 945, duration: 165 },  // 00:31.5–00:37.0 (5.5s) — Voz A
  scene7: { from: 1110, duration: 165 }, // 00:37.0–00:42.5 (5.5s) — Voz A
  scene8: { from: 1275, duration: 165 }, // 00:42.5–00:48.0 (5.5s) — Voz B
  scene9: { from: 1440, duration: 225 }, // 00:48.0–00:55.5 (7.5s) — Voz A
  scene10: { from: 1665, duration: 195 },// 00:55.5–01:02.0 (6.5s) — Voz B
  outro: { from: 1860, duration: 90 },   // 01:02.0–01:05.0 (3.0s) — Sem fala
} as const;

const _sum =
  SCENES.scene1.duration +
  SCENES.scene2.duration +
  SCENES.scene3.duration +
  SCENES.scene4.duration +
  SCENES.scene5.duration +
  SCENES.scene6.duration +
  SCENES.scene7.duration +
  SCENES.scene8.duration +
  SCENES.scene9.duration +
  SCENES.scene10.duration +
  SCENES.outro.duration;

if (_sum !== TOTAL_FRAMES) {
  throw new Error(`Soma das cenas (${_sum}) != TOTAL_FRAMES (${TOTAL_FRAMES})`);
}

export const AUDIO_VOICE = "audio/espero-que-senhor-menino-collage-65s.wav";
export const AUDIO_PIANO = "audio/piano-espero-que.wav";
export const VOICE_VOLUME = 0.75;
export const PIANO_VOLUME = 0.17;

export const PAPER_SFX = [
  { frame: 195, file: "whoosh-80s.wav", volume: 0.10, durationInFrames: 16 },
  { frame: 540, file: "clique-neon.wav", volume: 0.09, durationInFrames: 10 },
  { frame: 1275, file: "whoosh-80s.wav", volume: 0.10, durationInFrames: 16 },
] as const;

// Cadência sutil stop-motion (somente nos recortes/Polaroids, câmera e legenda fluidas)
export function stopMotionFrame(frame: number, step = 3): number {
  return Math.floor(frame / step) * step;
}
