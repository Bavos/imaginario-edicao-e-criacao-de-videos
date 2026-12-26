/**
 * Preset 2D Vetorial Dark — `Neuroplasticidade2D`.
 * Fundo noturno profundo, janelas quentes, personagem amarelo-ouro com contorno escuro
 * e "Eu do Futuro" translúcido azul-ciano. `referencia-de-estilo/estilo.md` não é alterado.
 */
export const C = {
  nightDeep: "#05070C",
  night: "#0D1117",
  nightMid: "#111827",
  building: "#0B0F18",
  buildingEdge: "#1E293B",
  windowWarm: "#F59E0B",
  windowSoft: "rgba(245, 158, 11, 0.25)",
  goldTop: "#F4C430",
  goldBot: "#D97706",
  goldGlow: "#FDE047",
  outline: "#1A140A",
  futureStroke: "#60A5FA",
  futureCore: "#E0F2FE",
  futureFill: "rgba(96, 165, 250, 0.22)",
  green: "#22C55E",
  red: "#EF4444",
  purple: "#A78BFA",
  cyan: "#38BDF8",
  text: "#F8FAFC",
  muted: "#94A3B8",
} as const;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
/** 72 segundos padrão (ajustado automaticamente ao áudio se necessário). */
export const TOTAL_FRAMES = 2160;

/** Safe zones 9:16 em px: 15% topo, 22% base, 12% direita, 5% esquerda. */
export const SAFE = {
  top: Math.round(H * 0.15), // 288
  bottom: Math.round(H * 0.22), // 422
  right: Math.round(W * 0.12), // 130
  left: Math.round(W * 0.05), // 54
} as const;

export const CONTENT_W = W - SAFE.left - SAFE.right; // 896
export const CAPTION_TOP = Math.round(H * 0.165); // ~16.5% do topo (317px)

export const SPRING = { damping: 14, stiffness: 120, mass: 1 } as const;
export const SPRING_SOFT = { damping: 18, stiffness: 90, mass: 1 } as const;

export const FONT_BODY = '"Inter", system-ui, -apple-system, sans-serif';
export const FONT_TITLE = '"Montserrat", "Inter", system-ui, sans-serif';
