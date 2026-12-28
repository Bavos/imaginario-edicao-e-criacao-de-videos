import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, RADIAL_SOFT_MASK, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";

const SPECS = [
  { label: "COMPRIMENTO", value: "15,7 m" },
  { label: "ENVERGADURA", value: "10,7 m" },
  { label: "ALTURA", value: "4,38 m" },
  { label: "PESO MÁX.", value: "~29.900 kg" },
] as const;

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({ frame, fps, config: SPRING_CLEAN });
  const pushIn = interpolate(frame, [0, 120], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barIn = spring({ frame: frame - 18, fps, config: SPRING_CLEAN });

  return (
    <SceneShell label="PERFIL" accent={PALETTE.orange} globalFrameOffset={SCENES.scene1.from}>
      {/* Título e tag */}
      <div
        style={{
          opacity: interpolate(intro, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(intro, [0, 1], [14, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            padding: "8px 16px",
            backgroundColor: PALETTE.steel,
            color: PALETTE.white,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          Materiais compostos • Revestimento stealth
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 66,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            marginTop: 14,
          }}
        >
          F-35 LIGHTNING II
        </div>
      </div>

      {/* Hero isométrico real 01-f35-iso-hero com push-in sutil (1.0 -> 1.06) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 700,
          marginTop: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 874,
            height: 690,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${pushIn})`,
            maskImage: RADIAL_SOFT_MASK,
            WebkitMaskImage: RADIAL_SOFT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.hero)}
            style={{
              width: "100%",
              height: "152%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              mixBlendMode: "multiply",
              filter: "contrast(1.06) brightness(1.03)",
            }}
          />
        </div>
      </div>

      {/* Barra de especificações F-35A */}
      <div
        style={{
          marginTop: 6,
          padding: "18px 20px",
          backgroundColor: PALETTE.card,
          border: `1.5px solid ${PALETTE.border}`,
          borderTop: `4px solid ${PALETTE.orange}`,
          borderRadius: 10,
          boxShadow: "0 10px 28px rgba(15,23,42,0.08)",
          opacity: interpolate(barIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(barIn, [0, 1], [16, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 22,
            fontWeight: 700,
            color: PALETTE.orange,
            letterSpacing: "0.06em",
            marginBottom: 12,
          }}
        >
          DIMENSÕES • F-35A
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px 18px",
          }}
        >
          {SPECS.map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 20,
                  fontWeight: 600,
                  color: PALETTE.textSub,
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 32,
                  fontWeight: 700,
                  color: PALETTE.text,
                  lineHeight: 1.08,
                }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SceneShell>
  );
};
