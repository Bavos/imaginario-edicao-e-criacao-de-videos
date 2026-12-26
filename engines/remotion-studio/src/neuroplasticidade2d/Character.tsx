import React from "react";
import { C } from "./tokens";

export type Emotion =
  | "neutro"
  | "feliz"
  | "preocupado"
  | "surpreso"
  | "triste"
  | "confiante";

export interface CharacterProps {
  /** Posição horizontal dos pés (no SVG pai) */
  x?: number;
  /** Posição vertical dos pés (no SVG pai) */
  y?: number;
  /** Escala uniforme */
  scale?: number;
  /** Espelha horizontalmente (1 = olhando direita, -1 = esquerda) */
  facing?: 1 | -1;
  emotion?: Emotion;
  /** "yellow" = personagem principal, "future" = silhueta azul-ciano translúcida */
  variant?: "yellow" | "future";
  /** Fase da caminhada em radianos (null = parado) */
  walkPhase?: number | null;
  /** Ângulo do braço esquerdo em graus (0 = relaxado para baixo) */
  leftArmDeg?: number;
  /** Ângulo do braço direito em graus (0 = relaxado para baixo) */
  rightArmDeg?: number;
  /** Inclinação do tronco em graus */
  leanDeg?: number;
  /** Mostra xícara de café na mão direita */
  holdingCoffee?: boolean;
  /** Pose sentada */
  sitting?: boolean;
  /** Opacidade geral */
  opacity?: number;
  /** ID único para gradiente SVG */
  idSuffix?: string;
}

/**
 * Personagem 2D vetorial articulado.
 * Origem local (0,0) nos pés para facilitar posicionamento em qualquer cena.
 */
