import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, IMAGES, PALETTE } from "./constants";
import { SceneShell } from "./SceneShell";
import { SparkleIcon } from "./SvgAssets";

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({ frame: frame - 4, fps, config: { damping: 12, stiffness: 150 } });
  const line1In = spring({ frame: frame - 26, fps, config: { damping: 14, stiffness: 155 } });
  const line2In = spring({ frame: frame - 52, fps, config: { damping: 13, stiffness: 165 } });

  const floatY = Math.sin(frame * 0.075) * 10;
  const glowPulse = 1 + Math.sin(frame * 0.1) * 0.08;
  const underlineW = interpolate(frame, [58, 92], [0, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={`linear-gradient(155deg, ${PALETTE.violet} 0%, ${PALETTE.blue} 55%, #0B1020 100%)`}
      haloColorA={PALETTE.yellow}
      haloColorB={PALETTE.coral}
      dark
      flashIn
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          paddingBottom: 60,
        }}
      >
        {/* Claquete flutuante em destaque sutil */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 18,
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 340,
              height: 340,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${PALETTE.yellow}44 0%, transparent 70%)`,
              transform: `scale(${glowPulse})`,
            }}
          />
          <Img
            src={staticFile(IMAGES.claqueteEstudio)}
            style={{
              width: 320,
              height: 320,
              objectFit: "contain",
              opacity: logoIn,
              transform: `translateY(${floatY}px) scale(${0.8 + logoIn * 0.2})`,
              filter: "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.4))",
            }}
          />
        </div>

        {/* Assinatura IMAGINÁRIO */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.14)",
            border: "2px solid rgba(255, 255, 255, 0.3)",
            opacity: logoIn,
          }}
        >
          <SparkleIcon size={22} color={PALETTE.yellow} />
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: PALETTE.white,
            }}
          >
            ESTÚDIO DE VÍDEO COM IA
          </span>
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_DISPLAY,
            fontSize: 98,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 0.98,
            color: PALETTE.white,
            opacity: logoIn,
            transform: `scale(${0.85 + logoIn * 0.15})`,
            textShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
          }}
        >
          IMAGINÁRIO
        </div>

        {/* Frase emocional em 2 batidas */}
        <div
          style={{
            marginTop: 34,
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            fontWeight: 700,
            color: "#E2E8F0",
            opacity: line1In,
            transform: `translateY(${(1 - line1In) * 28}px)`,
          }}
        >
          Você imagina.
        </div>

        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 64,
            fontWeight: 700,
            color: PALETTE.yellow,
            opacity: line2In,
            transform: `translateY(${(1 - line2In) * 32}px) scale(${0.92 + line2In * 0.08})`,
          }}
        >
          A gente dá vida.
        </div>

        <div
          style={{
            marginTop: 14,
            width: underlineW,
            height: 8,
            borderRadius: 8,
            background: `linear-gradient(90deg, ${PALETTE.yellow}, ${PALETTE.coral})`,
          }}
        />
      </div>
    </SceneShell>
  );
};
