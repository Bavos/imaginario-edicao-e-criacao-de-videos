/**
 * Tokens do projeto `hercules-12-trabalhos-hq-45s`
 * Estilo: HQ / Pop Art (Quadrinhos Clássicos) — 45s (1350 frames @ 30fps)
 * 100% determinístico — zero Math.random(), Date.now() ou setTimeout.
 */
export const C = {
  yellow: "#FACC15", // Amarelo Primário
  red: "#EF4444",    // Vermelho Ação
  blue: "#2563EB",   // Azul Royal
  paper: "#FBFBF2",  // Branco Papel Gibi
  ink: "#0A0A0A",    // Contorno Preto Espesso
  white: "#FFFFFF",
  orange: "#F97316", // Fogo / Submundo
  darkBg: "#11131C", // Painel dramático escuro (Cena 4)
} as const;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1350; // 45s exatos a 30fps

/** Safe zones 9:16 rigorosas: 15% topo, 22% base, 12% direita, 5% esquerda. */
export const SAFE = {
  top: Math.round(H * 0.15), // 288px
  bottom: Math.round(H * 0.22), // 422px
  right: Math.round(W * 0.12), // 130px
  left: Math.round(W * 0.05), // 54px
} as const;

export const CONTENT_W = W - SAFE.left - SAFE.right; // 896px
export const CONTENT_H = H - SAFE.top - SAFE.bottom; // 1210px

/** Springs de quadrinhos com overshoot rápido e energético. */
export const SPRING_POP = { damping: 9, stiffness: 280, mass: 0.72 } as const;
export const SPRING_PANEL = { damping: 11, stiffness: 220, mass: 0.8 } as const;
export const SPRING_BOUNCE = { damping: 8, stiffness: 210, mass: 0.85 } as const;

export const FONT_COMIC = '"Montserrat", "Inter", system-ui, sans-serif';
export const FONT_BODY = '"Inter", system-ui, -apple-system, sans-serif';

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

/** Micro-shake de impacto de quadrinhos determinístico. */
export const comicShake = (
  frame: number,
  impactFrame: number,
  amplitude = 14,
  duration = 11,
  seed = 17,
): { x: number; y: number; rot: number } => {
  const dt = frame - impactFrame;
  if (dt < 0 || dt > duration) return { x: 0, y: 0, rot: 0 };
  const decay = (1 - dt / duration) * (1 - dt / duration);
  return {
    x: noise2D(seed, dt * 1.9, 0.3) * amplitude * decay,
    y: noise2D(seed + 29, dt * 1.9, 1.4) * amplitude * decay,
    rot: noise2D(seed + 59, dt * 1.6, 3.2) * 1.6 * decay,
  };
};
