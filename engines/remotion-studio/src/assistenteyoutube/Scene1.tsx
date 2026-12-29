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
import {
  ChaosTaskCardSvg,
  ClockChaosSvg,
  RobotAssistantMascotSvg,
} from "./SvgAssets";

/**
 * Scene1 (0–210f | 7s) — Abertura (Hook)
 * Fundo #FACC15 -> flash frame -> transição coral #FF5E3A
 */
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flashLocal = BEATS.s1FlashLocal;
  const isPostFlash = frame >= flashLocal;

  // Slam "PERDER TEMPO?"
  const slamSpr = spring({ frame, fps, config: SPRING_SLAM });
  const slamScale = interpolate(slamSpr, [0, 1], [1.28, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Relógio acelerando em caos
  const spinDeg = frame * 16 + frame * frame * 0.14;

  // Cartões empilhando rapidamente em caos (pré-flash)
  const cards = [
    { title: "Upload manual...", tag: "Aguardando arquivo", accent: PALETTE.coral, delay: 16, rot: -4, y: 0 },
    { title: "Escrever título e tags", tag: "Repetição todo dia", accent: PALETTE.royal, delay: 34, rot: 3.5, y: 112 },
    { title: "Procurar melhor horário", tag: "12 abas abertas!", accent: PALETTE.purple, delay: 52, rot: -2.5, y: 224 },
  ];

  // Pós-flash: mascote robô amigável #7C3AED + badge branco com spring
  const postFrame = Math.max(0, frame - flashLocal);
  const robotSpr = spring({ frame: postFrame, fps, config: SPRING_POP });
  const badgeSpr = spring({
    frame: Math.max(0, frame - (flashLocal + 14)),
    fps,
    config: SPRING_SLAM,
  });
  const bobY = Math.sin(postFrame * 0.14) * 10;
  const waveDeg = Math.sin(postFrame * 0.24) * 18;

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
      shakeEvents={[{ frame: 2, intensity: 14, duration: 10 }, { frame: flashLocal, intensity: 18, duration: 12 }]}
    >
      {!isPostFlash ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 28,
            paddingTop: 34,
          }}
        >
          {/* Relógio acelerando */}
          <div style={{ transform: `scale(${interpolate(slamSpr, [0, 1], [0.7, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
            <ClockChaosSvg spinDeg={spinDeg} size={230} />
          </div>

          {/* Manchete Slam */}
          <div
            style={{
              textAlign: "center",
              transform: `scale(${slamScale})`,
              transformOrigin: "center",
            }}
          >
            <div
              style={{
                display: "inline-block",
                backgroundColor: PALETTE.ink,
                color: PALETTE.sun,
                fontFamily: FONT_DISPLAY,
                fontSize: 34,
                fontWeight: 800,
                padding: "12px 28px",
                borderRadius: 999,
                marginBottom: 18,
                letterSpacing: "0.03em",
              }}
            >
              CANSADO DE
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 88,
                fontWeight: 900,
                lineHeight: 0.96,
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

          {/* Abas/tarefas empilhando em caos */}
          <div style={{ position: "relative", width: 420, height: 340, marginTop: 10 }}>
            {cards.map((c) => {
              const spr = spring({
                frame: Math.max(0, frame - c.delay),
                fps,
                config: SPRING_POP,
              });
              const ty = interpolate(spr, [0, 1], [110, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const tx = c.rot > 0 ? 22 : -22;
              return (
                <div
                  key={c.title}
                  style={{
                    position: "absolute",
                    top: c.y,
                    left: 30 + tx,
                    opacity: interpolate(frame - c.delay, [0, 5], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    transform: `translateY(${ty}px) rotate(${c.rot}deg) scale(${0.86 + 0.14 * spr})`,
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
            justifyContent: "center",
            gap: 28,
            height: "100%",
            paddingBottom: 24,
          }}
        >
          {/* Título cinético pós-flash */}
          <div
            style={{
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 74,
              fontWeight: 900,
              lineHeight: 1.02,
              color: PALETTE.white,
              letterSpacing: "-0.025em",
              textShadow: `0 7px 0 ${PALETTE.ink}`,
              transform: `scale(${0.8 + 0.2 * robotSpr})`,
            }}
          >
            E SE UM ROBÔ
            <br />
            FIZESSE ISSO?
          </div>

          {/* Mascote robô amigável roxo #7C3AED */}
          <div style={{ transform: `scale(${robotSpr})` }}>
            <RobotAssistantMascotSvg bobY={bobY} waveDeg={waveDeg} size={370} />
          </div>

          {/* Badge branco saltando com spring */}
          <div
            style={{
              backgroundColor: PALETTE.white,
              color: PALETTE.ink,
              border: `7px solid ${PALETTE.ink}`,
              boxShadow: `10px 10px 0 ${PALETTE.ink}`,
              borderRadius: 28,
              padding: "24px 38px",
              textAlign: "center",
              transform: `scale(${badgeSpr}) rotate(-2deg)`,
              opacity: interpolate(frame - (flashLocal + 12), [0, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 40,
                fontWeight: 900,
                letterSpacing: "-0.015em",
                color: PALETTE.purple,
              }}
            >
              QUASE TUDO
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 38,
                fontWeight: 900,
                color: PALETTE.ink,
              }}
            >
              POR VOCÊ!
            </div>
          </div>
        </div>
      )}
    </SceneShell>
  );
};
