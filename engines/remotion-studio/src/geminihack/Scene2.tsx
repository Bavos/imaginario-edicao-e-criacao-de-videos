import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, PALETTE, SCENES, SPRING_HUD } from "./constants";
import { SceneShell } from "./SceneShell";
import { ShieldSvg } from "./SvgAssets";

/**
 * Scene2 (120–285f | 5.5s) — Alvos e Integridade
 * Card 3 (verde) entra em ~205f global (local 85f)
 */
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = spring({ frame, fps, config: SPRING_HUD });
  const c2 = spring({ frame: Math.max(0, frame - 18), fps, config: SPRING_HUD });
  const c3 = spring({ frame: Math.max(0, frame - 85), fps, config: SPRING_HUD });

  return (
    <SceneShell accentColor={PALETTE.alert} globalFrameOffset={SCENES.scene2.from}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          height: "100%",
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            fontWeight: 900,
            color: PALETTE.text,
            letterSpacing: "-0.02em",
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          ALVOS E <span style={{ color: PALETTE.safe }}>INTEGRIDADE</span>
        </div>

        {/* Card 1: GEMINI 4 HYDROGEN */}
        <div
          style={{
            backgroundColor: PALETTE.card,
            border: `2px solid ${PALETTE.alert}`,
            borderRadius: 20,
            padding: "26px 30px",
            boxShadow: "0 14px 32px rgba(0,0,0,0.34)",
            transform: `translateY(${(1 - c1) * 28}px)`,
            opacity: c1,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 800, color: PALETTE.text }}>
              GEMINI 4 HYDROGEN
            </div>
            <span
              style={{
                backgroundColor: PALETTE.alertSoft,
                color: PALETTE.alert,
                border: `2px solid ${PALETTE.alert}`,
                borderRadius: 999,
                padding: "6px 16px",
                fontFamily: FONT_DISPLAY,
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              CÓDIGO COPIADO
            </span>
          </div>
        </div>

        {/* Card 2: CARBON */}
        <div
          style={{
            backgroundColor: PALETTE.card,
            border: `2px solid ${PALETTE.alert}`,
            borderRadius: 20,
            padding: "26px 30px",
            boxShadow: "0 14px 32px rgba(0,0,0,0.34)",
            transform: `translateY(${(1 - c2) * 28}px)`,
            opacity: c2,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 800, color: PALETTE.text }}>
              CARBON
            </div>
            <span
              style={{
                backgroundColor: PALETTE.alertSoft,
                color: PALETTE.alert,
                border: `2px solid ${PALETTE.alert}`,
                borderRadius: 999,
                padding: "6px 16px",
                fontFamily: FONT_DISPLAY,
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              CÓDIGO COPIADO
            </span>
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 700, color: PALETTE.accent, marginBottom: 6 }}>
            Mais potente em raciocínio
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.textSub }}>
            Eng. software • Ciência • Cibersegurança
          </div>
        </div>

        {/* Card 3: SEM INDÍCIOS (verde, entrando em ~205f global) */}
        <div
          style={{
            backgroundColor: PALETTE.safeSoft,
            border: `2px solid ${PALETTE.safe}`,
            borderRadius: 20,
            padding: "26px 30px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            boxShadow: "0 14px 32px rgba(0,0,0,0.32)",
            transform: `translateY(${(1 - c3) * 32}px)`,
            opacity: interpolate(frame - 82, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <ShieldSvg color={PALETTE.safe} size={64} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 800, color: PALETTE.safe, marginBottom: 6 }}>
              SEM INDÍCIOS
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.text, lineHeight: 1.28 }}>
              Manipulação, ação interna ou acesso a dados de clientes, usuários e treinamento.
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
