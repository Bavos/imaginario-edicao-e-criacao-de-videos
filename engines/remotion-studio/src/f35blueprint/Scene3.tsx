import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK, ReticleOverlay } from "./SvgAssets";

const OPERATORS: Array<{ title: string; detail: string; accent: string }> = [
  { title: "EUA", detail: "A / B / C", accent: PALETTE.cyan },
  { title: "Reino Unido", detail: "F-35B", accent: PALETTE.cyan },
  { title: "Itália e Japão", detail: "A / B", accent: PALETTE.cyan },
  { title: "Israel", detail: "F-35I", accent: PALETTE.amber },
  { title: "7 países (F-35A)", detail: "AU, BE, KR, DK, NO, NL, PL", accent: PALETTE.cyan },
  { title: "Encomendas", detail: "+6 OTAN, Suíça e Singapura", accent: PALETTE.amber },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const count = Math.round(
    interpolate(frame, [10, 74], [0, 883], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const counterIn = spring({ frame, fps, config: SPRING_CLEAN });
  const radarAngle = interpolate(frame, [0, 150], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgParallaxY = interpolate(frame, [0, 150], [18, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      docCode="FROTA-2025"
      sectionLabel="ESCALA GLOBAL // OPERADORES"
      globalFrameOffset={SCENES.scene3.from}
    >
      {/* Textura de fundo com 01-f35-hero escurecida, levemente desfocada e com parallax lento */}
      <div
        style={{
          position: "absolute",
          inset: -24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0.26,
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
            filter: "blur(3px) brightness(0.75) contrast(1.1)",
          }}
        />
      </div>

      {/* Bloco do contador hero 883 + retícula radar */}
      <div
        style={{
          position: "relative",
          padding: "28px 26px",
          backgroundColor: "rgba(7, 26, 47, 0.88)",
          border: `1.5px solid ${PALETTE.cyan}`,
          borderRadius: 6,
          overflow: "hidden",
          opacity: interpolate(counterIn, [0, 1], [0, 1]),
          transform: `perspective(1200px) rotateX(6deg) translateY(${interpolate(
            counterIn,
            [0, 1],
            [20, 0]
          )}px)`,
        }}
      >
        <ReticleOverlay
          size={240}
          opacity={0.34}
          rotation={radarAngle}
          style={{ position: "absolute", right: -34, top: -34 }}
        />

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 600,
            color: PALETTE.cyan,
            letterSpacing: "0.14em",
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
              fontSize: 128,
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
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 700,
              color: PALETTE.amber,
            }}
          >
            AERONAVES
          </span>
        </div>

        <div
          style={{
            marginTop: 14,
            display: "inline-block",
            padding: "8px 14px",
            backgroundColor: PALETTE.cyanSoft,
            border: `1px solid ${PALETTE.cyan}`,
            borderRadius: 4,
            fontFamily: FONT_MONO,
            fontSize: 19,
            fontWeight: 600,
            color: PALETTE.text,
          }}
        >
          2025 • 4º militar mais numeroso • 1º furtivo
        </div>
      </div>

      {/* Título da grade */}
      <div
        style={{
          position: "relative",
          marginTop: 28,
          marginBottom: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_MONO,
          fontSize: 20,
          color: PALETTE.textMuted,
          letterSpacing: "0.12em",
        }}
      >
        <span style={{ color: PALETTE.cyan, fontWeight: 700 }}>OPERADORES ATIVOS</span>
        <span>REF: ABR/2026</span>
      </div>

      {/* Grid compacto de operadores */}
      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
        }}
      >
        {OPERATORS.map((op, i) => {
          const p = spring({ frame: frame - (46 + i * 11), fps, config: SPRING_CLEAN });
          return (
            <div
              key={op.title}
              style={{
                padding: "16px 18px",
                backgroundColor: "rgba(9, 32, 58, 0.88)",
                border: `1px solid ${PALETTE.border}`,
                borderLeft: `4px solid ${op.accent}`,
                borderRadius: 5,
                opacity: interpolate(p, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 26,
                  fontWeight: 700,
                  color: PALETTE.text,
                  lineHeight: 1.1,
                }}
              >
                {op.title}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  color: op.accent,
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

      {/* Nota discreta */}
      <div
        style={{
          position: "relative",
          marginTop: 22,
          fontFamily: FONT_MONO,
          fontSize: 17,
          color: PALETTE.textMuted,
          opacity: interpolate(frame, [106, 126], [0, 0.85], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        * Nota histórica: Turquia excluída do programa em 2019.
      </div>
    </SceneShell>
  );
};
