export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1652; // 55.05s @ 30fps

// TikTok 9:16 safe zone (topo 15% = 288px, base 22% = 422px, esq 5% = 54px, dir 12% = 130px)
export const SAFE = {
  top: 288,
  bottom: 422,
  left: 54,
  right: 130,
  width: W - 54 - 130, // 896px
  centerX: 54 + (W - 54 - 130) / 2, // 502px
};

// Paleta #9 Vitral (Stained Glass) — catalogo-estilos.md
export const C = {
  chumbo: "#141418",
  chumboSoft: "#1E1E26",
  safira: "#1D4ED8",
  safiraDeep: "#0F2557",
  safiraGlow: "#3B82F6",
  rubi: "#DC2626",
  rubiDeep: "#6E1318",
  rubiGlow: "#F87171",
  ambar: "#D97706",
  ambarDeep: "#78350F",
  ambarGlow: "#F59E0B",
  esmeralda: "#059669",
  esmeraldaDeep: "#064E3B",
  esmeraldaGlow: "#34D399",
  ametista: "#7C3AED",
  ametistaDeep: "#3B0764",
  ametistaGlow: "#A78BFA",
  luz: "#FEF3C7",
  legendaAtiva: "#FDE68A",
  legendaInativa: "#F8FAFC",
};

export const FONT_TITLE = "'Cinzel', Georgia, serif";
export const FONT_BODY = "'Inter', system-ui, sans-serif";
