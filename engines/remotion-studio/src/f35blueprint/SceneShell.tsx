import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT_DISPLAY, H, PALETTE, SAFE, SAFE_W, TOTAL_FRAMES, W } from "./constants";

interface SceneShellProps {
  docCode: string;
  sectionLabel: string;
  globalFrameOffset: number;
  accent?: string;
  children: React.ReactNode;
}

export const SceneShell: React.FC<SceneShellProps> = ({
  docCode,
  sectionLabel,
  globalFrameOffset,
  accent = PALETTE.cyan,
  children,
}) => {
  const localFrame = useCurrentFrame();
  const globalFrame = globalFrameOffset + localFrame;

  const scanY = interpolate((globalFrame * 9) % (H + 260), [0, H + 260], [-130, H + 130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridDriftX = interpolate(globalFrame, [0, TOTAL_FRAMES], [0, -32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gridDriftY = interpolate(globalFrame, [0, TOTAL_FRAMES], [0, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      {/* Fundo radial azul-prússia profundo */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 44% 38%, #0C2F52 0%, #071A2F 58%, #04101E 100%)",
        }}
      />

      {/* Grid ortogonal fino #123A5C */}
      <div
        style={{
          position: "absolute",
          inset: -64,
          transform: `translate3d(${gridDriftX}px, ${gridDriftY}px, 0)`,
          backgroundImage: `
            linear-gradient(to right, ${PALETTE.gridSub} 1px, transparent 1px),
            linear-gradient(to bottom, ${PALETTE.gridSub} 1px, transparent 1px),
            linear-gradient(to right, ${PALETTE.grid} 1px, transparent 1px),
            linear-gradient(to bottom, ${PALETTE.grid} 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px, 32px 32px, 160px 160px, 160px 160px",
          opacity: 0.85,
        }}
      />

      {/* Scanline sutil blueprint */}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: W,
          height: 110,
          top: scanY,
          background:
            "linear-gradient(180deg, transparent 0%, rgba(56,189,248,0.03) 45%, rgba(56,189,248,0.12) 50%, rgba(56,189,248,0.03) 55%, transparent 100%)",
          pointerEvents: "none",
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
        {/* Barra superior limpa (sem contador minúsculo de frame) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            paddingBottom: 12,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: PALETTE.textSoft,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 2,
              backgroundColor: accent,
              boxShadow: `0 0 12px ${accent}`,
              flexShrink: 0,
            }}
          />
          <span style={{ color: PALETTE.text }}>{docCode}</span>
          <span style={{ color: accent, fontWeight: 600 }}>• {sectionLabel}</span>
        </div>

        {/* Barra de progresso limpa e visível no celular */}
        <div
          style={{
            width: "100%",
            height: 6,
            borderRadius: 3,
            backgroundColor: "rgba(56,189,248,0.18)",
            marginBottom: 22,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              backgroundColor: accent,
              boxShadow: `0 0 10px ${accent}`,
            }}
          />
        </div>

        {/* Conteúdo da cena */}
        <div style={{ position: "relative", width: "100%", height: "calc(100% - 76px)" }}>
          {children}
        </div>
      </div>

      {/* Vinheta suave */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(2, 10, 20, 0.52) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
