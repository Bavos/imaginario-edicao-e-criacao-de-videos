import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, IMAGES, PALETTE } from "./constants";
import { SceneShell } from "./SceneShell";
import { SparkleIcon } from "./SvgAssets";

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const remotionIn = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 165 } });
  const hyperIn = spring({ frame: frame - 82, fps, config: { damping: 14, stiffness: 165 } });
  const nbIn = spring({ frame: frame - 165, fps, config: { damping: 13, stiffness: 135 } });

  const floatY = Math.sin(frame * 0.085) * 12;
  const tilt = Math.sin(frame * 0.05) * 2.5;
  const barW1 = interpolate(frame, [16, 65], [10, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barW2 = interpolate(frame, [94, 145], [10, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={`linear-gradient(165deg, ${PALETTE.cream} 0%, #EEF2FF 55%, #FFF7ED 100%)`}
      haloColorA={PALETTE.coral}
      haloColorB={PALETTE.blue}
      whipIn="left"
    >
      {/* Header */}
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 25,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: PALETTE.blue,
        }}
      >
        MOTORES + VISUAIS SOB MEDIDA
      </div>

      {/* Card 1: Remotion */}
      <div
        style={{
          marginTop: 18,
          padding: "24px 28px",
          borderRadius: 24,
          backgroundColor: PALETTE.blue,
          color: PALETTE.white,
          boxShadow: "0 14px 32px rgba(37, 99, 235, 0.28)",
          opacity: remotionIn,
          transform: `translateY(${(1 - remotionIn) * 40}px) scale(${0.92 + remotionIn * 0.08})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700 }}>REMOTION</div>
          <div
            style={{
              padding: "6px 16px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.2)",
              fontFamily: FONT_BODY,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            PRECISÃO 2.5D
          </div>
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: "#DBEAFE" }}>
          Explicações elegantes, dados e motion em código
        </div>
        <div style={{ marginTop: 14, height: 8, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.22)", overflow: "hidden" }}>
          <div style={{ width: `${barW1}%`, height: "100%", backgroundColor: PALETTE.yellow, borderRadius: 8 }} />
        </div>
      </div>

      {/* Card 2: HyperFrames */}
      <div
        style={{
          marginTop: 18,
          padding: "24px 28px",
          borderRadius: 24,
          backgroundColor: PALETTE.coral,
          color: PALETTE.white,
          boxShadow: "0 14px 32px rgba(255, 94, 58, 0.28)",
          opacity: hyperIn,
          transform: `translateY(${(1 - hyperIn) * 40}px) scale(${0.92 + hyperIn * 0.08})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700 }}>HYPERFRAMES</div>
          <div
            style={{
              padding: "6px 16px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.22)",
              fontFamily: FONT_BODY,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            ALTO RITMO
          </div>
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: "#FFEDD5" }}>
          Reels, Shorts e histórias com cortes virais
        </div>
        <div style={{ marginTop: 14, height: 8, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.22)", overflow: "hidden" }}>
          <div style={{ width: `${barW2}%`, height: "100%", backgroundColor: PALETTE.white, borderRadius: 8 }} />
        </div>
      </div>

      {/* Vitrine Nano Banana 3 (PNG RGBA transparente) */}
      <div
        style={{
          marginTop: 22,
          flex: 1,
          position: "relative",
          borderRadius: 28,
          backgroundColor: PALETTE.ink,
          padding: "22px 26px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
          boxShadow: "0 18px 40px rgba(15, 23, 42, 0.24)",
          opacity: nbIn,
          transform: `translateY(${(1 - nbIn) * 55}px) scale(${0.9 + nbIn * 0.1})`,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: PALETTE.yellow,
            color: PALETTE.ink,
            fontFamily: FONT_DISPLAY,
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          <SparkleIcon size={22} color={PALETTE.ink} />
          <span>NANO BANANA 3</span>
        </div>

        <Img
          src={staticFile(IMAGES.vitrineNanoBanana)}
          style={{
            width: 470,
            height: 470,
            objectFit: "contain",
            transform: `translateY(${floatY}px) rotateZ(${tilt}deg)`,
            filter: "drop-shadow(0 18px 26px rgba(0, 0, 0, 0.5))",
          }}
        />

        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 27,
            fontWeight: 700,
            color: PALETTE.white,
            textAlign: "center",
          }}
        >
          Imagens, avatares e capas{" "}
          <span style={{ color: PALETTE.yellow }}>com fundo transparente</span>
        </div>
      </div>
    </SceneShell>
  );
};
