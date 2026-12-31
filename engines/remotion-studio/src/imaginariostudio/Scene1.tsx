import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, IMAGES, PALETTE } from "./constants";
import { SceneShell } from "./SceneShell";
import { SparkleIcon } from "./SvgAssets";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeIn = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 140 } });
  const imgIn = spring({ frame: frame - 18, fps, config: { damping: 15, stiffness: 110 } });
  const subIn = spring({ frame: frame - 95, fps, config: { damping: 18, stiffness: 120 } });

  const floatY = Math.sin(frame * 0.065) * 14;
  const tilt = Math.sin(frame * 0.045) * 2.2;
  const glowScale = 1 + Math.sin(frame * 0.09) * 0.08;

  const lineProgress = interpolate(frame, [28, 85], [420, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={`linear-gradient(165deg, ${PALETTE.night} 0%, #131E3A 55%, #1A1438 100%)`}
      haloColorA={PALETTE.yellow}
      haloColorB={PALETTE.blue}
      dark
    >
      {/* Badge emocional superior */}
      <div
        style={{
          alignSelf: "flex-start",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "12px 24px",
          borderRadius: 999,
          backgroundColor: "rgba(250, 204, 21, 0.14)",
          border: `2px solid ${PALETTE.yellow}66`,
          transform: `translateY(${(1 - badgeIn) * 24}px) scale(${0.92 + badgeIn * 0.08})`,
          opacity: badgeIn,
        }}
      >
        <SparkleIcon size={24} color={PALETTE.yellow} />
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: PALETTE.yellow,
          }}
        >
          TODA GRANDE HISTÓRIA COMEÇA ASSIM
        </span>
      </div>

      {/* Manchete cinética */}
      <div
        style={{
          marginTop: 28,
          transform: `translateY(${(1 - titleIn) * 36}px) scale(${0.92 + titleIn * 0.08})`,
          opacity: titleIn,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.03,
            color: PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          IDEIAS PRESAS
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 74,
            fontWeight: 700,
            lineHeight: 1.06,
            color: PALETTE.yellow,
            letterSpacing: "-0.02em",
          }}
        >
          NA SUA CABEÇA?
        </div>

        {/* Sublinhado desenhando em SVG stroke-dashoffset */}
        <svg width="420" height="18" viewBox="0 0 420 18" style={{ marginTop: 10 }}>
          <path
            d="M4 12 Q 210 2 416 10"
            fill="none"
            stroke={PALETTE.yellow}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="420"
            strokeDashoffset={lineProgress}
          />
        </svg>
      </div>

      {/* Ilustração Nano Banana 3 (PNG RGBA transparente) em 2.5D */}
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 8,
          perspective: 1200,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${PALETTE.yellow}44 0%, ${PALETTE.blue}22 48%, transparent 72%)`,
            transform: `scale(${glowScale})`,
          }}
        />
        <Img
          src={staticFile(IMAGES.ideiaFaisca)}
          style={{
            width: 560,
            height: 560,
            objectFit: "contain",
            opacity: imgIn,
            transform: `translateY(${floatY + (1 - imgIn) * 60}px) rotateZ(${tilt}deg) scale(${0.84 + imgIn * 0.16})`,
            filter: "drop-shadow(0 24px 36px rgba(0, 0, 0, 0.45))",
          }}
        />
      </div>

      {/* Card de tensão emocional */}
      <div
        style={{
          marginBottom: 16,
          padding: "20px 28px",
          borderRadius: 22,
          backgroundColor: PALETTE.nightCard,
          border: `2px solid ${PALETTE.borderDark}`,
          opacity: subIn,
          transform: `translateY(${(1 - subIn) * 28}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 30,
            fontWeight: 700,
            color: PALETTE.white,
            lineHeight: 1.28,
          }}
        >
          Transformar uma ideia em vídeo{" "}
          <span style={{ color: PALETTE.coral }}>não precisa ser difícil.</span>
        </div>
      </div>
    </SceneShell>
  );
};
