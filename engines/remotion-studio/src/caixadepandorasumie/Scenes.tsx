import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  HankoTitleStamp,
  InkDriftMotes,
  RicePaperBackdrop,
  SUMIE_EASE,
  SumieFilterDefs,
  SumieMotionWrapper,
} from "./SumieDefs";
import { C, FONT_TITLE, H, SAFE, W } from "./tokens";

/* ============================================================================
 * CENA 01 — GANCHO: Ensō em Nanquim pintado ao vivo + Caixa Rachada em Vermelhão
 * ========================================================================== */
export const Cena01Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const cy = 850;
  const ensoProgress = interpolate(frame, [2, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SUMIE_EASE,
  });
  const boxReveal = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 14, stiffness: 120 } });
  const crackPulse = 0.72 + Math.sin(frame * 0.2) * 0.28;
  const ensoLen = 2050;

  return (
    <SumieMotionWrapper brushReveal={false} scaleFrom={1.0} scaleTo={1.06}>
      <RicePaperBackdrop seedPrefix="s01" washIntensity={0.22} />
      <InkDriftMotes count={22} color={C.aguadaEscura} seedPrefix="s01" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <SumieFilterDefs idPrefix="s01" />

        {/* Aguada circular atrás da caixa */}
        <circle cx={cx} cy={cy} r={320} fill={C.aguadaMedia} fillOpacity={0.14} filter="url(#s01-wash)" />

        {/* Círculo Ensō pincelado ao vivo */}
        <g transform={`translate(${cx}, ${cy})`} filter="url(#s01-brush)">
          <path
            d="M -40 -315 A 315 315 0 1 1 -150 -278"
            fill="none"
            stroke={C.tinta}
            strokeWidth={34}
            strokeLinecap="round"
            strokeDasharray={ensoLen}
            strokeDashoffset={ensoLen * (1 - ensoProgress)}
          />
          <path
            d="M -25 -302 A 302 302 0 1 1 -165 -260"
            fill="none"
            stroke={C.aguadaEscura}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={ensoLen}
            strokeDashoffset={ensoLen * (1 - ensoProgress)}
            opacity={0.55}
          />
        </g>

        {/* Caixa de Pandora em pincelada Sumi-e */}
        <g
          transform={`translate(${cx}, ${cy + 25}) scale(${interpolate(boxReveal, [0, 1], [0.72, 1])})`}
          filter="url(#s01-brush)"
        >
          {/* Sombra de aguada na base */}
          <ellipse cx={0} cy={145} rx={165} ry={28} fill={C.aguadaEscura} fillOpacity={0.28} filter="url(#s01-wash)" />
          {/* Corpo da caixa em nanquim */}
          <path
            d="M -148 -46 L 148 -46 L 122 132 L -122 132 Z"
            fill={C.papelWarm}
            stroke={C.tinta}
            strokeWidth={16}
            strokeLinejoin="round"
          />
          {/* Pinceladas internas sombreadas */}
          <path d="M -142 -42 L -10 -42 L -30 128 L -118 128 Z" fill={C.tinta} fillOpacity={0.12} />
          <path d="M 10 -42 L 142 -42 L 118 128 L 0 128 Z" fill={C.tinta} fillOpacity={0.86} />
          {/* Tampa entreaberta com leve tremor orgânico */}
          <g transform={`rotate(${-7 - Math.sin(frame * 0.14) * 3}, -148, -46)`}>
            <path
              d="M -166 -46 L 166 -46 L 136 -116 L -136 -116 Z"
              fill={C.tinta}
              stroke={C.tinta}
              strokeWidth={12}
              strokeLinejoin="round"
            />
          </g>
          {/* Fenda vermelhão Hanko pulsando */}
          <path
            d="M -138 -50 Q 0 -72 138 -50 L 210 -245 L -210 -245 Z"
            fill={C.hanko}
            fillOpacity={0.22 * crackPulse}
            filter="url(#s01-wash)"
          />
          <path
            d="M -135 -48 L 135 -48"
            stroke={C.hanko}
            strokeWidth={14}
            strokeLinecap="round"
            opacity={crackPulse}
          />
          {/* Fechadura circular */}
          <circle cx={0} cy={22} r={24} fill={C.hanko} stroke={C.tinta} strokeWidth={7} />
        </g>
      </svg>

      <HankoTitleStamp text="A CAIXA DE PANDORA" subtext="MITOLOGIA GREGA" hankoGlyph="P" top={SAFE.top + 14} delay={6} fontSize={42} />
    </SumieMotionWrapper>
  );
};

