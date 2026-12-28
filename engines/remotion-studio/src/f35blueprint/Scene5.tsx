import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK } from "./SvgAssets";

const UNIT_COSTS = [
  { label: "F-35A", text: "US$ 92M", color: PALETTE.cyan, pct: 76 },
  { label: "F-35C", text: "US$ 110,8M", color: PALETTE.cyan, pct: 91 },
  { label: "F-35B", text: "US$ 121,4M", color: PALETTE.amber, pct: 100 },
] as const;

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  // Transição suave entre o comparativo de barras (sobre motor escurecido) e o zoom nítido no motor F135
  const focusMotor = interpolate(frame, [62, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const motorScale = interpolate(focusMotor, [0, 1], [1.0, 1.18]);
  const motorOpacity = interpolate(focusMotor, [0, 1], [0.28, 1]);
  const motorBlur = interpolate(focusMotor, [0, 1], [4, 0]);
  const calloutOffset = interpolate(frame, [78, 108], [260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeIn = spring({ frame: frame - 82, fps, config: SPRING_CLEAN });

  return (
    <SceneShell
      docCode="LOTE 18-19"
      sectionLabel="CUSTO UNITÁRIO // F135"
      globalFrameOffset={SCENES.scene5.from}
      accent={PALETTE.amber}
    >
      {/* Camada de fundo / transição para motor 04-f135-motor nítido */}
      <div
        style={{
          position: "absolute",
          left: -18,
          right: -18,
          top: interpolate(focusMotor, [0, 1], [120, 260]),
          height: 540,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: motorOpacity,
          transform: `perspective(1200px) rotateX(${interpolate(focusMotor, [0, 1], [8, 2])}deg) scale(${motorScale})`,
          maskImage: RADIAL_BLUEPRINT_MASK,
          WebkitMaskImage: RADIAL_BLUEPRINT_MASK,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile(IMAGES.motor)}
          style={{
            width: "100%",
            height: "195%",
            objectFit: "cover",
            objectPosition: "50% 49%",
            mixBlendMode: "screen",
            filter: `blur(${motorBlur}px) contrast(1.18) brightness(1.08) saturate(1.2)`,
          }}
        />
      </div>

      {/* Título */}
      <div
        style={{
          position: "relative",
          opacity: interpolate(headerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(headerIn, [0, 1], [14, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 19,
            fontWeight: 600,
            color: PALETTE.amber,
            letterSpacing: "0.1em",
          }}
        >
          Lotes 18–19 • 296 aeronaves • valores de 2026
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 54,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.02,
            marginTop: 4,
          }}
        >
          {focusMotor < 0.55 ? "QUANTO CUSTA CADA CAÇA?" : "SÓ O MOTOR F135:"}
        </div>
        <div
          style={{
            marginTop: 4,
            fontFamily: FONT_MONO,
            fontSize: 18,
            color: PALETTE.textMuted,
          }}
        >
          {focusMotor < 0.55 ? "Valores c/ motor e radar incluídos" : "Módulo traseiro • Pratt & Whitney"}
        </div>
      </div>

      {/* Gráfico de barras 2.5D (encolhe/sobe suavemente quando o zoom no motor entra) */}
      <div
        style={{
          position: "relative",
          marginTop: 22,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          padding: "20px 22px",
          backgroundColor: "rgba(9, 32, 58, 0.90)",
          border: `1.5px solid ${PALETTE.border}`,
          borderRadius: 6,
          opacity: interpolate(focusMotor, [0, 0.9], [1, 0.14], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `perspective(1200px) rotateX(6deg) translateY(${interpolate(
            focusMotor,
            [0, 1],
            [0, -28]
          )}px) scale(${interpolate(focusMotor, [0, 1], [1, 0.92])})`,
        }}
      >
        {UNIT_COSTS.map((bar, i) => {
          const p = spring({ frame: frame - (14 + i * 12), fps, config: SPRING_CLEAN });
          const widthPct = interpolate(p, [0, 1], [0, bar.pct]);
          return (
            <div key={bar.label}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 23,
                    fontWeight: 700,
                    color: PALETTE.text,
                  }}
                >
                  {bar.label}
                </span>
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 32,
                    fontWeight: 700,
                    color: bar.color,
                  }}
                >
                  {bar.text}
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 26,
                  backgroundColor: "rgba(18,58,92,0.55)",
                  border: `1px solid ${PALETTE.grid}`,
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${widthPct}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${bar.color}AA 0%, ${bar.color} 100%)`,
                    boxShadow: `0 0 18px ${bar.color}55`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Linha de chamada apontando para a câmara/núcleo âmbar do F135 */}
      <svg
        viewBox="0 0 869 1160"
        fill="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          opacity: focusMotor,
        }}
      >
        <polyline
          points="468,510 568,668 836,668"
          stroke={PALETTE.amber}
          strokeWidth="2.8"
          strokeDasharray="260"
          strokeDashoffset={calloutOffset}
        />
        <circle cx="468" cy="510" r="8" fill={PALETTE.amber} />
        <circle cx="468" cy="510" r="18" fill="none" stroke={PALETTE.amber} strokeWidth="1.8" opacity="0.65" />
      </svg>

      {/* Card final do motor F135 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 138,
          padding: "20px 24px",
          backgroundColor: PALETTE.panelStrong,
          border: `2px solid ${PALETTE.amber}`,
          borderRadius: 8,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: interpolate(badgeIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(badgeIn, [0, 1], [24, 0])}px)`,
          boxShadow: "0 14px 34px rgba(0,0,0,0.5)",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 700,
              color: PALETTE.amber,
              letterSpacing: "0.1em",
            }}
          >
            CÂMARA / NÚCLEO (2025)
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 600,
              color: PALETTE.text,
              marginTop: 4,
            }}
          >
            Motor Pratt &amp; Whitney F135
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 44,
            fontWeight: 700,
            color: PALETTE.amber,
            lineHeight: 1,
          }}
        >
          US$ 20,4M
        </div>
      </div>
    </SceneShell>
  );
};
