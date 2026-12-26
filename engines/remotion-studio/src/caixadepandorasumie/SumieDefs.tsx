import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, FONT_TITLE, H, SAFE, W } from "./tokens";

export const SUMIE_EASE = Easing.bezier(0.22, 1, 0.36, 1);

export const SumieFilterDefs: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <defs>
    {/* Filtro orgânico de pincelada nanquim (#8 catalogo-estilos.md) */}
    <filter id={`${idPrefix}-brush`} x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    {/* Filtro de aguada suave (ink bleed) */}
    <filter id={`${idPrefix}-wash`} x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="11" result="wn" />
      <feDisplacementMap in="SourceGraphic" in2="wn" scale="12" result="disp" />
      <feGaussianBlur in="disp" stdDeviation="3.5" />
    </filter>
  </defs>
);

export const RicePaperBackdrop: React.FC<{
  seedPrefix: string;
  washIntensity?: number;
  darkMood?: boolean;
}> = ({ seedPrefix, washIntensity = 0.24, darkMood = false }) => {
  const frame = useCurrentFrame();
  const drift1 = Math.sin(frame * 0.025) * 28;
  const drift2 = Math.cos(frame * 0.02) * 24;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: darkMood ? "#E7DFD1" : C.papel,
        overflow: "hidden",
      }}
    >
      {/* Manchas de aguada (mix-blend-mode: multiply) */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          mixBlendMode: "multiply",
          background: `
            radial-gradient(ellipse 520px 440px at ${24 + drift1 * 0.08}% ${22 + drift2 * 0.06}%, rgba(58, 58, 58, ${washIntensity}) 0%, rgba(122, 122, 122, ${washIntensity * 0.35}) 48%, transparent 74%),
            radial-gradient(ellipse 620px 520px at ${78 - drift1 * 0.07}% ${68 + drift2 * 0.08}%, rgba(17, 17, 17, ${washIntensity * 0.85}) 0%, rgba(122, 122, 122, ${washIntensity * 0.28}) 52%, transparent 78%),
            radial-gradient(ellipse 900px 1400px at 50% 50%, transparent 55%, rgba(17, 17, 17, ${darkMood ? 0.3 : 0.16}) 100%)
          `,
        }}
      />

      {/* Textura orgânica sutil de fibra de papel arroz */}
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: "absolute", inset: 0, opacity: 0.075, mixBlendMode: "multiply", pointerEvents: "none" }}
      >
        <filter id={`paper-grain-${seedPrefix}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="3" />
        </filter>
        <rect width={W} height={H} filter={`url(#paper-grain-${seedPrefix})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const ScrollBorderFrame: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 45 }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect
        x={28}
        y={28}
        width={W - 56}
        height={H - 56}
        fill="none"
        stroke={C.tinta}
        strokeWidth={4}
        strokeOpacity={0.65}
      />
      <rect
        x={40}
        y={40}
        width={W - 80}
        height={H - 80}
        fill="none"
        stroke={C.tinta}
        strokeWidth={1.5}
        strokeOpacity={0.35}
      />
    </svg>
  </AbsoluteFill>
);

export const InkDriftMotes: React.FC<{
  count?: number;
  color?: string;
  seedPrefix: string;
}> = ({ count = 20, color = C.aguadaEscura, seedPrefix }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35, mixBlendMode: "multiply" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {Array.from({ length: count }).map((_, i) => {
          const bx = 70 + random(`${seedPrefix}-ix-${i}`) * (W - 140);
          const by = random(`${seedPrefix}-iy-${i}`) * H;
          const spd = 1.0 + random(`${seedPrefix}-is-${i}`) * 2.1;
          const r = 2.5 + random(`${seedPrefix}-ir-${i}`) * 5.5;
          const y = ((by - frame * spd) % H + H) % H;
          const x = bx + Math.sin(frame * 0.05 + i * 1.3) * 24;
          const alpha = 0.14 + 0.32 * Math.abs(Math.sin(frame * 0.06 + i));
          return <circle key={i} cx={x} cy={y} r={r} fill={color} fillOpacity={alpha} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const HankoTitleStamp: React.FC<{
  text: string;
  subtext?: string;
  hankoGlyph?: string;
  top?: number;
  delay?: number;
  fontSize?: number;
}> = ({
  text,
  subtext,
  hankoGlyph = "神",
  top = SAFE.top + 16,
  delay = 6,
  fontSize = 46,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SUMIE_EASE,
  });
  const stampPop = spring({
    frame: Math.max(0, frame - delay - 4),
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.8 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: SAFE.left,
        width: SAFE.width,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 18,
        zIndex: 62,
      }}
    >
      {/* Bloco tipográfico caligráfico sobre faixa de papel */}
      <div
        style={{
          backgroundColor: "rgba(244, 239, 230, 0.92)",
          borderTop: `3px solid ${C.tinta}`,
          borderBottom: `3px solid ${C.tinta}`,
          padding: "14px 28px",
          textAlign: "center",
          maxWidth: SAFE.width - 110,
          clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_TITLE,
            fontWeight: 800,
            fontSize,
            letterSpacing: "0.06em",
            color: C.tinta,
            lineHeight: 1.12,
          }}
        >
          {text}
        </div>
        {subtext ? (
          <div
            style={{
              marginTop: 5,
              fontFamily: FONT_TITLE,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: "0.14em",
              color: C.hanko,
            }}
          >
            {subtext}
          </div>
        ) : null}
      </div>

      {/* Selo Hanko vermelhão */}
      <div
        style={{
          width: 66,
          height: 66,
          borderRadius: 6,
          backgroundColor: C.hanko,
          border: `3px solid ${C.hankoEscuro}`,
          boxShadow: "0 4px 12px rgba(193, 18, 31, 0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: C.papel,
          fontFamily: FONT_TITLE,
          fontWeight: 800,
          fontSize: 36,
          transform: `scale(${interpolate(stampPop, [0, 1], [1.65, 1])}) rotate(-4deg)`,
          opacity: stampPop,
          flexShrink: 0,
        }}
      >
        {hankoGlyph}
      </div>
    </div>
  );
};

export const SumieMotionWrapper: React.FC<{
  children: React.ReactNode;
  brushReveal?: boolean;
  scaleFrom?: number;
  scaleTo?: number;
  rotateDeg?: number;
  shakeIntensity?: number;
  shakeFrames?: number;
}> = ({
  children,
  brushReveal = true,
  scaleFrom = 1.0,
  scaleTo = 1.045,
  rotateDeg = 0,
  shakeIntensity = 0,
  shakeFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const wipe = brushReveal
    ? interpolate(frame, [0, 10], [0, 1], {
        extrapolateRight: "clamp",
        easing: SUMIE_EASE,
      })
    : 1;

  const camScale = interpolate(frame, [0, Math.max(1, durationInFrames)], [scaleFrom, scaleTo], {
    extrapolateRight: "clamp",
  });

  const shakeDecay =
    shakeFrames > 0 && frame < shakeFrames ? (1 - frame / shakeFrames) * shakeIntensity : 0;
  const sx = shakeDecay * (random(`ssx-${frame}`) * 2 - 1);
  const sy = shakeDecay * (random(`ssy-${frame}`) * 2 - 1);

  return (
    <AbsoluteFill
      style={{
        clipPath: brushReveal ? `inset(0 ${(1 - wipe) * 100}% 0 0)` : undefined,
        transform: `translate3d(${sx}px, ${sy}px, 0) scale(${camScale}) rotate(${rotateDeg}deg)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
