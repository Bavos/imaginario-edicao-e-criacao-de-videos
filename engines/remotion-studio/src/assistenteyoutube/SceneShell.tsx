import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CAPTION_RESERVE_H,
  H,
  PALETTE,
  SAFE,
  SAFE_H,
  SAFE_W,
  SPRING_WHIP,
  TOTAL_FRAMES,
  microShake,
} from "./constants";

export type EntranceMode = "zoomPunch" | "whipLeft" | "whipRight" | "cut";

export interface ShakeEvent {
  frame: number;
  intensity?: number;
  duration?: number;
}

interface SceneShellProps {
  background: string;
  dotColor?: string;
  blobColors?: [string, string, string];
  accentColor: string;
  globalFrameOffset: number;
  entrance?: EntranceMode;
  flashAtFrames?: number[];
  shakeEvents?: ShakeEvent[];
  children: React.ReactNode;
}

/**
 * Container padrão de cena com linguagem Blockbuster Cinético alegre:
 * - Fundo contínuo animado (blobs orgânicos, grade pontilhada leve e parallax determinístico)
 * - Entradas dinâmicas (zoomPunch, whipLeft, whipRight, cut)
 * - Flash frame branco de 2 frames e micro-shake em impactos
 * - Safe zone mobile rígida (L:56 R:150 T:150 B:380), SEM contadores decorativos no topo
 */
export const SceneShell: React.FC<SceneShellProps> = ({
  background,
  dotColor = "rgba(15, 23, 42, 0.10)",
  blobColors = [
    "rgba(255, 255, 255, 0.28)",
    "rgba(14, 165, 233, 0.18)",
    "rgba(250, 204, 21, 0.22)",
  ],
  accentColor,
  globalFrameOffset,
  entrance = "cut",
  flashAtFrames = [],
  shakeEvents = [],
  children,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrameOffset + localFrame;

  const progressPct = interpolate(globalFrame, [0, TOTAL_FRAMES], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Movimento contínuo de fundo (mantém energia viva mesmo nas pausas da voz)
  const driftX1 = Math.sin(localFrame * 0.032 + globalFrameOffset * 0.01) * 34;
  const driftY1 = Math.cos(localFrame * 0.025 + globalFrameOffset * 0.02) * 28;
  const driftX2 = Math.cos(localFrame * 0.028 + 1.2) * 42;
  const driftY2 = Math.sin(localFrame * 0.034 + 0.7) * 32;
  const ringRot = localFrame * 0.35 + globalFrameOffset * 0.15;
  const dotScrollY = (localFrame * 0.65) % 44;

  // Entrada cinética da cena
  const whipSpr = spring({
    frame: localFrame,
    fps,
    config: SPRING_WHIP,
  });

  let enterTx = 0;
  let enterScale = 1;
  if (entrance === "whipLeft") {
    enterTx = interpolate(whipSpr, [0, 1], [540, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "whipRight") {
    enterTx = interpolate(whipSpr, [0, 1], [-540, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "zoomPunch") {
    enterScale = interpolate(whipSpr, [0, 1], [1.14, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // Micro-shake acumulado de impactos
  let shakeX = 0;
  let shakeY = 0;
  for (const ev of shakeEvents) {
    const s = microShake(localFrame, ev.frame, ev.intensity ?? 14, ev.duration ?? 12);
    shakeX += s.x;
    shakeY += s.y;
  }

  // Flash frame branco de 2 frames
  let flashOpacity = 0;
  for (const ff of flashAtFrames) {
    if (localFrame >= ff && localFrame < ff + 2) {
      flashOpacity = localFrame === ff ? 0.92 : 0.45;
    } else if (localFrame === ff + 2) {
      flashOpacity = 0.14;
    }
  }

  // Parallax sutil de câmera (zoom-in respirando ao longo da cena)
  const slowBreath = interpolate(localFrame, [0, 240], [1, 1.018], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      {/* Grade pontilhada leve com parallax contínuo */}
      <div
        style={{
          position: "absolute",
          inset: -44,
          backgroundImage: `radial-gradient(${dotColor} 2.6px, transparent 2.6px)`,
          backgroundSize: "44px 44px",
          transform: `translate3d(0, ${dotScrollY}px, 0)`,
          pointerEvents: "none",
        }}
      />

      {/* Blobs geométricos orgânicos em parallax */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <circle
          cx={170 + driftX1}
          cy={260 + driftY1}
          r={240}
          fill={blobColors[0]}
        />
        <circle
          cx={920 + driftX2}
          cy={680 + driftY2}
          r={290}
          fill={blobColors[1]}
        />
        <circle
          cx={280 - driftX2 * 0.6}
          cy={1480 - driftY1 * 0.7}
          r={260}
          fill={blobColors[2]}
        />
        {/* Anéis geométricos flutuantes determinísticos */}
        <g transform={`translate(880 280) rotate(${ringRot})`}>
          <circle
            cx={0}
            cy={0}
            r={78}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth={6}
            strokeDasharray="24 18"
          />
        </g>
        <g transform={`translate(115 1120) rotate(${-ringRot * 1.15})`}>
          <rect
            x={-36}
            y={-36}
            width={72}
            height={72}
            rx={18}
            fill="none"
            stroke="rgba(15,23,42,0.09)"
            strokeWidth={6}
          />
        </g>
        {/* Pequenas faíscas geométricas */}
        <path
          d={`M ${88 + driftX1 * 0.4} ${520 + driftY2 * 0.3} l 12 -28 l 12 28 l 28 12 l -28 12 l -12 28 l -12 -28 l -28 -12 z`}
          fill="rgba(255,255,255,0.38)"
        />
        <path
          d={`M ${955 - driftX1 * 0.3} ${1240 + driftY1 * 0.4} l 10 -22 l 10 22 l 22 10 l -22 10 l -10 22 l -10 -22 l -22 -10 z`}
          fill="rgba(255,255,255,0.32)"
        />
      </svg>

      {/* Camada principal da cena com whip pan / zoom punch / micro-shake */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${enterTx + shakeX}px, ${shakeY}px, 0) scale(${enterScale * slowBreath})`,
          transformOrigin: "center center",
        }}
      >
        {/* Safe Area mobile rígida: left 56, right 150, top 150, bottom 380 */}
        <div
          style={{
            position: "absolute",
            top: SAFE.top,
            left: SAFE.left,
            width: SAFE_W,
            height: H - SAFE.top - SAFE.bottom,
          }}
        >
          {/* Barra superior fina de progresso (SEM contadores de frame decorativos) */}
          <div
            style={{
              width: "100%",
              height: 10,
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.14)",
              overflow: "hidden",
              marginBottom: 26,
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: "100%",
                backgroundColor: accentColor,
                borderRadius: 999,
              }}
            />
          </div>

          {/* Área de conteúdo visual (reserva espaço inferior para RetentionCaptions) */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: SAFE_H - 36 - CAPTION_RESERVE_H,
            }}
          >
            {children}
          </div>
        </div>
      </AbsoluteFill>

      {/* Flash frame branco curto de impacto */}
      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.white,
            opacity: flashOpacity,
            pointerEvents: "none",
            zIndex: 90,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
