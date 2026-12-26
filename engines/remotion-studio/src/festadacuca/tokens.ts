export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const TOTAL_FRAMES = 3988; // 131.93s narração + 1s cauda suave

export const SAFE = {
  top: Math.round(H * 0.05),    // 54px
  bottom: Math.round(H * 0.05), // 54px
  left: Math.round(W * 0.05),   // 96px
  right: Math.round(W * 0.05),  // 96px
} as const;

/** Paleta Papel Recortado (#7 catalogo-estilos.md) */
export const C = {
  creme: "#FAF3E0",
  cremeDark: "#EFE4C8",
  terracota: "#E76F51",
  terracotaDark: "#C8553D",
  petroleo: "#2A9D8F",
  petroleoDark: "#1F7A70",
  petroleoLight: "#4ECDC4",
  mostarda: "#E9C46A",
  mostardaLight: "#F7DC94",
  mostardaDark: "#D4A338",
  azul: "#264653",
  azulDeep: "#1B323C",
  azulLight: "#346273",
  texto: "#1F2933",
  branco: "#FFFDF7",
} as const;

export const FONT_TITLE = '"Fraunces", Georgia, serif';
export const FONT_BODY = '"DM Sans", system-ui, -apple-system, sans-serif';

export const PAPER_SPRING = {
  damping: 14,
  stiffness: 110,
  mass: 1,
} as const;

export const PAPER_SHADOW =
  "drop-shadow(0 4px 6px rgba(0,0,0,0.16)) drop-shadow(0 12px 24px rgba(0,0,0,0.12))";

export const PAPER_SHADOW_SOFT =
  "drop-shadow(0 3px 5px rgba(0,0,0,0.12)) drop-shadow(0 8px 16px rgba(0,0,0,0.09))";
