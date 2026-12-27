import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT_BODY, FONT_MONO, SAFE, noise2D } from "./tokens";

/**
 * Quadro-negro texturizado (#1A211E) com pó de giz sutil via CSS/SVG inline
 * (zero imagens externas, 100% determinístico).
 */
export const ChalkboardBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const driftX = noise2D(11, frame * 0.015, 0.2) * 8;
  const driftY = noise2D(23, frame * 0.015, 1.1) * 8;

  return (
    <AbsoluteFill style={{ backgroundColor: C.board, overflow: "hidden" }}>
      {/* Manchas suaves de pó de giz / apagador */}
      <div
        style={{
          position: "absolute",
          inset: -60,
          background:
            "radial-gradient(ellipse at 25% 28%, rgba(244,244,240,0.06) 0%, transparent 55%), " +
            "radial-gradient(ellipse at 75% 65%, rgba(244,244,240,0.05) 0%, transparent 50%), " +
            "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(10,14,12,0.55) 100%)",
          transform: `translate(${driftX}px, ${driftY}px)`,
        }}
      />
      {/* Granulado fino de lousa via filtro SVG inline */}
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, opacity: 0.14, pointerEvents: "none" }}
      >
        <filter id="chalkGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="7" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#chalkGrain)" />
      </svg>
      {/* Linhas sutis pautadas de giz no fundo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(244,244,240,0.03) 1px, transparent 1px)",
          backgroundSize: "100% 72px",
        }}
      />
      {/* Moldura externa discreta da lousa */}
      <div
        style={{
          position: "absolute",
          inset: 16,
          border: "3px dashed rgba(244,244,240,0.16)",
          borderRadius: 12,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Traço SVG desenhado ao vivo com giz via strokeDashoffset (100% determinístico).
 */
export const DrawPath: React.FC<{
  d: string;
  length: number;
  startFrame: number;
  durationFrames?: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
}> = ({
  d,
  length,
  startFrame,
  durationFrames = 20,
  stroke = C.chalk,
  strokeWidth = 5,
  fill = "none",
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - progress, 2);
  const offset = length * (1 - eased);

  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={length}
      strokeDashoffset={offset}
      opacity={progress > 0.01 ? 1 : 0}
    />
  );
};

/** Sublinhado feito à mão em giz sob palavras-chave. */
export const HandUnderline: React.FC<{
  width?: number;
  color?: string;
  startFrame: number;
  durationFrames?: number;
}> = ({ width = 460, color = C.yellow, startFrame, durationFrames = 16 }) => (
  <svg width={width} height={22} viewBox={`0 0 ${width} 22`} style={{ display: "block" }}>
    <DrawPath
      d={`M 6 14 Q ${Math.round(width * 0.35)} 4 ${Math.round(width * 0.65)} 12 T ${width - 6} 9`}
      length={width + 40}
      startFrame={startFrame}
      durationFrames={durationFrames}
      stroke={color}
      strokeWidth={6}
    />
  </svg>
);

/**
 * Simula a câmera deslizando suavemente de uma área do quadro-negro para outra
 * (translateX/Y + leve scale), 100% determinístico.
 */
export const ChalkCameraPan: React.FC<{
  from: "none" | "right" | "bottom" | "left" | "zoomOut";
  children: React.ReactNode;
}> = ({ from, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - p, 3);

  const tx =
    from === "right" ? (1 - eased) * 520 : from === "left" ? -(1 - eased) * 520 : 0;
  const ty = from === "bottom" ? (1 - eased) * 560 : 0;
  const scale = from === "zoomOut" ? 1.18 - 0.18 * eased : 0.96 + 0.04 * eased;
  const opacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Container rigorosamente dentro das Safe Zones 9:16 (15% topo, 22% base, 12% direita, 5% esquerda). */
export const SafeStage: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      position: "absolute",
      top: SAFE.top,
      bottom: SAFE.bottom,
      left: SAFE.left,
      right: SAFE.right,
      display: "flex",
      flexDirection: "column",
      fontFamily: FONT_BODY,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Crédito discreto na base acima da safe zone de 22%. */
export const SourceFooter: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: SAFE.bottom + 4,
      left: SAFE.left,
      right: SAFE.right,
      display: "flex",
      justifyContent: "center",
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        fontFamily: FONT_MONO,
        fontSize: 18,
        fontWeight: 600,
        color: C.muted,
        letterSpacing: 0.6,
        backgroundColor: "rgba(18, 24, 21, 0.82)",
        border: "1.5px solid rgba(244,244,240,0.28)",
        borderRadius: 999,
        padding: "5px 16px",
      }}
    >
      Fonte: light.com.br • REN 1137/ANEEL
    </div>
  </div>
);
