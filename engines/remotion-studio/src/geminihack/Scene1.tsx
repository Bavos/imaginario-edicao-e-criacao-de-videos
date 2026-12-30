import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, PALETTE, SCENES, SPRING_HUD } from "./constants";
import { SceneShell } from "./SceneShell";
import { ServerScanSvg } from "./SvgAssets";

/**
 * Scene1 (0–120f | 4.0s) — Alerta Inicial
 */
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpr = spring({ frame, fps, config: SPRING_HUD });
  const cardSpr = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_HUD });
  const scanProg = (frame * 0.018) % 1;
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  return (
    <SceneShell
      accentColor={PALETTE.alert}
      globalFrameOffset={SCENES.scene1.from}
      flashOnEnter
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          height: "100%",
        }}
      >
        {/* Badge ALERTA • 29 DEZ 2026 */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: PALETTE.alertSoft,
            border: `2px solid ${PALETTE.alert}`,
            borderRadius: 999,
            padding: "12px 26px",
            transform: `scale(${interpolate(enterSpr, [0, 1], [0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: PALETTE.alert,
              opacity: pulse,
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.alert,
              letterSpacing: "0.04em",
            }}
          >
            ALERTA • 29 DEZ 2026
          </span>
        </div>

        {/* Ícone Servidor com linha de scanner vermelha */}
        <div style={{ transform: `scale(${0.9 + 0.1 * enterSpr})` }}>
          <ServerScanSvg scanProgress={scanProg} size={220} />
        </div>

        {/* Manchete */}
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 0.98,
            color: PALETTE.text,
            letterSpacing: "-0.025em",
            transform: `translateY(${(1 - enterSpr) * 28}px)`,
          }}
        >
          HACKER NO
          <br />
          <span style={{ color: PALETTE.alert }}>GOOGLE</span>
        </div>

        {/* Card 24–25 DEZ 2026 / Ambiente de testes na nuvem */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.card,
            border: `2px solid ${PALETTE.border}`,
            borderLeft: `6px solid ${PALETTE.alert}`,
            borderRadius: 20,
            padding: "26px 32px",
            boxShadow: "0 16px 36px rgba(0, 0, 0, 0.35)",
            transform: `translateY(${(1 - cardSpr) * 32}px)`,
            opacity: interpolate(frame - 12, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 34,
              fontWeight: 800,
              color: PALETTE.accent,
              marginBottom: 8,
            }}
          >
            24–25 DEZ 2026
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 30,
              fontWeight: 600,
              color: PALETTE.text,
            }}
          >
            Ambiente de testes na nuvem
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
