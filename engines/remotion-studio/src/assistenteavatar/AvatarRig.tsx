import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SAFE, SAFE_W, SPRING_AVATAR, microShake } from "./constants";
import energyData from "../../../../assets/legendas/assistente-youtube-avatar-explainer-45s-energy.json";

const SPEECH_ENERGY: number[] = (energyData as { energy: number[] }).energy;

export type MouthState = "closed" | "mid" | "open";

interface AvatarRigProps {
  /** Caminho relativo em assets/, ex.: assistente-youtube-avatar/03-avatar-apresentando.png */
  sprite: string;
  /** Frame global de início desta cena (para ler o envelope RMS correto de speech-energy.json) */
  globalFrameOffset: number;
  /** Frame local em que a pose entra (dispara spring + squash & stretch) */
  enterFrame?: number;
  /** Altura renderizada do sprite (cintura para cima) */
  height?: number;
  /** Offset horizontal dentro da área segura (x: 56px..930px) */
  offsetX?: number;
  /** Alinhamento horizontal dentro da área segura */
  align?: "left" | "center";
  /** Evento opcional de micro-shake na troca/impacto */
  shakeFrame?: number;
  /** Entrada energética especial (usada na Scene6: scale 0.94 -> 1.03 -> 1.0) */
  energeticEntrance?: boolean;
  /** Espelhamento horizontal opcional */
  flipX?: boolean;
  /** Suporte opcional para futuras camadas de piscar/boca */
  mouthState?: MouthState;
  blink?: boolean;
}

/**
 * AvatarRig determinístico:
 * - Entrada com spring({ damping: 14, stiffness: 180 }) e leve squash & stretch
 * - Respiração contínua suave (Math.sin(frame * 0.08)) + micro-rotação natural
 * - Pulso reativo ao envelope RMS real da fala (speech-energy.json @ 30fps)
 * - Drop-shadow de recorte sutil + fade suave na base (ancorado fora da área de 150px direita)
 */
export const AvatarRig: React.FC<AvatarRigProps> = ({
  sprite,
  globalFrameOffset,
  enterFrame = 0,
  height = 510,
  offsetX = 0,
  align = "center",
  shakeFrame,
  energeticEntrance = false,
  flipX = false,
  mouthState,
  blink,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalFrame = globalFrameOffset + localFrame;
  const energy =
    globalFrame >= 0 && globalFrame < SPEECH_ENERGY.length
      ? SPEECH_ENERGY[globalFrame]
      : 0;

  const animFrame = Math.max(0, localFrame - enterFrame);
  const enterSpr = spring({
    frame: animFrame,
    fps,
    config: SPRING_AVATAR,
  });

  // Squash & stretch curto na entrada/troca de expressão
  const squashEnv = interpolate(animFrame, [0, 7, 15], [1, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const baseScaleX = 1 + 0.06 * squashEnv * Math.cos(animFrame * 0.55);
  const baseScaleY = 1 - 0.05 * squashEnv * Math.cos(animFrame * 0.55);

  // Entrada energética da Scene6: 0.94 -> 1.03 -> 1.0
  const energyScale = energeticEntrance
    ? interpolate(animFrame, [0, 8, 16], [0.94, 1.03, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(enterSpr, [0, 1], [0.88, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  // Respiração suave + micro-rotação natural
  const breathY = Math.sin(globalFrame * 0.08) * 5;
  const breathScale = 1 + Math.sin(globalFrame * 0.08) * 0.012;
  const microRot = Math.sin(globalFrame * 0.045 + 0.6) * 1.1;

  // Pulso reativo à energia da fala (sensação viva de locução)
  const talkLiftY = -energy * 9;
  const talkScale = 1 + energy * 0.022;

  const enterY = interpolate(enterSpr, [0, 1], [42, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shake =
    shakeFrame !== undefined ? microShake(localFrame, shakeFrame, 10, 12) : { x: 0, y: 0 };

  const totalScaleX = (flipX ? -1 : 1) * energyScale * baseScaleX * breathScale * talkScale;
  const totalScaleY = energyScale * baseScaleY * breathScale * talkScale;

  // Atributos de acessibilidade/gancho futuro para lip-sync e blink
  const dataMouth = mouthState ?? (energy > 0.55 ? "open" : energy > 0.2 ? "mid" : "closed");
  const dataBlink = blink ?? (globalFrame % 118 >= 114);

  return (
    <div
      data-mouth={dataMouth}
      data-blink={String(dataBlink)}
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        bottom: 348,
        height: height + 30,
        display: "flex",
        justifyContent: align === "left" ? "flex-start" : "center",
        alignItems: "flex-end",
        paddingLeft: align === "left" ? 20 : 0,
        pointerEvents: "none",
        zIndex: 35,
      }}
    >
      <div
        style={{
          transformOrigin: "bottom center",
          transform: `translate3d(${offsetX + shake.x}px, ${enterY + breathY + talkLiftY + shake.y}px, 0) scale(${totalScaleX}, ${totalScaleY}) rotate(${microRot}deg)`,
          filter: "drop-shadow(0 18px 26px rgba(15, 23, 42, 0.28)) drop-shadow(0 4px 0 rgba(15, 23, 42, 0.12))",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.45) 95%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.45) 95%, transparent 100%)",
        }}
      >
        <Img
          src={staticFile(sprite)}
          style={{
            height,
            width: "auto",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>
    </div>
  );
};
