import React from "react";
import { PALETTE } from "./constants";

/**
 * Overlays técnicos puros em SVG (sem silhuetas de caça ou motor — agora usamos as 4 imagens blueprint reais).
 */
export const ReticleOverlay: React.FC<{
  size?: number;
  accent?: string;
  opacity?: number;
  rotation?: number;
  style?: React.CSSProperties;
}> = ({ size = 340, accent = PALETTE.cyan, opacity = 0.35, rotation = 0, style }) => (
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

export const RADIAL_BLUEPRINT_MASK =
  "radial-gradient(ellipse 76% 74% at 50% 50%, #000 54%, rgba(0,0,0,0.65) 76%, transparent 100%)";

export const RADIAL_WIDE_MASK =
  "radial-gradient(ellipse 88% 88% at 50% 50%, #000 62%, rgba(0,0,0,0.72) 82%, transparent 100%)";
