import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { F35TopBlueprint } from "./SvgAssets";

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const silIn = spring({ frame, fps, config: SPRING_CLEAN });
  const ctaIn = spring({ frame: frame - 26, fps, config: SPRING_CLEAN });
  const rotZ = interpolate(frame, [0, 120], [-6, 6], {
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
      {/* Silhueta completa em destaque */}
      <div
        style={{
          width: "100%",
          height: 410,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 8,
        }}
      >
        <div
          style={{
            width: 440,
            height: 380,
            transform: `perspective(1200px) rotateX(22deg) rotateZ(${rotZ}deg) scale(${interpolate(
              silIn,
              [0, 1],
              [0.88, 1]
            )})`,
            filter: "drop-shadow(0 0 26px rgba(56,189,248,0.34))",
          }}
        >
          <F35TopBlueprint progress={1} />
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
          padding: "10px 14px",
          borderTop: `1px solid ${PALETTE.grid}`,
          borderBottom: `1px solid ${PALETTE.grid}`,
          opacity: interpolate(silIn, [0, 1], [0, 1]),
        }}
      >
        Lockheed Martin • Northrop Grumman • BAE Systems
      </div>

      {/* CTA Central */}
      <div
        style={{
          marginTop: 34,
          padding: "32px 26px",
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
            fontSize: 50,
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
            marginTop: 24,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 32px",
            backgroundColor: PALETTE.amber,
            color: PALETTE.bgDeep,
            borderRadius: 6,
            fontFamily: FONT_MONO,
            fontSize: 26,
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
