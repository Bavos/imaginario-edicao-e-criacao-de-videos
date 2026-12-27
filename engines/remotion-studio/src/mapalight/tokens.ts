/**
 * Tokens do projeto `mapa-light-quadro-negro-35s`
 * Estilo: Lousa de Giz (Chalkboard / Quadro Negro Animado) — 35s (1050 frames @ 30fps)
 * 100% determinístico — zero Math.random(), Date.now() ou setTimeout.
 */
export const C = {
  board: "#1A211E",       // Quadro-negro texturizado
  boardDeep: "#121815",   // Borda/sombra da lousa
  chalk: "#F4F4F0",       // Branco Giz
  yellow: "#FDE047",      // Amarelo Pastel
  blue: "#7DD3FC",        // Azul Claro
  coral: "#FCA5A5",       // Coral Alerta
  muted: "#B8C4BE",       // Giz suave
} as const;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1050; // 35s exatos a 30fps

/** Safe zones 9:16 rigorosas: 15% topo, 22% base, 12% direita, 5% esquerda. */
export const SAFE = {
  top: Math.round(H * 0.15), // 288px
  bottom: Math.round(H * 0.22), // 422px
  right: Math.round(W * 0.12), // 130px
  left: Math.round(W * 0.05), // 54px
} as const;

export const CONTENT_W = W - SAFE.left - SAFE.right; // 896px
export const CONTENT_H = H - SAFE.top - SAFE.bottom; // 1210px

export const SPRING_CHALK = { damping: 15, stiffness: 150, mass: 0.9 } as const;
export const SPRING_POP = { damping: 12, stiffness: 210, mass: 0.8 } as const;

export const FONT_CHALK = '"Caveat", "Inter", cursive, sans-serif';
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
