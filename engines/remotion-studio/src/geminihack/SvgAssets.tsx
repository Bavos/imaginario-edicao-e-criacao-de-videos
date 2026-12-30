import React from "react";
import { PALETTE } from "./constants";

/** Ícone de Servidor com linha de scanner vermelha descendo */
export const ServerScanSvg: React.FC<{ scanProgress: number; size?: number }> = ({
  scanProgress,
  size = 180,
}) => {
  const scanY = 18 + Math.max(0, Math.min(1, scanProgress)) * 134;
  return (
    <svg width={size} height={size} viewBox="0 0 180 180">
      {/* 3 racks */}
      {[22, 68, 114].map((y, idx) => (
        <g key={y}>
          <rect
            x={22}
            y={y}
            width={136}
            height={36}
            rx={8}
            fill="#111A2E"
            stroke={idx === 1 ? PALETTE.alert : PALETTE.border}
            strokeWidth={3}
          />
          <circle cx={42} cy={y + 18} r={5} fill={idx === 1 ? PALETTE.alert : PALETTE.accent} />
          <circle cx={60} cy={y + 18} r={5} fill={idx === 0 ? PALETTE.safe : PALETTE.warn} />
          <line x1={82} y1={y + 18} x2={140} y2={y + 18} stroke={PALETTE.border} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      {/* Linha de scanner vermelha */}
      <rect x={14} y={scanY - 12} width={152} height={14} fill="rgba(239, 68, 68, 0.16)" rx={4} />
      <line x1={12} y1={scanY} x2={168} y2={scanY} stroke={PALETTE.alert} strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};

/** Ícone de Escudo de Integridade */
export const ShieldSvg: React.FC<{ color?: string; size?: number }> = ({
  color = PALETTE.safe,
  size = 56,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path
      d="M32 6 L54 15 V32 C54 46 44 55 32 59 C20 55 10 46 10 32 V15 Z"
      fill="rgba(16, 185, 129, 0.18)"
      stroke={color}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path
      d="M22 32 L29 39 L43 24"
      fill="none"
      stroke={color}
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Ícone chaves {} de código */
export const CodeBracesSvg: React.FC<{ color?: string; size?: number }> = ({
  color = PALETTE.alert,
  size = 64,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path
      d="M24 12 C16 12 16 18 16 24 C16 29 12 32 8 32 C12 32 16 35 16 40 C16 46 16 52 24 52"
      fill="none"
      stroke={color}
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M40 12 C48 12 48 18 48 24 C48 29 52 32 56 32 C52 32 48 35 48 40 C48 46 48 52 40 52"
      fill="none"
      stroke={color}
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line x1={36} y1={18} x2={28} y2={46} stroke={color} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

/** Ícone Rede Neural / Matriz de Pesos */
export const NeuralWeightsSvg: React.FC<{ color?: string; size?: number; pulse?: number }> = ({
  color = PALETTE.warn,
  size = 68,
  pulse = 0,
}) => {
  const nodesL = [16, 32, 48];
  const nodesR = [20, 44];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      {nodesL.map((yl) =>
        nodesR.map((yr) => (
          <line
            key={`${yl}-${yr}`}
            x1={14}
            y1={yl}
            x2={50}
            y2={yr}
            stroke={color}
            strokeWidth={2.5}
            opacity={0.45 + 0.35 * pulse}
          />
        ))
      )}
      {nodesL.map((y) => (
        <circle key={`l-${y}`} cx={14} cy={y} r={5.5} fill={PALETTE.bg} stroke={color} strokeWidth={3.5} />
      ))}
      {nodesR.map((y) => (
        <circle key={`r-${y}`} cx={50} cy={y} r={6} fill={color} stroke={PALETTE.bg} strokeWidth={2} />
      ))}
    </svg>
  );
};

/** Ícone Globo / Radar de corrida pela IA */
export const GlobeRadarSvg: React.FC<{ color?: string; size?: number }> = ({
  color = PALETTE.accent,
  size = 52,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <circle cx={32} cy={32} r={24} fill="none" stroke={color} strokeWidth={3.5} />
    <ellipse cx={32} cy={32} rx={11} ry={24} fill="none" stroke={color} strokeWidth={3} />
    <line x1={8} y1={32} x2={56} y2={32} stroke={color} strokeWidth={3} />
    <circle cx={42} cy={22} r={5} fill={PALETTE.warn} />
  </svg>
);

/** Ícone Cadeado / Segurança digital */
export const LockAlertSvg: React.FC<{ color?: string; size?: number }> = ({
  color = PALETTE.alert,
  size = 52,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path
      d="M20 28 V20 A12 12 0 0 1 44 20 V28"
      fill="none"
      stroke={color}
      strokeWidth={4}
      strokeLinecap="round"
    />
    <rect x={14} y={28} width={36} height={28} rx={6} fill="rgba(239,68,68,0.18)" stroke={color} strokeWidth={4} />
    <circle cx={32} cy={41} r={4} fill={color} />
    <line x1={32} y1={43} x2={32} y2={49} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);
