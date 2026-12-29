import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  FONT_BODY,
  FONT_DISPLAY,
  PALETTE,
  SCENES,
  SPRITES,
  SPRING_POP,
  SPRING_SLAM,
} from "./constants";
import { AvatarRig } from "./AvatarRig";
import { SceneShell } from "./SceneShell";

/**
 * Scene7Cta (1350–1470f | 4s) — End-Card CTA Iamazing School
 * Transição limpa com whip pan + flash branco 2f após o encerramento da voz (44.04s)
 */
export const Scene7Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const subSpr = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_POP });
  const urlSpr = spring({ frame: Math.max(0, frame - 16), fps, config: SPRING_POP });
  const btnSpr = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_SLAM });

  // Pulso contínuo suave no botão CTA
  const pulse = frame >= 36 ? 1 + 0.035 * Math.sin((frame - 36) * 0.22) : 1;

  return (
    <SceneShell
      background={`linear-gradient(155deg, ${PALETTE.royal} 0%, ${PALETTE.purple} 58%, #4F46E5 100%)`}
      dotColor="rgba(255,255,255,0.22)"
      blobColors={[
        "rgba(250,204,21,0.34)",
        "rgba(14,165,233,0.28)",
        "rgba(16,185,129,0.24)",
      ]}
      accentColor={PALETTE.sun}
      globalFrameOffset={SCENES.scene7.from}
      entrance="whipLeft"
      flashAtFrames={[0]}
      shakeEvents={[{ frame: 2, intensity: 10, duration: 10 }]}
      avatar={
        <AvatarRig
          sprite={SPRITES.fechamento}
          globalFrameOffset={SCENES.scene7.from}
          energeticEntrance
          height={525}
          offsetX={-10}
        />
      }
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          height: "100%",
          paddingTop: 12,
        }}
      >
        {/* Selo discreto */}
        <div
          style={{
            backgroundColor: PALETTE.white,
            color: PALETTE.ink,
            border: `5px solid ${PALETTE.ink}`,
            boxShadow: `6px 6px 0 ${PALETTE.ink}`,
            borderRadius: 999,
            padding: "10px 28px",
            fontFamily: FONT_DISPLAY,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: "0.04em",
            transform: `scale(${subSpr})`,
          }}
        >
          APRENDA NA PRÁTICA
        </div>

        {/* Marca principal IAMAZING SCHOOL */}
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 84,
            fontWeight: 900,
            lineHeight: 0.94,
            letterSpacing: "-0.03em",
            color: PALETTE.white,
            textShadow: `0 8px 0 ${PALETTE.ink}`,
            transform: `scale(${interpolate(titleSpr, [0, 1], [1.22, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          IAMAZING
          <br />
          <span style={{ color: PALETTE.sun }}>SCHOOL</span>
        </div>

        {/* Tagline oficial */}
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            fontWeight: 800,
            color: PALETTE.white,
            textShadow: `0 4px 0 rgba(15,23,42,0.45)`,
            transform: `translateY(${interpolate(subSpr, [0, 1], [18, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
            opacity: subSpr,
          }}
        >
          IA para a vida real
        </div>

        {/* URL oficial */}
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 34,
            fontWeight: 800,
            color: PALETTE.ink,
            backgroundColor: PALETTE.cream,
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `8px 8px 0 ${PALETTE.ink}`,
            borderRadius: 20,
            padding: "14px 34px",
            transform: `scale(${urlSpr})`,
            opacity: urlSpr,
          }}
        >
          iamazingschool.com.br
        </div>

        {/* Botão pulsante CTA */}
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            fontWeight: 900,
            letterSpacing: "0.02em",
            color: PALETTE.ink,
            backgroundColor: PALETTE.sun,
            border: `7px solid ${PALETTE.ink}`,
            boxShadow: `10px 10px 0 ${PALETTE.ink}`,
            borderRadius: 999,
            padding: "20px 48px",
            transform: `scale(${btnSpr * pulse})`,
            opacity: btnSpr,
          }}
        >
          SAIBA MAIS →
        </div>
      </div>
    </SceneShell>
  );
};
