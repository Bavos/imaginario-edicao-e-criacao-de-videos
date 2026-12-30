import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  CAPTION_RESERVE_H,
  PALETTE,
  SAFE,
  SAFE_H,
  SAFE_W,
  TOTAL_FRAMES,
} from "./constants";

interface SceneShellProps {
  accentColor?: string;
  globalFrameOffset: number;
  flashOnEnter?: boolean;
  children: React.ReactNode;
}

/**
 * Container HUD Tático limpo e determinístico:
 * - Fundo #090E1A com grade ortogonal sutil #172238
 * - Barra fina de progresso no topo (SEM contadores de frame decorativos)
 * - Safe zone rígida (L:56 R:150 T:150 B:380)
 */
export const SceneShell: React.FC<SceneShellProps> = ({
  accentColor = PALETTE.accent,
  globalFrameOffset,
  flashOnEnter = false,
  children,
}) => {
  const localFrame = useCurrentFrame();
  const globalFrame = globalFrameOffset + localFrame;
  const progressPct = interpolate(globalFrame, [0, TOTAL_FRAMES], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flashOp = flashOnEnter
    ? interpolate(localFrame, [0, 2, 7], [0.22, 0.10, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg, overflow: "hidden" }}>
      {/* Grade tática sutil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(23, 34, 56, 0.65) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(23, 34, 56, 0.65) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      {/* Glow radial atmosférico sutil */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 46% 24%, rgba(56, 189, 248, 0.08) 0%, rgba(9, 14, 26, 0) 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Área segura TikTok */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          width: SAFE_W,
          height: SAFE_H,
        }}
      >
        {/* Barra de progresso limpa (sem contadores numéricos decorativos) */}
        <div
          style={{
            width: "100%",
            height: 6,
            borderRadius: 999,
            backgroundColor: "rgba(203, 213, 225, 0.16)",
            overflow: "hidden",
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              backgroundColor: accentColor,
              borderRadius: 999,
            }}
          />
        </div>

        {/* Conteúdo da cena (reserva espaço inferior para RetentionCaptions) */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: SAFE_H - 30 - CAPTION_RESERVE_H,
          }}
        >
          {children}
        </div>
      </div>

      {/* Flash sutil de entrada */}
      {flashOp > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: accentColor,
            opacity: flashOp,
            pointerEvents: "none",
            zIndex: 80,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