/* ============================================================================
 * CENA 02 — OLIMPO E ZEUS: Montanhas em Aguada + Relâmpago Caligráfico
 * ========================================================================== */
export const Cena02Olimpo: React.FC = () => {
  const frame = useCurrentFrame();
  const cx = SAFE.centerX;

  const bgShift = interpolate(frame, [0, 190], [16, -24], { extrapolateRight: "clamp" });
  const fgShift = interpolate(frame, [0, 190], [34, -32], { extrapolateRight: "clamp" });
  const boltSlash = interpolate(frame, [8, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SUMIE_EASE,
  });

  return (
    <SumieMotionWrapper brushReveal scaleFrom={1.01} scaleTo={1.06}>
      <RicePaperBackdrop seedPrefix="s02" washIntensity={0.26} />
      <InkDriftMotes count={18} color={C.aguadaMedia} seedPrefix="s02" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <SumieFilterDefs idPrefix="s02" />

        {/* Montanhas do Olimpo em 3 camadas de aguada Sumi-e */}
        <g transform={`translate(${bgShift}, 0)`} filter="url(#s02-wash)">
          <path d="M -80 1280 Q 180 680 420 960 Q 680 620 1160 1280 Z" fill={C.aguadaMedia} fillOpacity={0.28} />
          <path d="M -60 1320 Q 290 790 560 1010 Q 820 740 1160 1320 Z" fill={C.aguadaEscura} fillOpacity={0.36} />
        </g>

        {/* Colunas minimalistas do templo + Relâmpago + Pandora */}
        <g transform={`translate(${fgShift * 0.4}, 0)`} filter="url(#s02-brush)">
          {/* Traços verticais de colunas gregas em pincel seco */}
          {[165, 315, 710, 860].map((x, i) => (
            <path
              key={i}
              d={`M ${x} 490 L ${x + (i % 2 === 0 ? -4 : 4)} 1190`}
              stroke={C.tinta}
              strokeWidth={22}
              strokeOpacity={0.22}
              strokeLinecap="round"
            />
          ))}

          {/* Golpe caligráfico do Relâmpago de Zeus */}
          <g style={{ clipPath: `inset(0 0 ${(1 - boltSlash) * 100}% 0)` }}>
            <path
              d={`M ${cx - 110} 480 L ${cx - 185} 670 L ${cx - 115} 660 L ${cx - 175} 875 L ${cx - 35} 625 L ${cx - 108} 632 Z`}
              fill={C.hanko}
              stroke={C.tinta}
              strokeWidth={10}
              strokeLinejoin="round"
            />
          </g>

          {/* Silhueta poética de Pandora em pincelada fluida */}
          <g transform={`translate(${cx + 145}, 880)`}>
            <circle cx={0} cy={-160} r={48} fill={C.tinta} />
            <path d="M -42 -188 Q 0 -226 42 -188" fill="none" stroke={C.hanko} strokeWidth={10} strokeLinecap="round" />
            <path
              d="M -65 -102 Q 0 -116 65 -102 L 118 245 Q 0 270 -112 245 Z"
              fill={C.tinta}
              fillOpacity={0.92}
            />
            <path d="M -25 -95 Q 15 65 40 240" fill="none" stroke={C.papel} strokeWidth={8} strokeOpacity={0.45} />
          </g>

          {/* Presente proibido flutuando no centro */}
          <g transform={`translate(${cx - 10}, ${930 + Math.sin(frame * 0.1) * 12})`}>
            <circle r={96} fill={C.hanko} fillOpacity={0.14} filter="url(#s02-wash)" />
            <path d="M -68 -42 L 68 -42 L 54 62 L -54 62 Z" fill={C.papelWarm} stroke={C.tinta} strokeWidth={12} />
            <path d="M -80 -42 L 80 -42 L 64 -78 L -64 -78 Z" fill={C.tinta} />
            <circle cx={0} cy={12} r={14} fill={C.hanko} />
          </g>
        </g>
      </svg>

      <HankoTitleStamp text="OLIMPO" subtext="O PRESENTE DE ZEUS" hankoGlyph="O" top={SAFE.top + 14} delay={6} fontSize={48} />
    </SumieMotionWrapper>
  );
};

