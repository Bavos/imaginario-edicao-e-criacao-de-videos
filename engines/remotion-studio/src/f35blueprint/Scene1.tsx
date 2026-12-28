import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK, ReticleOverlay } from "./SvgAssets";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({ frame, fps, config: SPRING_CLEAN });
  const pushIn = interpolate(frame, [0, 120], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotX = interpolate(frame, [0, 120], [10, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotZ = interpolate(frame, [0, 120], [-2.5, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanPct = interpolate(frame, [6, 98], [8, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const calloutOffset = interpolate(frame, [28, 70], [260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const callout2Offset = interpolate(frame, [42, 82], [220, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagProgress = spring({ frame: frame - 18, fps, config: SPRING_CLEAN });
  const missionProgress = spring({ frame: frame - 34, fps, config: SPRING_CLEAN });

  return (
    <SceneShell
      docCode="F-35A/B/C"
      sectionLabel="BLUEPRINT 01 // GANCHO"
      globalFrameOffset={SCENES.scene1.from}
    >
      {/* Tag de classificação superior */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 16px",
          backgroundColor: PALETTE.cyanSoft,
          border: `1px solid ${PALETTE.cyan}`,
          borderRadius: 4,
          fontFamily: FONT_MONO,
          fontSize: 20,
          fontWeight: 600,
          color: PALETTE.cyan,
          letterSpacing: "0.14em",
          opacity: titleOpacity,
        }}
      >
        <span>5ª GERAÇÃO</span>
        <span style={{ color: PALETTE.textMuted }}>•</span>
        <span>FURTIVO</span>
        <span style={{ color: PALETTE.textMuted }}>•</span>
        <span>JSF-2001</span>
      </div>

      {/* Título Principal */}
      <div
        style={{
          marginTop: 14,
          opacity: titleOpacity,
          transform: `translateY(${interpolate(intro, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 23,
            fontWeight: 600,
            color: PALETTE.cyan,
            letterSpacing: "0.16em",
          }}
        >
          LOCKHEED MARTIN
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 74,
            fontWeight: 700,
            lineHeight: 0.96,
            color: PALETTE.text,
            letterSpacing: "-0.02em",
            marginTop: 4,
          }}
        >
          F-35 LIGHTNING II
        </div>
      </div>

      {/* Palco Isométrico 2.5D com imagem real 01-f35-hero + scanner ciano + cotas */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 620,
          marginTop: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <ReticleOverlay
          size={500}
          opacity={0.22}
          rotation={interpolate(frame, [0, 120], [0, 38], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          style={{ position: "absolute" }}
        />

        <div
          style={{
            position: "relative",
            width: 820,
            height: 640,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `perspective(1200px) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${pushIn})`,
            maskImage: RADIAL_BLUEPRINT_MASK,
            WebkitMaskImage: RADIAL_BLUEPRINT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.hero)}
            style={{
              width: "100%",
              height: "152%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              mixBlendMode: "screen",
              filter: "contrast(1.16) brightness(1.06) saturate(1.15)",
            }}
          />
        </div>

        {/* Linha de scanner ciano atravessando a fuselagem */}
        <div
          style={{
            position: "absolute",
            left: 16,
            right: 16,
            top: `${scanPct}%`,
            height: 3,
            background: `linear-gradient(90deg, transparent 0%, ${PALETTE.cyan} 22%, #E0F2FE 50%, ${PALETTE.cyan} 78%, transparent 100%)`,
            boxShadow: `0 0 18px ${PALETTE.cyan}, 0 0 42px rgba(56,189,248,0.45)`,
            opacity: frame > 4 && frame < 112 ? 0.92 : 0,
            pointerEvents: "none",
          }}
        />

        {/* Cotas / Linhas de chamada SVG */}
        <svg
          viewBox="0 0 869 620"
          fill="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        >
          <polyline
            points="540,210 640,126 836,126"
            stroke={PALETTE.amber}
            strokeWidth="2.4"
            strokeDasharray="260"
            strokeDashoffset={calloutOffset}
          />
          <circle cx="540" cy="210" r="5" fill={PALETTE.amber} opacity={frame > 28 ? 1 : 0} />
          <text
            x="644"
            y="114"
            fill={PALETTE.amber}
            fontFamily={FONT_MONO}
            fontSize="18"
            fontWeight="700"
            opacity={frame > 42 ? 1 : 0}
          >
            MAIS NUMEROSO
          </text>

          <polyline
            points="210,398 112,482 32,482"
            stroke={PALETTE.cyan}
            strokeWidth="2"
            strokeDasharray="220"
            strokeDashoffset={callout2Offset}
          />
          <circle cx="210" cy="398" r="4.5" fill={PALETTE.cyan} opacity={frame > 42 ? 1 : 0} />
          <text
            x="32"
            y="472"
            fill={PALETTE.cyan}
            fontFamily={FONT_MONO}
            fontSize="17"
            fontWeight="600"
            opacity={frame > 54 ? 1 : 0}
          >
            STEALTH // RAM
          </text>
        </svg>
      </div>

      {/* Tags técnicas */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 4,
        }}
      >
        <div
          style={{
            padding: "13px 18px",
            backgroundColor: PALETTE.panel,
            border: `1px solid ${PALETTE.border}`,
            borderLeft: `4px solid ${PALETTE.cyan}`,
            borderRadius: 4,
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 600,
            color: PALETTE.text,
            letterSpacing: "0.04em",
            opacity: interpolate(tagProgress, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(tagProgress, [0, 1], [-18, 0])}px)`,
          }}
        >
          Monoposto • Monomotor • Supersônico
        </div>

        <div
          style={{
            padding: "13px 18px",
            backgroundColor: PALETTE.panel,
            border: `1px solid ${PALETTE.border}`,
            borderLeft: `4px solid ${PALETTE.amber}`,
            borderRadius: 4,
            fontFamily: FONT_MONO,
            fontSize: 19,
            fontWeight: 500,
            color: PALETTE.textMuted,
            letterSpacing: "0.03em",
            opacity: interpolate(missionProgress, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(missionProgress, [0, 1], [-18, 0])}px)`,
          }}
        >
          <span style={{ color: PALETTE.amber, fontWeight: 700 }}>MISSÃO: </span>
          Superioridade aérea • Ataque • Guerra eletrônica • ISR
        </div>
      </div>
    </SceneShell>
  );
};
