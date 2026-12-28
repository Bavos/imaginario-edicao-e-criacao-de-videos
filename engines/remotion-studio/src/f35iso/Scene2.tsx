import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EDGE_SIDE_MASK, FONT_DISPLAY, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";

const VARIANTS = [
  {
    code: "F-35A",
    badge: "CTOL",
    desc: "Convencional (forças aéreas)",
    accent: PALETTE.steel,
    startFrame: 18,
    yTop: "7%",
  },
  {
    code: "F-35B",
    badge: "STOVL",
    desc: "Ventilador vertical + bocal articulado",
    accent: PALETTE.orange,
    startFrame: 52,
    yTop: "39%",
  },
  {
    code: "F-35C",
    badge: "CV",
    desc: "Asas dobráveis + gancho de parada",
    accent: PALETTE.steel,
    startFrame: 86,
    yTop: "71%",
  },
] as const;

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  const imgIn = spring({ frame: frame - 4, fps, config: SPRING_CLEAN });

  return (
    <SceneShell label="3 VARIANTES" accent={PALETTE.steel} globalFrameOffset={SCENES.scene2.from}>
      {/* Título */}
      <div
        style={{
          opacity: interpolate(headerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(headerIn, [0, 1], [14, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.0,
          }}
        >
          TRÊS VERSÕES
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 600,
            color: PALETTE.textSub,
            marginTop: 6,
          }}
        >
          Projetadas para pista, pouso vertical e porta-aviões
        </div>
      </div>

      {/* Palco central com imagem 02-f35-iso-variantes (objectFit: contain) + 3 badges */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 920,
          marginTop: 18,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -24,
            top: 0,
            width: 470,
            height: 900,
            opacity: interpolate(imgIn, [0, 1], [0, 1]),
            maskImage: EDGE_SIDE_MASK,
            WebkitMaskImage: EDGE_SIDE_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.variantes)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center center",
              mixBlendMode: "multiply",
              filter: "contrast(1.06) brightness(1.03)",
            }}
          />
        </div>

        {/* 3 cards à direita respeitando safe zone */}
        <div style={{ position: "absolute", right: 0, top: 0, width: 430, height: 900 }}>
          {VARIANTS.map((v) => {
            const p = spring({ frame: frame - v.startFrame, fps, config: SPRING_CLEAN });
            return (
              <div
                key={v.code}
                style={{
                  position: "absolute",
                  top: v.yTop,
                  right: 0,
                  width: 430,
                  padding: "18px 20px",
                  backgroundColor: PALETTE.card,
                  border: `1.5px solid ${PALETTE.border}`,
                  borderLeft: `6px solid ${v.accent}`,
                  borderRadius: 10,
                  boxShadow: "0 10px 26px rgba(15,23,42,0.09)",
                  opacity: interpolate(p, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 36,
                      fontWeight: 700,
                      color: PALETTE.text,
                      lineHeight: 1,
                    }}
                  >
                    {v.code}
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 4,
                      backgroundColor: v.accent,
                      color: PALETTE.white,
                      fontFamily: FONT_DISPLAY,
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    {v.badge}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: FONT_DISPLAY,
                    fontSize: 24,
                    fontWeight: 600,
                    color: PALETTE.textSub,
                    lineHeight: 1.25,
                  }}
                >
                  {v.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};
