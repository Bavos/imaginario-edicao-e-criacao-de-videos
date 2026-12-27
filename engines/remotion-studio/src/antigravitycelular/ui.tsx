import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT_DISPLAY, FONT_MONO, SAFE, SPRING_SNAP, noise2D } from "./tokens";

/** Faixa diagonal de alerta (hazard stripes) animada de forma determinística. */
export const HazardBar: React.FC<{
  position: "top" | "bottom";
  label?: string;
  accent?: string;
}> = ({ position, label = "ALERTA // ANTIGRAVITY MOBILE // 2026", accent = C.yellow }) => {
  const frame = useCurrentFrame();
  const offset = (frame * 5) % 64;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        [position]: 0,
        height: 82,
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
          fontSize: 22,
          letterSpacing: 3,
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

/** Textura sutil de colagem / zine (grid + pontos determinísticos). */
export const ZineBackdrop: React.FC<{ mode: "dark" | "paper" }> = ({ mode }) => {
  const frame = useCurrentFrame();
  const jitterX = noise2D(5, Math.floor(frame / 3), 0.2) * 3;
  const jitterY = noise2D(9, Math.floor(frame / 3), 1.4) * 3;
  const isDark = mode === "dark";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isDark ? C.black : C.zinePaper,
        overflow: "hidden",
      }}
    >
      {/* Grid brutalista */}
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
      {/* Halftone decorativo nos cantos */}
      <div
        style={{
          position: "absolute",
          top: 90,
          right: 24,
          width: 240,
          height: 240,
          backgroundImage: isDark
            ? `radial-gradient(${C.pink} 3px, transparent 3px)`
            : `radial-gradient(${C.black} 3px, transparent 3px)`,
          backgroundSize: "18px 18px",
          opacity: isDark ? 0.28 : 0.14,
          transform: "rotate(-6deg)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Wrapper de entrada com Whip Pan seco (6 frames) + micro-shake sutil de zine. */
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

/** Etiqueta / Sticker brutalista com borda branca, sombra dura e rotação inclinada. */
export const BrutalistSticker: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  borderColor?: string;
  rotate?: number;
  delay?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  bg = C.pink,
  color = C.white,
  borderColor = C.white,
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
  const scale = interpolate(s, [0, 1], [0.2, 1], {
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
        letterSpacing: 1.5,
        textTransform: "uppercase",
        padding: "12px 26px",
        border: `5px solid ${borderColor}`,
        boxShadow: `9px 9px 0px ${C.black}`,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity: visible,
        lineHeight: 1,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/** Container respeitando rigorosamente as Safe Zones 9:16 (15% topo, 22% base, 12% direita, 5% esquerda). */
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

/** Seta brutalista grossa em SVG (aponta para baixo). */
export const BrutalArrowDown: React.FC<{
  color?: string;
  pulse?: number;
}> = ({ color = C.yellow, pulse = 1 }) => (
  <svg
    width={76}
    height={68}
    viewBox="0 0 76 68"
    style={{
      transform: `scale(${pulse})`,
      filter: `drop-shadow(5px 5px 0px ${C.black})`,
    }}
  >
    <path
      d="M24 4 H52 V34 H68 L38 64 L8 34 H24 Z"
      fill={color}
      stroke={C.white}
      strokeWidth={4}
      strokeLinejoin="miter"
    />
  </svg>
);

/** Ícone/recorte sticker de smartphone brutalista (SVG puro, zero assets externos). */
export const PhoneSticker: React.FC<{
  scale?: number;
  rotate?: number;
}> = ({ scale = 1, rotate = -5 }) => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 8) % 2 === 0;

  return (
    <div
      style={{
        transform: `rotate(${rotate}deg) scale(${scale})`,
        filter: `drop-shadow(12px 12px 0px ${C.pink})`,
      }}
    >
      <svg width={270} height={370} viewBox="0 0 270 370">
        {/* Recorte branco de sticker */}
        <rect
          x={6}
          y={6}
          width={258}
          height={358}
          rx={38}
          fill={C.white}
          stroke={C.white}
          strokeWidth={10}
        />
        {/* Corpo do smartphone */}
        <rect
          x={18}
          y={18}
          width={234}
          height={334}
          rx={28}
          fill={C.black}
          stroke={C.black}
          strokeWidth={6}
        />
        {/* Notch */}
        <rect x={88} y={32} width={94} height={16} rx={8} fill={C.inkDim} />
        {/* Tela amarela/preta de comando */}
        <rect
          x={34}
          y={64}
          width={202}
          height={244}
          rx={10}
          fill={C.yellow}
          stroke={C.white}
          strokeWidth={4}
        />
        {/* Header terminal */}
        <rect x={34} y={64} width={202} height={42} fill={C.black} />
        <text
          x={50}
          y={91}
          fill={C.yellow}
          fontFamily={FONT_MONO}
          fontSize={18}
          fontWeight={900}
        >
          AGY // MOBILE
        </text>
        {/* Linhas de comando */}
        <text
          x={48}
          y={136}
          fill={C.black}
          fontFamily={FONT_MONO}
          fontSize={20}
          fontWeight={900}
        >
          &gt; /video
        </text>
        <rect x={48} y={154} width={172} height={28} fill={C.pink} />
        <text
          x={58}
          y={174}
          fill={C.white}
          fontFamily={FONT_MONO}
          fontSize={16}
          fontWeight={900}
        >
          AGENTS: ONLINE
        </text>
        <rect x={48} y={196} width={140} height={14} fill={C.black} />
        <rect x={48} y={220} width={166} height={14} fill={C.black} />
        <rect x={48} y={244} width={118} height={14} fill={C.black} />
        {/* Cursor piscando */}
        {blink && <rect x={48} y={272} width={18} height={22} fill={C.pink} />}
        {/* Barra home */}
        <rect x={95} y={328} width={80} height={8} rx={4} fill={C.white} />
      </svg>
    </div>
  );
};
