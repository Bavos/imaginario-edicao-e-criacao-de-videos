/**
 * Tokens do projeto `ia-roi-2027` (Infográfico Editorial + Bento Grid Dark Mode).
 * Válidos apenas para esta composição — `referencia-de-estilo/estilo.md` não é alterado.
 */
export const C = {
  bg: "#0D1117",
  card: "#161B22",
  cardAlt: "#1C2128",
  border: "#30363D",
  blue: "#3B82F6",
  blueSoft: "rgba(59, 130, 246, 0.16)",
  green: "#10B981",
  greenSoft: "rgba(16, 185, 129, 0.16)",
  red: "#EF4444",
  redSoft: "rgba(239, 68, 68, 0.16)",
  yellow: "#FACC15",
  text: "#F0F6FC",
  muted: "#8B949E",
} as const;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 900;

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
export const SPRING_SNAP = { damping: 14, stiffness: 180, mass: 0.9 } as const;

export const FONT_TITLE = '"Montserrat", "Inter", system-ui, sans-serif';
export const FONT_BODY = '"Inter", system-ui, -apple-system, sans-serif';
export const FONT_MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