/* ============================================================================
 * CENA 03 — VASO SELADO: Ânfora em Nanquim + Golpes de Pincel em X + Selo
 * ========================================================================== */
export const Cena03VasoSelado: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const cy = 870;
  const slash1 = interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SUMIE_EASE });
  const slash2 = interpolate(frame, [20, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SUMIE_EASE });
  const sealPop = spring({ frame: Math.max(0, frame - 28), fps, config: { damping: 11, stiffness: 200 } });

  return (
    <SumieMotionWrapper brushReveal scaleFrom={0.99} scaleTo={1.07}>
      <RicePaperBackdrop seedPrefix="s03" washIntensity={0.22} />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <SumieFilterDefs idPrefix="s03" />

        <g transform={`translate(${cx}, ${cy})`} filter="url(#s03-brush)">
          {/* Aguada circular */}
          <circle r={290} fill={C.aguadaMedia} fillOpacity={0.14} filter="url(#s03-wash)" />

          {/* Alças da ânfora em pincelada */}
          <path d="M -130 -145 Q -230 -85 -155 40" fill="none" stroke={C.tinta} strokeWidth={20} strokeLinecap="round" />
          <path d="M 130 -145 Q 230 -85 155 40" fill="none" stroke={C.tinta} strokeWidth={20} strokeLinecap="round" />

          {/* Grande Ânfora Grega em Sumi-e */}
          <path
            d="M -92 -235 L 92 -235 L 118 -175 Q 195 -45 126 205 L 146 255 L -146 255 L -126 205 Q -195 -45 -118 -175 Z"
            fill={C.papelWarm}
            stroke={C.tinta}
            strokeWidth={18}
            strokeLinejoin="round"
          />
          {/* Sombra interna em aguada */}
          <path
            d="M 10 -225 L 86 -225 L 110 -170 Q 175 -45 115 200 L -15 200 Z"
            fill={C.tinta}
            fillOpacity={0.18}
          />

          {/* Dois golpes rápidos de pincel selando a ânfora */}
          <line
            x1={-240}
            y1={-150}
            x2={interpolate(slash1, [0, 1], [-240, 240])}
            y2={interpolate(slash1, [0, 1], [-150, 160])}
            stroke={C.tinta}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <line
            x1={240}
            y1={-150}
            x2={interpolate(slash2, [0, 1], [240, -240])}
            y2={interpolate(slash2, [0, 1], [-150, 160])}
            stroke={C.tinta}
            strokeWidth={28}
            strokeLinecap="round"
          />

          {/* Selo Hanko Vermelhão no centro */}
          <g transform={`scale(${interpolate(sealPop, [0, 1], [1.7, 1])})`} opacity={sealPop}>
            <rect x={-76} y={-76} width={152} height={152} rx={12} fill={C.hanko} stroke={C.hankoEscuro} strokeWidth={8} />
            <path d="M -36 -36 L 36 36 M 36 -36 L -36 36" stroke={C.papel} strokeWidth={16} strokeLinecap="round" />
          </g>
        </g>
      </svg>

      <HankoTitleStamp text="JAMAIS ABRA" subtext="ORDEM DIVINA" hankoGlyph="X" top={SAFE.top + 14} delay={6} fontSize={46} />
    </SumieMotionWrapper>
  );
};

/* ============================================================================
 * CENA 04 — A CURIOSIDADE: Perfil em Nanquim + Chama Vermelhão Solitária
 * ========================================================================== */
