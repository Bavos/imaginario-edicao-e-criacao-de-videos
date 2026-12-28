import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK } from "./SvgAssets";

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const imgScale = interpolate(frame, [0, 180], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotX = interpolate(frame, [0, 180], [11, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotZ = interpolate(frame, [0, 180], [-2.5, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseOpacity = 0.22 + 0.14 * Math.sin(frame * 0.24);
  const alert1 = spring({ frame: frame - 24, fps, config: SPRING_CLEAN });
  const alert2 = spring({ frame: frame - 50, fps, config: SPRING_CLEAN });
  const timelineProgress = interpolate(frame, [82, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const totalIn = spring({ frame: frame - 102, fps, config: SPRING_CLEAN });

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
            fontSize: 54,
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

      {/* Vista explodida real 03-f35-explodida em destaque com rotação 2.5D e pulsação âmbar/coral */}
      <div
        style={{
          position: "relative",
          marginTop: 10,
          width: "100%",
          height: 460,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Halo de alerta pulsante âmbar/coral */}
        <div
          style={{
            position: "absolute",
            width: 560,
            height: 360,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(239,68,68,${pulseOpacity}) 0%, rgba(245,158,11,${
              pulseOpacity * 0.6
            }) 45%, transparent 72%)`,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            width: 820,
            height: 460,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `perspective(1200px) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${imgScale})`,
            maskImage: RADIAL_BLUEPRINT_MASK,
            WebkitMaskImage: RADIAL_BLUEPRINT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.explodida)}
            style={{
              width: "100%",
              height: "190%",
              objectFit: "cover",
              objectPosition: "50% 47%",
              mixBlendMode: "screen",
              filter: "contrast(1.18) brightness(1.06) saturate(1.22)",
            }}
          />
        </div>
      </div>

      {/* Badges de alerta coral / âmbar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginTop: 8,
        }}
      >
        <div
          style={{
            padding: "16px 18px",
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
              fontSize: 52,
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
            padding: "16px 18px",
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
              fontSize: 52,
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
          marginTop: 18,
          padding: "18px 22px",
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
            marginBottom: 8,
          }}
        >
          <span>2001 (JSF)</span>
          <span style={{ color: PALETTE.amber, fontWeight: 700 }}>2088</span>
        </div>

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
            marginTop: 10,
            fontFamily: FONT_DISPLAY,
            fontSize: 48,
            fontWeight: 700,
            color: PALETTE.amber,
            lineHeight: 1.0,
          }}
        >
          ~US$ 2 trilhões
        </div>
        <div
          style={{
            marginTop: 4,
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
