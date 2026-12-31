import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETTE, SAFE, SAFE_H, SAFE_W } from "./constants";

interface SceneShellProps {
  background: string;
  haloColorA?: string;
  haloColorB?: string;
  dark?: boolean;
  flashIn?: boolean;
  whipIn?: "left" | "up" | "none";
  children: React.ReactNode;
}

const PARTICLES = [
  { x: 12, y: 18, r: 5, speed: 0.045, phase: 0.2 },
  { x: 84, y: 14, r: 4, speed: 0.055, phase: 1.4 },
  { x: 26, y: 42, r: 6, speed: 0.038, phase: 2.3 },
  { x: 76, y: 38, r: 4, speed: 0.05, phase: 3.1 },
  { x: 18, y: 68, r: 5, speed: 0.042, phase: 4.0 },
  { x: 88, y: 62, r: 6, speed: 0.048, phase: 5.1 },
  { x: 48, y: 24, r: 3.5, speed: 0.06, phase: 0.8 },
  { x: 64, y: 74, r: 4.5, speed: 0.04, phase: 2.8 },
];

export const SceneShell: React.FC<SceneShellProps> = ({
  background,
  haloColorA = PALETTE.blue,
  haloColorB = PALETTE.yellow,
  dark = false,
  flashIn = false,
  whipIn = "none",
  children,
}) => {
  const frame = useCurrentFrame();

  const driftA = Math.sin(frame * 0.035) * 32;
  const driftB = Math.cos(frame * 0.028) * 38;

  const whipX =
    whipIn === "left"
      ? interpolate(frame, [0, 8], [160, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const whipY =
    whipIn === "up"
      ? interpolate(frame, [0, 8], [140, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const enterOpacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flashOpacity = flashIn
    ? interpolate(frame, [0, 2, 7], [0.85, 0.7, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const dotColor = dark ? "rgba(248, 250, 252, 0.08)" : "rgba(15, 23, 42, 0.06)";

  return (
    <AbsoluteFill
      style={{
        background,
        overflow: "hidden",
      }}
    >
      {/* Grade pontilhada suave */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${dotColor} 2px, transparent 2px)`,
          backgroundSize: "36px 36px",
          transform: `translateY(${(frame * 0.45) % 36}px)`,
        }}
      />

      {/* Halos atmosféricos em movimento contínuo */}
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${haloColorA}38 0%, transparent 70%)`,
          top: -120 + driftA,
          left: -140 + driftB * 0.6,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${haloColorB}33 0%, transparent 70%)`,
          bottom: 180 - driftB,
          right: -180 + driftA * 0.7,
          pointerEvents: "none",
        }}
      />

      {/* Partículas determinísticas */}
      {PARTICLES.map((p, idx) => {
        const dy = Math.sin(frame * p.speed + p.phase) * 24;
        const dx = Math.cos(frame * p.speed * 0.7 + p.phase) * 14;
        const alpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.06 + p.phase));
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.r * 2,
              height: p.r * 2,
              borderRadius: "50%",
              backgroundColor: idx % 2 === 0 ? haloColorB : haloColorA,
              opacity: alpha,
              transform: `translate(${dx}px, ${dy}px)`,
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* Área segura do palco (reserva 140px na base para as legendas nunca sobreporem os cards) */}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SAFE.top,
          width: SAFE_W,
          height: SAFE_H - 140,
          display: "flex",
          flexDirection: "column",
          opacity: enterOpacity,
          transform: `translate(${whipX}px, ${whipY}px)`,
        }}
      >
        {children}
      </div>

      {/* Flash cinematográfico de transição (2 frames) */}
      {flashOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.white,
            opacity: flashOpacity,
            pointerEvents: "none",
            zIndex: 80,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