export const Cena04Curiosidade: React.FC = () => {
  const frame = useCurrentFrame();
  const cx = SAFE.centerX;
  const cy = 835;
  const flameScale = 1 + Math.sin(frame * 0.22) * 0.1;
  const flameTilt = Math.sin(frame * 0.16) * 6;

  return (
    <SumieMotionWrapper brushReveal scaleFrom={1.0} scaleTo={1.06}>
      <RicePaperBackdrop seedPrefix="s04" washIntensity={0.25} />
      <InkDriftMotes count={24} color={C.hanko} seedPrefix="s04" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <SumieFilterDefs idPrefix="s04" />

        <g transform={`translate(${cx}, ${cy})`} filter="url(#s04-brush)">
          {/* Cabelos e manto de Pandora em grandes pinceladas fluídas */}
          <path
            d="M -230 165 Q -250 -195 10 -245 Q 195 -210 185 55 Q 160 190 95 235 L -165 235 Z"
            fill={C.tinta}
            fillOpacity={0.9}
          />
          {/* Rosto em papel arroz negativo */}
          <path
            d="M -85 -135 Q 45 -155 110 -50 L 138 6 L 98 28 L 108 88 Q 52 158 -68 135 Q -122 15 -85 -135 Z"
            fill={C.papel}
            stroke={C.tinta}
            strokeWidth={12}
          />
          {/* Olho caligráfico */}
          <path d="M 15 -28 Q 45 -44 74 -24 Q 45 -10 15 -28 Z" fill={C.tinta} />
          <circle cx={52} cy={-26} r={6} fill={C.hanko} />

          {/* Chama Vermelhão da Curiosidade pulsando no primeiro plano */}
          <g transform={`translate(0, 185) rotate(${flameTilt}) scale(${flameScale})`}>
            <circle cx={0} cy={-40} r={145} fill={C.hanko} fillOpacity={0.18} filter="url(#s04-wash)" />
            <path
              d="M 0 -185 C 82 -95 98 15 0 92 C -98 15 -82 -95 0 -185 Z"
              fill={C.hanko}
              stroke={C.tinta}
              strokeWidth={10}
            />
            <path
              d="M 0 -110 C 40 -52 48 12 0 60 C -48 12 -40 -52 0 -110 Z"
              fill={C.papel}
              fillOpacity={0.85}
            />
          </g>
        </g>
      </svg>

      <HankoTitleStamp text="A CURIOSIDADE" subtext="CHAMA IMPOSSÍVEL DE CALAR" hankoGlyph="C" top={SAFE.top + 14} delay={6} fontSize={42} />
    </SumieMotionWrapper>
  );
};

/* ============================================================================
 * CENA 05 — A FECHADURA DOURADA: ECU 4° Dutch Angle + Mão em Pincelada
 * ========================================================================== */
