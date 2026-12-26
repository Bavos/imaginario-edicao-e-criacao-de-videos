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

// Paleta #8 Nanquim (Sumi-e / Traço Orgânico) — catalogo-estilos.md
export const C = {
  papel: "#F4EFE6",
  papelWarm: "#EAE2D3",
  papelEdge: "#DFD4C0",
  tinta: "#111111",
  aguadaEscura: "#3A3A3A",
  aguadaMedia: "#7A7A7A",
  aguadaClara: "#B5ADA0",
  hanko: "#C1121F",
  hankoEscuro: "#8C0D16",
  luzPapel: "#FFFDF8",
};

export const FONT_TITLE = "'Shippori Mincho', Georgia, serif";
export const FONT_BODY = "'Noto Serif', Georgia, serif";
