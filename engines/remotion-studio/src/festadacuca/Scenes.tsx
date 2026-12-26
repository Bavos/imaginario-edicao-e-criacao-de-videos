import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BoitataPaper,
  CauldronPaper,
  CucaPaper,
  CurupiraPaper,
  IaraPaper,
  SaciPaper,
} from "./Characters";
import {
  CaveBackdrop,
  ConfettiField,
  FireflyLayer,
  FireworkRosette,
  PaperStar,
  StarGarland,
} from "./PaperDefs";
import { C, FONT_BODY, FONT_TITLE, H, PAPER_SHADOW, PAPER_SPRING, W } from "./tokens";

const useEnter = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(0, frame - delay), fps, config: PAPER_SPRING });
};

const BadgePaper: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  style?: React.CSSProperties;
}> = ({ text, bg = C.terracota, color = C.creme, style }) => (
  <div
    style={{
      padding: "16px 36px",
      borderRadius: 20,
      backgroundColor: bg,
      color,
      fontFamily: FONT_TITLE,
      fontWeight: 800,
      fontSize: 48,
      letterSpacing: "-0.02em",
      boxShadow: "0 10px 26px rgba(0,0,0,0.22)",
      ...style,
    }}
  >
    {text}
  </div>
);

/** Cena 01 — Gancho: Caverna da Cuca + Título Pop-up */
export const Cena01Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  const titleIn = useEnter(6);
  const dolly = interpolate(frame, [0, 191], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ transform: `scale(${dolly})`, overflow: "hidden" }}>
      <CaveBackdrop warmth={0.35} showMoon />
      <FireflyLayer count={20} opacity={0.9} />

      {/* Folhagem de entrada */}
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: "absolute", inset: 0, filter: PAPER_SHADOW }}
      >
        <ellipse cx={160} cy={920} rx={280} ry={220} fill={C.petroleoDark} />
        <ellipse cx={1760} cy={930} rx={290} ry={210} fill={C.petroleoDark} />
        <ellipse cx={80} cy={830} rx={160} ry={170} fill={C.petroleo} />
        <ellipse cx={1840} cy={840} rx={170} ry={180} fill={C.petroleo} />
      </svg>

      {/* Cuca espiando sorrindo */}
      <div style={{ position: "absolute", left: "50%", bottom: 165, transform: "translateX(-50%)" }}>
        <CucaPaper scale={1.12} wave />
      </div>

      {/* Título Pop-up */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: "50%",
          transform: `translateX(-50%) scale(${interpolate(titleIn, [0, 1], [0.7, 1])})`,
          opacity: titleIn,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "20px 52px",
            borderRadius: 28,
            backgroundColor: C.creme,
            color: C.azul,
            fontFamily: FONT_TITLE,
            fontWeight: 800,
            fontSize: 84,
            letterSpacing: "-0.02em",
            boxShadow: "0 16px 36px rgba(0,0,0,0.28)",
          }}
        >
          A Festa da <span style={{ color: C.terracota }}>Cuca</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Cena 02 — Floresta Encantada com Vagalumes em Paralaxe 2.5D */
export const Cena02Floresta: React.FC = () => {
  const frame = useCurrentFrame();
  const pan = interpolate(frame, [0, 160], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.azulDeep, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${C.azulDeep} 0%, ${C.azul} 60%, #3E6E7E 100%)`,
        }}
      />
      {/* Lua */}
      <div
        style={{
          position: "absolute",
          left: 1420 + pan * 0.2,
          top: 95,
          width: 190,
          height: 190,
          borderRadius: "50%",
          backgroundColor: C.mostarda,
          filter: PAPER_SHADOW,
        }}
      />
      {/* Montanhas distantes */}
      <svg
        width={W + 300}
        height={H}
        viewBox={`0 0 ${W + 300} ${H}`}
        style={{ position: "absolute", left: pan * 0.4, top: 0, filter: PAPER_SHADOW }}
      >
        <path d="M 0 700 Q 400 420 820 620 T 1700 540 T 2220 700 L 2220 1080 L 0 1080 Z" fill={C.petroleoDark} />
      </svg>
      {/* Árvores médias */}
      <svg
        width={W + 400}
        height={H}
        viewBox={`0 0 ${W + 400} ${H}`}
        style={{ position: "absolute", left: pan * 1.0, top: 0, filter: PAPER_SHADOW }}
      >
        {[180, 480, 760, 1140, 1460, 1820, 2100].map((tx, i) => (
          <g key={i} transform={`translate(${tx}, ${460 + (i % 3) * 40})`}>
            <rect x={-24} y={140} width={48} height={360} rx={16} fill="#5C4033" />
            <circle cx={0} cy={120} r={118 + (i % 2) * 18} fill={i % 2 === 0 ? C.petroleo : C.azulLight} />
            <circle cx={-34} cy={88} r={54} fill={C.petroleoLight} opacity={0.35} />
          </g>
        ))}
        <path d="M 0 860 Q 600 810 1200 860 T 2320 840 L 2320 1080 L 0 1080 Z" fill="#216E66" />
      </svg>
      <FireflyLayer count={34} />
      <div style={{ position: "absolute", top: 96, left: 112 }}>
        <BadgePaper text="Noite de Vagalumes" bg={C.mostarda} color={C.azulDeep} />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 03 — Cuca troca sustos por abraço */
