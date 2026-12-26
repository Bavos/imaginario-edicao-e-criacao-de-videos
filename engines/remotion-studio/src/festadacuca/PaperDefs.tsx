import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, H, PAPER_SHADOW, PAPER_SHADOW_SOFT, W } from "./tokens";

/** Overlay sutil de fibra de papel recortado (determinístico via SVG feTurbulence) */
export const PaperFiberOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90, mixBlendMode: "multiply", opacity }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "100%" }}>
      <defs>
        <filter id="paper-grain-filter" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves={3} seed={17} result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="mono" />
        </filter>
      </defs>
      <rect width={W} height={H} filter="url(#paper-grain-filter)" fill="#8B7D6B" />
    </svg>
  </AbsoluteFill>
);

/** Estrela recortada em papel (sem contorno preto) */
export const PaperStar: React.FC<{
  size: number;
  color: string;
  rotation?: number;
  style?: React.CSSProperties;
}> = ({ size, color, rotation = 0, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="-50 -50 100 100"
    style={{
      filter: PAPER_SHADOW_SOFT,
      transform: `rotate(${rotation}deg)`,
      overflow: "visible",
      ...style,
    }}
  >
    <path
      d="M 0 -46 L 13 -16 L 45 -14 L 21 8 L 28 40 L 0 23 L -28 40 L -21 8 L -45 -14 L -13 -16 Z"
      fill={color}
      stroke="none"
    />
    <path
      d="M 0 -40 L 10 -14 L 35 -12 L 15 4 L 0 -10 Z"
      fill="rgba(255,255,255,0.22)"
      stroke="none"
    />
  </svg>
);

/** Guirlanda de bandeirolas e estrelas penduradas no topo (safe zone respeitada) */
export const StarGarland: React.FC<{
  y?: number;
  swayAmp?: number;
  enterProgress?: number;
  count?: number;
}> = ({ y = 66, swayAmp = 6, enterProgress = 1, count = 11 }) => {
  const frame = useCurrentFrame();
  const palette = [C.terracota, C.mostarda, C.petroleo, C.creme];
  const dropY = interpolate(enterProgress, [0, 1], [-180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 0,
        width: W,
        height: 220,
        transform: `translateY(${dropY}px)`,
        pointerEvents: "none",
        zIndex: 25,
      }}
    >
      <svg width={W} height={220} viewBox={`0 0 ${W} 220`} style={{ overflow: "visible" }}>
        <path
          d={`M 0 24 Q ${W * 0.25} 98 ${W * 0.5} 48 T ${W} 26`}
          fill="none"
          stroke={C.creme}
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.7}
        />
        {Array.from({ length: count }).map((_, i) => {
          const t = (i + 0.5) / count;
          const x = t * W;
          const sag = Math.sin(t * Math.PI) * 52 + 24;
          const color = palette[i % palette.length];
          const swing = Math.sin(frame / 18 + i * 0.9) * swayAmp;
          const len = 36 + (i % 3) * 26;
          return (
            <g key={i} transform={`translate(${x}, ${sag}) rotate(${swing})`}>
              {/* Bandeirola */}
              <polygon
                points="-34,0 34,0 0,54"
                fill={color}
                style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.18))" }}
              />
              {/* Fio + estrelinha */}
              {i % 2 === 0 && (
                <g transform={`translate(0, ${len})`}>
                  <line x1={0} y1={-len + 12} x2={0} y2={0} stroke={C.creme} strokeWidth={2.5} opacity={0.75} />
                  <path
                    d="M 0 -22 L 6 -7 L 22 -6 L 10 4 L 13 20 L 0 11 L -13 20 L -10 4 L -22 -6 L -6 -7 Z"
                    fill={palette[(i + 1) % palette.length]}
                    style={{ filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.2))" }}
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Vagalumes determinísticos em papel dourado */
export const FireflyLayer: React.FC<{ count?: number; opacity?: number }> = ({
  count = 24,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      {Array.from({ length: count }).map((_, i) => {
        const bx = random(`ff-x-${i}`) * (W - 160) + 80;
        const by = random(`ff-y-${i}`) * (H - 280) + 90;
        const dx = Math.sin(frame / (22 + (i % 9) * 3) + i * 1.7) * 36;
        const dy = Math.cos(frame / (19 + (i % 7) * 3) + i * 1.3) * 24;
        const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame / (10 + (i % 6) * 2) + i));
        const r = 6 + (i % 4) * 3;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: bx + dx,
              top: by + dy,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              backgroundColor: C.mostardaLight,
              boxShadow: `0 0 ${r * 4}px ${r * 1.5}px rgba(233,196,106,${0.65 * pulse})`,
              opacity: pulse,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Chuva determinística de confetes e estrelinhas de papel */
export const ConfettiField: React.FC<{
  count?: number;
  startFrame?: number;
  intensity?: number;
}> = ({ count = 52, startFrame = 0, intensity = 1 }) => {
  const frame = useCurrentFrame();
  const palette = [C.terracota, C.mostarda, C.petroleo, C.creme];
  const local = Math.max(0, frame - startFrame);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 40 }}>
      {Array.from({ length: count }).map((_, i) => {
        const seedX = random(`cf-x-${i}`);
        const seedSpeed = 0.55 + random(`cf-s-${i}`) * 0.9;
        const seedRot = random(`cf-r-${i}`) * 360;
        const x0 = seedX * W;
        const sway = Math.sin(local / 16 + i * 2.1) * 42;
        const y = ((local * 4.5 * seedSpeed * intensity + random(`cf-y-${i}`) * (H + 220)) % (H + 200)) - 100;
        const rot = seedRot + local * (i % 2 === 0 ? 3.2 : -2.6);
        const color = palette[i % palette.length];
        const isStar = i % 4 === 0;
        const sz = 14 + (i % 4) * 5;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x0 + sway,
              top: y,
              transform: `rotate(${rot}deg)`,
              filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.18))",
            }}
          >
            {isStar ? (
              <svg width={sz * 1.6} height={sz * 1.6} viewBox="-50 -50 100 100">
                <path
                  d="M 0 -46 L 13 -16 L 45 -14 L 21 8 L 28 40 L 0 23 L -28 40 L -21 8 L -45 -14 L -13 -16 Z"
                  fill={color}
                />
              </svg>
            ) : (
              <div
                style={{
                  width: sz * 1.15,
                  height: sz * 0.58,
                  borderRadius: 4,
                  backgroundColor: color,
                }}
              />
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Fogo de artifício em roseta de papel recortado */
export const FireworkRosette: React.FC<{
  x: number;
  y: number;
  startFrame: number;
  colorA: string;
  colorB: string;
  size?: number;
}> = ({ x, y, startFrame, colorA, colorB, size = 240 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  if (local < 0) return null;

  const p = spring({ frame: local, fps, config: { damping: 13, stiffness: 95, mass: 0.9 } });
  const fade = interpolate(local, [36, 72], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const driftY = interpolate(local, [0, 72], [0, 48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2 + driftY,
        width: size,
        height: size,
        transform: `scale(${interpolate(p, [0, 1], [0.15, 1])}) rotate(${local * 0.4}deg)`,
        opacity: fade,
        pointerEvents: "none",
        filter: PAPER_SHADOW,
      }}
    >
      <svg width={size} height={size} viewBox="-120 -120 240 240" style={{ overflow: "visible" }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i * 30 * Math.PI) / 180;
          const dist = 68 * p;
          return (
            <ellipse
              key={`a-${i}`}
              cx={Math.cos(ang) * dist}
              cy={Math.sin(ang) * dist}
              rx={12}
              ry={32}
              fill={i % 2 === 0 ? colorA : colorB}
              transform={`rotate(${i * 30 + 90} ${Math.cos(ang) * dist} ${Math.sin(ang) * dist})`}
            />
          );
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const ang = ((i * 45 + 22.5) * Math.PI) / 180;
          const dist = 36 * p;
          return (
            <circle
              key={`b-${i}`}
              cx={Math.cos(ang) * dist}
              cy={Math.sin(ang) * dist}
              r={10}
              fill={C.creme}
            />
          );
        })}
        <circle cx={0} cy={0} r={20 * p} fill={colorB} />
      </svg>
    </div>
  );
};

/** Fundo base da caverna em camadas de papel recortado */
export const CaveBackdrop: React.FC<{
  warmth?: number; // 0 = noite azul, 1 = iluminada dourada
  showMoon?: boolean;
}> = ({ warmth = 0.2, showMoon = false }) => {
  const glowOpacity = interpolate(warmth, [0, 1], [0.18, 0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.azulDeep, overflow: "hidden" }}>
      {/* Céu / fundo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 62%, rgba(233,196,106,${glowOpacity}) 0%, rgba(38,70,83,0.96) 58%, ${C.azulDeep} 100%)`,
        }}
      />

      {/* Lua de papel (opcional) */}
      {showMoon && (
        <div
          style={{
            position: "absolute",
            right: 210,
            top: 90,
            width: 170,
            height: 170,
            borderRadius: "50%",
            backgroundColor: C.mostarda,
            filter: PAPER_SHADOW,
            boxShadow: "inset 10px 10px 0 rgba(255,255,255,0.28)",
          }}
        />
      )}

      {/* Camada de pedra traseira */}
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: "absolute", inset: 0, filter: PAPER_SHADOW }}
      >
        {/* Arco interno de papel */}
        <path
          d={`M 0 0 L ${W} 0 L ${W} ${H} L 0 ${H} Z M 220 ${H} C 200 420 420 120 960 110 C 1500 120 1720 420 1700 ${H} Z`}
          fill={C.azul}
          fillRule="evenodd"
        />
        {/* Segundo arco mais escuro nas bordas */}
        <path
          d={`M 0 0 L ${W} 0 L ${W} ${H} L 0 ${H} Z M 110 ${H} C 90 360 360 55 960 40 C 1560 55 1830 360 1810 ${H} Z`}
          fill={C.azulDeep}
          fillRule="evenodd"
        />
        {/* Chão recortado em 2 ondas */}
        <path
          d={`M -40 820 Q 480 770 960 815 T ${W + 40} 790 L ${W + 40} ${H + 40} L -40 ${H + 40} Z`}
          fill="#2F5968"
        />
        <path
          d={`M -40 865 Q 520 825 1040 870 T ${W + 40} 845 L ${W + 40} ${H + 40} L -40 ${H + 40} Z`}
          fill="#3E6E7E"
        />
      </svg>
    </AbsoluteFill>
  );
};
