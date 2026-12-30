import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, PALETTE, SCENES, SPRING_HUD } from "./constants";
import { SceneShell } from "./SceneShell";

/**
 * Scene5 (750–900f | 5.0s) — Fechamento / CTA
 * Segura o quadro final limpo por ~0.6s
 */
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pSpr = spring({ frame, fps, config: SPRING_HUD });
  const ctaSpr = spring({ frame: Math.max(0, frame - 16), fps, config: SPRING_HUD });
  const pulse = frame >= 36 ? 1 + 0.03 * Math.sin((frame - 36) * 0.22) : 1;

  return (
    <SceneShell accentColor={PALETTE.warn} globalFrameOffset={SCENES.scene5.from}>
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
        {/* Resumo em duas pills lado a lado */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 18,
            width: "100%",
            flexWrap: "wrap",
            transform: `scale(${0.92 + 0.08 * pSpr})`,
            opacity: pSpr,
          }}
        >
          <div
            style={{
              backgroundColor: PALETTE.alertSoft,
              border: `2px solid ${PALETTE.alert}`,
              borderRadius: 999,
              padding: "14px 28px",
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 800,
              color: PALETTE.alert,
            }}
          >
            CÓDIGO: COPIADO
          </div>
          <div
            style={{
              backgroundColor: PALETTE.warnSoft,
              border: `2px solid ${PALETTE.warn}`,
              borderRadius: 999,
              padding: "14px 28px",
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 800,
              color: PALETTE.warn,
            }}
          >
            PESOS: ?
          </div>
        </div>

        {/* CTA principal em destaque */}
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.02,
            color: PALETTE.text,
            letterSpacing: "-0.025em",
            transform: `translateY(${(1 - ctaSpr) * 24}px)`,
            opacity: ctaSpr,
          }}
        >
          OS PESOS TAMBÉM
          <br />
          <span style={{ color: PALETTE.warn }}>VAZARAM?</span>
        </div>

        {/* Botão visual Comenta aqui */}
        <div
          style={{
            backgroundColor: PALETTE.accent,
            color: PALETTE.bg,
            borderRadius: 999,
            padding: "20px 52px",
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            fontWeight: 900,
            boxShadow: "0 14px 36px rgba(56, 189, 248, 0.32)",
            transform: `scale(${ctaSpr * pulse})`,
            opacity: ctaSpr,
          }}
        >
          Comenta aqui
        </div>

        {/* Rodapé fonte legível (>= 24px) */}
        <div
          style={{
            marginTop: 12,
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 600,
            color: PALETTE.textSub,
            textAlign: "center",
            lineHeight: 1.35,
          }}
        >
          Fonte: Blog do Google / g1 / AFP • 30 dez 2026
        </div>
      </div>
    </SceneShell>
  );
};
