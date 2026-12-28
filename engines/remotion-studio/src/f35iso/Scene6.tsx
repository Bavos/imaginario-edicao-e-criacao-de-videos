import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, RADIAL_SOFT_MASK, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomOut = interpolate(frame, [0, 105], [1.07, 0.99], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaIn = spring({ frame: frame - 14, fps, config: SPRING_CLEAN });
  const pulse = 1 + 0.03 * Math.sin(frame * 0.22);

  return (
    <SceneShell label="PRÓXIMO CAÇA" accent={PALETTE.orange} globalFrameOffset={SCENES.scene6.from}>
      {/* Zoom-out suave em 01-f35-iso-hero */}
      <div
        style={{
          width: "100%",
          height: 520,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 850,
            height: 510,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${zoomOut})`,
            maskImage: RADIAL_SOFT_MASK,
            WebkitMaskImage: RADIAL_SOFT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.hero)}
            style={{
              width: "100%",
              height: "172%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              mixBlendMode: "multiply",
              filter: "contrast(1.06) brightness(1.03)",
            }}
          />
        </div>
      </div>

      {/* Comparativo FURTIVO x FERA */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
          marginTop: 8,
        }}
      >
        <div
          style={{
            padding: "16px 18px",
            backgroundColor: PALETTE.steel,
            color: PALETTE.white,
            borderRadius: 10,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 700 }}>FURTIVO</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 500, opacity: 0.9, marginTop: 2 }}>
            Baias internas
          </div>
        </div>
        <div
          style={{
            padding: "16px 18px",
            backgroundColor: PALETTE.orange,
            color: PALETTE.white,
            borderRadius: 10,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 700 }}>FERA</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 500, opacity: 0.92, marginTop: 2 }}>
            Até 8.160 kg
          </div>
        </div>
      </div>

      {/* CTA grande */}
      <div
        style={{
          marginTop: 26,
          padding: "34px 26px",
          backgroundColor: PALETTE.cardSolid,
          border: `2px solid ${PALETTE.border}`,
          borderRadius: 12,
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(15,23,42,0.10)",
          opacity: interpolate(ctaIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(ctaIn, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
          }}
        >
          QUAL CAÇA VEM
          <br />
          <span style={{ color: PALETTE.orange }}>NO PRÓXIMO?</span>
        </div>

        <div
          style={{
            marginTop: 22,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "14px 34px",
            backgroundColor: PALETTE.text,
            color: PALETTE.white,
            borderRadius: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 26,
            fontWeight: 700,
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
