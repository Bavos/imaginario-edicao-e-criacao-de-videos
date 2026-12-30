import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, PALETTE, SCENES, SPRING_HUD } from "./constants";
import { SceneShell } from "./SceneShell";
import { GlobeRadarSvg, LockAlertSvg } from "./SvgAssets";

/**
 * Scene4 (510–750f | 8.0s) — Riscos e Contexto
 */
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hSpr = spring({ frame, fps, config: SPRING_HUD });
  const c1 = spring({ frame: Math.max(0, frame - 22), fps, config: SPRING_HUD });
  const c2 = spring({ frame: Math.max(0, frame - 46), fps, config: SPRING_HUD });
  const foot = spring({ frame: Math.max(0, frame - 78), fps, config: SPRING_HUD });

  return (
    <SceneShell accentColor={PALETTE.accent} globalFrameOffset={SCENES.scene4.from}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          height: "100%",
        }}
      >
        <div style={{ textAlign: "center", transform: `translateY(${(1 - hSpr) * 20}px)`, opacity: hSpr }}>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 60,
              fontWeight: 900,
              color: PALETTE.text,
              letterSpacing: "-0.02em",
              marginBottom: 10,
            }}
          >
            ANÁLISE DE <span style={{ color: PALETTE.accent }}>RISCO</span>
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.warn,
              lineHeight: 1.25,
            }}
          >
            Sella Nevo • ex-Google e diretor do RAND Center
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 24,
              fontWeight: 600,
              color: PALETTE.textSub,
              marginTop: 6,
            }}
          >
            À AFP: incidente sério, implicações ainda incertas
          </div>
        </div>

        {/* Card 1: Corrida pela IA */}
        <div
          style={{
            backgroundColor: PALETTE.card,
            border: `2px solid ${PALETTE.border}`,
            borderLeft: `6px solid ${PALETTE.accent}`,
            borderRadius: 20,
            padding: "28px 28px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            boxShadow: "0 14px 32px rgba(0,0,0,0.34)",
            transform: `translateY(${(1 - c1) * 28}px)`,
            opacity: c1,
          }}
        >
          <GlobeRadarSvg color={PALETTE.accent} size={60} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 800, color: PALETTE.text, marginBottom: 6 }}>
              Corrida pela IA
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: PALETTE.textSub, lineHeight: 1.28 }}>
              Pode aproximar outros concorrentes dos EUA na liderança.
            </div>
          </div>
        </div>

        {/* Card 2: Segurança digital */}
        <div
          style={{
            backgroundColor: PALETTE.card,
            border: `2px solid ${PALETTE.border}`,
            borderLeft: `6px solid ${PALETTE.alert}`,
            borderRadius: 20,
            padding: "28px 28px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            boxShadow: "0 14px 32px rgba(0,0,0,0.34)",
            transform: `translateY(${(1 - c2) * 28}px)`,
            opacity: c2,
          }}
        >
          <LockAlertSvg color={PALETTE.alert} size={60} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 800, color: PALETTE.text, marginBottom: 6 }}>
              Segurança digital
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: PALETTE.textSub, lineHeight: 1.28 }}>
              Ataques cibernéticos em escala e capacidade inéditas.
            </div>
          </div>
        </div>

        {/* Faixa final legível */}
        <div
          style={{
            backgroundColor: PALETTE.warnSoft,
            border: `2px solid ${PALETTE.warn}`,
            borderRadius: 16,
            padding: "18px 24px",
            textAlign: "center",
            fontFamily: FONT_BODY,
            fontSize: 25,
            fontWeight: 700,
            color: PALETTE.text,
            opacity: foot,
            transform: `translateY(${(1 - foot) * 18}px)`,
          }}
        >
          Alertas recentes também envolveram OpenAI e Anthropic
        </div>
      </div>
    </SceneShell>
  );
};