export const Character: React.FC<CharacterProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  emotion = "neutro",
  variant = "yellow",
  walkPhase = null,
  leftArmDeg,
  rightArmDeg,
  leanDeg = 0,
  holdingCoffee = false,
  sitting = false,
  opacity = 1,
  idSuffix = "main",
}) => {
  const isFuture = variant === "future";
  const gradId = `char-grad-${idSuffix}-${variant}`;
  const glowId = `char-glow-${idSuffix}-${variant}`;

  const stroke = isFuture ? C.futureStroke : C.outline;
  const strokeW = isFuture ? 5 : 6;
  const faceColor = isFuture ? C.futureCore : C.outline;

  const legSwing = walkPhase !== null ? Math.sin(walkPhase) * 28 : 0;
  const bodyBob = walkPhase !== null ? Math.abs(Math.cos(walkPhase)) * -10 : 0;
  const lArm =
    leftArmDeg !== undefined
      ? leftArmDeg
      : walkPhase !== null
        ? -Math.sin(walkPhase) * 26
        : 10;
  const rArm =
    rightArmDeg !== undefined
      ? rightArmDeg
      : walkPhase !== null
        ? Math.sin(walkPhase) * 26
        : -10;

  // Expressões faciais
  const eyes = () => {
    if (emotion === "feliz" || emotion === "confiante") {
      return (
        <>
          <circle cx={-18} cy={-268} r={7.5} fill={faceColor} />
          <circle cx={18} cy={-268} r={7.5} fill={faceColor} />
          {!isFuture ? (
            <>
              <circle cx={-15.5} cy={-271} r={2.4} fill="#FFF" />
              <circle cx={20.5} cy={-271} r={2.4} fill="#FFF" />
            </>
          ) : null}
        </>
      );
    }
    if (emotion === "surpreso") {
      return (
        <>
          <circle cx={-18} cy={-268} r={10} fill="none" stroke={faceColor} strokeWidth={4.5} />
          <circle cx={18} cy={-268} r={10} fill="none" stroke={faceColor} strokeWidth={4.5} />
          <circle cx={-18} cy={-268} r={3.5} fill={faceColor} />
          <circle cx={18} cy={-268} r={3.5} fill={faceColor} />
        </>
      );
    }
    return (
      <>
        <circle cx={-18} cy={-266} r={6.5} fill={faceColor} />
        <circle cx={18} cy={-266} r={6.5} fill={faceColor} />
      </>
    );
  };

  const brows = () => {
    if (emotion === "preocupado") {
      return (
        <>
          <path d="M-29 -283 L-8 -291" stroke={faceColor} strokeWidth={5} strokeLinecap="round" />
          <path d="M29 -283 L8 -291" stroke={faceColor} strokeWidth={5} strokeLinecap="round" />
        </>
      );
    }
    if (emotion === "triste") {
      return (
        <>
          <path d="M-29 -282 L-9 -289" stroke={faceColor} strokeWidth={4.5} strokeLinecap="round" />
          <path d="M29 -282 L9 -289" stroke={faceColor} strokeWidth={4.5} strokeLinecap="round" />
        </>
      );
    }
    if (emotion === "surpreso") {
      return (
        <>
          <path d="M-28 -293 Q-18 -302 -8 -293" fill="none" stroke={faceColor} strokeWidth={4.5} strokeLinecap="round" />
          <path d="M8 -293 Q18 -302 28 -293" fill="none" stroke={faceColor} strokeWidth={4.5} strokeLinecap="round" />
        </>
      );
    }
    if (emotion === "confiante") {
      return (
        <>
          <path d="M-28 -286 L-8 -282" stroke={faceColor} strokeWidth={5} strokeLinecap="round" />
          <path d="M8 -282 L28 -286" stroke={faceColor} strokeWidth={5} strokeLinecap="round" />
        </>
      );
    }
    if (emotion === "feliz") {
      return (
        <>
          <path d="M-26 -288 Q-18 -294 -10 -288" fill="none" stroke={faceColor} strokeWidth={4} strokeLinecap="round" />
          <path d="M10 -288 Q18 -294 26 -288" fill="none" stroke={faceColor} strokeWidth={4} strokeLinecap="round" />
        </>
      );
    }
    return null;
  };

  const mouth = () => {
    switch (emotion) {
      case "feliz":
        return (
          <path
            d="M-20 -244 Q0 -224 20 -244"
            fill="none"
            stroke={faceColor}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
        );
      case "confiante":
        return (
          <path
            d="M-16 -242 Q2 -228 20 -246"
            fill="none"
            stroke={faceColor}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
        );
      case "preocupado":
        return (
          <path
            d="M-18 -238 Q-9 -247 0 -238 Q9 -247 18 -238"
            fill="none"
            stroke={faceColor}
            strokeWidth={4.8}
            strokeLinecap="round"
          />
        );
      case "triste":
        return (
          <path
            d="M-16 -234 Q0 -248 16 -234"
            fill="none"
            stroke={faceColor}
            strokeWidth={5}
            strokeLinecap="round"
          />
        );
      case "surpreso":
        return (
          <ellipse cx={0} cy={-240} rx={9} ry={12} fill="none" stroke={faceColor} strokeWidth={5} />
        );
      default:
        return (
          <path
            d="M-12 -242 L12 -242"
            stroke={faceColor}
            strokeWidth={5}
            strokeLinecap="round"
          />
        );
    }
  };

  const fillBody = isFuture ? C.futureFill : `url(#${gradId})`;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={C.goldTop} />
          <stop offset="100%" stopColor={C.goldBot} />
        </linearGradient>
        {isFuture ? (
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        ) : null}
      </defs>

      <g
        transform={`translate(0, ${bodyBob}) rotate(${leanDeg}, 0, -140)`}
        filter={isFuture ? `url(#${glowId})` : undefined}
      >
        {/* Pernas */}
        {sitting ? (
          <g>
            <path
              d="M-16 -102 L-16 -46 L38 -46 L38 -6"
              fill="none"
              stroke={stroke}
              strokeWidth={strokeW + 18}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {!isFuture ? (
              <path
                d="M-16 -102 L-16 -46 L38 -46 L38 -6"
                fill="none"
                stroke={C.goldBot}
                strokeWidth={14}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
          </g>
        ) : (
          <>
            {/* Perna esquerda */}
            <g transform={`rotate(${legSwing}, -16, -98)`}>
              <rect
                x={-28}
                y={-98}
                width={24}
                height={94}
                rx={12}
                fill={fillBody}
                stroke={stroke}
                strokeWidth={strokeW}
              />
            </g>
            {/* Perna direita */}
            <g transform={`rotate(${-legSwing}, 16, -98)`}>
              <rect
                x={4}
                y={-98}
                width={24}
                height={94}
                rx={12}
                fill={fillBody}
                stroke={stroke}
                strokeWidth={strokeW}
              />
            </g>
          </>
        )}

        {/* Braço esquerdo (atrás) */}
        <g transform={`rotate(${lArm}, -38, -202)`}>
          <rect
            x={-52}
            y={-204}
            width={24}
            height={92}
            rx={12}
            fill={fillBody}
            stroke={stroke}
            strokeWidth={strokeW}
          />
        </g>

        {/* Tronco arredondado */}
        <rect
          x={-44}
          y={-222}
          width={88}
          height={132}
          rx={40}
          fill={fillBody}
          stroke={stroke}
          strokeWidth={strokeW}
        />
        {!isFuture ? (
          <path
            d="M-24 -202 C-16 -208 16 -208 24 -202"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth={6}
            strokeLinecap="round"
          />
        ) : null}

        {/* Cabeça redonda expressiva */}
        <circle
          cx={0}
          cy={-264}
          r={56}
          fill={fillBody}
          stroke={stroke}
          strokeWidth={strokeW}
        />
        {!isFuture ? (
          <ellipse
            cx={-22}
            cy={-298}
            rx={14}
            ry={7}
            transform="rotate(-24, -22, -298)"
            fill="rgba(255,255,255,0.35)"
          />
        ) : null}

        {/* Rosto */}
        {brows()}
        {eyes()}
        {mouth()}

        {/* Braço direito (na frente) */}
        <g transform={`rotate(${rArm}, 38, -202)`}>
          <rect
            x={26}
            y={-204}
            width={24}
            height={92}
            rx={12}
            fill={fillBody}
            stroke={stroke}
            strokeWidth={strokeW}
          />
          {holdingCoffee ? (
            <g transform="translate(38, -108)">
              <rect
                x={-12}
                y={-18}
                width={26}
                height={30}
                rx={6}
                fill="#F8FAFC"
                stroke={C.outline}
                strokeWidth={4}
              />
              <path
                d="M14 -10 Q24 -10 24 -2 Q24 6 14 6"
                fill="none"
                stroke={C.outline}
                strokeWidth={4}
              />
              <path
                d="M-4 -26 Q-8 -36 -2 -44 M6 -26 Q2 -36 8 -44"
                fill="none"
                stroke="rgba(248,250,252,0.75)"
                strokeWidth={3}
                strokeLinecap="round"
              />
            </g>
          ) : null}
        </g>
      </g>
    </g>
  );
};
