import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BEATS,
  FONT_DISPLAY,
  PALETTE,
  SCENES,
  SPRITES,
  SPRING_POP,
  SPRING_SLAM,
} from "./constants";
import { AvatarRig } from "./AvatarRig";
import { SceneShell } from "./SceneShell";
import { CommandBarSvg } from "./SvgAssets";

/**
 * Scene6 (1140–1350f | 7s) — Fechamento (CTA)
 * Avatar 06-avatar-fechamento com entrada energética (scale 0.94 -> 1.03 -> 1.0)
 */
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const cmdSpr = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_POP });

  const fireFrame = Math.max(18, BEATS.s6ComandoLocal);
  const waveProg = interpolate(frame, [fireFrame, fireFrame + 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const checkProg = interpolate(frame, [fireFrame + 4, fireFrame + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const cmdText = "1 comando: publicar vídeo";
  const cLen = Math.round(interpolate(frame, [6, Math.max(16, fireFrame - 2)], [0, cmdText.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  const b1Local = Math.max(58, BEATS.s6MaisLocal - 6);
  const b2Local = Math.max(b1Local + 24, BEATS.s6MenosLocal - 6);
  const b1Spr = spring({ frame: Math.max(0, frame - b1Local), fps, config: SPRING_SLAM });
  const b2Spr = spring({ frame: Math.max(0, frame - b2Local), fps, config: SPRING_SLAM });
  const bgBlend = interpolate(frame, [0, 180], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell
      background={`linear-gradient(155deg, ${PALETTE.purple} 0%, ${bgBlend > 0.5 ? PALETTE.royal : "#6366F1"} 56%, ${PALETTE.sun} 135%)`}
      dotColor="rgba(255,255,255,0.22)"
      blobColors={["rgba(250,204,21,0.34)", "rgba(14,165,233,0.26)", "rgba(16,185,129,0.24)"]}
      accentColor={PALETTE.sun}
      globalFrameOffset={SCENES.scene6.from}
      entrance="zoomPunch"
      flashAtFrames={[0, fireFrame]}
      shakeEvents={[{ frame: fireFrame, intensity: 12, duration: 10 }]}
      avatar={
        <AvatarRig
          sprite={SPRITES.fechamento}
          globalFrameOffset={SCENES.scene6.from}
          energeticEntrance
          height={525}
          offsetX={-10}
        />
      }
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, paddingTop: 22 }}>
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 70,
            fontWeight: 900,
            lineHeight: 0.98,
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

        <div style={{ transform: `scale(${0.92 * cmdSpr})` }}>
          <CommandBarSvg typed={cmdText.slice(0, cLen)} waveProgress={waveProg} checkProgress={checkProg} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: "100%" }}>
          <div
            style={{
              width: "100%",
              backgroundColor: PALETTE.sun,
              color: PALETTE.ink,
              border: `6px solid ${PALETTE.ink}`,
              boxShadow: `9px 9px 0 ${PALETTE.ink}`,
              borderRadius: 24,
              padding: "18px 28px",
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 40,
              fontWeight: 900,
              transform: `scale(${frame >= b1Local ? b1Spr : 0.72}) rotate(-1.5deg)`,
              opacity: interpolate(frame - b1Local, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            + TEMPO PARA CRIAR
          </div>

          <div
            style={{
              width: "100%",
              backgroundColor: PALETTE.mint,
              color: PALETTE.ink,
              border: `6px solid ${PALETTE.ink}`,
              boxShadow: `9px 9px 0 ${PALETTE.ink}`,
              borderRadius: 24,
              padding: "18px 28px",
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 40,
              fontWeight: 900,
              transform: `scale(${frame >= b2Local ? b2Spr : 0.72}) rotate(1.5deg)`,
              opacity: interpolate(frame - b2Local, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            − TRABALHO REPETITIVO
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
