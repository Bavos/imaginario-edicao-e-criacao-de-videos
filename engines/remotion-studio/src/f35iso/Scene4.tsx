import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, RADIAL_SOFT_MASK, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";

const WEAPONS = [
  { title: "2× AIM-120 AMRAAM", sub: "Combate ar-ar além do alcance visual", delay: 22 },
  { title: "2× GBU-31 JDAM 907 kg", sub: "Guiadas por GPS (450 kg no F-35B)", delay: 44 },
  { title: "Canhão GAU-22/A 25 mm", sub: "182 projéteis • interno no A; pod no B/C", delay: 68 },
] as const;

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  const pushIn = interpolate(frame, [0, 180], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell label="MODO FURTIVO" accent={PALETTE.steel} globalFrameOffset={SCENES.scene4.from}>
      {/* Badge e título */}
      <div
        style={{
          opacity: interpolate(headerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(headerIn, [0, 1], [14, 0])}px)`,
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
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          MODO FURTIVO • Baias internas
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 54,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.02,
            marginTop: 10,
          }}
        >
          Asas limpas, radar mínimo
        </div>
      </div>

      {/* Imagem real 04-f35-iso-furtivo (baias internas abertas) */}
      <div
        style={{
          width: "100%",
          height: 550,
          marginTop: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 874,
            height: 540,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${pushIn})`,
            maskImage: RADIAL_SOFT_MASK,
            WebkitMaskImage: RADIAL_SOFT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.furtivo)}
            style={{
              width: "100%",
              height: "162%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              mixBlendMode: "multiply",
              filter: "contrast(1.07) brightness(1.03)",
            }}
          />
        </div>
      </div>

      {/* Cards de armamento interno */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 4 }}>
        {WEAPONS.map((w) => {
          const p = spring({ frame: frame - w.delay, fps, config: SPRING_CLEAN });
          return (
            <div
              key={w.title}
              style={{
                padding: "16px 20px",
                backgroundColor: PALETTE.card,
                border: `1.5px solid ${PALETTE.border}`,
                borderLeft: `6px solid ${PALETTE.steel}`,
                borderRadius: 10,
                boxShadow: "0 8px 22px rgba(15,23,42,0.08)",
                opacity: interpolate(p, [0, 1], [0, 1]),
                transform: `translateX(${interpolate(p, [0, 1], [-18, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 30,
                  fontWeight: 700,
                  color: PALETTE.text,
                  lineHeight: 1.1,
                }}
              >
                {w.title}
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 22,
                  fontWeight: 600,
                  color: PALETTE.textSub,
                  marginTop: 4,
                }}
              >
                {w.sub}
              </div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};
