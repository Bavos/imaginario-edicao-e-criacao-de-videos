import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { F35ExplodedSvg } from "./SvgAssets";

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const explode = interpolate(frame, [12, 85], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotX = interpolate(frame, [0, 180], [18, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const alert1 = spring({ frame: frame - 26, fps, config: SPRING_CLEAN });
  const alert2 = spring({ frame: frame - 52, fps, config: SPRING_CLEAN });
  const timelineProgress = interpolate(frame, [82, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const totalIn = spring({ frame: frame - 105, fps, config: SPRING_CLEAN });

  return (
    <SceneShell
      docCode="CUSTO-2088"
      sectionLabel="ATRASOS // ORÇAMENTO"
      globalFrameOffset={SCENES.scene4.from}
      accent={PALETTE.coral}
    >
      {/* Cabeçalho de alerta */}
      <div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 700,
            color: PALETTE.coral,
            letterSpacing: "0.14em",
          }}
        >
          ▲ ALERTA DE PROGRAMA
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.02,
            marginTop: 4,
          }}
        >
          ATRASO &amp; CUSTO
          <br />
          FORA DA ESCALA
        </div>
      </div>

      {/* Vista explodida 2.5D */}
      <div
        style={{
          marginTop: 14,
          width: "100%",
          height: 360,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `perspective(1200px) rotateX(${rotX}deg) rotateZ(-4deg)`,
        }}
      >
        <F35ExplodedSvg explode={explode} />
      </div>

      {/* Badges de alerta coral / âmbar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginTop: 10,
        }}
      >
        <div
          style={{
            padding: "18px 20px",
            backgroundColor: PALETTE.coralSoft,
            border: `2px solid ${PALETTE.coral}`,
            borderRadius: 6,
            opacity: interpolate(alert1, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(alert1, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 54,
              fontWeight: 700,
              color: PALETTE.coral,
              lineHeight: 0.95,
            }}
          >
            +80%
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 600,
              color: PALETTE.text,
            }}
          >
            acima do orçamento
          </div>
        </div>

        <div
          style={{
            padding: "18px 20px",
            backgroundColor: PALETTE.amberSoft,
            border: `2px solid ${PALETTE.amber}`,
            borderRadius: 6,
            opacity: interpolate(alert2, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(alert2, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 54,
              fontWeight: 700,
              color: PALETTE.amber,
              lineHeight: 0.95,
            }}
          >
            10 ANOS
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 600,
              color: PALETTE.text,
            }}
          >
            de atraso (ago/2023)
          </div>
        </div>
      </div>

      {/* Linha do tempo até 2088 */}
      <div
        style={{
          marginTop: 28,
          padding: "22px 24px",
          backgroundColor: PALETTE.panelStrong,
          border: `1.5px solid ${PALETTE.amber}`,
          borderRadius: 6,
          opacity: interpolate(totalIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(totalIn, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONT_MONO,
            fontSize: 18,
            color: PALETTE.textMuted,
            marginBottom: 10,
          }}
        >
          <span>2001 (JSF)</span>
          <span style={{ color: PALETTE.amber, fontWeight: 700 }}>2088</span>
        </div>

        {/* Barra de linha do tempo */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 14,
            backgroundColor: "rgba(245,158,11,0.16)",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${timelineProgress * 100}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${PALETTE.cyan} 0%, ${PALETTE.amber} 55%, ${PALETTE.coral} 100%)`,
            }}
          />
        </div>

        <div
          style={{
            marginTop: 14,
            fontFamily: FONT_DISPLAY,
            fontSize: 52,
            fontWeight: 700,
            color: PALETTE.amber,
            lineHeight: 1.0,
          }}
        >
          ~US$ 2 trilhões
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT_MONO,
            fontSize: 18,
            color: PALETTE.textMuted,
          }}
        >
          2088: projeção 2024 • ~metade inflação
        </div>
      </div>
    </SceneShell>
  );
};
