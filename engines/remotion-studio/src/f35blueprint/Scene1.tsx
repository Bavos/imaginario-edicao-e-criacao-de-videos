import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { F35TopBlueprint } from "./SvgAssets";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawProgress = interpolate(frame, [0, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const intro = spring({ frame, fps, config: SPRING_CLEAN });
  const rotX = interpolate(frame, [0, 120], [34, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotZ = interpolate(frame, [0, 120], [-14, -4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const calloutOffset = interpolate(frame, [32, 74], [220, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagProgress = spring({ frame: frame - 18, fps, config: SPRING_CLEAN });
  const missionProgress = spring({ frame: frame - 36, fps, config: SPRING_CLEAN });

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
          marginTop: 18,
          opacity: titleOpacity,
          transform: `translateY(${interpolate(intro, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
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
            fontSize: 78,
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

      {/* Palco Isométrico 2.5D com silhueta vetorial + linhas de chamada */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 580,
          marginTop: 22,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 590,
            height: 510,
            transform: `perspective(1200px) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${interpolate(
              intro,
              [0, 1],
              [0.86, 1.02]
            )})`,
            filter: "drop-shadow(0 0 24px rgba(56,189,248,0.28))",
          }}
        >
          <F35TopBlueprint progress={drawProgress} />
        </div>

        {/* Linha de chamada SVG */}
        <svg
          viewBox="0 0 869 580"
          fill="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        >
          <polyline
            points="540,175 645,112 835,112"
            stroke={PALETTE.amber}
            strokeWidth="2.4"
            strokeDasharray="220"
            strokeDashoffset={calloutOffset}
          />
          <circle cx="540" cy="175" r="5" fill={PALETTE.amber} opacity={frame > 30 ? 1 : 0} />
          <text
            x="648"
            y="102"
            fill={PALETTE.amber}
            fontFamily={FONT_MONO}
            fontSize="18"
            fontWeight="700"
            opacity={frame > 42 ? 1 : 0}
          >
            MAIS NUMEROSO
          </text>
        </svg>
      </div>

      {/* Tags técnicas */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginTop: 10,
        }}
      >
        <div
          style={{
            padding: "14px 18px",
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
            padding: "14px 18px",
            backgroundColor: PALETTE.panel,
            border: `1px solid ${PALETTE.border}`,
            borderLeft: `4px solid ${PALETTE.amber}`,
            borderRadius: 4,
            fontFamily: FONT_MONO,
            fontSize: 20,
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
