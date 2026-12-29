import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  PALETTE,
  SAFE,
  SAFE_W,
  SPRING_WHIP,
  STAGE_H,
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
  /** Conteúdo da Zona Superior / Palco (y: 150px .. ~990px) */
  children: React.ReactNode;
  /** AvatarRig posicionado na Zona do Avatar (cintura para cima, fora dos 150px da direita) */
  avatar?: React.ReactNode;
}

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
  avatar,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrameOffset + localFrame;

  const progressPct = interpolate(globalFrame, [0, TOTAL_FRAMES], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Movimento contínuo de fundo (blobs orgânicos + grade pontilhada + parallax)
  const driftX1 = Math.sin(localFrame * 0.032 + globalFrameOffset * 0.01) * 34;
  const driftY1 = Math.cos(localFrame * 0.025 + globalFrameOffset * 0.02) * 28;
  const driftX2 = Math.cos(localFrame * 0.028 + 1.2) * 42;
  const driftY2 = Math.sin(localFrame * 0.034 + 0.7) * 32;
  const ringRot = localFrame * 0.35 + globalFrameOffset * 0.15;
  const dotScrollY = (localFrame * 0.65) % 44;

  const whipSpr = spring({ frame: localFrame, fps, config: SPRING_WHIP });
  let enterTx = 0;
  let enterScale = 1;
  if (entrance === "whipLeft") {
    enterTx = interpolate(whipSpr, [0, 1], [540, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else if (entrance === "whipRight") {
    enterTx = interpolate(whipSpr, [0, 1], [-540, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else if (entrance === "zoomPunch") {
    enterScale = interpolate(whipSpr, [0, 1], [1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  }

  let shakeX = 0;
  let shakeY = 0;
  for (const ev of shakeEvents) {
    const s = microShake(localFrame, ev.frame, ev.intensity ?? 12, ev.duration ?? 12);
    shakeX += s.x;
    shakeY += s.y;
  }

  let flashOpacity = 0;
  for (const ff of flashAtFrames) {
    if (localFrame >= ff && localFrame < ff + 2) {
      flashOpacity = localFrame === ff ? 0.9 : 0.44;
    } else if (localFrame === ff + 2) {
      flashOpacity = 0.14;
    }
  }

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

      {/* Formas geométricas orgânicas em parallax */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <circle cx={170 + driftX1} cy={260 + driftY1} r={240} fill={blobColors[0]} />
        <circle cx={920 + driftX2} cy={680 + driftY2} r={290} fill={blobColors[1]} />
        <circle cx={280 - driftX2 * 0.6} cy={1460 - driftY1 * 0.7} r={260} fill={blobColors[2]} />
        <g transform={`translate(880 280) rotate(${ringRot})`}>
          <circle
            cx={0}
            cy={0}
            r={74}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth={6}
            strokeDasharray="24 18"
          />
        </g>
        <g transform={`translate(110 1040) rotate(${-ringRot * 1.15})`}>
          <rect
            x={-34}
            y={-34}
            width={68}
            height={68}
            rx={16}
            fill="none"
            stroke="rgba(15,23,42,0.09)"
            strokeWidth={6}
          />
        </g>
      </svg>

      {/* Palco Superior (dentro da área segura) */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${enterTx + shakeX}px, ${shakeY}px, 0) scale(${enterScale})`,
          transformOrigin: "center top",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: SAFE.top,
            left: SAFE.left,
            width: SAFE_W,
            height: STAGE_H,
          }}
        >
          {/* Barra superior fina de progresso (SEM contadores de frame) */}
          <div
            style={{
              width: "100%",
              height: 10,
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.14)",
              overflow: "hidden",
              marginBottom: 18,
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

          <div style={{ position: "relative", width: "100%", height: STAGE_H - 28 }}>
            {children}
          </div>
        </div>
      </AbsoluteFill>

      {/* Zona Inferior: AvatarRig (fora dos 150px da direita e acima das legendas) */}
      {avatar}

      {/* Flash frame branco de 2 frames */}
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
