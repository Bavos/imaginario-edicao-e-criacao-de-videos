/**
 * Tokens do projeto `swarm-antigravity-iamazing` (válidos apenas para este vídeo;
 * `referencia-de-estilo/estilo.md` NÃO é alterado).
 */
export const C = {
  bg: "#0D1117",
  card: "#161B22",
  border: "#30363D",
  blue: "#3B82F6",
  green: "#10B981",
  yellow: "#FACC15",
  red: "#EF4444",
  text: "#F0F6FC",
  muted: "#8B949E",
} as const;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1350;

/** Safe zones 9:16 em px: 15% topo, 22% base, 12% direita, 5% esquerda. */
export const SAFE = {
  top: Math.round(H * 0.15), // 288
  bottom: Math.round(H * 0.22), // 422
  right: Math.round(W * 0.12), // 130
  left: Math.round(W * 0.05), // 54
} as const;

export const CONTENT_W = W - SAFE.left - SAFE.right; // 896
export const CONTENT_BOTTOM = H - SAFE.bottom; // 1498

export const SPRING = { damping: 12, stiffness: 120, mass: 1 } as const;

export const FONT_TITLE = '"Montserrat", "Inter", system-ui, sans-serif';
export const FONT_BODY = '"Inter", system-ui, -apple-system, sans-serif';
export const FONT_MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
