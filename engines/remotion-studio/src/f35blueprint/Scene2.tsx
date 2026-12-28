import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_WIDE_MASK } from "./SvgAssets";

const CALLOUTS = [
  {
    code: "F-35A",
    badge: "CTOL",
    label: "Convencional",
    sub: "Pista padrão",
    accent: PALETTE.cyan,
    startFrame: 62,
    yTop: "16%",
    dotY: 168,
    dotX: 390,
  },
  {
    code: "F-35B",
    badge: "STOVL",
    label: "Decolagem curta",
    sub: "/ pouso vertical",
    accent: PALETTE.amber,
    startFrame: 96,
    yTop: "47%",
    dotY: 405,
    dotX: 365,
  },
  {
    code: "F-35C",
    badge: "CV",
    label: "Porta-aviões",
    sub: "/ catapulta e cabos",
    accent: PALETTE.cyan,
    startFrame: 126,
    yTop: "77%",
    dotY: 642,
    dotX: 390,
  },
] as const;

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  const badgeIn = spring({ frame: frame - 16, fps, config: SPRING_CLEAN });
  const imgIn = spring({ frame: frame - 8, fps, config: SPRING_CLEAN });
  const footerIn = spring({ frame: frame - 144, fps, config: SPRING_CLEAN });

  const rotY = interpolate(frame, [0, 180], [-3, 1.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      docCode="JSF-2001"
      sectionLabel="ORIGEM // 3 VARIANTES"
      globalFrameOffset={SCENES.scene2.from}
    >
      {/* Cabeçalho compacto para deixar área livre para a imagem alta */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 12,
          opacity: interpolate(headerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(headerIn, [0, 1], [14, 0])}px)`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              color: PALETTE.cyan,
              letterSpacing: "0.14em",
              fontWeight: 600,
            }}
          >
            JOINT STRIKE FIGHTER
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 48,
              fontWeight: 700,
              color: PALETTE.text,
              lineHeight: 1.0,
              marginTop: 2,
            }}
          >
            3 VERSÕES DO F-35
          </div>
        </div>
        <div
          style={{
            padding: "8px 12px",
            backgroundColor: PALETTE.amberSoft,
            border: `1.5px solid ${PALETTE.amber}`,
            borderRadius: 4,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 700,
            color: PALETTE.amber,
            opacity: interpolate(badgeIn, [0, 1], [0, 1]),
            whiteSpace: "nowrap",
          }}
        >
          ★ X-35 &gt; X-32 (2001)
        </div>
      </div>

      {/* Palco central com 02-f35-variantes (objectFit: contain, escala segura sem encostar no título nem legenda) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 820,
          marginTop: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Imagem vertical das 3 variantes alinhada à esquerda */}
        <div
          style={{
            position: "relative",
            width: 490,
            height: 800,
            marginLeft: -12,
            opacity: interpolate(imgIn, [0, 1], [0, 1]),
            transform: `perspective(1200px) rotateX(4deg) rotateY(${rotY}deg) scale(${interpolate(
              imgIn,
              [0, 1],
              [0.94, 1]
            )})`,
            maskImage: RADIAL_WIDE_MASK,
            WebkitMaskImage: RADIAL_WIDE_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.variantes)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center center",
              mixBlendMode: "screen",
              filter: "contrast(1.16) brightness(1.08) saturate(1.14)",
            }}
          />
        </div>

        {/* Linhas de chamada SVG conectando topo/meio/baixo aos 3 labels */}
        <svg
          viewBox="0 0 869 820"
          fill="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          {CALLOUTS.map((c) => {
            const p = interpolate(frame, [c.startFrame, c.startFrame + 24], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const dashLen = 190;
            return (
              <g key={c.code} opacity={p > 0.02 ? 1 : 0}>
                <line
                  x1={c.dotX}
                  y1={c.dotY}
                  x2={505}
                  y2={c.dotY}
                  stroke={c.accent}
                  strokeWidth="2.4"
                  strokeDasharray={dashLen}
                  strokeDashoffset={dashLen * (1 - p)}
                />
                <circle cx={c.dotX} cy={c.dotY} r="6" fill={c.accent} opacity={p} />
                <circle
                  cx={c.dotX}
                  cy={c.dotY}
                  r={12 + p * 6}
                  fill="none"
                  stroke={c.accent}
                  strokeWidth="1.5"
                  opacity={p * 0.55}
                />
              </g>
            );
          })}
        </svg>

        {/* Coluna de badges sincronizados com a voz */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 360,
            height: 820,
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
                  width: 356,
                  padding: "16px 18px",
                  backgroundColor: PALETTE.panelStrong,
                  border: `1.5px solid ${c.accent}`,
                  borderLeft: `5px solid ${c.accent}`,
                  borderRadius: 6,
                  opacity: interpolate(p, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(p, [0, 1], [26, 0])}px)`,
                  boxShadow: "0 10px 24px rgba(0,0,0,0.42)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 34,
                      fontWeight: 700,
                      color: PALETTE.text,
                      lineHeight: 1,
                    }}
                  >
                    {c.code}
                  </span>
                  <span
                    style={{
                      padding: "3px 8px",
                      fontFamily: FONT_MONO,
                      fontSize: 14,
                      fontWeight: 700,
                      color: PALETTE.bg,
                      backgroundColor: c.accent,
                      borderRadius: 3,
                    }}
                  >
                    {c.badge}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    color: PALETTE.textMuted,
                    lineHeight: 1.25,
                  }}
                >
                  {c.label} {c.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rodapé substituição (acima das legendas) */}
      <div
        style={{
          marginTop: 6,
          padding: "11px 16px",
          backgroundColor: "rgba(56,189,248,0.08)",
          border: `1px dashed ${PALETTE.cyanLine}`,
          borderRadius: 4,
          fontFamily: FONT_MONO,
          fontSize: 18,
          color: PALETTE.text,
          opacity: interpolate(footerIn, [0, 1], [0, 1]),
        }}
      >
        <span style={{ color: PALETTE.cyan, fontWeight: 700 }}>SUBSTITUI: </span>
        F-16, F/A-18 Hornet e AV-8B Harrier II
      </div>
    </SceneShell>
  );
};
