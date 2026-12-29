import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BEATS,
  FONT_BODY,
  FONT_DISPLAY,
  PALETTE,
  SCENES,
  SPRITES,
  SPRING_POP,
  SPRING_SLAM,
  microShake,
} from "./constants";
import { AvatarRig } from "./AvatarRig";
import { SceneShell } from "./SceneShell";
import { PadlockAlertSvg, PriceTagStackSvg } from "./SvgAssets";

/**
 * Scene2 (210–420f | 7s) — O Problema
 * Avatar 02-avatar-travado com micro-shake no impacto (~315f global / 105f local)
 */
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lockLocal = BEATS.s2LockLocal; // 105f local = 315f global
  const isLocked = frame >= lockLocal;

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const card1Spr = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_POP });
  const card2Spr = spring({ frame: Math.max(0, frame - 26), fps, config: SPRING_POP });
  const lockSpr = spring({ frame: Math.max(0, frame - lockLocal), fps, config: SPRING_SLAM });

  const priceProg = interpolate(frame, [12, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const quotaPct = interpolate(frame, [28, lockLocal], [100, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const quotaColor =
    quotaPct > 55 ? PALETTE.mint : quotaPct > 28 ? PALETTE.sun : PALETTE.coral;
  const cardShake = microShake(frame, lockLocal, 12, 16);

  return (
    <SceneShell
      background={PALETTE.cream}
      dotColor="rgba(255,94,58,0.16)"
      blobColors={["rgba(255,94,58,0.14)", "rgba(250,204,21,0.20)", "rgba(15,23,42,0.06)"]}
      accentColor={PALETTE.coral}
      globalFrameOffset={SCENES.scene2.from}
      entrance="whipLeft"
      shakeEvents={[{ frame: lockLocal, intensity: 14, duration: 14 }]}
      avatar={
        <AvatarRig
          sprite={SPRITES.travado}
          globalFrameOffset={SCENES.scene2.from}
          height={510}
          shakeFrame={lockLocal}
        />
      }
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 10 }}>
        <div
          style={{
            textAlign: "center",
            transform: `scale(${interpolate(titleSpr, [0, 1], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: PALETTE.coral,
              color: PALETTE.white,
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 800,
              padding: "8px 24px",
              borderRadius: 999,
              border: `4px solid ${PALETTE.ink}`,
              marginBottom: 8,
            }}
          >
            O PROBLEMA
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 0.98,
              color: PALETTE.ink,
              letterSpacing: "-0.025em",
            }}
          >
            CARO E COM <span style={{ color: PALETTE.coral }}>LIMITE</span>
          </div>
        </div>

        {/* Card 1: Preços subindo $$$ */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.white,
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `8px 8px 0 ${PALETTE.ink}`,
            borderRadius: 26,
            padding: "18px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateY(${(1 - card1Spr) * 48}px) scale(${0.92 + 0.08 * card1Spr})`,
          }}
        >
          <div style={{ flex: 1, paddingRight: 12 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.08 }}>
              Ferramentas prontas
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.coral, marginTop: 6 }}>
              Assinaturas caras
            </div>
          </div>
          <div style={{ transform: "scale(0.84)", transformOrigin: "right center" }}>
            <PriceTagStackSvg progress={priceProg} />
          </div>
        </div>

        {/* Card 2: Cota drenando até TRAVOU! */}
        <div
          style={{
            width: "100%",
            backgroundColor: isLocked ? "#FFF1EE" : PALETTE.white,
            border: `6px solid ${isLocked ? PALETTE.coral : PALETTE.ink}`,
            boxShadow: `8px 8px 0 ${PALETTE.ink}`,
            borderRadius: 26,
            padding: "20px 26px",
            transform: `translate(${cardShake.x}px, ${(1 - card2Spr) * 56 + cardShake.y}px) scale(${0.92 + 0.08 * card2Spr})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: PALETTE.ink }}>
              COTA DIÁRIA
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 900, color: isLocked ? PALETTE.coral : PALETTE.ink }}>
              {isLocked ? "0%" : `${Math.round(quotaPct)}%`}
            </div>
          </div>

          <div
            style={{
              width: "100%",
              height: 38,
              borderRadius: 19,
              backgroundColor: "#E2E8F0",
              border: `5px solid ${PALETTE.ink}`,
              overflow: "hidden",
              marginBottom: 16,
            }}
          >
            <div style={{ width: `${isLocked ? 0 : quotaPct}%`, height: "100%", backgroundColor: quotaColor }} />
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 22, minHeight: 108 }}>
            <PadlockAlertSvg locked={isLocked} size={102} />
            {isLocked ? (
              <div
                style={{
                  backgroundColor: PALETTE.coral,
                  color: PALETTE.white,
                  border: `6px solid ${PALETTE.ink}`,
                  boxShadow: `7px 7px 0 ${PALETTE.ink}`,
                  borderRadius: 20,
                  padding: "12px 28px",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 56,
                  fontWeight: 900,
                  transform: `scale(${lockSpr}) rotate(-3deg)`,
                }}
              >
                TRAVOU!
              </div>
            ) : (
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 800, color: PALETTE.ink }}>
                Consumindo limite...
              </div>
            )}
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
