import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT_TITLE, H, SAFE, W } from "./tokens";

export const StainedGlassBackdrop: React.FC<{
  palette: [string, string, string, string];
  seedPrefix: string;
  dim?: number;
}> = ({ palette, seedPrefix, dim = 1 }) => {
  const frame = useCurrentFrame();
  const cols = 6;
  const rows = 10;
  const cw = W / cols;
  const ch = H / rows;

  const tiles: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const color = palette[(r * 3 + c * 2) % palette.length];
      const delay = (r * 2 + c * 3) % 18;
      const lit = interpolate(frame, [delay, delay + 14], [0.42, 1.08], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const shimmer = 1 + Math.sin(frame * 0.06 + idx * 0.7) * 0.09;
      const jitterX = (random(`${seedPrefix}-jx-${idx}`) - 0.5) * 24;
      const jitterY = (random(`${seedPrefix}-jy-${idx}`) - 0.5) * 24;

      const x0 = c * cw;
      const y0 = r * ch;
      const x1 = x0 + cw;
      const y1 = y0 + ch;
      const mx = (x0 + x1) / 2 + jitterX;
      const my = (y0 + y1) / 2 + jitterY;

      tiles.push(
        <g
          key={idx}
          style={{
            filter: `brightness(${(lit * shimmer * dim).toFixed(3)})`,
          }}
        >
          <polygon
            points={`${x0},${y0} ${x1},${y0} ${mx},${my}`}
            fill={color}
            fillOpacity={0.62}
            stroke={C.chumbo}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <polygon
            points={`${x1},${y0} ${x1},${y1} ${mx},${my}`}
            fill={palette[(idx + 1) % palette.length]}
            fillOpacity={0.54}
            stroke={C.chumbo}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <polygon
            points={`${x1},${y1} ${x0},${y1} ${mx},${my}`}
            fill={palette[(idx + 2) % palette.length]}
            fillOpacity={0.58}
            stroke={C.chumbo}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <polygon
            points={`${x0},${y1} ${x0},${y0} ${mx},${my}`}
            fill={palette[(idx + 3) % palette.length]}
            fillOpacity={0.5}
            stroke={C.chumbo}
            strokeWidth={6}
            strokeLinejoin="round"
          />
        </g>,
      );
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: C.chumbo }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id={`glow-${seedPrefix}`} cx="50%" cy="44%" r="60%">
            <stop offset="0%" stopColor={C.luz} stopOpacity="0.22" />
            <stop offset="65%" stopColor={palette[0]} stopOpacity="0.06" />
            <stop offset="100%" stopColor={C.chumbo} stopOpacity="0.72" />
          </radialGradient>
        </defs>
        {tiles}
        <rect x={0} y={0} width={W} height={H} fill={`url(#glow-${seedPrefix})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const GothicArchFrame: React.FC<{ accent?: string }> = ({ accent = C.ambar }) => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {/* Outer cathedral lead border */}
        <path
          d={`M 0 0 H ${W} V ${H} H 0 Z M 38 1880 V 360 Q 38 110 540 52 Q 1042 110 1042 360 V 1880 Z`}
          fill={C.chumbo}
          fillRule="evenodd"
        />
        {/* Inner glowing gold/accent trim */}
        <path
          d="M 46 1872 V 364 Q 46 122 540 64 Q 1034 122 1034 364 V 1872 Z"
          fill="none"
          stroke={accent}
          strokeWidth={4}
          strokeOpacity={0.55}
        />
        <path
          d="M 56 1862 V 370 Q 56 134 540 78 Q 1024 134 1024 370 V 1862 Z"
          fill="none"
          stroke={C.chumbo}
          strokeWidth={8}
        />
      </svg>
    </AbsoluteFill>
  );
};

export const SunbeamSweep: React.FC<{ speed?: number; opacity?: number }> = ({
  speed = 1,
  opacity = 0.22,
}) => {
  const frame = useCurrentFrame();
  const cycle = ((frame * speed) % 210) / 210;
  const x = interpolate(cycle, [0, 1], [-650, W + 450]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", zIndex: 55 }}>
      <div
        style={{
          position: "absolute",
          top: -200,
          left: x,
          width: 340,
          height: H + 500,
          background: `linear-gradient(90deg, transparent 0%, rgba(254, 243, 199, ${opacity}) 45%, rgba(254, 243, 199, ${
            opacity * 1.35
          }) 55%, transparent 100%)`,
          transform: "rotate(22deg)",
        }}
      />
    </AbsoluteFill>
  );
};

export const FloatingEmbers: React.FC<{
  count?: number;
  color?: string;
  seedPrefix: string;
}> = ({ count = 22, color = C.luz, seedPrefix }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {Array.from({ length: count }).map((_, i) => {
          const baseX = 70 + random(`${seedPrefix}-ex-${i}`) * (W - 140);
          const baseY = random(`${seedPrefix}-ey-${i}`) * H;
          const spd = 1.4 + random(`${seedPrefix}-es-${i}`) * 2.8;
          const r = 3 + random(`${seedPrefix}-er-${i}`) * 6;
          const y = ((baseY - frame * spd) % H + H) % H;
          const x = baseX + Math.sin(frame * 0.06 + i * 1.4) * 26;
          const alpha = 0.25 + 0.55 * Math.abs(Math.sin(frame * 0.07 + i));
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={color}
              fillOpacity={alpha}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const MedallionBadge: React.FC<{
  text: string;
  subtext?: string;
  borderColor?: string;
  top?: number;
  delay?: number;
  fontSize?: number;
}> = ({
  text,
  subtext,
  borderColor = C.ambar,
  top = SAFE.top + 24,
  delay = 4,
  fontSize = 46,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 13, stiffness: 140, mass: 0.9 },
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
        zIndex: 60,
        transform: `scale(${interpolate(pop, [0, 1], [0.76, 1])}) translateY(${interpolate(
          pop,
          [0, 1],
          [-26, 0],
        )}px)`,
        opacity: pop,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(20, 20, 24, 0.90)",
          border: `3px solid ${borderColor}`,
          borderRadius: 18,
          padding: "16px 34px",
          textAlign: "center",
          boxShadow: `0 14px 36px rgba(0, 0, 0, 0.6), 0 0 24px ${borderColor}55`,
          maxWidth: SAFE.width - 20,
        }}
      >
        <div
          style={{
            fontFamily: FONT_TITLE,
            fontWeight: 700,
            fontSize,
            letterSpacing: "0.06em",
            color: C.luz,
            lineHeight: 1.15,
            textShadow: `0 0 18px ${borderColor}99`,
          }}
        >
          {text}
        </div>
        {subtext ? (
          <div
            style={{
              marginTop: 6,
              fontFamily: FONT_TITLE,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: "0.14em",
              color: borderColor,
            }}
          >
            {subtext}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const SceneMotionWrapper: React.FC<{
  children: React.ReactNode;
  whipIn?: boolean;
  scaleFrom?: number;
  scaleTo?: number;
  rotateDeg?: number;
  shakeIntensity?: number;
  shakeFrames?: number;
}> = ({
  children,
  whipIn = true,
  scaleFrom = 1.0,
  scaleTo = 1.05,
  rotateDeg = 0,
  shakeIntensity = 0,
  shakeFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const whipProgress = whipIn
    ? interpolate(frame, [0, 6], [1, 0], { extrapolateRight: "clamp" })
    : 0;
  const whipX = whipProgress * 120;
  const whipOpacity = whipIn
    ? interpolate(frame, [0, 5], [0.25, 1], { extrapolateRight: "clamp" })
    : 1;

  const camScale = interpolate(frame, [0, Math.max(1, durationInFrames)], [scaleFrom, scaleTo], {
    extrapolateRight: "clamp",
  });

  const shakeDecay =
    shakeFrames > 0 && frame < shakeFrames
      ? (1 - frame / shakeFrames) * shakeIntensity
      : 0;
  const sx = shakeDecay * (random(`shx-${frame}`) * 2 - 1);
  const sy = shakeDecay * (random(`shy-${frame}`) * 2 - 1);

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${whipX + sx}px, ${sy}px, 0) scale(${camScale}) rotate(${rotateDeg}deg)`,
        opacity: whipOpacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
