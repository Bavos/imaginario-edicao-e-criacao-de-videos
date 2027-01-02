import React from "react";
import { FONT_HAND, PALETTE } from "./constants";

interface PolaroidProps {
  width?: number;
  height?: number;
  rotation?: number;
  caption?: string;
  tape?: "top" | "corners" | "none";
  tapeColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Polaroid: React.FC<PolaroidProps> = ({
  width = 360,
  height = 410,
  rotation = 0,
  caption,
  tape = "top",
  tapeColor = PALETTE.tape,
  children,
  style,
}) => (
  <div
    style={{
      position: "relative",
      width,
      height,
      backgroundColor: PALETTE.polaroid,
      padding: "18px 18px 66px 18px",
      boxSizing: "border-box",
      borderRadius: 4,
      boxShadow: "0 18px 38px rgba(0, 0, 0, 0.34), 0 2px 6px rgba(0, 0, 0, 0.18)",
      transform: `rotate(${rotation}deg)`,
      ...style,
    }}
  >
    {/* Fita crepe translúcida */}
    {tape === "top" && (
      <div
        style={{
          position: "absolute",
          top: -16,
          left: "50%",
          width: 118,
          height: 32,
          marginLeft: -59,
          backgroundColor: tapeColor,
          transform: "rotate(-2deg)",
          boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
        }}
      />
    )}
    {tape === "corners" && (
      <>
        <div
          style={{
            position: "absolute",
            top: -12,
            left: -18,
            width: 82,
            height: 26,
            backgroundColor: tapeColor,
            transform: "rotate(-32deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -12,
            right: -18,
            width: 82,
            height: 26,
            backgroundColor: tapeColor,
            transform: "rotate(32deg)",
          }}
        />
      </>
    )}

    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: 2,
        backgroundColor: "#DDD6C8",
        position: "relative",
      }}
    >
      {children}
    </div>

    {caption && (
      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 14,
          textAlign: "center",
          fontFamily: FONT_HAND,
          fontSize: 30,
          fontWeight: 700,
          color: "#3F3A32",
          lineHeight: 1.05,
        }}
      >
        {caption}
      </div>
    )}
  </div>
);

export const PaperPlaneSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 110,
  color = PALETTE.polaroid,
}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
    <polygon points="10,64 110,20 72,102 54,70" fill={color} stroke="#2B2B30" strokeWidth="3" strokeLinejoin="round" />
    <polygon points="54,70 110,20 62,78" fill="#D6CFC2" stroke="#2B2B30" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

export const KiteSvg: React.FC<{ size?: number }> = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
    <polygon points="60,10 100,48 60,90 20,48" fill={PALETTE.amber} stroke={PALETTE.charcoal} strokeWidth="3" />
    <line x1="60" y1="10" x2="60" y2="90" stroke={PALETTE.charcoal} strokeWidth="2.5" />
    <line x1="20" y1="48" x2="100" y2="48" stroke={PALETTE.charcoal} strokeWidth="2.5" />
    <path d="M60 90 Q46 102 62 114" stroke={PALETTE.charcoal} strokeWidth="2.5" fill="none" />
  </svg>
);

export const NotebookSvg: React.FC<{ size?: number }> = ({ size = 140 }) => (
  <svg width={size} height={size} viewBox="0 0 140 110" fill="none">
    <rect x="10" y="14" width="58" height="82" rx="4" fill={PALETTE.polaroid} stroke={PALETTE.charcoal} strokeWidth="3" />
    <rect x="70" y="14" width="58" height="82" rx="4" fill="#EFE8DA" stroke={PALETTE.charcoal} strokeWidth="3" />
    {[30, 44, 58, 72].map((y) => (
      <g key={y}>
        <line x1="20" y1={y} x2="58" y2={y} stroke="#8B8378" strokeWidth="2" />
        <line x1="80" y1={y} x2="118" y2={y} stroke="#8B8378" strokeWidth="2" />
      </g>
    ))}
  </svg>
);

export const CupSteamSvg: React.FC<{ phase?: number; size?: number }> = ({
  phase = 0,
  size = 150,
}) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    {/* Vapor determinístico */}
    {[0, 1, 2].map((i) => {
      const dx = Math.sin(phase * 0.1 + i * 1.8) * 6;
      return (
        <path
          key={i}
          d={`M${46 + i * 18} 54 Q${42 + i * 18 + dx} 36 ${50 + i * 18} 20`}
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      );
    })}
    {/* Caneca */}
    <rect x="30" y="60" width="68" height="58" rx="10" fill={PALETTE.polaroid} stroke={PALETTE.charcoal} strokeWidth="3" />
    <path d="M98 72 H112 A12 12 0 0 1 112 100 H98" stroke={PALETTE.charcoal} strokeWidth="6" fill="none" />
    <ellipse cx="64" cy="64" rx="30" ry="7" fill="#6F4E37" />
  </svg>
);

export const PressedFlowerSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 90,
  color = PALETTE.gold,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 92 Q48 64 52 44" stroke={PALETTE.sage} strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="40" cy="70" rx="12" ry="6" transform="rotate(-24 40 70)" fill={PALETTE.sage} />
    {[0, 72, 144, 216, 288].map((deg) => (
      <ellipse
        key={deg}
        cx="50"
        cy="28"
        rx="9"
        ry="16"
        transform={`rotate(${deg} 50 40)`}
        fill={color}
        fillOpacity="0.88"
      />
    ))}
    <circle cx="50" cy="40" r="8" fill="#5A4636" />
  </svg>
);
