import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT_DISPLAY, H, PALETTE, SAFE, SAFE_W, TOTAL_FRAMES } from "./constants";

interface SceneShellProps {
  label: string;
  accent?: string;
  globalFrameOffset: number;
  children: React.ReactNode;
}

export const SceneShell: React.FC<SceneShellProps> = ({
  label,
  accent = PALETTE.orange,
  globalFrameOffset,
  children,
}) => {
  const localFrame = useCurrentFrame();
  const globalFrame = globalFrameOffset + localFrame;
  const progressPct = interpolate(globalFrame, [0, TOTAL_FRAMES], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        overflow: "hidden",
      }}
    >
      {/* Fundo estúdio técnico claro com vinheta sutil */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 46% 36%, #F6F8FA 0%, #E8ECF1 64%, #DCE2EA 100%)",
        }}
      />

      {/* Grade ortogonal ultra-sutil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${PALETTE.grid} 1px, transparent 1px),
            linear-gradient(to bottom, ${PALETTE.grid} 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Área segura TikTok (left 56, right 150, top 150, bottom 380) */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          width: SAFE_W,
          height: H - SAFE.top - SAFE.bottom,
        }}
      >
        {/* Barra superior limpa */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            paddingBottom: 10,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.textSub,
            letterSpacing: "0.04em",
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              backgroundColor: accent,
              flexShrink: 0,
            }}
          />
          <span style={{ color: PALETTE.text }}>F-35 LIGHTNING II</span>
          <span style={{ color: accent }}>• {label}</span>
        </div>

        {/* Barra de progresso limpa */}
        <div
          style={{
            width: "100%",
            height: 5,
            borderRadius: 3,
            backgroundColor: "rgba(15, 23, 42, 0.10)",
            marginBottom: 20,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              backgroundColor: accent,
            }}
          />
        </div>

        {/* Conteúdo da cena */}
        <div style={{ position: "relative", width: "100%", height: "calc(100% - 68px)" }}>
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
