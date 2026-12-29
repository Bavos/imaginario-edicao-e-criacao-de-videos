import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  FONT_DISPLAY,
  PALETTE,
  SCENES,
  SPRING_POP,
  SPRING_SLAM,
} from "./constants";
import { SceneShell } from "./SceneShell";
import { BrowserMockupSvg, RobotAssistantMascotSvg } from "./SvgAssets";

/**
 * Scene3 (420–660f | 8s) — A Solução
 * Whip pan para azul-royal #2563EB + ciano #0EA5E9
 * Ícone central de agente conectado por linhas pulsantes a navegador logado + cursor humano
 */
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const browserSpr = spring({ frame: Math.max(0, frame - 26), fps, config: SPRING_POP });
  const pulseOffset = -(frame * 6);

  // Trajetória curva suave do cursor humano clicando nos botões dentro do navegador
  const move1 = interpolate(frame, [52, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const move2 = interpolate(frame, [126, 178], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Curva senoidal para movimento natural (não robótico em linha reta)
  const ease1 = 1 - Math.pow(1 - move1, 3);
  const ease2 = 1 - Math.pow(1 - move2, 3);

  const cx =
    frame < 126
      ? interpolate(ease1, [0, 1], [680, 420])
      : interpolate(ease2, [0, 1], [420, 412]);
  const cy =
    frame < 126
      ? interpolate(ease1, [0, 1], [350, 194]) - Math.sin(move1 * Math.PI) * 38
      : interpolate(ease2, [0, 1], [194, 360]) + Math.sin(move2 * Math.PI) * 24;

  const ripple1 = interpolate(frame, [108, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ripple2 = interpolate(frame, [178, 198], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={`linear-gradient(155deg, ${PALETTE.royal} 0%, ${PALETTE.sky} 100%)`}
      dotColor="rgba(255,255,255,0.22)"
      blobColors={[
        "rgba(255,255,255,0.18)",
        "rgba(16,185,129,0.22)",
        "rgba(124,58,237,0.26)",
      ]}
      accentColor={PALETTE.sun}
      globalFrameOffset={SCENES.scene3.from}
      entrance="whipRight"
      flashAtFrames={[0]}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          paddingTop: 22,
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
              backgroundColor: PALETTE.sun,
              color: PALETTE.ink,
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 900,
              padding: "10px 26px",
              borderRadius: 999,
              border: `4px solid ${PALETTE.ink}`,
              marginBottom: 14,
            }}
          >
            A SOLUÇÃO
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 70,
              fontWeight: 900,
              lineHeight: 1.0,
              color: PALETTE.white,
              letterSpacing: "-0.025em",
              textShadow: `0 6px 0 ${PALETTE.ink}`,
            }}
          >
            NOSSO AGENTE
            <br />
            INTELIGENTE
          </div>
        </div>

        {/* Agente IA conectado ao navegador por linhas pulsantes */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <RobotAssistantMascotSvg
            bobY={Math.sin(frame * 0.14) * 6}
            waveDeg={Math.sin(frame * 0.2) * 10}
            size={210}
          />
          <svg width={560} height={82} viewBox="0 0 560 82" style={{ marginTop: -12, marginBottom: -8 }}>
            <path
              d="M 280 0 L 280 34 L 110 34 L 110 82"
              fill="none"
              stroke={PALETTE.sun}
              strokeWidth={8}
              strokeDasharray="18 14"
              strokeDashoffset={pulseOffset}
              strokeLinecap="round"
            />
            <path
              d="M 280 0 L 280 34 L 450 34 L 450 82"
              fill="none"
              stroke={PALETTE.mint}
              strokeWidth={8}
              strokeDasharray="18 14"
              strokeDashoffset={pulseOffset}
              strokeLinecap="round"
            />
            <circle cx={280} cy={34} r={12} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={5} />
          </svg>
        </div>

        {/* Janela estilizada do navegador com selo LOGADO e cursor humano */}
        <div
          style={{
            transform: `translateY(${(1 - browserSpr) * 60}px) scale(${0.92 + 0.08 * browserSpr})`,
          }}
        >
          <BrowserMockupSvg
            cursorX={cx}
            cursorY={cy}
            ripple1={ripple1}
            ripple2={ripple2}
            btn1Active={frame >= 110}
            btn2Active={frame >= 180}
          />
        </div>

        {/* Pill explicativa abaixo */}
        <div
          style={{
            marginTop: 12,
            backgroundColor: PALETTE.white,
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `7px 7px 0 ${PALETTE.ink}`,
            borderRadius: 999,
            padding: "14px 30px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: FONT_DISPLAY,
            fontSize: 32,
            fontWeight: 900,
            color: PALETTE.ink,
          }}
        >
          <span
            style={{
              width: 20,
              height: 20,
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
