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
import {
  ChaosTaskCardSvg,
  ClockChaosSvg,
  RobotAssistantMascotSvg,
} from "./SvgAssets";

/**
 * Scene1 (0–210f | 7s) — Abertura (Hook)
 * 0–105f: Avatar 01-avatar-hook (cansado) + Palco "PERDER TEMPO?" + relógio e tarefas em caos
 * 105–210f (flash branco 2f): Avatar 03-avatar-apresentando + Robô roxo #7C3AED + "QUASE TUDO POR VOCÊ"
 */
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flashLocal = BEATS.s1FlashLocal;
  const isPostFlash = frame >= flashLocal;

  const slamSpr = spring({ frame, fps, config: SPRING_SLAM });
  const slamScale = interpolate(slamSpr, [0, 1], [1.26, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spinDeg = frame * 16 + frame * frame * 0.14;

  const cards = [
    { title: "Upload manual...", tag: "Aguardando arquivo", accent: PALETTE.coral, delay: 14, rot: -3.5, y: 0 },
    { title: "Escrever título e tags", tag: "12 abas abertas!", accent: PALETTE.purple, delay: 34, rot: 3, y: 102 },
  ];

  const postFrame = Math.max(0, frame - flashLocal);
  const robotSpr = spring({ frame: postFrame, fps, config: SPRING_POP });
  const badgeSpr = spring({ frame: Math.max(0, frame - (flashLocal + 12)), fps, config: SPRING_SLAM });

  return (
    <SceneShell
      background={
        isPostFlash
          ? `linear-gradient(160deg, ${PALETTE.coral} 0%, #FB7185 100%)`
          : `linear-gradient(165deg, ${PALETTE.sun} 0%, #FDE047 100%)`
      }
      dotColor={isPostFlash ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.10)"}
      blobColors={
        isPostFlash
          ? ["rgba(250,204,21,0.34)", "rgba(124,58,237,0.28)", "rgba(255,255,255,0.18)"]
          : ["rgba(255,255,255,0.42)", "rgba(255,94,58,0.20)", "rgba(37,99,235,0.14)"]
      }
      accentColor={isPostFlash ? PALETTE.sun : PALETTE.coral}
      globalFrameOffset={SCENES.scene1.from}
      entrance="zoomPunch"
      flashAtFrames={[flashLocal]}
      shakeEvents={[
        { frame: 2, intensity: 12, duration: 10 },
        { frame: flashLocal, intensity: 16, duration: 12 },
      ]}
      avatar={
        isPostFlash ? (
          <AvatarRig
            key="avatar-s1-b"
            sprite={SPRITES.apresentando}
            globalFrameOffset={SCENES.scene1.from}
            enterFrame={flashLocal}
            height={520}
            offsetX={-18}
          />
        ) : (
          <AvatarRig
            key="avatar-s1-a"
            sprite={SPRITES.hook}
            globalFrameOffset={SCENES.scene1.from}
            enterFrame={0}
            height={520}
            offsetX={-10}
          />
        )
      }
    >
      {!isPostFlash ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            paddingTop: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 26, transform: `scale(${slamScale})` }}>
            <ClockChaosSvg spinDeg={spinDeg} size={175} />
            <div>
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: PALETTE.ink,
                  color: PALETTE.sun,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 28,
                  fontWeight: 800,
                  padding: "8px 20px",
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                CANSADO DE
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 78,
                  fontWeight: 900,
                  lineHeight: 0.95,
                  color: PALETTE.ink,
                  letterSpacing: "-0.03em",
                  textShadow: `0 6px 0 ${PALETTE.white}`,
                }}
              >
                PERDER
                <br />
                TEMPO?
              </div>
            </div>
          </div>

          <div style={{ position: "relative", width: 430, height: 220, marginTop: 10 }}>
            {cards.map((c) => {
              const spr = spring({ frame: Math.max(0, frame - c.delay), fps, config: SPRING_POP });
              return (
                <div
                  key={c.title}
                  style={{
                    position: "absolute",
                    top: c.y,
                    left: c.rot > 0 ? 38 : 12,
                    opacity: interpolate(frame - c.delay, [0, 5], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    transform: `translateY(${(1 - spr) * 70}px) rotate(${c.rot}deg) scale(${0.86 + 0.14 * spr})`,
                  }}
                >
                  <ChaosTaskCardSvg title={c.title} tag={c.tag} accent={c.accent} width={376} />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            paddingTop: 18,
          }}
        >
          <div
            style={{
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.0,
              color: PALETTE.white,
              letterSpacing: "-0.025em",
              textShadow: `0 7px 0 ${PALETTE.ink}`,
              transform: `scale(${0.82 + 0.18 * robotSpr})`,
            }}
          >
            E SE UM ROBÔ
            <br />
            FIZESSE ISSO?
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 4 }}>
            <div style={{ transform: `scale(${robotSpr})` }}>
              <RobotAssistantMascotSvg
                bobY={Math.sin(postFrame * 0.14) * 8}
                waveDeg={Math.sin(postFrame * 0.24) * 16}
                size={270}
              />
            </div>

            <div
              style={{
                backgroundColor: PALETTE.white,
                color: PALETTE.ink,
                border: `7px solid ${PALETTE.ink}`,
                boxShadow: `10px 10px 0 ${PALETTE.ink}`,
                borderRadius: 26,
                padding: "22px 28px",
                textAlign: "center",
                transform: `scale(${badgeSpr}) rotate(-2deg)`,
                opacity: interpolate(frame - (flashLocal + 10), [0, 4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 38,
                  fontWeight: 900,
                  color: PALETTE.purple,
                }}
              >
                QUASE TUDO
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 36,
                  fontWeight: 900,
                  color: PALETTE.ink,
                }}
              >
                POR VOCÊ!
              </div>
            </div>
          </div>
        </div>
      )}
    </SceneShell>
  );
};
