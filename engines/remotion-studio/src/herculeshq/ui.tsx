import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT_COMIC, SAFE, SPRING_POP } from "./tokens";

/** Fundo de quadrinhos clássico com retícula Ben-Day dots + linhas de velocidade cinética. */
export const ComicBackdrop: React.FC<{
  variant: "paper" | "yellow" | "blue" | "inferno";
  showSpeedLines?: boolean;
}> = ({ variant, showSpeedLines = true }) => {
  const frame = useCurrentFrame();
  const rot = (frame * 0.45) % 360;

  const bg =
    variant === "yellow"
      ? C.yellow
      : variant === "blue"
        ? C.blue
        : variant === "inferno"
          ? C.darkBg
          : C.paper;

  const dotColor =
    variant === "yellow"
      ? "rgba(239, 68, 68, 0.22)"
      : variant === "blue"
        ? "rgba(250, 204, 21, 0.20)"
        : variant === "inferno"
          ? "rgba(239, 68, 68, 0.26)"
          : "rgba(37, 99, 235, 0.16)";

  const rayColor =
    variant === "inferno"
      ? "rgba(249, 115, 22, 0.18)"
      : variant === "blue"
        ? "rgba(255, 255, 255, 0.12)"
        : "rgba(10, 10, 10, 0.08)";

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      {/* Ben-Day dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${dotColor} 4.5px, transparent 4.5px)`,
          backgroundSize: "24px 24px",
        }}
      />
      {/* Linhas de velocidade radiais (speed lines) */}
      {showSpeedLines && (
        <svg
          width={1920}
          height={1920}
          viewBox="-960 -960 1920 1920"
          style={{
            position: "absolute",
            left: -420,
            top: 0,
            transform: `rotate(${rot}deg)`,
            pointerEvents: "none",
          }}
        >
          {Array.from({ length: 24 }, (_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const a1 = angle - 0.035;
            const a2 = angle + 0.035;
            const rIn = 340;
            const rOut = 960;
            const d = `M ${Math.cos(a1) * rIn} ${Math.sin(a1) * rIn} L ${Math.cos(a1) * rOut} ${Math.sin(a1) * rOut} L ${Math.cos(a2) * rOut} ${Math.sin(a2) * rOut} L ${Math.cos(a2) * rIn} ${Math.sin(a2) * rIn} Z`;
            return <path key={i} d={d} fill={rayColor} />;
          })}
        </svg>
      )}
      {/* Moldura externa de página de gibi */}
      <div
        style={{
          position: "absolute",
          inset: 18,
          border: `8px solid ${C.ink}`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/** Transição rápida de virada de página de HQ (7 frames). */
export const PageTurn: React.FC<{
  direction?: "left" | "right";
  children: React.ReactNode;
}> = ({ direction = "left", children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - p, 3);
  const dx = direction === "left" ? (1 - eased) * 1080 : -(1 - eased) * 1080;
  const rot = (1 - eased) * (direction === "left" ? 6 : -6);

  return (
    <AbsoluteFill style={{ transform: `translateX(${dx}px) rotate(${rot}deg)` }}>
      {children}
    </AbsoluteFill>
  );
};

/** Onomatopeia HQ desenhada em estrela pontiaguda SVG explodindo com escala e rotação. */
export const OnomatopoeiaBurst: React.FC<{
  text: string;
  bg?: string;
  textColor?: string;
  delay?: number;
  rotate?: number;
  size?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  bg = C.yellow,
  textColor = C.red,
  delay = 0,
  rotate = -10,
  size = 240,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_POP,
  });
  const visible = frame >= delay ? 1 : 0;
  const scale = interpolate(s, [0, 1], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Estrela pontiaguda determinística de 14 pontas
  const points: string[] = [];
  const spikes = 14;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 115 : 74;
    const a = (i * Math.PI) / spikes;
    points.push(`${(125 + Math.cos(a) * r).toFixed(1)},${(100 + Math.sin(a) * (r * 0.78)).toFixed(1)}`);
  }

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: Math.round(size * 0.8),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: visible,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        filter: `drop-shadow(7px 7px 0px ${C.ink})`,
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 250 200"
        style={{ position: "absolute", inset: 0 }}
      >
        <polygon
          points={points.join(" ")}
          fill={bg}
          stroke={C.ink}
          strokeWidth={8}
          strokeLinejoin="miter"
        />
      </svg>
      <span
        style={{
          position: "relative",
          fontFamily: FONT_COMIC,
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: Math.round(size * 0.22),
          color: textColor,
          WebkitTextStroke: `3px ${C.ink}`,
          paintOrder: "stroke fill",
          textShadow: `4px 4px 0px ${C.ink}`,
          letterSpacing: -1,
          textTransform: "uppercase",
        }}
      >
        {text}
      </span>
    </div>
  );
};

