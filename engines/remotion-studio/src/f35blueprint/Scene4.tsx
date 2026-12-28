import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK } from "./SvgAssets";

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const imgScale = interpolate(frame, [0, 180], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotX = interpolate(frame, [0, 180], [9, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotZ = interpolate(frame, [0, 180], [-2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseOpacity = 0.22 + 0.14 * Math.sin(frame * 0.24);
  const alert1 = spring({ frame: frame - 22, fps, config: SPRING_CLEAN });
  const alert2 = spring({ frame: frame - 46, fps, config: SPRING_CLEAN });
  const timelineProgress = interpolate(frame, [78, 148], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const totalIn = spring({ frame: frame - 92, fps, config: SPRING_CLEAN });

  return (
    <SceneShell
      docCode="CUSTO-2088"
      sectionLabel="ATRASOS"
      globalFrameOffset={SCENES.scene4.from}
      accent={PALETTE.coral}
    >
      {/* Cabeçalho */}
      <div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.coral,
            letterSpacing: "0.06em",
          }}
        >
          ▲ ALERTA DE PROGRAMA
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
          ATRASO &amp; CUSTO
          <br />
          FORA DA ESCALA
        </div>
      </div>

      {/* Vista explodida real sem bordas retangulares */}
      <div
        style={{
          position: "relative",
          marginTop: 10,
          width: "100%",
          height: 450,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 560,
            height: 360,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(239,68,68,${pulseOpacity}) 0%, rgba(245,158,11,${
              pulseOpacity * 0.55
            }) 45%, transparent 72%)`,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            width: 840,
            height: 450,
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
              filter: "contrast(1.20) brightness(1.06) saturate(1.20)",
            }}
          />
        </div>
      </div>

      {/* Badges de alerta opacos e altamente legíveis */}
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
            padding: "20px 22px",
            backgroundColor: "rgba(7, 26, 47, 0.90)",
            border: `2px solid ${PALETTE.coral}`,
            borderRadius: 8,
            opacity: interpolate(alert1, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(alert1, [0, 1], [16, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 58,
              fontWeight: 700,
              color: PALETTE.coral,
              lineHeight: 0.95,
            }}
          >
            +80%
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: FONT_DISPLAY,
              fontSize: 24,
              fontWeight: 600,
              color: PALETTE.textSoft,
            }}
          >
            acima do orçamento
          </div>
        </div>

        <div
          style={{
            padding: "20px 22px",
            backgroundColor: "rgba(7, 26, 47, 0.90)",
            border: `2px solid ${PALETTE.amber}`,
            borderRadius: 8,
            opacity: interpolate(alert2, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(alert2, [0, 1], [16, 0])}px)`,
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
              marginTop: 8,
              fontFamily: FONT_DISPLAY,
              fontSize: 24,
              fontWeight: 600,
              color: PALETTE.textSoft,
            }}
          >
            de atraso (ago/2023)
          </div>
        </div>
      </div>

      {/* Rodapé projeção 2088 com fundo opaco */}
      <div
        style={{
          marginTop: 20,
          padding: "22px 24px",
          backgroundColor: "rgba(7, 26, 47, 0.92)",
          border: `2px solid ${PALETTE.amber}`,
          borderRadius: 8,
          opacity: interpolate(totalIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(totalIn, [0, 1], [16, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.textSoft,
            marginBottom: 10,
          }}
        >
          <span>2001 (JSF)</span>
          <span style={{ color: PALETTE.amber }}>2088</span>
        </div>

        <div
          style={{
            width: "100%",
            height: 16,
            backgroundColor: "rgba(245,158,11,0.18)",
            borderRadius: 4,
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
            marginTop: 12,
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
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 500,
            color: PALETTE.textSoft,
          }}
        >
          2088: projeção 2024 • ~metade inflação
        </div>
      </div>
    </SceneShell>
  );
};
