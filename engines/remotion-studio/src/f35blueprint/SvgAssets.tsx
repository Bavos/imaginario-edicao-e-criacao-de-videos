import React from "react";
import { PALETTE } from "./constants";

/**
 * Overlays técnicos puros em SVG + máscaras suaves que dissolvem
 * 12–16% das bordas das imagens blueprint diretamente no fundo #071A2F.
 */
export const ReticleOverlay: React.FC<{
  size?: number;
  accent?: string;
  opacity?: number;
  rotation?: number;
  style?: React.CSSProperties;
}> = ({ size = 340, accent = PALETTE.cyan, opacity = 0.28, rotation = 0, style }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      width: size,
      height: size,
      opacity,
      pointerEvents: "none",
      ...style,
    }}
  >
    <circle cx="120" cy="120" r="102" stroke={accent} strokeWidth="1.2" strokeDasharray="8 10" />
    <circle cx="120" cy="120" r="70" stroke={PALETTE.grid} strokeWidth="1.2" />
    <line x1="8" y1="120" x2="232" y2="120" stroke={accent} strokeWidth="1" strokeOpacity="0.45" />
    <line x1="120" y1="8" x2="120" y2="232" stroke={accent} strokeWidth="1" strokeOpacity="0.45" />
    <g transform={`rotate(${rotation} 120 120)`}>
      <line x1="120" y1="120" x2="120" y2="20" stroke={accent} strokeWidth="2" />
      <circle cx="120" cy="54" r="3.5" fill={PALETTE.amber} />
    </g>
  </svg>
);

// Máscara radial suave que dissolve bordas retangulares em perspectivas 2.5D
export const RADIAL_BLUEPRINT_MASK =
  "radial-gradient(ellipse 68% 66% at 50% 50%, #000 44%, rgba(0,0,0,0.68) 66%, rgba(0,0,0,0.18) 84%, transparent 100%)";

// Máscara vertical/horizontal para a imagem alta das 3 variantes (sem faixa escura nas bordas)
export const VARIANTS_EDGE_MASK =
  "linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%)";
