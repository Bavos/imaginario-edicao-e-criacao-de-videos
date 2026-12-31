import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, IMAGES, PALETTE } from "./constants";
import { SceneShell } from "./SceneShell";
import { SparkleIcon } from "./SvgAssets";

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({ frame: frame - 4, fps, config: { damping: 12, stiffness: 165 } });
  const imgIn = spring({ frame: frame - 12, fps, config: { damping: 13, stiffness: 135 } });
  const pillIn = spring({ frame: frame - 42, fps, config: { damping: 16, stiffness: 140 } });

  const floatY = Math.sin(frame * 0.08) * 14;
  const rotZ = Math.sin(frame * 0.055) * 2.8;
  const ringScale = interpolate(frame % 55, [0, 55], [0.75, 1.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(frame % 55, [0, 55], [0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={`linear-gradient(170deg, ${PALETTE.cream} 0%, #EFF6FF 60%, #FEF9C3 100%)`}
      haloColorA={PALETTE.blue}
      haloColorB={PALETTE.yellow}
      flashIn
    >
      {/* Selo superior */}
      <div
        style={{
          alignSelf: "center",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "12px 26px",
          borderRadius: 999,
          backgroundColor: PALETTE.ink,
          opacity: logoIn,
          transform: `scale(${0.86 + logoIn * 0.14})`,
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
          CONHEÇA O ESTÚDIO
        </span>
      </div>

      {/* Marca IMAGINÁRIO com zoom punch */}
      <div
        style={{
          textAlign: "center",
          marginTop: 26,
          transform: `scale(${0.8 + logoIn * 0.2})`,
          opacity: logoIn,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 0.98,
            color: PALETTE.ink,
          }}
        >
          IMAGINÁRIO
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: FONT_BODY,
            fontSize: 32,
            fontWeight: 700,
            color: PALETTE.blue,
          }}
        >
          Edição &amp; Criação de Vídeos com IA
        </div>
      </div>

      {/* Ilustração Nano Banana 3 (claquete + prisma transparente) */}
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 460,
            height: 460,
            borderRadius: "50%",
            border: `4px solid ${PALETTE.blue}`,
            transform: `scale(${ringScale})`,
            opacity: ringOpacity,
          }}
        />
        <Img
          src={staticFile(IMAGES.claqueteEstudio)}
          style={{
            width: 660,
            height: 660,
            objectFit: "contain",
            opacity: imgIn,
            transform: `translateY(${floatY + (1 - imgIn) * 70}px) rotateZ(${rotZ}deg) scale(${0.82 + imgIn * 0.18})`,
            filter: "drop-shadow(0 26px 34px rgba(15, 23, 42, 0.22))",
          }}
        />
      </div>

      {/* Card de posicionamento */}
      <div
        style={{
          marginBottom: 42,
          padding: "24px 30px",
          borderRadius: 24,
          backgroundColor: PALETTE.white,
          border: `3px solid ${PALETTE.ink}`,
          boxShadow: "0 14px 32px rgba(15, 23, 42, 0.12)",
          opacity: pillIn,
          transform: `translateY(${(1 - pillIn) * 32}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 32,
            fontWeight: 800,
            color: PALETTE.ink,
            lineHeight: 1.25,
          }}
        >
          Um estúdio criativo completo{" "}
          <span style={{ color: PALETTE.coral }}>que trabalha com você.</span>
        </div>
      </div>
    </SceneShell>
  );
};