export const Cena03CucaAbraco: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = useEnter(4);
  const flip = frame > 140 ? 1 : 0;
  const cardSpring = useEnter(140);

  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.45} />
      <FireflyLayer count={14} opacity={0.6} />

      <div
        style={{
          position: "absolute",
          left: 360,
          bottom: 130,
          transform: `translateY(${interpolate(enter, [0, 1], [220, 0])}px)`,
        }}
      >
        <CucaPaper scale={1.38} wave />
      </div>

      {/* Card Susto → Coração */}
      <div
        style={{
          position: "absolute",
          right: 260,
          top: 230,
          width: 490,
          padding: 44,
          borderRadius: 36,
          backgroundColor: C.creme,
          boxShadow: "0 20px 44px rgba(0,0,0,0.28)",
          textAlign: "center",
          transform: `scale(${flip ? interpolate(cardSpring, [0, 1], [0.85, 1.04]) : 1})`,
        }}
      >
        {!flip ? (
          <>
            <div style={{ fontSize: 120, lineHeight: 1.1 }}>👻</div>
            <div style={{ fontFamily: FONT_TITLE, fontSize: 52, fontWeight: 800, color: C.azul, marginTop: 12 }}>
              Sem sustos hoje!
            </div>
            <div
              style={{
                width: 240,
                height: 10,
                borderRadius: 5,
                backgroundColor: C.terracota,
                margin: "18px auto 0",
              }}
            />
          </>
        ) : (
          <>
            <svg width={150} height={140} viewBox="0 0 120 110" style={{ filter: PAPER_SHADOW }}>
              <path
                d="M 60 98 C 60 98 12 68 12 36 C 12 16 28 6 44 12 C 52 15 60 26 60 26 C 60 26 68 15 76 12 C 92 6 108 16 108 36 C 108 68 60 98 60 98 Z"
                fill={C.terracota}
              />
            </svg>
            <div style={{ fontFamily: FONT_TITLE, fontSize: 52, fontWeight: 800, color: C.terracota, marginTop: 10 }}>
              Abraço &amp; Festa!
            </div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Cena 04 — Estrelas e Guirlandas de Papel */
export const Cena04Estrelas: React.FC = () => {
  const garlandIn = useEnter(0);
  const star1 = useEnter(14);
  const star2 = useEnter(24);
  const star3 = useEnter(34);

  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.5} />
      <StarGarland y={70} swayAmp={8} enterProgress={garlandIn} count={11} />
      <StarGarland y={230} swayAmp={6} enterProgress={star1} count={9} />

      <div style={{ position: "absolute", left: 260, top: 440, transform: `scale(${star1})` }}>
        <PaperStar size={140} color={C.mostarda} rotation={-10} />
      </div>
      <div style={{ position: "absolute", right: 260, top: 420, transform: `scale(${star2})` }}>
        <PaperStar size={156} color={C.terracota} rotation={12} />
      </div>
      <div style={{ position: "absolute", left: "50%", top: 470, transform: `translateX(-50%) scale(${star3})` }}>
        <PaperStar size={120} color={C.creme} rotation={4} />
      </div>

      <div style={{ position: "absolute", left: "50%", bottom: 130, transform: "translateX(-50%)" }}>
        <CucaPaper scale={0.95} wave />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 05 — Caldeirão de Brigadeiro Dourado */
export const Cena05Caldeirao: React.FC = () => {
  const enter = useEnter(5);
  const badgeIn = useEnter(20);
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.62} />
      <StarGarland y={64} swayAmp={4} />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 250,
          transform: `translateX(-50%) scale(${interpolate(enter, [0, 1], [0.75, 1.48])})`,
        }}
      >
        <CauldronPaper scale={1.15} withAroma />
      </div>
      <div
        style={{
          position: "absolute",
          top: 165,
          right: 160,
          transform: `scale(${badgeIn}) rotate(3deg)`,
        }}
      >
        <BadgePaper text="Brigadeiro Dourado" bg={C.terracota} color={C.creme} />
      </div>
      <FireflyLayer count={16} opacity={0.65} />
    </AbsoluteFill>
  );
};

