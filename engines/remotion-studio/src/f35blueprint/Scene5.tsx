import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { F135EngineSvg } from "./SvgAssets";

const UNIT_COSTS = [
  { label: "F-35A", value: 92, text: "US$ 92M", color: PALETTE.cyan, pct: 76 },
  { label: "F-35C", value: 110.8, text: "US$ 110,8M", color: PALETTE.cyan, pct: 91 },
  { label: "F-35B", value: 121.4, text: "US$ 121,4M", color: PALETTE.amber, pct: 100 },
] as const;

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  const engineIn = spring({ frame: frame - 68, fps, config: SPRING_CLEAN });

  return (
    <SceneShell
      docCode="LOTE 18-19"
      sectionLabel="CUSTO UNITÁRIO // F135"
      globalFrameOffset={SCENES.scene5.from}
      accent={PALETTE.amber}
    >
      {/* Título */}
      <div
        style={{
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
            fontSize: 56,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.04,
            marginTop: 6,
          }}
        >
          QUANTO CUSTA
          <br />
          CADA CAÇA?
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT_MONO,
            fontSize: 18,
            color: PALETTE.textMuted,
          }}
        >
          Valores c/ motor e radar incluídos
        </div>
      </div>

      {/* Gráfico de barras 2.5D */}
      <div
        style={{
          marginTop: 28,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          padding: "22px 22px",
          backgroundColor: PALETTE.panel,
          border: `1.5px solid ${PALETTE.border}`,
          borderRadius: 6,
          transform: "perspective(1200px) rotateX(6deg) rotateY(-2deg)",
        }}
      >
        {UNIT_COSTS.map((bar, i) => {
          const p = spring({ frame: frame - (18 + i * 14), fps, config: SPRING_CLEAN });
          const widthPct = interpolate(p, [0, 1], [0, bar.pct]);
          return (
            <div key={bar.label}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    fontWeight: 700,
                    color: PALETTE.text,
                  }}
                >
                  {bar.label}
                </span>
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 34,
                    fontWeight: 700,
                    color: bar.color,
                  }}
                >
                  {bar.text}
                </span>
              </div>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: 30,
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

      {/* Destaque zoom módulo traseiro — Motor F135 */}
      <div
        style={{
          marginTop: 28,
          padding: "20px 22px",
          backgroundColor: PALETTE.panelStrong,
          border: `2px solid ${PALETTE.amber}`,
          borderRadius: 6,
          opacity: interpolate(engineIn, [0, 1], [0, 1]),
          transform: `scale(${interpolate(engineIn, [0, 1], [0.92, 1])})`,
          boxShadow: "0 12px 32px rgba(0,0,0,0.4)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: PALETTE.amber,
              letterSpacing: "0.1em",
            }}
          >
            ZOOM // MÓDULO TRASEIRO
          </span>
          <span
            style={{
              padding: "4px 10px",
              backgroundColor: PALETTE.amberSoft,
              border: `1px solid ${PALETTE.amber}`,
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 700,
              color: PALETTE.amber,
              borderRadius: 3,
            }}
          >
            2025
          </span>
        </div>

        <div style={{ width: "100%", height: 155 }}>
          <F135EngineSvg pulse={frame} />
        </div>

        <div
          style={{
            marginTop: 8,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 600,
              color: PALETTE.text,
            }}
          >
            Motor Pratt &amp; Whitney F135
          </span>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 38,
              fontWeight: 700,
              color: PALETTE.amber,
            }}
          >
            US$ 20,4M
          </span>
        </div>
      </div>
    </SceneShell>
  );
};
