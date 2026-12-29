import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BEATS,
  FONT_DISPLAY,
  PALETTE,
  SCENES,
  SPRING_POP,
  SPRING_SLAM,
} from "./constants";
import { SceneShell } from "./SceneShell";
import { CommandBarSvg, RobotAssistantMascotSvg } from "./SvgAssets";

/**
 * Scene6 (1140–1350f | 7s) — Fechamento (CTA)
 * Fundo vibrante #7C3AED -> gradiente alegre azul/amarelo
 * Barra "1 comando" -> onda circular -> check verde + badges "+ TEMPO PARA CRIAR" e "- TRABALHO REPETITIVO"
 * Segura legível nos últimos ~0.8s+
 */
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const cmdSpr = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_POP });

  const fireFrame = Math.max(18, BEATS.s6ComandoLocal);
  const waveProg = interpolate(frame, [fireFrame, fireFrame + 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const checkProg = interpolate(frame, [fireFrame + 4, fireFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cmdText = "1 comando: publicar vídeo";
  const cLen = Math.round(
    interpolate(frame, [6, Math.max(16, fireFrame - 2)], [0, cmdText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const b1Local = Math.max(58, BEATS.s6MaisLocal - 6);
  const b2Local = Math.max(b1Local + 24, BEATS.s6MenosLocal - 6);
  const b1Spr = spring({ frame: Math.max(0, frame - b1Local), fps, config: SPRING_SLAM });
  const b2Spr = spring({ frame: Math.max(0, frame - b2Local), fps, config: SPRING_SLAM });

  // Transição suave de cor no fundo ao longo da cena
  const bgBlend = interpolate(frame, [0, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={`linear-gradient(155deg, ${PALETTE.purple} 0%, ${bgBlend > 0.5 ? PALETTE.royal : "#6366F1"} 56%, ${PALETTE.sun} 135%)`}
      dotColor="rgba(255,255,255,0.22)"
      blobColors={[
        "rgba(250,204,21,0.34)",
        "rgba(14,165,233,0.26)",
        "rgba(16,185,129,0.24)",
      ]}
      accentColor={PALETTE.sun}
      globalFrameOffset={SCENES.scene6.from}
      entrance="zoomPunch"
      flashAtFrames={[0, fireFrame]}
      shakeEvents={[{ frame: fireFrame, intensity: 12, duration: 10 }]}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
          height: "100%",
          paddingBottom: 16,
        }}
      >
        {/* Mascote celebrando */}
        <div style={{ transform: `scale(${0.86 + 0.14 * titleSpr})` }}>
          <RobotAssistantMascotSvg
            bobY={Math.sin(frame * 0.16) * 8}
            waveDeg={Math.sin(frame * 0.25) * 16}
            size={230}
          />
        </div>

        {/* Manchete CTA */}
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 1.0,
            color: PALETTE.white,
            letterSpacing: "-0.025em",
            textShadow: `0 7px 0 ${PALETTE.ink}`,
            transform: `scale(${titleSpr})`,
          }}
        >
          SEU PRÓPRIO
          <br />
          <span style={{ color: PALETTE.sun }}>ASSISTENTE</span>
        </div>

        {/* Barra de comando "1 comando" -> onda -> check verde */}
        <div style={{ transform: `scale(${cmdSpr})` }}>
          <CommandBarSvg
            typed={cmdText.slice(0, cLen)}
            waveProgress={waveProg}
            checkProgress={checkProg}
          />
        </div>

        {/* Dois badges em destaque somando no ritmo */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            width: "100%",
            marginTop: 8,
          }}
        >
          <div
            style={{
              width: "100%",
              backgroundColor: PALETTE.sun,
              color: PALETTE.ink,
              border: `7px solid ${PALETTE.ink}`,
              boxShadow: `10px 10px 0 ${PALETTE.ink}`,
              borderRadius: 26,
              padding: "22px 32px",
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 44,
              fontWeight: 900,
              letterSpacing: "-0.015em",
              transform: `scale(${frame >= b1Local ? b1Spr : 0.7}) rotate(-1.5deg)`,
              opacity: interpolate(frame - b1Local, [0, 5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            + TEMPO PARA CRIAR
          </div>

          <div
            style={{
              width: "100%",
              backgroundColor: PALETTE.mint,
              color: PALETTE.ink,
              border: `7px solid ${PALETTE.ink}`,
              boxShadow: `10px 10px 0 ${PALETTE.ink}`,
              borderRadius: 26,
              padding: "22px 32px",
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 44,
              fontWeight: 900,
              letterSpacing: "-0.015em",
              transform: `scale(${frame >= b2Local ? b2Spr : 0.7}) rotate(1.5deg)`,
              opacity: interpolate(frame - b2Local, [0, 5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            − TRABALHO REPETITIVO
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
