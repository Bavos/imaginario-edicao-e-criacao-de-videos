import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK, ReticleOverlay } from "./SvgAssets";

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaIn = spring({ frame: frame - 18, fps, config: SPRING_CLEAN });
  const zoomOut = interpolate(frame, [0, 120], [1.08, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + 0.03 * Math.sin(frame * 0.2);

  return (
    <SceneShell
      docCode="F-35"
      sectionLabel="PRÓXIMO BLUEPRINT"
      globalFrameOffset={SCENES.scene6.from}
    >
      {/* Plano geral estável com 01-f35-hero sem bordas */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ReticleOverlay
          size={400}
          opacity={0.18}
          rotation={interpolate(frame, [0, 120], [0, -24], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          style={{ position: "absolute" }}
        />

        <div
          style={{
            width: 820,
            height: 490,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `perspective(1200px) rotateX(5deg) scale(${zoomOut})`,
            maskImage: RADIAL_BLUEPRINT_MASK,
            WebkitMaskImage: RADIAL_BLUEPRINT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.hero)}
            style={{
              width: "100%",
              height: "178%",
              objectFit: "cover",
              objectPosition: "50% 47%",
              mixBlendMode: "screen",
              filter: "contrast(1.18) brightness(1.06) saturate(1.14)",
            }}
          />
        </div>
      </div>

      {/* Créditos em pill sutil e legível >=24px */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: 8,
        }}
      >
        <div
          style={{
            padding: "12px 24px",
            backgroundColor: PALETTE.panelStrong,
            border: `1.5px solid ${PALETTE.border}`,
            borderRadius: 999,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 600,
            color: PALETTE.textSoft,
            textAlign: "center",
          }}
        >
          Lockheed Martin • Northrop Grumman • BAE Systems
        </div>
      </div>

      {/* CTA Central */}
      <div
        style={{
          marginTop: 34,
          padding: "36px 28px",
          backgroundColor: PALETTE.panelStrong,
          border: `2px solid ${PALETTE.cyan}`,
          borderRadius: 10,
          textAlign: "center",
          opacity: interpolate(ctaIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(ctaIn, [0, 1], [22, 0])}px)`,
          boxShadow: "0 0 40px rgba(56,189,248,0.18)",
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 54,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.06,
            letterSpacing: "-0.01em",
          }}
        >
          QUAL CAÇA ENTRA
          <br />
          NO PRÓXIMO
          <br />
          <span style={{ color: PALETTE.cyan }}>BLUEPRINT?</span>
        </div>

        <div
          style={{
            marginTop: 26,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 36px",
            backgroundColor: PALETTE.amber,
            color: PALETTE.bgDeep,
            borderRadius: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.04em",
            transform: `scale(${pulse})`,
          }}
        >
          <span>COMENTE AQUI</span>
          <span>▼</span>
        </div>
      </div>
    </SceneShell>
  );
};
