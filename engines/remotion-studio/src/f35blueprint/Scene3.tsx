import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK, ReticleOverlay } from "./SvgAssets";

const OPERATORS: Array<{ title: string; detail: string; accent: string }> = [
  { title: "EUA", detail: "A / B / C", accent: PALETTE.cyan },
  { title: "Reino Unido", detail: "F-35B", accent: PALETTE.cyan },
  { title: "Itália e Japão", detail: "A / B", accent: PALETTE.cyan },
  { title: "Israel", detail: "F-35I", accent: PALETTE.amber },
  { title: "7 países (A)", detail: "AU, BE, KR, DK, NO, NL, PL", accent: PALETTE.cyan },
  { title: "Encomendas", detail: "+6 OTAN, Suíça, Singapura", accent: PALETTE.amber },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const count = Math.round(
    interpolate(frame, [10, 72], [0, 883], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const counterIn = spring({ frame, fps, config: SPRING_CLEAN });
  const radarAngle = interpolate(frame, [0, 150], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgParallaxY = interpolate(frame, [0, 150], [18, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      docCode="FROTA-2025"
      sectionLabel="OPERADORES"
      globalFrameOffset={SCENES.scene3.from}
    >
      {/* Fundo sutil com 01-f35-hero escurecida e sem bordas */}
      <div
        style={{
          position: "absolute",
          inset: -24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0.24,
          pointerEvents: "none",
          transform: `translate3d(0, ${bgParallaxY}px, 0) scale(1.12)`,
          maskImage: RADIAL_BLUEPRINT_MASK,
          WebkitMaskImage: RADIAL_BLUEPRINT_MASK,
        }}
      >
        <Img
          src={staticFile(IMAGES.hero)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 45%",
            mixBlendMode: "screen",
            filter: "blur(3px) brightness(0.72) contrast(1.1)",
          }}
        />
      </div>

      {/* Contador hero 883 */}
      <div
        style={{
          position: "relative",
          padding: "28px 26px",
          backgroundColor: PALETTE.panelStrong,
          border: `1.5px solid ${PALETTE.cyan}`,
          borderRadius: 8,
          overflow: "hidden",
          opacity: interpolate(counterIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(counterIn, [0, 1], [20, 0])}px)`,
        }}
      >
        <ReticleOverlay
          size={240}
          opacity={0.3}
          rotation={radarAngle}
          style={{ position: "absolute", right: -34, top: -34 }}
        />

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.cyan,
            letterSpacing: "0.06em",
          }}
        >
          UNIDADES EM SERVIÇO (2025)
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 16,
            marginTop: 6,
          }}
        >
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 124,
              fontWeight: 700,
              lineHeight: 0.9,
              color: PALETTE.text,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {count}
          </span>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.amber,
            }}
          >
            CAÇAS
          </span>
        </div>

        <div
          style={{
            marginTop: 14,
            display: "inline-block",
            padding: "10px 16px",
            backgroundColor: PALETTE.cyanSoft,
            border: `1.5px solid ${PALETTE.cyan}`,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 600,
            color: PALETTE.text,
          }}
        >
          4º militar mais numeroso • 1º furtivo
        </div>
      </div>

      {/* Título da grade */}
      <div
        style={{
          position: "relative",
          marginTop: 30,
          marginBottom: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_DISPLAY,
          fontSize: 24,
          fontWeight: 700,
          color: PALETTE.textSoft,
        }}
      >
        <span style={{ color: PALETTE.cyan }}>OPERADORES ATIVOS</span>
        <span style={{ color: PALETTE.cyanLight }}>ABR/2026</span>
      </div>

      {/* Grid compacto de operadores com texto >=24px e alto contraste */}
      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
        }}
      >
        {OPERATORS.map((op, i) => {
          const p = spring({ frame: frame - (38 + i * 10), fps, config: SPRING_CLEAN });
          return (
            <div
              key={op.title}
              style={{
                padding: "18px 20px",
                backgroundColor: PALETTE.panelStrong,
                border: `1.5px solid ${PALETTE.border}`,
                borderLeft: `6px solid ${op.accent}`,
                borderRadius: 8,
                opacity: interpolate(p, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 32,
                  fontWeight: 700,
                  color: PALETTE.text,
                  lineHeight: 1.08,
                }}
              >
                {op.title}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 24,
                  color: op.accent === PALETTE.amber ? PALETTE.amber : PALETTE.cyanLight,
                  fontWeight: 600,
                  lineHeight: 1.25,
                }}
              >
                {op.detail}
              </div>
            </div>
          );
        })}
      </div>

      {/* Nota histórica ampliada e com bom contraste */}
      <div
        style={{
          position: "relative",
          marginTop: 22,
          padding: "12px 18px",
          backgroundColor: "rgba(5, 20, 38, 0.86)",
          border: `1px solid ${PALETTE.border}`,
          borderRadius: 6,
          fontFamily: FONT_DISPLAY,
          fontSize: 24,
          fontWeight: 500,
          color: PALETTE.textSoft,
          opacity: interpolate(frame, [96, 118], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        * Turquia excluída do programa em 2019.
      </div>
    </SceneShell>
  );
};
