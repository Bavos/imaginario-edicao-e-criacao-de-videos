import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { PALETTE, SCENES } from "./constants";

export type RigMood =
  | "caminhando"
  | "saltitando"
  | "estendendoMao"
  | "maosDadas"
  | "olhandoHorizonte";

function getMood(frame: number): RigMood {
  if (frame < 90) return "saltitando";
  if (frame < 152) return "estendendoMao";
  if (frame < SCENES.scene10.from) return "maosDadas";
  return "olhandoHorizonte";
}

export const CharactersRig: React.FC = () => {
  const frame = useCurrentFrame();
  const mood = getMood(frame);

  // Senhor entra da esquerda (Scene1) e estabiliza à direita/centro
  const elderX =
    frame < 165
      ? interpolate(frame, [0, 165], [140, 415], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame >= SCENES.scene10.from
      ? interpolate(frame, [SCENES.scene10.from, SCENES.scene10.from + 90], [415, 385], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 415;

  // Sombra do menino surge saltitando (0–90f), para e estende a mão até tocar a do senhor (~150–185f)
  const boyX =
    frame < 90
      ? interpolate(frame, [0, 90], [720, 565], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame >= SCENES.scene10.from
      ? interpolate(frame, [SCENES.scene10.from, SCENES.scene10.from + 90], [565, 535], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 565;

  const isWalking = mood !== "olhandoHorizonte";
  const stepPhase = frame * 0.14;
  const elderLegA = isWalking ? Math.sin(stepPhase) * 14 : 0;
  const elderLegB = isWalking ? -Math.sin(stepPhase) * 14 : 0;
  const elderBob = isWalking ? Math.abs(Math.sin(stepPhase)) * -5 : 0;

  const boyHop =
    mood === "saltitando"
      ? Math.abs(Math.sin(frame * 0.24)) * -34
      : isWalking
      ? Math.abs(Math.sin(stepPhase + 0.5)) * -6
      : 0;
  const boyLegA = isWalking ? Math.sin(stepPhase + 0.8) * 16 : 0;
  const boyLegB = isWalking ? -Math.sin(stepPhase + 0.8) * 16 : 0;

  // Braços que se estendem e dão as mãos
  const handReach =
    frame < 120
      ? 0
      : interpolate(frame, [120, 165], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const elderLeftArmRot = -12 - handReach * 34; // aponta para direita até tocar a mão do menino
  const boyRightArmRot = 18 + handReach * 30;   // aponta para esquerda até tocar a mão do senhor
  const caneSwing = isWalking ? Math.sin(stepPhase) * 6 : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 15,
      }}
    >
      {/* Sombra do menino (projetada sobre o muro/calçada, cabelo curto, camiseta, bermuda e tênis) */}
      <svg
        width="180"
        height="310"
        viewBox="0 0 180 310"
        style={{
          position: "absolute",
          left: boyX - 70,
          bottom: 515 - boyHop,
          opacity: 0.9,
          filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.28))",
        }}
      >
        {/* Perna Esquerda */}
        <g style={{ transformOrigin: "82px 190px", transform: `rotate(${boyLegA}deg)` }}>
          <rect x="70" y="190" width="22" height="68" rx="10" fill={PALETTE.charcoal} />
          <ellipse cx="78" cy="264" rx="18" ry="9" fill={PALETTE.charcoal} />
        </g>
        {/* Perna Direita */}
        <g style={{ transformOrigin: "102px 190px", transform: `rotate(${boyLegB}deg)` }}>
          <rect x="92" y="190" width="22" height="68" rx="10" fill={PALETTE.charcoal} />
          <ellipse cx="100" cy="264" rx="18" ry="9" fill={PALETTE.charcoal} />
        </g>
        {/* Bermuda */}
        <path d="M62 152 L118 152 L122 204 L94 204 L90 186 L86 204 L58 204 Z" fill={PALETTE.charcoal} />
        {/* Tronco / camiseta */}
        <path d="M60 92 C60 80 120 80 120 92 L122 156 L58 156 Z" fill={PALETTE.charcoal} />
        {/* Braço direito (estende para a esquerda até tocar a mão do senhor) */}
        <g style={{ transformOrigin: "64px 102px", transform: `rotate(${boyRightArmRot}deg)` }}>
          <rect x="52" y="102" width="18" height="72" rx="9" fill={PALETTE.charcoal} />
          <circle cx="61" cy="176" r="10" fill={PALETTE.charcoal} />
        </g>
        {/* Braço esquerdo */}
        <g style={{ transformOrigin: "116px 102px", transform: `rotate(${-12 - boyLegA * 0.4}deg)` }}>
          <rect x="108" y="102" width="18" height="68" rx="9" fill={PALETTE.charcoal} />
        </g>
        {/* Cabeça + cabelo curto */}
        <circle cx="90" cy="56" r="28" fill={PALETTE.charcoal} />
        <path d="M64 46 C66 26 112 24 118 46 C106 38 78 38 64 46 Z" fill={PALETTE.charcoal} />
      </svg>

      {/* Senhor (idoso visto de costas/3/4, casaco escuro, boina, cabelo grisalho e bengala) */}
      <svg
        width="240"
        height="470"
        viewBox="0 0 240 470"
        style={{
          position: "absolute",
          left: elderX - 110,
          bottom: 495 - elderBob,
          filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.42))",
        }}
      >
        {/* Perna Esquerda */}
        <g style={{ transformOrigin: "100px 300px", transform: `rotate(${elderLegA}deg)` }}>
          <rect x="84" y="300" width="28" height="122" rx="12" fill="#232327" />
          <ellipse cx="96" cy="426" rx="22" ry="11" fill={PALETTE.charcoal} />
        </g>
        {/* Perna Direita */}
        <g style={{ transformOrigin: "136px 300px", transform: `rotate(${elderLegB}deg)` }}>
          <rect x="120" y="300" width="28" height="122" rx="12" fill="#1E1E22" />
          <ellipse cx="134" cy="426" rx="22" ry="11" fill={PALETTE.charcoal} />
        </g>
        {/* Casaco escuro longo */}
        <path
          d="M66 132 C72 108 164 108 172 132 L182 320 L58 320 Z"
          fill="#26262B"
          stroke="#111114"
          strokeWidth="4"
        />
        {/* Gola do casaco */}
        <path d="M84 114 L118 142 L152 114 L144 102 L92 102 Z" fill="#1A1A1D" />

        {/* Braço com bengala (esquerda visual) */}
        <g style={{ transformOrigin: "72px 140px", transform: `rotate(${10 + caneSwing}deg)` }}>
          <rect x="58" y="138" width="26" height="114" rx="12" fill="#222226" />
          <circle cx="71" cy="256" r="11" fill="#B5A495" />
          {/* Bengala */}
          <path d="M71 258 L54 428" stroke="#5A4636" strokeWidth="10" strokeLinecap="round" />
          <path d="M58 258 Q74 242 84 260" fill="none" stroke="#5A4636" strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* Braço estendido para a direita (encontra a mão do menino) */}
        <g style={{ transformOrigin: "162px 140px", transform: `rotate(${elderLeftArmRot}deg)` }}>
          <rect x="150" y="138" width="26" height="118" rx="12" fill="#26262B" />
          <circle cx="163" cy="260" r="12" fill="#B5A495" />
        </g>

        {/* Cabeça + cabelo grisalho + boina */}
        <circle cx="118" cy="76" r="36" fill="#2B2B30" />
        <path d="M86 68 C86 92 98 104 118 104 C138 104 150 92 150 68" fill="#8C8984" />
        <path d="M74 62 C78 30 156 26 164 60 Z" fill="#1A1A1D" />
        <ellipse cx="122" cy="60" rx="46" ry="11" fill="#141417" />
      </svg>

      {/* Brilho sutil no encontro das mãos (Cenas 1 e 10) */}
      {((frame >= 150 && frame <= 190) || (frame >= SCENES.scene10.from + 20 && frame <= SCENES.outro.from)) && (
        <div
          style={{
            position: "absolute",
            left: (elderX + boyX) / 2 - 22,
            bottom: 660,
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(217,155,67,0.72) 0%, transparent 72%)`,
            opacity: 0.6 + 0.4 * Math.sin(frame * 0.12),
          }}
        />
      )}
    </div>
  );
};
