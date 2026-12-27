import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT_DISPLAY, FONT_MONO, SAFE, SPRING_SNAP, noise2D } from "./tokens";

/** Faixa diagonal de alerta animada de forma determinística. */
export const HazardBar: React.FC<{
  position: "top" | "bottom";
  label: string;
  accent?: string;
}> = ({ position, label, accent = C.yellow }) => {
  const frame = useCurrentFrame();
  const offset = (frame * 5) % 64;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        [position]: 0,
        height: 80,
        backgroundColor: C.black,
        borderTop: position === "bottom" ? `5px solid ${accent}` : "none",
        borderBottom: position === "top" ? `5px solid ${accent}` : "none",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -64,
          backgroundImage: `repeating-linear-gradient(-45deg, ${accent} 0px, ${accent} 22px, ${C.black} 22px, ${C.black} 44px)`,
          transform: `translateX(${position === "top" ? -offset : offset}px)`,
          opacity: 0.92,
        }}
      />
      <div
        style={{
          position: "relative",
          backgroundColor: C.black,
          color: accent,
          fontFamily: FONT_MONO,
          fontWeight: 700,
          fontSize: 21,
          letterSpacing: 2.5,
          padding: "6px 20px",
          border: `3px solid ${accent}`,
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
};

/** Fundo Colagem / Zine alternando Preto (#0A0A0A) e Papel Zine (#F5F5F0). */
export const ZineBackdrop: React.FC<{ mode: "dark" | "paper" }> = ({ mode }) => {
  const frame = useCurrentFrame();
  const jitterX = noise2D(13, Math.floor(frame / 3), 0.3) * 3;
  const jitterY = noise2D(29, Math.floor(frame / 3), 1.1) * 3;
  const isDark = mode === "dark";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isDark ? C.black : C.paper,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -24,
          backgroundImage: isDark
            ? "linear-gradient(rgba(255,255,255,0.06) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.06) 2px, transparent 2px)"
            : "linear-gradient(rgba(10,10,10,0.09) 2px, transparent 2px), linear-gradient(90deg, rgba(10,10,10,0.09) 2px, transparent 2px)",
          backgroundSize: "64px 64px",
          transform: `translate(${jitterX}px, ${jitterY}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 96,
          right: 22,
          width: 220,
          height: 220,
          backgroundImage: isDark
            ? `radial-gradient(${C.alert} 3px, transparent 3px)`
            : `radial-gradient(${C.black} 3px, transparent 3px)`,
          backgroundSize: "18px 18px",
          opacity: isDark ? 0.3 : 0.14,
          transform: "rotate(-6deg)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Transição seca com Whip Pan (6 frames). */
export const WhipPan: React.FC<{
  direction?: "left" | "right" | "up";
  children: React.ReactNode;
}> = ({ direction = "left", children }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - progress, 3);
  const dx =
    direction === "left"
      ? (1 - eased) * 1080
      : direction === "right"
        ? -(1 - eased) * 1080
        : 0;
  const dy = direction === "up" ? (1 - eased) * 900 : 0;
  const skew = direction === "up" ? 0 : (1 - eased) * (direction === "left" ? -14 : 14);

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${dx}px, ${dy}px, 0) skewX(${skew}deg)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Sticker / Etiqueta brutalista inclinada com borda branca e sombra dura. */
export const BrutalistSticker: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  borderColor?: string;
  shadowColor?: string;
  rotate?: number;
  delay?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  bg = C.alert,
  color = C.white,
  borderColor = C.white,
  shadowColor = C.black,
  rotate = -4,
  delay = 0,
  fontSize = 36,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_SNAP,
  });
  const visible = frame >= delay ? 1 : 0;
  const scale = interpolate(s, [0, 1], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: bg,
        color,
        fontFamily: FONT_DISPLAY,
        fontWeight: 900,
        fontSize,
        letterSpacing: 1.2,
        textTransform: "uppercase",
        padding: "12px 26px",
        border: `5px solid ${borderColor}`,
        boxShadow: `9px 9px 0px ${shadowColor}`,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity: visible,
        lineHeight: 1,
        textAlign: "center",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/** Container rigorosamente dentro das Safe Zones 9:16 (15% topo, 22% base, 12% direita, 5% esquerda). */
export const SafeStage: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top,
        bottom: SAFE.bottom,
        left: SAFE.left,
        right: SAFE.right,
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Crédito discreto de fontes posicionado acima da safe zone inferior (22%). */
export const SourceCredit: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: SAFE.bottom + 2,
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
        fontWeight: 700,
        fontSize: 17,
        letterSpacing: 0.7,
        color: C.white,
        backgroundColor: "rgba(10, 10, 10, 0.85)",
        border: `2px solid ${C.white}`,
        padding: "4px 14px",
      }}
    >
      Fonte: InfoMoney • BCE • OMFIF • BCG
    </div>
  </div>
);

/** Seta brutalista grossa em SVG (aponta para baixo). */
export const BrutalArrowDown: React.FC<{
  color?: string;
  stroke?: string;
  scale?: number;
}> = ({ color = C.alert, stroke = C.black, scale = 1 }) => (
  <svg
    width={68}
    height={58}
    viewBox="0 0 68 58"
    style={{ transform: `scale(${scale})` }}
  >
    <path
      d="M20 4 H48 V28 H62 L34 54 L6 28 H20 Z"
      fill={color}
      stroke={stroke}
      strokeWidth={4}
      strokeLinejoin="miter"
    />
  </svg>
);