/** Cena 06 — Chegada do Curupira */
export const Cena06Curupira: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = useEnter(4);
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.55} />
      <StarGarland y={64} swayAmp={5} />

      <div
        style={{
          position: "absolute",
          left: interpolate(enter, [0, 1], [-320, 310]),
          bottom: 135,
        }}
      >
        <CurupiraPaper scale={1.36} withBasket />
      </div>

      {/* Notas musicais flutuantes */}
      {["♪", "♫", "♪"].map((n, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 690 + i * 95,
            top: 320 - ((frame * 1.4 + i * 38) % 130),
            fontSize: 64,
            color: i % 2 === 0 ? C.mostarda : C.creme,
            filter: PAPER_SHADOW,
          }}
        >
          {n}
        </div>
      ))}

      <div style={{ position: "absolute", right: 200, bottom: 150, opacity: 0.92 }}>
        <CucaPaper scale={1.08} wave />
      </div>
      <div style={{ position: "absolute", top: 185, left: 120, transform: `scale(${enter})` }}>
        <BadgePaper text="Curupira" bg={C.petroleo} color={C.creme} />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 07 — Chegada da Iara */
export const Cena07Iara: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = useEnter(4);
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.58} />
      <StarGarland y={64} swayAmp={12} />

      {/* Ondas de papel na base */}
      <svg width={W} height={320} viewBox={`0 0 ${W} 320`} style={{ position: "absolute", bottom: 0, filter: PAPER_SHADOW }}>
        <path
          d={`M -40 120 Q 320 ${70 + Math.sin(frame / 14) * 20} 680 120 T 1420 120 T ${W + 40} 110 L ${W + 40} 320 L -40 320 Z`}
          fill={C.petroleo}
        />
        <path
          d={`M -40 185 Q 380 ${145 + Math.cos(frame / 12) * 18} 820 190 T 1620 180 T ${W + 40} 175 L ${W + 40} 320 L -40 320 Z`}
          fill={C.creme}
          opacity={0.92}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          right: interpolate(enter, [0, 1], [-320, 320]),
          bottom: 135,
        }}
      >
        <IaraPaper scale={1.32} />
      </div>

      {/* Arcos sonoros */}
      {[0, 1, 2].map((i) => {
        const s = 0.8 + ((frame * 0.02 + i * 0.33) % 1) * 0.7;
        const op = Math.max(0, 1 - ((frame * 0.02 + i * 0.33) % 1)) * 0.8;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              right: 520,
              top: 260,
              width: 240,
              height: 240,
              borderRadius: "50%",
              border: `8px solid ${C.mostarda}`,
              transform: `scale(${s})`,
              opacity: op,
            }}
          />
        );
      })}

      <div style={{ position: "absolute", top: 185, left: 120, transform: `scale(${enter})` }}>
        <BadgePaper text="Iara" bg={C.mostarda} color={C.azulDeep} />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 08 — Chegada do Boitatá iluminando tudo */