export const Cena05Fechadura: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cx = SAFE.centerX;
  const cy = 855;
  const handReach = interpolate(frame, [0, Math.max(1, durationInFrames - 18)], [295, 48], {
    extrapolateRight: "clamp",
    easing: SUMIE_EASE,
  });
  const fissureGrow = interpolate(frame, [durationInFrames - 36, durationInFrames - 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SumieMotionWrapper brushReveal scaleFrom={1.05} scaleTo={1.15} rotateDeg={4}>
      <RicePaperBackdrop seedPrefix="s05" washIntensity={0.34} darkMood />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <SumieFilterDefs idPrefix="s05" />

        {/* Fissuras de tinta irradiando da fechadura */}
        <g transform={`translate(${cx}, ${cy})`} filter="url(#s05-brush)" opacity={fissureGrow}>
          {[-60, -20, 25, 65, 145, 215].map((deg, i) => (
            <line
              key={i}
              x1={0}
              y1={0}
              x2={0}
              y2={-390 * fissureGrow}
              stroke={i % 2 === 0 ? C.hanko : C.tinta}
              strokeWidth={10}
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>

        {/* Fechadura Monumental em Nanquim e Vermelhão */}
        <g transform={`translate(${cx}, ${cy})`} filter="url(#s05-brush)">
          <rect x={-255} y={-138} width={510} height={276} rx={10} fill={C.papel} stroke={C.tinta} strokeWidth={18} />
          <path
            d="M 0 -132 L 108 -72 L 94 94 L 0 152 L -94 94 L -108 -72 Z"
            fill={C.hanko}
            stroke={C.tinta}
            strokeWidth={14}
          />
          <circle cx={0} cy={-16} r={34} fill={C.tinta} />
          <polygon points="-16,-8 16,-8 28,82 -28,82" fill={C.tinta} />
        </g>

        {/* Mão caligráfica avançando */}
        <g transform={`translate(${cx + handReach}, ${cy + 140 + handReach * 0.34}) rotate(-28)`} filter="url(#s05-brush)">
          <path
            d="M -60 -120 Q -40 -175 -10 -120 L -5 -30 L 30 -145 Q 60 -160 65 -115 L 40 -10 L 85 -95 Q 110 -105 112 -65 L 65 45 L 140 160 L -90 220 L -110 45 Z"
            fill={C.papel}
            stroke={C.tinta}
            strokeWidth={14}
            strokeLinejoin="round"
          />
        </g>
      </svg>

      <HankoTitleStamp text="A FECHADURA" subtext="O INSTANTE DECISIVO" hankoGlyph="V" top={SAFE.top + 14} delay={5} fontSize={44} />
    </SumieMotionWrapper>
  );
};

/* ============================================================================
 * CENA 06 — CLÍMAX: Explosão de Respingos Nanquim + 4 Carimbos Hanko
 * ========================================================================== */
export const Cena06Abertura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const lidBurst = spring({ frame, fps, config: { damping: 9, stiffness: 190 } });
  const inkFlash = interpolate(frame, [0, 3, 14], [0.85, 0.55, 0], { extrapolateRight: "clamp" });

  const evils = [
    { label: "DOR", startFrame: 42, x: SAFE.left + 20, y: 495 },
    { label: "ÓDIO", startFrame: 66, x: SAFE.left + SAFE.width / 2 + 12, y: 495 },
    { label: "DOENÇA", startFrame: 92, x: SAFE.left + 20, y: 640 },
    { label: "MEDO", startFrame: 122, x: SAFE.left + SAFE.width / 2 + 12, y: 640 },
  ];

  return (
    <SumieMotionWrapper brushReveal={false} scaleFrom={1.1} scaleTo={1.0} shakeIntensity={22} shakeFrames={16}>
      <RicePaperBackdrop seedPrefix="s06" washIntensity={0.42} darkMood />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <SumieFilterDefs idPrefix="s06" />

        {/* Respingos de nanquim e nuvens de fumaça subindo da caixa */}
        <g filter="url(#s06-brush)">
          {Array.from({ length: 22 }).map((_, i) => {
            const prog = interpolate(frame, [i * 2, 185], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const angle = (random(`s06-a-${i}`) - 0.5) * 1.65;
            const dist = prog * (400 + random(`s06-d-${i}`) * 620);
            const x = cx + Math.sin(angle) * dist;
            const y = 1120 - Math.cos(angle * 0.6) * dist;
            const r = 14 + random(`s06-r-${i}`) * 34;
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx={r * 1.3}
                ry={r * 0.8}
                fill={i % 4 === 0 ? C.hanko : C.tinta}
                fillOpacity={0.85}
                transform={`rotate(${i * 37 + frame * 2}, ${x}, ${y})`}
              />
            );
          })}

          {/* Caixa aberta explodindo */}
          <g transform={`translate(${cx}, 1095)`}>
            <path d="M -165 -42 L 165 -42 L 132 132 L -132 132 Z" fill={C.tinta} stroke={C.tinta} strokeWidth={14} />
            <g transform={`translate(-155, -45) rotate(${interpolate(lidBurst, [0, 1], [0, -118])})`}>
              <path d="M 0 0 L 320 0 L 290 -65 L 25 -65 Z" fill={C.tinta} />
            </g>
            {/* Coluna de fumaça em aguada */}
            <path
              d="M -140 -42 Q -250 -240 -310 -460 L 310 -460 Q 250 -240 140 -42 Z"
              fill={C.tinta}
              fillOpacity={0.28}
              filter="url(#s06-wash)"
            />
          </g>
        </g>
      </svg>

      {/* 4 Carimbos Hanko Vermelhão sincronizados */}
      {evils.map((ev, idx) => {
        const p = spring({
          frame: Math.max(0, frame - ev.startFrame),
          fps,
          config: { damping: 11, stiffness: 200 },
        });
        const cardW = SAFE.width / 2 - 32;
        return (
          <div
            key={ev.label}
            style={{
              position: "absolute",
              left: ev.x,
              top: ev.y,
              width: cardW,
              padding: "18px 14px",
              borderRadius: 6,
              backgroundColor: C.hanko,
              border: `4px solid ${C.hankoEscuro}`,
              boxShadow: "0 10px 26px rgba(17, 17, 17, 0.32)",
              textAlign: "center",
              zIndex: 62,
              opacity: p,
              transform: `scale(${interpolate(p, [0, 1], [1.55, 1])}) rotate(${idx % 2 === 0 ? -2 : 2}deg)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_TITLE,
                fontWeight: 800,
                fontSize: 44,
                letterSpacing: "0.08em",
                color: C.papel,
              }}
            >
              {ev.label}
            </div>
          </div>
        );
      })}

      {/* Flash de tinta vermelhão na abertura */}
      <AbsoluteFill style={{ backgroundColor: C.hanko, opacity: inkFlash, pointerEvents: "none", zIndex: 70 }} />

      <HankoTitleStamp text="OS MALES LIBERTOS" hankoGlyph="M" top={SAFE.top + 14} delay={2} fontSize={42} />
    </SumieMotionWrapper>
  );
};

/* ============================================================================
 * CENA 07 — A CHAMA DE ELPIS: Vaso em Nanquim + Luz Sereno-Vermelhão
 * ========================================================================== */
export const Cena07Esperanca: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const cy = 890;
  const reveal = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16, stiffness: 95 } });
  const pulse = 1 + Math.sin(frame * 0.16) * 0.08;

  return (
    <SumieMotionWrapper brushReveal scaleFrom={1.0} scaleTo={1.06}>
      <RicePaperBackdrop seedPrefix="s07" washIntensity={interpolate(reveal, [0, 1], [0.45, 0.16])} />
      <InkDriftMotes count={26} color={C.hanko} seedPrefix="s07" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <SumieFilterDefs idPrefix="s07" />

        <g transform={`translate(${cx}, ${cy})`} filter="url(#s07-brush)">
          {/* Ondas concêntricas em aguada irradiando da Esperança */}
          {[310, 230, 150].map((r, i) => (
            <circle
              key={r}
              r={r * Math.max(0.2, reveal)}
              fill={i === 2 ? C.hanko : C.aguadaMedia}
              fillOpacity={i === 2 ? 0.14 : 0.08}
              stroke={i === 2 ? C.hanko : C.tinta}
              strokeWidth={i === 2 ? 5 : 4}
              strokeOpacity={0.35}
            />
          ))}

          {/* Contorno do vaso em pincelada grossa */}
          <path
            d="M -220 -175 Q -255 45 -145 230 L 145 230 Q 255 45 220 -175"
            fill="none"
            stroke={C.tinta}
            strokeWidth={22}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Chama de Elpis (Esperança) em vermelhão puro */}
          <g transform={`translate(0, 42) scale(${pulse * Math.max(0.15, reveal)})`}>
            <circle cx={0} cy={-35} r={160} fill={C.hanko} fillOpacity={0.18} filter="url(#s07-wash)" />
            <path
              d="M 0 -195 C 88 -95 104 20 0 110 C -104 20 -88 -95 0 -195 Z"
              fill={C.hanko}
              stroke={C.tinta}
              strokeWidth={10}
            />
            <path
              d="M 0 -128 C 48 -58 56 18 0 78 C -56 18 -48 -58 0 -128 Z"
              fill={C.papel}
            />
          </g>
        </g>
      </svg>

      <HankoTitleStamp text="ESPERANÇA" subtext="ELPIS — A ÚLTIMA LUZ" hankoGlyph="E" top={SAFE.top + 14} delay={16} fontSize={48} />
    </SumieMotionWrapper>
  );
};

/* ============================================================================
 * CENA 08 — CTA: Dois Pergaminhos (ABRIRIA vs DEIXARIA FECHADA)
 * ========================================================================== */
export const Cena08Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftActive = Math.sin(frame * 0.14) >= 0;
  const popLeft = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 140 } });
  const popRight = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 14, stiffness: 140 } });
  const popCta = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 12, stiffness: 160 } });

  const scrollW = SAFE.width / 2 - 18;

  return (
    <SumieMotionWrapper brushReveal scaleFrom={1.0} scaleTo={1.04}>
      <RicePaperBackdrop seedPrefix="s08" washIntensity={0.22} />
      <InkDriftMotes count={22} color={C.hanko} seedPrefix="s08" />

      {/* Dois pergaminhos verticais lado a lado */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 175,
          left: SAFE.left,
          width: SAFE.width,
          display: "flex",
          justifyContent: "space-between",
          gap: 24,
          zIndex: 50,
        }}
      >
        {/* Pergaminho Esquerdo: ABRIRIA */}
        <div
          style={{
            width: scrollW,
            height: 455,
            borderRadius: 6,
            backgroundColor: leftActive ? C.hanko : C.papelWarm,
            border: `5px solid ${C.tinta}`,
            boxShadow: "8px 8px 0px rgba(17, 17, 17, 0.85)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
            textAlign: "center",
            transform: `scale(${interpolate(popLeft, [0, 1], [0.82, 1])})`,
            opacity: popLeft,
          }}
        >
          <div style={{ fontSize: 60, marginBottom: 14 }}>🔥</div>
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 800,
              fontSize: 40,
              color: leftActive ? C.papel : C.tinta,
              letterSpacing: "0.06em",
            }}
          >
            ABRIRIA
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 22,
              fontWeight: 700,
              color: leftActive ? C.papel : C.hanko,
              borderTop: `2px solid ${leftActive ? C.papel : C.hanko}`,
              paddingTop: 8,
            }}
          >
            A CURIOSIDADE
          </div>
        </div>

        {/* Pergaminho Direito: DEIXARIA FECHADA */}
        <div
          style={{
            width: scrollW,
            height: 455,
            borderRadius: 6,
            backgroundColor: !leftActive ? C.tinta : C.papelWarm,
            border: `5px solid ${C.tinta}`,
            boxShadow: "8px 8px 0px rgba(17, 17, 17, 0.85)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
            textAlign: "center",
            transform: `scale(${interpolate(popRight, [0, 1], [0.82, 1])})`,
            opacity: popRight,
          }}
        >
          <div style={{ fontSize: 60, marginBottom: 14 }}>🔒</div>
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 800,
              fontSize: 34,
              color: !leftActive ? C.papel : C.tinta,
              letterSpacing: "0.05em",
              lineHeight: 1.15,
            }}
          >
            DEIXARIA FECHADA
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 22,
              fontWeight: 700,
              color: !leftActive ? C.papel : C.aguadaEscura,
              borderTop: `2px solid ${!leftActive ? C.papel : C.aguadaEscura}`,
              paddingTop: 8,
            }}
          >
            A OBEDIÊNCIA
          </div>
        </div>
      </div>

      {/* Carimbo Hanko CTA inferior */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 680,
          left: SAFE.left,
          width: SAFE.width,
          display: "flex",
          justifyContent: "center",
          zIndex: 55,
          opacity: popCta,
          transform: `scale(${interpolate(popCta, [0, 1], [1.3, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: C.hanko,
            border: `4px solid ${C.hankoEscuro}`,
            borderRadius: 6,
            padding: "16px 38px",
            boxShadow: "6px 6px 0px rgba(17, 17, 17, 0.85)",
          }}
        >
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 800,
              fontSize: 38,
              letterSpacing: "0.08em",
              color: C.papel,
            }}
          >
            COMENTA E SEGUE
          </div>
        </div>
      </div>

      <HankoTitleStamp text="O QUE VOCÊ FARIA?" hankoGlyph="?" top={SAFE.top + 14} delay={2} fontSize={42} />
    </SumieMotionWrapper>
  );
};
