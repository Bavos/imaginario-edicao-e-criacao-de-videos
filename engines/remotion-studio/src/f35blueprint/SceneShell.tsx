import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT_MONO, H, PALETTE, SAFE, SAFE_W, TOTAL_FRAMES, W } from "./constants";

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

  const cornerSize = 18;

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
            "radial-gradient(circle at 46% 36%, #0D3154 0%, #071A2F 58%, #04101E 100%)",
        }}
      />

      {/* Grid ortogonal fino #123A5C (dupla densidade CAD) */}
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
          opacity: 0.9,
        }}
      />

      {/* Scanline de varredura blueprint */}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: W,
          height: 120,
          top: scanY,
          background: `linear-gradient(180deg, transparent 0%, rgba(56,189,248,0.03) 45%, rgba(56,189,248,0.14) 50%, rgba(56,189,248,0.03) 55%, transparent 100%)`,
          pointerEvents: "none",
        }}
      />

      {/* Moldura técnica dentro da safe zone TikTok */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          width: SAFE_W,
          height: H - SAFE.top - SAFE.bottom,
        }}
      >
        {/* Cabeçalho CAD compacto */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 14,
            borderBottom: `1px solid ${PALETTE.cyanLine}`,
            fontFamily: FONT_MONO,
            fontSize: 20,
            letterSpacing: "0.14em",
            color: PALETTE.textMuted,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 10,
                height: 10,
                backgroundColor: accent,
                display: "inline-block",
                boxShadow: `0 0 10px ${accent}`,
              }}
            />
            <span style={{ color: PALETTE.text, fontWeight: 700 }}>{docCode}</span>
            <span>// {sectionLabel}</span>
          </div>
          <span style={{ color: accent, fontWeight: 600 }}>
            {String(Math.floor(globalFrame / 30)).padStart(2, "0")}:
            {String(globalFrame % 30).padStart(2, "0")}f
          </span>
        </div>

        {/* Barra de progresso fina blueprint */}
        <div
          style={{
            width: "100%",
            height: 3,
            backgroundColor: "rgba(56,189,248,0.14)",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              backgroundColor: accent,
              boxShadow: `0 0 8px ${accent}`,
            }}
          />
        </div>

        {/* Conteúdo da cena */}
        <div style={{ position: "relative", width: "100%", height: "calc(100% - 62px)" }}>
          {children}
        </div>

        {/* Cantoneiras técnicas */}
        {[
          { top: -6, left: -6, borderTop: `2px solid ${accent}`, borderLeft: `2px solid ${accent}` },
          { top: -6, right: -6, borderTop: `2px solid ${accent}`, borderRight: `2px solid ${accent}` },
          { bottom: -6, left: -6, borderBottom: `2px solid ${accent}`, borderLeft: `2px solid ${accent}` },
          { bottom: -6, right: -6, borderBottom: `2px solid ${accent}`, borderRight: `2px solid ${accent}` },
        ].map((pos, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: cornerSize,
              height: cornerSize,
              pointerEvents: "none",
              ...pos,
            }}
          />
        ))}
      </div>

      {/* Vinheta suave para profundidade */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(2, 10, 20, 0.58) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