export const Cena08Boitata: React.FC = () => {
  const frame = useCurrentFrame();
  const warmth = interpolate(frame, [0, 180], [0.25, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const xPos = interpolate(frame, [0, 250], [-420, 720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={warmth} />
      <StarGarland y={64} swayAmp={6} />
      <FireflyLayer count={28} />
      <div style={{ position: "absolute", left: xPos, top: 260 }}>
        <BoitataPaper scale={1.5} />
      </div>
      <div style={{ position: "absolute", left: 180, bottom: 135 }}>
        <CurupiraPaper scale={0.86} withBasket={false} />
      </div>
      <div style={{ position: "absolute", left: 820, bottom: 135 }}>
        <CucaPaper scale={0.94} />
      </div>
      <div style={{ position: "absolute", right: 200, bottom: 135 }}>
        <IaraPaper scale={0.86} />
      </div>
      <div style={{ position: "absolute", top: 185, left: 120 }}>
        <BadgePaper text="Boitatá" bg={C.terracota} color={C.creme} />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 09 — Chegada do Saci no Redemoinho */
export const Cena09Saci: React.FC = () => {
  const enter = useEnter(4);
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.68} />
      <StarGarland y={64} swayAmp={10} />
      <ConfettiField count={32} intensity={0.8} />

      <div
        style={{
          position: "absolute",
          left: interpolate(enter, [0, 1], [1500, 760]),
          bottom: 135,
        }}
      >
        <SaciPaper scale={1.36} whirlwind withSack />
      </div>
      <div style={{ position: "absolute", top: 170, left: 140, transform: `scale(${enter}) rotate(-3deg)` }}>
        <BadgePaper text="Chegou o Saci!" bg={C.terracota} color={C.creme} />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 10 — Tropeço e Espirro ATCHIM! */
export const Cena10Espirro: React.FC = () => {
  const frame = useCurrentFrame();
  const sneezeIn = useEnter(48);
  const tilt = interpolate(frame, [0, 60], [0, -4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ transform: `rotate(${tilt}deg) scale(1.06)` }}>
      <CaveBackdrop warmth={0.68} />
      <StarGarland y={64} swayAmp={10} />

      <div style={{ position: "absolute", left: 560, bottom: 135 }}>
        <SaciPaper scale={1.38} sneeze withSack />
      </div>

      {/* Chapéu cônico no chão */}
      <svg
        width={140}
        height={130}
        viewBox="0 0 140 130"
        style={{ position: "absolute", left: 390, bottom: 165, transform: "rotate(-68deg)", filter: PAPER_SHADOW }}
      >
        <polygon points="70,10 120,118 20,118" fill={C.terracota} />
        <polygon points="48,60 92,60 100,82 40,82" fill={C.mostarda} />
        <circle cx={70} cy={10} r={12} fill={C.creme} />
      </svg>

      {/* Nuvem ATCHIM! */}
      <div
        style={{
          position: "absolute",
          right: 260,
          top: 230,
          transform: `scale(${interpolate(sneezeIn, [0, 1], [0.2, 1.08])}) rotate(4deg)`,
          opacity: sneezeIn,
          padding: "36px 56px",
          borderRadius: 999,
          backgroundColor: C.creme,
          boxShadow: "0 18px 40px rgba(0,0,0,0.28)",
          fontFamily: FONT_TITLE,
          fontSize: 92,
          fontWeight: 800,
          color: C.terracota,
        }}
      >
        ATCHIM!
      </div>
    </AbsoluteFill>
  );
};

/** Cena 11 — Chuva de Confetes e Estrelinhas no Brigadeiro */
export const Cena11ChuvaEstrelinhas: React.FC = () => {
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.78} />
      <StarGarland y={64} swayAmp={10} />
      <ConfettiField count={72} intensity={1.25} />
      <div style={{ position: "absolute", left: "50%", bottom: 135, transform: "translateX(-50%)" }}>
        <CauldronPaper scale={1.38} withStars withAroma />
      </div>
      <div style={{ position: "absolute", top: 185, left: "50%", transform: "translateX(-50%)" }}>
        <BadgePaper text="Chuva de Estrelinhas!" bg={C.mostarda} color={C.azulDeep} />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 12 — Pausa cômica + Gargalhada coletiva */
export const Cena12Gargalhada: React.FC = () => {
  const frame = useCurrentFrame();
  const isLaughing = frame > 55;
  const haIn = useEnter(58);
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.8} />
      <StarGarland y={64} swayAmp={8} />
      {isLaughing && <ConfettiField count={28} intensity={0.7} />}

      <div style={{ position: "absolute", left: 260, bottom: 135 }}>
        <CurupiraPaper scale={0.86} withBasket={false} />
      </div>
      <div style={{ position: "absolute", left: 560, bottom: 135 }}>
        <CucaPaper scale={1.12} mood={isLaughing ? "rindo" : "surpresa"} wave={isLaughing} />
      </div>
      <div style={{ position: "absolute", right: 560, bottom: 135 }}>
        <SaciPaper scale={0.96} withSack={false} />
      </div>
      <div style={{ position: "absolute", right: 250, bottom: 135 }}>
        <IaraPaper scale={0.86} />
      </div>

      {isLaughing && (
        <>
          <div style={{ position: "absolute", left: 660, top: 210, transform: `scale(${haIn}) rotate(-6deg)` }}>
            <BadgePaper text="HA HA HA!" bg={C.creme} color={C.terracota} />
          </div>
          <div style={{ position: "absolute", right: 280, top: 280, transform: `scale(${haIn}) rotate(7deg)` }}>
            <BadgePaper text="HAHA!" bg={C.mostarda} color={C.azulDeep} />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/** Cena 13 — Dança em círculo em volta do Brigadeiro Estrelado */
export const Cena13Danca: React.FC = () => {
  const frame = useCurrentFrame();
  const bounce = Math.sin(frame / 7) * 14;
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.85} />
      <StarGarland y={64} swayAmp={10} />
      <ConfettiField count={34} intensity={0.75} />

      <div style={{ position: "absolute", left: 160, bottom: 145 + bounce }}>
        <CurupiraPaper scale={0.84} withBasket={false} />
      </div>
      <div style={{ position: "absolute", left: 420, bottom: 145 - bounce }}>
        <CucaPaper scale={0.96} mood="rindo" wave />
      </div>
      <div style={{ position: "absolute", left: "50%", bottom: 120, transform: "translateX(-50%)" }}>
        <CauldronPaper scale={1.12} withStars withAroma />
      </div>
      <div style={{ position: "absolute", right: 420, bottom: 145 + bounce }}>
        <SaciPaper scale={0.9} withSack={false} />
      </div>
      <div style={{ position: "absolute", right: 160, bottom: 145 - bounce }}>
        <IaraPaper scale={0.84} />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 14 — Contagem Regressiva 5-4-3-2-1 + Feliz Ano Novo! */
export const Cena14Contagem: React.FC = () => {
  const frame = useCurrentFrame();
  // Contagem entre frames 60 e 185 (25 frames por número), depois Feliz Ano Novo!
  const step = Math.floor((frame - 55) / 24);
  const label =
    frame < 55
      ? "00:00"
      : step <= 4
      ? String(5 - step)
      : "Feliz Ano Novo!";
  const isFinal = step > 4;
  const colors = [C.terracota, C.petroleo, C.mostarda, C.azul, C.terracota];
  const activeColor = isFinal ? C.mostarda : colors[Math.max(0, Math.min(4, step))];

  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.92} />
      <StarGarland y={64} swayAmp={10} />
      {isFinal && <ConfettiField count={68} intensity={1.15} />}

      {/* Relógio recortado de fundo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "44%",
          transform: "translate(-50%, -50%)",
          width: 440,
          height: 440,
          borderRadius: "50%",
          backgroundColor: C.creme,
          border: `22px solid ${C.azul}`,
          boxShadow: "0 24px 56px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: isFinal ? 0.25 : 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 14,
            height: 150,
            backgroundColor: C.terracota,
            borderRadius: 7,
            top: 70,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 18,
            height: 110,
            backgroundColor: C.azul,
            borderRadius: 9,
            top: 110,
          }}
        />
        <div style={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: C.mostarda }} />
      </div>

      {/* Número gigante / Faixa final */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "44%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          zIndex: 10,
        }}
      >
        {isFinal ? (
          <div
            style={{
              padding: "36px 84px",
              borderRadius: 36,
              backgroundColor: activeColor,
              color: C.azulDeep,
              fontFamily: FONT_TITLE,
              fontWeight: 800,
              fontSize: 112,
              boxShadow: "0 22px 48px rgba(0,0,0,0.34)",
              whiteSpace: "nowrap",
            }}
          >
            Feliz Ano Novo!
          </div>
        ) : frame >= 55 ? (
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 800,
              fontSize: 240,
              color: activeColor,
              textShadow: "0 14px 30px rgba(0,0,0,0.32)",
            }}
          >
            {label}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/** Cena 15 — Fogos de Papel Colorido sobre a Floresta */
export const Cena15Fogos: React.FC = () => {
  return (
    <AbsoluteFill>
      <CaveBackdrop warmth={0.72} showMoon />
      <FireworkRosette x={420} y={280} startFrame={10} colorA={C.terracota} colorB={C.mostarda} size={260} />
      <FireworkRosette x={960} y={220} startFrame={38} colorA={C.petroleoLight} colorB={C.creme} size={300} />
      <FireworkRosette x={1480} y={290} startFrame={66} colorA={C.mostarda} colorB={C.terracota} size={270} />
      <FireworkRosette x={650} y={340} startFrame={110} colorA={C.creme} colorB={C.terracota} size={250} />
      <FireworkRosette x={1280} y={240} startFrame={148} colorA={C.petroleo} colorB={C.mostardaLight} size={280} />
      <FireworkRosette x={960} y={310} startFrame={195} colorA={C.terracota} colorB={C.creme} size={310} />
      <ConfettiField count={38} intensity={0.65} />

      {/* Boitatá cruzando o alto */}
      <div style={{ position: "absolute", left: 680, top: 380, opacity: 0.9 }}>
        <BoitataPaper scale={0.72} />
      </div>

      {/* Todos os amigos juntos na base */}
      <div style={{ position: "absolute", left: 260, bottom: 130 }}>
        <CurupiraPaper scale={0.84} withBasket={false} />
      </div>
      <div style={{ position: "absolute", left: 560, bottom: 130 }}>
        <CucaPaper scale={0.96} mood="rindo" wave />
      </div>
      <div style={{ position: "absolute", right: 560, bottom: 130 }}>
        <SaciPaper scale={0.9} withSack={false} />
      </div>
      <div style={{ position: "absolute", right: 260, bottom: 130 }}>
        <IaraPaper scale={0.84} />
      </div>
    </AbsoluteFill>
  );
};

/** Cena 16 — CTA em Livro Pop-up Aberto */
export const Cena16Cta: React.FC = () => {
  const cardIn = useEnter(10);
  return (
    <AbsoluteFill style={{ backgroundColor: C.cremeDark, overflow: "hidden" }}>
      <ConfettiField count={26} intensity={0.45} />

      {/* Livro pop-up aberto */}
      <div
        style={{
          position: "absolute",
          inset: "74px 96px 140px 96px",
          borderRadius: 36,
          backgroundColor: C.creme,
          boxShadow: "0 24px 56px rgba(0,0,0,0.22)",
          display: "flex",
          overflow: "hidden",
        }}
      >
        {/* Vinco central do livro */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: 8,
            background: "linear-gradient(90deg, rgba(0,0,0,0.12), transparent)",
          }}
        />

        {/* Página esquerda: amigos acenando */}
        <div style={{ width: "52%", position: "relative", backgroundColor: C.azul }}>
          <FireflyLayer count={12} opacity={0.5} />
          <div style={{ position: "absolute", left: 30, bottom: 30 }}>
            <CurupiraPaper scale={0.72} withBasket={false} />
          </div>
          <div style={{ position: "absolute", left: 210, bottom: 20 }}>
            <CucaPaper scale={0.88} mood="rindo" wave />
          </div>
          <div style={{ position: "absolute", right: 25, bottom: 30 }}>
            <SaciPaper scale={0.78} withSack={false} />
          </div>
        </div>

        {/* Página direita: CTA */}
        <div
          style={{
            width: "48%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 60,
            textAlign: "center",
            gap: 28,
            transform: `scale(${interpolate(cardIn, [0, 1], [0.88, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 800,
              fontSize: 78,
              lineHeight: 1.02,
              color: C.azul,
            }}
          >
            Feliz Ano Novo!
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 32,
              fontWeight: 600,
              color: C.texto,
              maxWidth: 580,
              lineHeight: 1.35,
            }}
          >
            Qual personagem do folclore você convidaria para a próxima festa?
          </div>
          <div style={{ display: "flex", gap: 24, marginTop: 12 }}>
            <div
              style={{
                padding: "20px 44px",
                borderRadius: 999,
                backgroundColor: C.terracota,
                color: C.creme,
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: 34,
                boxShadow: "0 12px 24px rgba(231,111,81,0.35)",
              }}
            >
              Inscreva-se
            </div>
            <div
              style={{
                padding: "20px 40px",
                borderRadius: 999,
                backgroundColor: C.petroleo,
                color: C.creme,
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: 34,
                boxShadow: "0 12px 24px rgba(42,157,143,0.35)",
              }}
            >
              Comente aqui!
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
