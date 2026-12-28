/**
 * Tokens do projeto `iamazing-comercial-jovem-60s`
 * Estilo: Comercial Blockbuster (Modo Híbrido — Google Flow + Remotion)
 * Formato: 9:16 vertical (1080x1920), 30fps, 1800 frames (60s exatos)
 * 100% determinístico — zero Math.random(), Date.now() ou setTimeout.
 */
export const C = {
  white: "#FFFFFF",
  yellow: "#FACC15",    // Amarelo vibrante — destaque principal / CTA
  electricBlue: "#38BDF8", // Azul elétrico — destaque secundário / tech
  cyan: "#00E5FF",      // Teal cinematográfico (Ato 3 Teal & Orange)
  amber: "#F97316",     // Orange cinematográfico (Ato 3 Teal & Orange)
  ink: "#07090F",       // Preto azulado profundo para sombras e overlay
  darkOverlay: "rgba(5, 8, 18, 0.74)",
} as const;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1800; // 60s exatos a 30fps

/** Safe zones 9:16 rigorosas: 15% topo, 22% base, 12% direita, 5% esquerda. */
export const SAFE = {
  top: Math.round(H * 0.15),    // 288px
  bottom: Math.round(H * 0.22), // 422px
  right: Math.round(W * 0.12),  // 130px
  left: Math.round(W * 0.05),   // 54px
} as const;

export const CONTENT_W = W - SAFE.left - SAFE.right; // 896px
export const CONTENT_H = H - SAFE.top - SAFE.bottom; // 1210px

/** Springs secos de Comercial Blockbuster Cinético. */
export const SPRING_PUNCH = { damping: 12, stiffness: 320, mass: 0.65 } as const;
export const SPRING_WORD = { damping: 11, stiffness: 280, mass: 0.7 } as const;
export const SPRING_WHIP = { damping: 18, stiffness: 260, mass: 0.72 } as const;
export const SPRING_CTA = { damping: 14, stiffness: 220, mass: 0.8 } as const;

export const FONT_DISPLAY = '"Montserrat", "Inter", system-ui, sans-serif';
export const FONT_BODY = '"Inter", system-ui, -apple-system, sans-serif';

/** Caminhos dos 8 clipes do Google Flow (relativos ao publicDir ../../assets). */
export const CLIPS = {
  entrada: "iamazing-comercial-60s/01-entrada.mp4",
  estacoes: "iamazing-comercial-60s/02-estacoes.mp4",
  jovem1Pov: "iamazing-comercial-60s/03-jovem1-pov.mp4",
  jovem1Gemini: "iamazing-comercial-60s/04-jovem1-gemini.mp4",
  jovem2PovGemini: "iamazing-comercial-60s/05-jovem2-pov-gemini.mp4",
  jovem3PovGemini: "iamazing-comercial-60s/06-jovem3-pov-gemini.mp4",
  professorApoio: "iamazing-comercial-60s/07-professor-apoio.mp4",
  comunidade: "iamazing-comercial-60s/08-comunidade.mp4",
} as const;

/** Ruído 2D determinístico puro em [-1, 1]. */
const hash2D = (seed: number, ix: number, iy: number): number => {
  let h = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  h = h ^ (h >>> 16);
  return ((h & 0x7fffffff) / 0x3fffffff) - 1;
};

export const noise2D = (seed: number, x: number, y: number): number => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);

  const a = hash2D(seed, ix, iy);
  const b = hash2D(seed, ix + 1, iy);
  const c = hash2D(seed, ix, iy + 1);
  const d = hash2D(seed, ix + 1, iy + 1);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};

/** Micro-shake determinístico de impacto cinematográfico. */
export const impactShake = (
  frame: number,
  impactFrame: number,
  amplitude = 14,
  duration = 10,
  seed = 42,
): { x: number; y: number; rot: number } => {
  const dt = frame - impactFrame;
  if (dt < 0 || dt > duration) return { x: 0, y: 0, rot: 0 };
  const decay = (1 - dt / duration) * (1 - dt / duration);
  return {
    x: noise2D(seed, dt * 2.1, 0.4) * amplitude * decay,
    y: noise2D(seed + 17, dt * 2.1, 1.3) * amplitude * decay,
    rot: noise2D(seed + 37, dt * 1.7, 2.9) * 1.4 * decay,
  };
};
