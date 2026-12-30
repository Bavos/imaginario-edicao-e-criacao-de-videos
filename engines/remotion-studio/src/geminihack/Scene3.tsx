import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, PALETTE, SCENES, SPRING_HUD } from "./constants";
import { SceneShell } from "./SceneShell";
import { CodeBracesSvg, NeuralWeightsSvg } from "./SvgAssets";

/**
 * Scene3 (285–510f | 7.5s) — Código x Pesos (Ponto Central)
 */
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame, fps, config: SPRING_HUD });
  const b2 = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_HUD });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.16);

  return (
    <SceneShell accentColor={PALETTE.warn} globalFrameOffset={SCENES.scene3.from}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 32,
          height: "100%",
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 60,
            fontWeight: 900,
            lineHeight: 1.0,
            color: PALETTE.text,
            letterSpacing: "-0.02em",
          }}
        >
          CÓDIGO <span style={{ color: PALETTE.warn }}>×</span> PESOS
        </div>

        {/* Bloco 1: CÓDIGO (vermelho) */}
        <div
          style={{
            backgroundColor: PALETTE.card,
            border: `3px solid ${PALETTE.alert}`,
            borderRadius: 24,
            padding: "34px 32px",
            boxShadow: "0 16px 38px rgba(0,0,0,0.38)",
            transform: `translateY(${(1 - b1) * 32}px)`,
            opacity: b1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 18 }}>
            <CodeBracesSvg color={PALETTE.alert} size={68} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 900, color: PALETTE.text }}>
                CÓDIGO
              </div>
              <span
                style={{
                  display: "inline-block",
                  marginTop: 6,
                  backgroundColor: PALETTE.alertSoft,
                  color: PALETTE.alert,
                  border: `2px solid ${PALETTE.alert}`,
                  borderRadius: 999,
                  padding: "6px 18px",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                COPIADO
              </span>
            </div>
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.textSub, lineHeight: 1.3 }}>
            Define como o modelo é construído e funciona.
          </div>
        </div>

        {/* Bloco 2: PESOS (âmbar com pulso sutil) */}
        <div
          style={{
            backgroundColor: PALETTE.card,
            border: `3px solid ${PALETTE.warn}`,
            borderRadius: 24,
            padding: "34px 32px",
            boxShadow: `0 16px 38px rgba(0,0,0,0.38), 0 0 ${18 + pulse * 18}px rgba(245, 158, 11, ${0.14 + pulse * 0.14})`,
            transform: `translateY(${(1 - b2) * 32}px) scale(${1 + pulse * 0.012})`,
            opacity: b2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 18 }}>
            <NeuralWeightsSvg color={PALETTE.warn} size={72} pulse={pulse} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 900, color: PALETTE.text }}>
                PESOS
              </div>
              <span
                style={{
                  display: "inline-block",
                  marginTop: 6,
                  backgroundColor: PALETTE.warnSoft,
                  color: PALETTE.warn,
                  border: `2px solid ${PALETTE.warn}`,
                  borderRadius: 999,
                  padding: "6px 18px",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                NÃO ESCLARECIDO
              </span>
            </div>
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.text, lineHeight: 1.3 }}>
            Parâmetros numéricos que guardam o que a IA aprendeu.
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
