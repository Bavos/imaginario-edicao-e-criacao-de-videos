/**
 * Tokens do projeto `alerta-bancos-ia-30s`
 * Estilo: Mercado Tecnológico (Infográfico Editorial + UI Dark Mode / Data Storytelling)
 * 100% determinístico — zero Math.random(), Date.now() ou setTimeout.
 */
export const C = {
  bg: "#0B1120",
  bgDeep: "#060A14",
  card: "rgba(17, 24, 39, 0.88)",
  cardSolid: "#111827",
  border: "#1E293B",
  borderLight: "#334155",
  cyan: "#38BDF8",
  cyanDim: "rgba(56, 189, 248, 0.16)",
  red: "#EF4444",
  redDim: "rgba(239, 68, 68, 0.18)",
  amber: "#F59E0B",
  amberDim: "rgba(245, 158, 11, 0.16)",
  text: "#F8FAFC",
  muted: "#94A3B8",
} as const;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 900; // 30s exatos a 30fps

/** Safe zones 9:16 rigorosas: 15% topo, 22% base, 12% direita, 5% esquerda. */
export const SAFE = {
  top: Math.round(H * 0.15), // 288px
  bottom: Math.round(H * 0.22), // 422px
  right: Math.round(W * 0.12), // 130px
  left: Math.round(W * 0.05), // 54px
} as const;

export const CONTENT_W = W - SAFE.left - SAFE.right; // 896px
export const CONTENT_H = H - SAFE.top - SAFE.bottom; // 1210px

/** Springs editoriais precisos (clean data storytelling). */
export const SPRING_UI = { damping: 16, stiffness: 170, mass: 0.9 } as const;
export const SPRING_SNAP = { damping: 12, stiffness: 240, mass: 0.8 } as const;

export const FONT_DISPLAY = '"Montserrat", "Inter", system-ui, sans-serif';
export const FONT_BODY = '"Inter", system-ui, -apple-system, sans-serif';
export const FONT_MONO = '"DejaVu Sans Mono", "Courier New", monospace';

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

/** Micro-tremor determinístico sutil para impactos de alerta. */
export const alertShake = (
  frame: number,
  impactFrame: number,
  amplitude = 8,
  duration = 10,
  seed = 23,
): { x: number; y: number } => {
  const dt = frame - impactFrame;
  if (dt < 0 || dt > duration) return { x: 0, y: 0 };
  const decay = (1 - dt / duration) * (1 - dt / duration);
  return {
    x: noise2D(seed, dt * 1.8, 0.4) * amplitude * decay,
    y: noise2D(seed + 19, dt * 1.8, 1.3) * amplitude * decay,
  };
};
