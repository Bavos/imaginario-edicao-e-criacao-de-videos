import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, CONTENT_W, FONT_BODY, FONT_MONO, SAFE, SPRING } from "./tokens";

export const useSp = (delay = 0, config = SPRING): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config });
};

export const clamp01 = (v: number, a: number, b: number): number =>
  interpolate(v, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** Entrada determinística com spring (escala + opacidade + subida leve). */
export const Pop: React.FC<{
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, children, style }) => {
  const s = useSp(delay);
  return (
    <div
      style={{
        opacity: clamp01(s, 0, 0.35),
        transform: `translateY(${(1 - s) * 34}px) scale(${0.86 + 0.14 * s})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Transição rápida tipo chicote (8 frames) na entrada de cada cena. */
export const Whip: React.FC<{ children: React.ReactNode; disable?: boolean }> = ({
  children,
  disable = false,
}) => {
  const f = useCurrentFrame();
  if (disable) {
    return <div style={{ position: "absolute", inset: 0 }}>{children}</div>;
  }
  const p = interpolate(f, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translateX(${(1 - p) * 980}px)`,
        filter: `blur(${(1 - p) * 18}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const cardStyle = (border: string = C.border): React.CSSProperties => ({
  background: C.card,
  border: `2.5px solid ${border}`,
  borderRadius: 24,
  boxShadow: "0 14px 40px rgba(0, 0, 0, 0.45)",
});

/** Tag discreta de categoria editorial no topo da safe zone. */
export const Kicker: React.FC<{ label: string; color?: string }> = ({
  label,
  color = C.blue,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "8px 18px",
      borderRadius: 999,
      background: "rgba(22, 27, 34, 0.9)",
      border: `2px solid ${color}`,
      fontFamily: FONT_MONO,
      fontSize: 22,
      fontWeight: 700,
      color,
      letterSpacing: 1.4,
      textTransform: "uppercase",
    }}
  >
    <span
      style={{
        width: 10,
        height: 10,
        borderRadius: 10,
        background: color,
        boxShadow: `0 0 12px ${color}`,
      }}
    />
    {label}
  </div>
);

/** Badge fixo/contextual de fonte posicionado discretamente acima das legendas. */
export const SourceBadge: React.FC<{ source: string }> = ({ source }) => {
  const f = useCurrentFrame();
  const op = clamp01(f, 4, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: CONTENT_W,
        bottom: SAFE.bottom + 188,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: op,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 20px",
          borderRadius: 999,
          background: "rgba(13, 17, 23, 0.88)",
          border: `1.5px solid ${C.border}`,
          fontFamily: FONT_BODY,
          fontSize: 22,
          fontWeight: 600,
          color: C.muted,
          letterSpacing: 0.2,
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.5)",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 8,
            background: C.blue,
          }}
        />
        {source}
      </div>
    </div>
  );
};
