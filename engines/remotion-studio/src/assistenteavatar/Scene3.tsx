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
import { BrowserMockupSvg } from "./SvgAssets";

/**
 * Scene3 (420–660f | 8s) — A Solução
 * Whip pan para azul-royal #2563EB + ciano #0EA5E9
 * Avatar 03-avatar-apresentando (olhando/apontando para o palco)
 */
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const browserSpr = spring({ frame: Math.max(0, frame - 22), fps, config: SPRING_POP });
  const pulseOffset = -(frame * 6);

  const move1 = interpolate(frame, [52, BEATS.s3Click1Local], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const move2 = interpolate(frame, [126, BEATS.s3Click2Local], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease1 = 1 - Math.pow(1 - move1, 3);
  const ease2 = 1 - Math.pow(1 - move2, 3);

  const cx = frame < 126 ? interpolate(ease1, [0, 1], [680, 420]) : interpolate(ease2, [0, 1], [420, 412]);
  const cy =
    frame < 126
      ? interpolate(ease1, [0, 1], [350, 194]) - Math.sin(move1 * Math.PI) * 38
      : interpolate(ease2, [0, 1], [194, 360]) + Math.sin(move2 * Math.PI) * 24;

  const ripple1 = interpolate(frame, [BEATS.s3Click1Local, BEATS.s3Click1Local + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ripple2 = interpolate(frame, [BEATS.s3Click2Local, BEATS.s3Click2Local + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell
      background={`linear-gradient(155deg, ${PALETTE.royal} 0%, ${PALETTE.sky} 100%)`}
      dotColor="rgba(255,255,255,0.22)"
      blobColors={["rgba(255,255,255,0.18)", "rgba(16,185,129,0.22)", "rgba(124,58,237,0.26)"]}
      accentColor={PALETTE.sun}
      globalFrameOffset={SCENES.scene3.from}
      entrance="whipRight"
      flashAtFrames={[0]}
      avatar={
        <AvatarRig
          sprite={SPRITES.apresentando}
          globalFrameOffset={SCENES.scene3.from}
          height={520}
          align="left"
          offsetX={24}
        />
      }
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, paddingTop: 6 }}>
        <div
          style={{
            textAlign: "center",
            transform: `scale(${interpolate(titleSpr, [0, 1], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: PALETTE.sun,
              color: PALETTE.ink,
              fontFamily: FONT_DISPLAY,
              fontSize: 26,
              fontWeight: 900,
              padding: "7px 22px",
              borderRadius: 999,
              border: `4px solid ${PALETTE.ink}`,
              marginBottom: 8,
            }}
          >
            A SOLUÇÃO
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 0.98,
              color: PALETTE.white,
              letterSpacing: "-0.025em",
              textShadow: `0 6px 0 ${PALETTE.ink}`,
            }}
          >
            NOSSO AGENTE INTELIGENTE
          </div>
        </div>

        {/* Linha pulsante conectando o agente ao navegador */}
        <svg width={520} height={44} viewBox="0 0 520 44">
          <path
            d="M 260 0 L 260 20 L 120 20 L 120 44"
            fill="none"
            stroke={PALETTE.sun}
            strokeWidth={7}
            strokeDasharray="16 12"
            strokeDashoffset={pulseOffset}
            strokeLinecap="round"
          />
          <path
            d="M 260 0 L 260 20 L 400 20 L 400 44"
            fill="none"
            stroke={PALETTE.mint}
            strokeWidth={7}
            strokeDasharray="16 12"
            strokeDashoffset={pulseOffset}
            strokeLinecap="round"
          />
          <circle cx={260} cy={20} r={10} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={4} />
        </svg>

        {/* Browser Mockup escalado para caber confortavelmente no Palco Superior */}
        <div
          style={{
            transform: `translateY(${(1 - browserSpr) * 44}px) scale(${0.82 + 0.08 * browserSpr})`,
            transformOrigin: "center top",
            marginBottom: -40,
          }}
        >
          <BrowserMockupSvg
            cursorX={cx}
            cursorY={cy}
            ripple1={ripple1}
            ripple2={ripple2}
            btn1Active={frame >= BEATS.s3Click1Local + 2}
            btn2Active={frame >= BEATS.s3Click2Local + 2}
          />
        </div>

        <div
          style={{
            backgroundColor: PALETTE.white,
            border: `5px solid ${PALETTE.ink}`,
            boxShadow: `6px 6px 0 ${PALETTE.ink}`,
            borderRadius: 999,
            padding: "10px 26px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: FONT_DISPLAY,
            fontSize: 28,
            fontWeight: 900,
            color: PALETTE.ink,
          }}
        >
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: PALETTE.mint,
              border: `4px solid ${PALETTE.ink}`,
              display: "inline-block",
            }}
          />
          SESSÃO LOGADA • COMO UM HUMANO
        </div>
      </div>
    </SceneShell>
  );
};
