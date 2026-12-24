import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, SPRING } from "./tokens";

export const useSp = (delay = 0): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: SPRING });
};

export const clamp01 = (v: number, a: number, b: number): number =>
  interpolate(v, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** Entrada com spring (escala + fade + leve subida). */
export const Pop: React.FC<{
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, children, style }) => {
  const s = useSp(delay);
  return (
    <div
      style={{
        opacity: interpolate(s, [0, 0.35], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${(1 - s) * 40}px) scale(${0.7 + 0.3 * s})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Transição chicote rápido (8 frames) na entrada de cada cena. */
export const Whip: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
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
        transform: `translateX(${(1 - p) * 1080}px)`,
        filter: `blur(${(1 - p) * 22}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const cardStyle = (border: string = C.border): React.CSSProperties => ({
  background: C.card,
  border: `3px solid ${border}`,
  borderRadius: 28,
  boxShadow: "0 14px 44px rgba(0,0,0,0.5)",
});

export const CheckBadge: React.FC<{ delay: number; size?: number }> = ({
  delay,
  size = 56,
}) => {
  const s = useSp(delay);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size,
        background: C.green,
        color: "#04130D",
        fontSize: size * 0.62,
        fontWeight: 900,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${s})`,
        boxShadow: `0 0 ${24 * s}px ${C.green}`,
      }}
    >
      ✓
    </div>
  );
};