/** Balão de fala pontiagudo de quadrinhos. */
export const SpeechBubble: React.FC<{
  children: React.ReactNode;
  bg?: string;
  style?: React.CSSProperties;
}> = ({ children, bg = C.white, style }) => (
  <div
    style={{
      position: "relative",
      backgroundColor: bg,
      border: `6px solid ${C.ink}`,
      borderRadius: 28,
      boxShadow: `10px 10px 0px ${C.ink}`,
      padding: "20px 28px",
      ...style,
    }}
  >
    {children}
    {/* Ponta do balão */}
    <svg
      width={44}
      height={32}
      viewBox="0 0 44 32"
      style={{ position: "absolute", bottom: -28, left: 64 }}
    >
      <polygon points="4,0 38,0 10,30" fill={bg} stroke={C.ink} strokeWidth={6} strokeLinejoin="miter" />
      <line x1="6" y1="0" x2="36" y2="0" stroke={bg} strokeWidth={8} />
    </svg>
  </div>
);

/** Container rigorosamente dentro das Safe Zones 9:16. */
export const SafeStage: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      position: "absolute",
      top: SAFE.top,
      bottom: SAFE.bottom,
      left: SAFE.left,
      right: SAFE.right,
      display: "flex",
      flexDirection: "column",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Ilustração Pop Art SVG de Hércules em pose heróica clássica com raios olímpicos. */
export const HerculesHeroSVG: React.FC<{ glory?: boolean }> = ({ glory = false }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.04 * Math.sin((frame / 10) * Math.PI * 2);

  return (
    <svg
      width={360}
      height={310}
      viewBox="0 0 360 310"
      style={{
        transform: `scale(${pulse})`,
        filter: `drop-shadow(10px 10px 0px ${C.ink})`,
      }}
    >
      {/* Aura solar / raios atrás do herói */}
      <circle
        cx={180}
        cy={165}
        r={125}
        fill={glory ? C.yellow : C.red}
        stroke={C.ink}
        strokeWidth={7}
      />
      <circle
        cx={180}
        cy={165}
        r={96}
        fill={glory ? C.blue : C.yellow}
        stroke={C.ink}
        strokeWidth={5}
      />
      {/* Raios laterais */}
      <polygon points="36,42 74,98 54,104 88,154 38,112 56,105" fill={C.yellow} stroke={C.ink} strokeWidth={5} />
      <polygon points="324,42 286,98 306,104 272,154 322,112 304,105" fill={C.yellow} stroke={C.ink} strokeWidth={5} />

      {/* Capa de pele do Leão de Nemeia esvoaçante */}
      <path
        d="M95,148 L52,260 L130,248 L180,278 L230,248 L308,260 L265,148 Z"
        fill={C.orange}
        stroke={C.ink}
        strokeWidth={7}
        strokeLinejoin="miter"
      />
      {/* Torso heróico estilizado HQ */}
      <path
        d="M122,146 L238,146 L218,256 L142,256 Z"
        fill="#FDBA74"
        stroke={C.ink}
        strokeWidth={7}
      />
      {/* Faixa cruzada e peitoral */}
      <path d="M132,148 L220,236" stroke={C.ink} strokeWidth={14} />
      <path d="M132,148 L220,236" stroke={C.yellow} strokeWidth={6} />
      {/* Braços erguidos em poder */}
      <path
        d="M122,154 L76,120 L92,62 L120,70 L108,110 L134,132 Z"
        fill="#FDBA74"
        stroke={C.ink}
        strokeWidth={6}
      />
      <path
        d="M238,154 L284,120 L268,62 L240,70 L252,110 L226,132 Z"
        fill="#FDBA74"
        stroke={C.ink}
        strokeWidth={6}
      />
      {/* Clava de Hércules na mão direita */}
      <path
        d="M254,68 L286,18 L312,30 L274,78 Z"
        fill="#92400E"
        stroke={C.ink}
        strokeWidth={6}
      />
      {/* Cabeça e coroa/elmo olímpico */}
      <circle cx={180} cy={104} r={34} fill="#FDBA74" stroke={C.ink} strokeWidth={7} />
      {/* Barba e cabelo épico HQ */}
      <path
        d="M148,100 Q180,58 212,100 L212,86 Q180,48 148,86 Z"
        fill={C.ink}
      />
      <path d="M156,118 Q180,144 204,118 L198,132 Q180,148 162,132 Z" fill={C.ink} />
      {/* Olhos determinados */}
      <rect x={165} y={96} width={11} height={6} fill={C.ink} />
      <rect x={184} y={96} width={11} height={6} fill={C.ink} />
      {/* Estrelas de glória na Cena 5 */}
      {glory && (
        <>
          <polygon points="180,14 187,32 206,32 191,42 197,60 180,49 163,60 169,42 154,32 173,32" fill={C.white} stroke={C.ink} strokeWidth={4} />
        </>
      )}
    </svg>
  );
};

