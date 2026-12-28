import React from "react";
import { Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK } from "./SvgAssets";

const UNIT_COSTS = [
  { label: "F-35A", text: "US$ 92M", color: PALETTE.cyan, pct: 76 },
  { label: "F-35C", text: "US$ 110,8M", color: PALETTE.cyan, pct: 91 },
  { label: "F-35B", text: "US$ 121,4M", color: PALETTE.amber, pct: 100 },
] as const;

const PartABars: React.FC = () => {
  const frame = useCurrentFrame(); // 0..77
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  // Fade-out completo até o frame 78 — depois é desmontado pelo <Sequence>
  const exitOpacity = interpolate(frame, [62, 77], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", opacity: exitOpacity }}>
      {/* Fundo sutil com motor escurecido */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0.22,
          maskImage: RADIAL_BLUEPRINT_MASK,
          WebkitMaskImage: RADIAL_BLUEPRINT_MASK,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile(IMAGES.motor)}
          style={{
            width: "100%",
            height: "140%",
            objectFit: "cover",
            objectPosition: "50% 48%",
            mixBlendMode: "screen",
            filter: "blur(3px) brightness(0.7)",
          }}
        />
      </div>

      {/* Título Parte A */}
      <div
        style={{
          position: "relative",
          opacity: interpolate(headerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(headerIn, [0, 1], [14, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.amber,
          }}
        >
          Lotes 18–19 • 296 aeronaves • 2026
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
          QUANTO CUSTA
          <br />
          CADA CAÇA?
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 500,
            color: PALETTE.textSoft,
          }}
        >
          Valores c/ motor e radar incluídos
        </div>
      </div>

      {/* Gráfico de barras 2.5D (único elemento visual da Parte A) */}
      <div
        style={{
          position: "relative",
          marginTop: 42,
          display: "flex",
          flexDirection: "column",
          gap: 30,
          padding: "32px 28px",
          backgroundColor: PALETTE.panelStrong,
          border: `2px solid ${PALETTE.border}`,
          borderRadius: 10,
          transform: "perspective(1200px) rotateX(5deg)",
          boxShadow: "0 16px 36px rgba(0,0,0,0.45)",
        }}
      >
        {UNIT_COSTS.map((bar, i) => {
          const p = spring({ frame: frame - (10 + i * 10), fps, config: SPRING_CLEAN });
          const widthPct = interpolate(p, [0, 1], [0, bar.pct]);
          return (
            <div key={bar.label}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 32,
                    fontWeight: 700,
                    color: PALETTE.text,
                  }}
                >
                  {bar.label}
                </span>
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 40,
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
                  height: 36,
                  backgroundColor: "rgba(18,58,92,0.55)",
                  border: `1.5px solid ${PALETTE.grid}`,
                  borderRadius: 6,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${widthPct}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${bar.color}AA 0%, ${bar.color} 100%)`,
                    boxShadow: `0 0 20px ${bar.color}55`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PartBMotor: React.FC = () => {
  const frame = useCurrentFrame(); // 0..71 (relativo ao frame 78 da cena)
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRING_CLEAN });
  const zoom = interpolate(frame, [0, 72], [1.0, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardIn = spring({ frame: frame - 10, fps, config: SPRING_CLEAN });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        opacity: interpolate(enter, [0, 1], [0, 1]),
      }}
    >
      {/* Cabeçalho Parte B */}
      <div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.amber,
          }}
        >
          ● MÓDULO TRASEIRO // 2025
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 58,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.02,
            marginTop: 6,
          }}
        >
          SÓ O MOTOR F135
        </div>
      </div>

      {/* Motor limpo e nítido em destaque, sem barras fantasmas */}
      <div
        style={{
          position: "relative",
          marginTop: 18,
          width: "100%",
          height: 580,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 860,
            height: 560,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `perspective(1200px) rotateX(4deg) scale(${zoom})`,
            maskImage: RADIAL_BLUEPRINT_MASK,
            WebkitMaskImage: RADIAL_BLUEPRINT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.motor)}
            style={{
              width: "100%",
              height: "175%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              mixBlendMode: "screen",
              filter: "contrast(1.22) brightness(1.08) saturate(1.2)",
            }}
          />
        </div>
      </div>

      {/* Card final limpo dentro da safe zone */}
      <div
        style={{
          marginTop: 18,
          padding: "24px 26px",
          backgroundColor: PALETTE.panelStrong,
          border: `2px solid ${PALETTE.amber}`,
          borderRadius: 10,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          opacity: interpolate(cardIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(cardIn, [0, 1], [18, 0])}px)`,
          boxShadow: "0 14px 34px rgba(0,0,0,0.5)",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.text,
            }}
          >
            Pratt &amp; Whitney F135
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 24,
              fontWeight: 500,
              color: PALETTE.textSoft,
              marginTop: 4,
            }}
          >
            Câmara e núcleo (2025)
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 44,
            fontWeight: 700,
            color: PALETTE.amber,
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          US$ 20,4M
        </div>
      </div>
    </div>
  );
};

export const Scene5: React.FC = () => (
  <SceneShell
    docCode="LOTE 18-19"
    sectionLabel="CUSTO UNITÁRIO"
    globalFrameOffset={SCENES.scene5.from}
    accent={PALETTE.amber}
  >
    {/* Parte A (0–78f): apenas barras 2.5D, fade-out completo e desmontado em seguida */}
    <Sequence from={0} durationInFrames={78}>
      <PartABars />
    </Sequence>

    {/* Parte B (78–150f): apenas motor F135 limpo + card dentro da safe zone */}
    <Sequence from={78} durationInFrames={72}>
      <PartBMotor />
    </Sequence>
  </SceneShell>
);
