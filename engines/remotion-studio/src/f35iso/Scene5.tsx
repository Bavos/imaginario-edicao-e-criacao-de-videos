import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, RADIAL_SOFT_MASK, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";

const TAGS = [
  "AIM-9X Sidewinder",
  "Cruzeiro: JASSM e LRASM",
  "Até 16 bombas guiadas",
] as const;

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  const pushIn = interpolate(frame, [0, 165], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const statsIn = spring({ frame: frame - 18, fps, config: SPRING_CLEAN });

  return (
    <SceneShell label='MODO "FERA"' accent={PALETTE.orange} globalFrameOffset={SCENES.scene5.from}>
      {/* Badge laranja */}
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
            backgroundColor: PALETTE.orange,
            color: PALETTE.white,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          MODO &quot;FERA&quot; • Pilones externos
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 52,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.02,
            marginTop: 10,
          }}
        >
          Espaço aéreo controlado
        </div>
      </div>

      {/* Imagem real 05-f35-iso-fera (armado nos pilones externos) */}
      <div
        style={{
          width: "100%",
          height: 550,
          marginTop: 6,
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
            src={staticFile(IMAGES.fera)}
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

      {/* Destaque carga útil */}
      <div
        style={{
          padding: "20px 24px",
          backgroundColor: PALETTE.card,
          border: `2px solid ${PALETTE.orange}`,
          borderRadius: 10,
          boxShadow: "0 10px 26px rgba(15,23,42,0.09)",
          opacity: interpolate(statsIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(statsIn, [0, 1], [16, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 22,
            fontWeight: 700,
            color: PALETTE.orange,
          }}
        >
          CARGA MÁXIMA DE ARMAS
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 48,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.04,
            marginTop: 4,
          }}
        >
          ATÉ 8.160 kg
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 600,
            color: PALETTE.textSub,
            marginTop: 2,
          }}
        >
          6.800 kg no F-35B
        </div>
      </div>

      {/* Tags de armamento externo */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
        {TAGS.map((tag, i) => {
          const p = spring({ frame: frame - (40 + i * 14), fps, config: SPRING_CLEAN });
          return (
            <div
              key={tag}
              style={{
                padding: "10px 18px",
                backgroundColor: PALETTE.cardSolid,
                border: `1.5px solid ${PALETTE.border}`,
                borderLeft: `4px solid ${PALETTE.orange}`,
                borderRadius: 8,
                fontFamily: FONT_DISPLAY,
                fontSize: 24,
                fontWeight: 700,
                color: PALETTE.text,
                opacity: interpolate(p, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
              }}
            >
              {tag}
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};