/** Emblema vetorial HQ exclusivo para cada um dos 12 trabalhos. */
export const TrabalhoBadgeSVG: React.FC<{ num: number; accent: string }> = ({ num, accent }) => (
  <svg width={84} height={84} viewBox="0 0 84 84" style={{ flexShrink: 0 }}>
    <rect x={4} y={4} width={76} height={76} rx={12} fill={accent} stroke={C.ink} strokeWidth={5} />
    {num === 1 && (
      // Leão de Nemeia (juba e presas)
      <>
        <circle cx={42} cy={42} r={24} fill={C.yellow} stroke={C.ink} strokeWidth={4} />
        <circle cx={34} cy={38} r={4} fill={C.ink} />
        <circle cx={50} cy={38} r={4} fill={C.ink} />
        <polygon points="34,50 42,58 50,50" fill={C.red} stroke={C.ink} strokeWidth={3} />
      </>
    )}
    {num === 2 && (
      // Hidra de Lerna (3 cabeças serpente)
      <>
        <path d="M22,62 Q22,34 26,24 M42,62 L42,20 M62,62 Q62,34 58,24" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={26} cy={24} r={6} fill={C.yellow} stroke={C.ink} strokeWidth={3} />
        <circle cx={42} cy={20} r={6} fill={C.yellow} stroke={C.ink} strokeWidth={3} />
        <circle cx={58} cy={24} r={6} fill={C.yellow} stroke={C.ink} strokeWidth={3} />
      </>
    )}
    {num === 3 && (
      // Cerva de Ouro (galhada dourada)
      <>
        <path d="M32,58 L32,36 L20,22 M32,36 L26,20 M52,58 L52,36 L64,22 M52,36 L58,20" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={42} cy={52} r={12} fill={C.yellow} stroke={C.ink} strokeWidth={4} />
      </>
    )}
    {num === 4 && (
      // Javali de Erimanto (presas)
      <>
        <ellipse cx={42} cy={46} rx={22} ry={16} fill={C.paper} stroke={C.ink} strokeWidth={4} />
        <path d="M22,46 Q14,32 24,26 M62,46 Q70,32 60,26" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={35} cy={44} r={3.5} fill={C.ink} />
        <circle cx={49} cy={44} r={3.5} fill={C.ink} />
      </>
    )}
    {num === 5 && (
      // Estábulos de Áugias (ondas de 2 rios)
      <>
        <path d="M14,32 Q28,18 42,32 T70,32" stroke={C.white} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M14,52 Q28,38 42,52 T70,52" stroke={C.yellow} strokeWidth={7} fill="none" strokeLinecap="round" />
      </>
    )}
    {num === 6 && (
      // Aves de Bronze (asas + flecha)
      <>
        <path d="M14,42 Q28,18 42,38 Q56,18 70,42" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
        <line x1={20} y1={62} x2={64} y2={24} stroke={C.red} strokeWidth={5} />
      </>
    )}
    {num === 7 && (
      // Touro de Creta (chifres)
      <>
        <path d="M18,24 Q20,46 42,46 Q64,46 66,24" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
        <polygon points="30,44 54,44 46,66 38,66" fill={C.yellow} stroke={C.ink} strokeWidth={4} />
      </>
    )}
    {num === 8 && (
      // Éguas de Diomedes (ferradura + fogo)
      <>
        <path d="M24,60 L24,34 A18,18 0 0 1 60,34 L60,60" stroke={C.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={42} cy={42} r={8} fill={C.red} stroke={C.ink} strokeWidth={3} />
      </>
    )}
    {num === 9 && (
      // Cinturão de Hipólita (cinturão dourado + espada)
      <>
        <rect x={14} y={32} width={56} height={20} rx={4} fill={C.yellow} stroke={C.ink} strokeWidth={4} />
        <rect x={34} y={28} width={16} height={28} rx={3} fill={C.red} stroke={C.ink} strokeWidth={4} />
      </>
    )}
    {num === 10 && (
      // Gigante Gerião (3 cabeças/corpos)
      <>
        <circle cx={24} cy={30} r={8} fill={C.yellow} stroke={C.ink} strokeWidth={3.5} />
        <circle cx={42} cy={26} r={9} fill={C.yellow} stroke={C.ink} strokeWidth={3.5} />
        <circle cx={60} cy={30} r={8} fill={C.yellow} stroke={C.ink} strokeWidth={3.5} />
        <rect x={18} y={42} width={48} height={24} rx={4} fill={C.red} stroke={C.ink} strokeWidth={4} />
      </>
    )}
    {num === 11 && (
      // Pomos de Ouro (maçã dourada + globo celeste)
      <>
        <circle cx={42} cy={46} r={20} fill={C.yellow} stroke={C.ink} strokeWidth={4.5} />
        <path d="M42,26 Q48,14 56,18" stroke={C.ink} strokeWidth={4} fill="none" />
      </>
    )}
    {num === 12 && (
      // Cérbero (3 cabeças infernais + corrente)
      <>
        <polygon points="16,48 26,22 36,48" fill={C.red} stroke={C.ink} strokeWidth={3.5} />
        <polygon points="32,52 42,18 52,52" fill={C.yellow} stroke={C.ink} strokeWidth={3.5} />
        <polygon points="48,48 58,22 68,48" fill={C.red} stroke={C.ink} strokeWidth={3.5} />
        <line x1={16} y1={62} x2={68} y2={62} stroke={C.ink} strokeWidth={6} strokeDasharray="8 4" />
      </>
    )}
  </svg>
);
