import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";
import { RADIAL_BLUEPRINT_MASK, ReticleOverlay } from "./SvgAssets";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({ frame, fps, config: SPRING_CLEAN });
  const pushIn = interpolate(frame, [0, 120], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotX = interpolate(frame, [0, 120], [8, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotZ = interpolate(frame, [0, 120], [-2, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanPct = interpolate(frame, [6, 98], [10, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const callout1In = spring({ frame: frame - 26, fps, config: SPRING_CLEAN });
  const callout2In = spring({ frame: frame - 40, fps, config: SPRING_CLEAN });
  const tagProgress = spring({ frame: frame - 18, fps, config: SPRING_CLEAN });
  const missionProgress = spring({ frame: frame - 32, fps, config: SPRING_CLEAN });

  return (
    <SceneShell
      docCode="F-35"
      sectionLabel="GANCHO"
      globalFrameOffset={SCENES.scene1.from}
    >
      {/* Título Principal */}
      <div
        style={{
          opacity: interpolate(intro, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(intro, [0, 1], [16, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 16px",
            backgroundColor: PALETTE.cyanSoft,
            border: `1.5px solid ${PALETTE.cyan}`,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.cyanLight,
          }}
        >
          5ª Geração • Furtivo • JSF-2001
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 28,
            fontWeight: 700,
            color: PALETTE.cyan,
            letterSpacing: "0.08em",
            marginTop: 18,
          }}
        >
          LOCKHEED MARTIN
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 0.98,
            color: PALETTE.text,
            letterSpacing: "-0.02em",
            marginTop: 4,
          }}
        >
          F-35 LIGHTNING II
        </div>
      </div>

      {/* Palco 2.5D com imagem real 01-f35-hero (borda totalmente dissolvida) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 670,
          marginTop: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ReticleOverlay
          size={480}
          opacity={0.2}
          rotation={interpolate(frame, [0, 120], [0, 32], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          style={{ position: "absolute" }}
        />

        <div
          style={{
            position: "relative",
            width: 860,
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
              filter: "contrast(1.18) brightness(1.06) saturate(1.12)",
            }}
          />
        </div>

        {/* Scanner ciano atravessando a fuselagem */}
        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            top: `${scanPct}%`,
            height: 4,
            background: `linear-gradient(90deg, transparent 0%, ${PALETTE.cyan} 22%, #E0F2FE 50%, ${PALETTE.cyan} 78%, transparent 100%)`,
            boxShadow: `0 0 18px ${PALETTE.cyan}`,
            opacity: frame > 4 && frame < 112 ? 0.9 : 0,
            pointerEvents: "none",
          }}
        />

        {/* Badges de chamada legíveis com backdrop escuro semitransparente e borda fina */}
        <div
          style={{
            position: "absolute",
            top: 46,
            right: 0,
            padding: "10px 18px",
            backgroundColor: "rgba(5, 20, 38, 0.90)",
            border: `1.5px solid ${PALETTE.amber}`,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.amber,
            opacity: interpolate(callout1In, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(callout1In, [0, 1], [10, 0])}px)`,
            boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
          }}
        >
          ● MAIS NUMEROSO
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 62,
            left: 0,
            padding: "10px 18px",
            backgroundColor: "rgba(5, 20, 38, 0.90)",
            border: `1.5px solid ${PALETTE.cyan}`,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.cyanLight,
            opacity: interpolate(callout2In, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(callout2In, [0, 1], [10, 0])}px)`,
            boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
          }}
        >
          ● STEALTH // RAM
        </div>
      </div>

      {/* Tags técnicas grandes e legíveis */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          marginTop: 10,
        }}
      >
        <div
          style={{
            padding: "16px 22px",
            backgroundColor: PALETTE.panelStrong,
            border: `1.5px solid ${PALETTE.border}`,
            borderLeft: `6px solid ${PALETTE.cyan}`,
            borderRadius: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 27,
            fontWeight: 700,
            color: PALETTE.text,
            opacity: interpolate(tagProgress, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(tagProgress, [0, 1], [-18, 0])}px)`,
          }}
        >
          Monoposto • Monomotor • Supersônico
        </div>

        <div
          style={{
            padding: "16px 22px",
            backgroundColor: PALETTE.panelStrong,
            border: `1.5px solid ${PALETTE.border}`,
            borderLeft: `6px solid ${PALETTE.amber}`,
            borderRadius: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 600,
            color: PALETTE.textSoft,
            lineHeight: 1.3,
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
