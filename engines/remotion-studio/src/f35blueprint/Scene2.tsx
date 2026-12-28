import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { F35VariantIcon } from "./SvgAssets";

const VARIANTS: Array<{
  code: "A" | "B" | "C";
  title: string;
  spec: string;
  badge: string;
  accent: string;
  delay: number;
}> = [
  {
    code: "A",
    title: "F-35A",
    spec: "Convencional • Pouso e decolagem em pista padrão",
    badge: "CTOL",
    accent: PALETTE.cyan,
    delay: 64,
  },
  {
    code: "B",
    title: "F-35B",
    spec: "Decolagem curta / pouso vertical",
    badge: "STOVL",
    accent: PALETTE.amber,
    delay: 96,
  },
  {
    code: "C",
    title: "F-35C",
    spec: "Catapulta e cabos em porta-aviões",
    badge: "CV",
    accent: PALETTE.cyan,
    delay: 126,
  },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  const badgeIn = spring({ frame: frame - 18, fps, config: SPRING_CLEAN });
  const footerIn = spring({ frame: frame - 144, fps, config: SPRING_CLEAN });

  return (
    <SceneShell
      docCode="JSF-2001"
      sectionLabel="ORIGEM // 3 VARIANTES"
      globalFrameOffset={SCENES.scene2.from}
    >
      {/* Cabeçalho */}
      <div
        style={{
          opacity: interpolate(headerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(headerIn, [0, 1], [16, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 20,
            color: PALETTE.cyan,
            letterSpacing: "0.14em",
            fontWeight: 600,
          }}
        >
          PROGRAMA JOINT STRIKE FIGHTER
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 60,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.02,
            marginTop: 6,
          }}
        >
          TRÊS VERSÕES,
          <br />
          UM PROJETO BASE
        </div>
      </div>

      {/* Selo de vitória X-35 vs X-32 */}
      <div
        style={{
          marginTop: 22,
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 18px",
          backgroundColor: PALETTE.amberSoft,
          border: `1.5px solid ${PALETTE.amber}`,
          borderRadius: 4,
          fontFamily: FONT_MONO,
          fontSize: 21,
          fontWeight: 700,
          color: PALETTE.amber,
          opacity: interpolate(badgeIn, [0, 1], [0, 1]),
          transform: `scale(${interpolate(badgeIn, [0, 1], [0.92, 1])})`,
          transformOrigin: "left center",
        }}
      >
        <span>★</span>
        <span>X-35 venceu Boeing X-32 (2001 • JSF)</span>
      </div>

      {/* 3 Cards Isométricos */}
      <div
        style={{
          marginTop: 34,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {VARIANTS.map((v) => {
          const p = spring({ frame: frame - v.delay, fps, config: SPRING_CLEAN });
          const slide = interpolate(p, [0, 1], [38, 0]);
          const op = interpolate(p, [0, 1], [0, 1]);
          const rotY = interpolate(p, [0, 1], [-12, -3]);

          return (
            <div
              key={v.code}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
                padding: "20px 22px",
                backgroundColor: PALETTE.panel,
                border: `1.5px solid ${v.accent}`,
                borderLeft: `6px solid ${v.accent}`,
                borderRadius: 6,
                opacity: op,
                transform: `perspective(1200px) rotateX(6deg) rotateY(${rotY}deg) translateX(${slide}px)`,
                boxShadow: "0 12px 28px rgba(0,0,0,0.34)",
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 42,
                      fontWeight: 700,
                      color: PALETTE.text,
                    }}
                  >
                    {v.title}
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: PALETTE.bg,
                      backgroundColor: v.accent,
                      borderRadius: 3,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {v.badge}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    lineHeight: 1.32,
                    color: PALETTE.textMuted,
                  }}
                >
                  {v.spec}
                </div>
              </div>
              <div style={{ flexShrink: 0 }}>
                <F35VariantIcon variant={v.code} accent={v.accent} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Rodapé substituição */}
      <div
        style={{
          marginTop: 28,
          padding: "14px 18px",
          backgroundColor: "rgba(56,189,248,0.08)",
          border: `1px dashed ${PALETTE.cyanLine}`,
          borderRadius: 4,
          fontFamily: FONT_MONO,
          fontSize: 20,
          color: PALETTE.text,
          opacity: interpolate(footerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(footerIn, [0, 1], [10, 0])}px)`,
        }}
      >
        <span style={{ color: PALETTE.cyan, fontWeight: 700 }}>SUBSTITUI: </span>
        F-16, F/A-18 Hornet e AV-8B Harrier II
      </div>
    </SceneShell>
  );
};
