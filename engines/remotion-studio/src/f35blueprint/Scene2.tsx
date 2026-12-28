import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { VARIANTS_EDGE_MASK } from "./SvgAssets";

const CALLOUTS = [
  {
    code: "F-35A",
    badge: "CTOL",
    label: "Convencional • Pista padrão",
    accent: PALETTE.cyan,
    startFrame: 28,
    yTop: "9%",
  },
  {
    code: "F-35B",
    badge: "STOVL",
    label: "Decolagem curta / vertical",
    accent: PALETTE.amber,
    startFrame: 66,
    yTop: "41%",
  },
  {
    code: "F-35C",
    badge: "CV",
    label: "Porta-aviões / catapulta",
    accent: PALETTE.cyan,
    startFrame: 100,
    yTop: "73%",
  },
] as const;

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  const imgIn = spring({ frame: frame - 4, fps, config: SPRING_CLEAN });
  const footerIn = spring({ frame: frame - 46, fps, config: SPRING_CLEAN }); // aparece mais cedo para dar tempo de ler

  return (
    <SceneShell
      docCode="JSF-2001"
      sectionLabel="3 VARIANTES"
      globalFrameOffset={SCENES.scene2.from}
    >
      {/* Cabeçalho + Selo X-35 */}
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
          3 VERSÕES DO F-35
        </div>
        <div
          style={{
            marginTop: 12,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            backgroundColor: PALETTE.amberSoft,
            border: `1.5px solid ${PALETTE.amber}`,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.amber,
          }}
        >
          ★ X-35 venceu Boeing X-32 (2001)
        </div>
      </div>

      {/* Palco central: imagem vertical sem faixa escura + 3 cards dentro da safe zone */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 870,
          marginTop: 18,
        }}
      >
        {/* Imagem real 02-f35-variantes com blend screen e máscara lateral suave */}
        <div
          style={{
            position: "absolute",
            left: -28,
            top: 0,
            width: 470,
            height: 850,
            opacity: interpolate(imgIn, [0, 1], [0, 1]),
            transform: `scale(${interpolate(imgIn, [0, 1], [0.95, 1])})`,
            maskImage: VARIANTS_EDGE_MASK,
            WebkitMaskImage: VARIANTS_EDGE_MASK,
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile(IMAGES.variantes)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center center",
              mixBlendMode: "lighten",
              filter: "contrast(1.22) brightness(1.06) saturate(1.16)",
            }}
          />
        </div>

        {/* 3 cards à direita respeitando rigidamente SAFE.right (150px) */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 446,
            height: 850,
          }}
        >
          {CALLOUTS.map((c) => {
            const p = spring({ frame: frame - c.startFrame, fps, config: SPRING_CLEAN });
            return (
              <div
                key={c.code}
                style={{
                  position: "absolute",
                  top: c.yTop,
                  right: 0,
                  width: 446,
                  padding: "18px 20px",
                  backgroundColor: PALETTE.panelStrong,
                  border: `1.5px solid ${c.accent}`,
                  borderLeft: `6px solid ${c.accent}`,
                  borderRadius: 8,
                  opacity: interpolate(p, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                  boxShadow: "0 10px 24px rgba(0,0,0,0.48)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 38,
                      fontWeight: 700,
                      color: PALETTE.text,
                      lineHeight: 1,
                    }}
                  >
                    {c.code}
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      fontFamily: FONT_DISPLAY,
                      fontSize: 18,
                      fontWeight: 700,
                      color: PALETTE.bg,
                      backgroundColor: c.accent,
                      borderRadius: 4,
                    }}
                  >
                    {c.badge}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: FONT_DISPLAY,
                    fontSize: 24,
                    fontWeight: 500,
                    color: PALETTE.textSoft,
                    lineHeight: 1.28,
                  }}
                >
                  {c.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rodapé substituição: aparece cedo (~170f globais = 50f locais) com >=24px */}
      <div
        style={{
          marginTop: 8,
          padding: "16px 20px",
          backgroundColor: PALETTE.panelStrong,
          border: `1.5px solid ${PALETTE.cyanLine}`,
          borderLeft: `6px solid ${PALETTE.cyan}`,
          borderRadius: 8,
          fontFamily: FONT_DISPLAY,
          fontSize: 24,
          fontWeight: 600,
          color: PALETTE.text,
          opacity: interpolate(footerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(footerIn, [0, 1], [12, 0])}px)`,
        }}
      >
        <span style={{ color: PALETTE.cyan, fontWeight: 700 }}>SUBSTITUI: </span>
        F-16, F/A-18 Hornet e AV-8B Harrier II
      </div>
    </SceneShell>
  );
};
