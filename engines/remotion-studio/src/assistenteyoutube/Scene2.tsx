import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BEATS,
  FONT_BODY,
  FONT_DISPLAY,
  PALETTE,
  SCENES,
  SPRING_POP,
  SPRING_SLAM,
  microShake,
} from "./constants";
import { SceneShell } from "./SceneShell";
import { PadlockAlertSvg, PriceTagStackSvg } from "./SvgAssets";

/**
 * Scene2 (210–420f | 7s) — O Problema
 * Fundo #FFFDF7 com alerta coral #FF5E3A
 * 2 cards pulando com micro-shake: preços ($$$) e barra COTA drenando até TRAVOU! (cadeado)
 */
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lockLocal = BEATS.s2LockLocal;
  const isLocked = frame >= lockLocal;

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const card1Spr = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_POP });
  const card2Spr = spring({ frame: Math.max(0, frame - 32), fps, config: SPRING_POP });
  const lockSpr = spring({ frame: Math.max(0, frame - lockLocal), fps, config: SPRING_SLAM });

  // Progresso das etiquetas $$$ subindo
  const priceProg = interpolate(frame, [16, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Barra COTA esvaziando verde -> amarelo -> vermelho até 0% no frame do cadeado
  const quotaPct = interpolate(frame, [38, lockLocal], [100, 4], {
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
      blobColors={[
        "rgba(255,94,58,0.14)",
        "rgba(250,204,21,0.20)",
        "rgba(15,23,42,0.06)",
      ]}
      accentColor={PALETTE.coral}
      globalFrameOffset={SCENES.scene2.from}
      entrance="whipLeft"
      shakeEvents={[{ frame: lockLocal, intensity: 16, duration: 15 }]}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
          paddingTop: 28,
        }}
      >
        {/* Manchete */}
        <div
          style={{
            textAlign: "center",
            transform: `scale(${interpolate(titleSpr, [0, 1], [0.85, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: PALETTE.coral,
              color: PALETTE.white,
              fontFamily: FONT_DISPLAY,
              fontSize: 30,
              fontWeight: 800,
              padding: "10px 26px",
              borderRadius: 999,
              marginBottom: 14,
              border: `4px solid ${PALETTE.ink}`,
            }}
          >
            O PROBLEMA
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.0,
              color: PALETTE.ink,
              letterSpacing: "-0.025em",
            }}
          >
            CARO E COM
            <br />
            <span style={{ color: PALETTE.coral }}>LIMITE</span>
          </div>
        </div>

        {/* Card 1: Etiquetas de preço subindo ($$$) */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.white,
            border: `7px solid ${PALETTE.ink}`,
            boxShadow: `10px 10px 0 ${PALETTE.ink}`,
            borderRadius: 30,
            padding: "26px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateY(${(1 - card1Spr) * 60}px) scale(${0.92 + 0.08 * card1Spr})`,
          }}
        >
          <div style={{ flex: 1, paddingRight: 16 }}>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 38,
                fontWeight: 900,
                color: PALETTE.ink,
                lineHeight: 1.1,
                marginBottom: 10,
              }}
            >
              Ferramentas prontas
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 28,
                fontWeight: 700,
                color: PALETTE.coral,
              }}
            >
              Assinaturas cada vez maiores
            </div>
          </div>
          <PriceTagStackSvg progress={priceProg} />
        </div>

        {/* Card 2: Barra de COTA drenando + Cadeado / TRAVOU! */}
        <div
          style={{
            width: "100%",
            backgroundColor: isLocked ? "#FFF1EE" : PALETTE.white,
            border: `7px solid ${isLocked ? PALETTE.coral : PALETTE.ink}`,
            boxShadow: `10px 10px 0 ${PALETTE.ink}`,
            borderRadius: 30,
            padding: "30px 32px",
            transform: `translate(${cardShake.x}px, ${(1 - card2Spr) * 70 + cardShake.y}px) scale(${0.92 + 0.08 * card2Spr})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 38,
                fontWeight: 900,
                color: PALETTE.ink,
              }}
            >
              COTA DIÁRIA
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 40,
                fontWeight: 900,
                color: isLocked ? PALETTE.coral : PALETTE.ink,
              }}
            >
              {isLocked ? "0%" : `${Math.round(quotaPct)}%`}
            </div>
          </div>

          {/* Barra drenando */}
          <div
            style={{
              width: "100%",
              height: 46,
              borderRadius: 23,
              backgroundColor: "#E2E8F0",
              border: `5px solid ${PALETTE.ink}`,
              overflow: "hidden",
              marginBottom: 26,
            }}
          >
            <div
              style={{
                width: `${isLocked ? 0 : quotaPct}%`,
                height: "100%",
                backgroundColor: quotaColor,
              }}
            />
          </div>

          {/* Cadeado + Stamp TRAVOU! */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              minHeight: 136,
            }}
          >
            <div
              style={{
                transform: `scale(${isLocked ? 0.85 + 0.25 * lockSpr : 0.92})`,
              }}
            >
              <PadlockAlertSvg locked={isLocked} size={126} />
            </div>
            {isLocked ? (
              <div
                style={{
                  backgroundColor: PALETTE.coral,
                  color: PALETTE.white,
                  border: `7px solid ${PALETTE.ink}`,
                  boxShadow: `8px 8px 0 ${PALETTE.ink}`,
                  borderRadius: 22,
                  padding: "16px 32px",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 64,
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  transform: `scale(${lockSpr}) rotate(-4deg)`,
                }}
              >
                TRAVOU!
              </div>
            ) : (
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 34,
                  fontWeight: 800,
                  color: PALETTE.ink,
                }}
              >
                Consumindo limite...
              </div>
            )}
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
