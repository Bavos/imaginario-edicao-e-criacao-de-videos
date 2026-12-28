import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK, ReticleOverlay } from "./SvgAssets";

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaIn = spring({ frame: frame - 22, fps, config: SPRING_CLEAN });
  const zoomOut = interpolate(frame, [0, 120], [1.1, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + 0.03 * Math.sin(frame * 0.2);

  return (
    <SceneShell
      docCode="F-35 // FIM"
      sectionLabel="BLUEPRINT // PRÓXIMO ALVO"
      globalFrameOffset={SCENES.scene6.from}
    >
      {/* Plano geral estável com 01-f35-hero e zoom-out suave */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 460,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <ReticleOverlay
          size={390}
          opacity={0.2}
          rotation={interpolate(frame, [0, 120], [0, -24], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          style={{ position: "absolute" }}
        />

        <div
          style={{
            width: 780,
            height: 460,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `perspective(1200px) rotateX(6deg) scale(${zoomOut})`,
            maskImage: RADIAL_BLUEPRINT_MASK,
            WebkitMaskImage: RADIAL_BLUEPRINT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.hero)}
            style={{
              width: "100%",
              height: "180%",
              objectFit: "cover",
              objectPosition: "50% 47%",
              mixBlendMode: "screen",
              filter: "contrast(1.16) brightness(1.06) saturate(1.14)",
            }}
          />
        </div>
      </div>

      {/* Créditos de consórcio */}
      <div
        style={{
          textAlign: "center",
          fontFamily: FONT_MONO,
          fontSize: 18,
          letterSpacing: "0.08em",
          color: PALETTE.textMuted,
          padding: "12px 14px",
          borderTop: `1px solid ${PALETTE.grid}`,
          borderBottom: `1px solid ${PALETTE.grid}`,
        }}
      >
        Lockheed Martin • Northrop Grumman • BAE Systems
      </div>

      {/* CTA Central */}
      <div
        style={{
          marginTop: 28,
          padding: "30px 26px",
          backgroundColor: PALETTE.panelStrong,
          border: `2px solid ${PALETTE.cyan}`,
          borderRadius: 8,
          textAlign: "center",
          opacity: interpolate(ctaIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(ctaIn, [0, 1], [24, 0])}px)`,
          boxShadow: "0 0 40px rgba(56,189,248,0.18)",
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 48,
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
            marginTop: 22,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 32px",
            backgroundColor: PALETTE.amber,
            color: PALETTE.bgDeep,
            borderRadius: 6,
            fontFamily: FONT_MONO,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: "0.08em",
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
