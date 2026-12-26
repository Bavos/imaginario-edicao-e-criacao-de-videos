import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  FloatingEmbers,
  MedallionBadge,
  SceneMotionWrapper,
  StainedGlassBackdrop,
} from "./StainedGlassDefs";
import { C, FONT_TITLE, H, SAFE, W } from "./tokens";

/* ============================================================================
 * CENA 01 — GANCHO: Rosácea Gótica + Caixa de Pandora Rachada de Luz
 * ========================================================================== */
export const Cena01Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const cy = 835;
  const boxSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 12, stiffness: 120 } });
  const crackGlow = 0.7 + Math.sin(frame * 0.22) * 0.3;
  const roseRot = frame * 0.25;

  const petals = 12;
  const petalColors = [C.safira, C.rubi, C.ambar, C.ametista];

  return (
    <SceneMotionWrapper whipIn={false} scaleFrom={1.0} scaleTo={1.08}>
      <StainedGlassBackdrop
        palette={[C.safiraDeep, C.ametistaDeep, C.rubiDeep, C.ambarDeep]}
        seedPrefix="c01"
      />
      <FloatingEmbers count={26} color={C.luz} seedPrefix="c01" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <defs>
          <radialGradient id="c01-crack" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={C.luz} stopOpacity="1" />
            <stop offset="45%" stopColor={C.ambarGlow} stopOpacity="0.7" />
            <stop offset="100%" stopColor={C.rubi} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Rosácea gótica girando lentamente e acendendo pétala por pétala */}
        <g transform={`translate(${cx}, ${cy}) rotate(${roseRot})`}>
          <circle r={340} fill={C.chumbo} stroke={C.ambar} strokeWidth={5} strokeOpacity={0.7} />
          {Array.from({ length: petals }).map((_, i) => {
            const ang = (i * 360) / petals;
            const lit = interpolate(frame, [i * 2, i * 2 + 12], [0.35, 1.18], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <g
                key={i}
                transform={`rotate(${ang})`}
                style={{ filter: `brightness(${lit.toFixed(2)})` }}
              >
                <path
                  d="M 0 0 L -52 -165 Q 0 -325 52 -165 Z"
                  fill={petalColors[i % petalColors.length]}
                  stroke={C.chumbo}
                  strokeWidth={7}
                />
                <circle
                  cx={0}
                  cy={-245}
                  r={24}
                  fill={C.luz}
                  fillOpacity={0.75}
                  stroke={C.chumbo}
                  strokeWidth={5}
                />
              </g>
            );
          })}
          <circle r={120} fill={C.chumbo} stroke={C.ambar} strokeWidth={5} />
        </g>

        {/* Caixa / Ânfora de Pandora rachada no centro */}
        <g
          transform={`translate(${cx}, ${cy + 20}) scale(${interpolate(boxSpring, [0, 1], [0.55, 1])})`}
        >
          {/* Halo de luz */}
          <circle cx={0} cy={-10} r={210 * crackGlow} fill="url(#c01-crack)" opacity={0.75} />
          {/* Corpo da caixa em vitral */}
          <polygon
            points="-145,-50 145,-50 120,135 -120,135"
            fill={C.ambarDeep}
            stroke={C.chumbo}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          {/* Facetas da caixa */}
          <polygon points="-145,-50 0,-50 -20,135 -120,135" fill={C.ambar} fillOpacity={0.85} stroke={C.chumbo} strokeWidth={6} />
          <polygon points="0,-50 145,-50 120,135 -20,135" fill={C.rubi} fillOpacity={0.82} stroke={C.chumbo} strokeWidth={6} />
          {/* Tampa entreaberta */}
          <g transform={`rotate(${-6 - Math.sin(frame * 0.14) * 3}, -145, -50)`}>
            <polygon
              points="-165,-50 165,-50 135,-118 -135,-118"
              fill={C.ambarGlow}
              stroke={C.chumbo}
              strokeWidth={8}
              strokeLinejoin="round"
            />
          </g>
          {/* Feixe de luz saindo pela fenda */}
          <polygon
            points="-130,-52 130,-52 240,-290 -240,-290"
            fill={C.luz}
            fillOpacity={0.34 * crackGlow}
          />
          <rect x={-135} y={-58} width={270} height={14} rx={7} fill={C.luz} opacity={crackGlow} />
          {/* Fechadura dourada */}
          <circle cx={0} cy={18} r={26} fill={C.luz} stroke={C.chumbo} strokeWidth={6} />
          <polygon points="-8,18 8,18 14,48 -14,48" fill={C.chumbo} />
        </g>
      </svg>

      <MedallionBadge text="A CAIXA DE PANDORA" subtext="MITOLOGIA GREGA" borderColor={C.ambar} top={SAFE.top + 16} delay={4} fontSize={44} />
    </SceneMotionWrapper>
  );
};

/* ============================================================================
 * CENA 02 — OLIMPO E ZEUS: Parallax 2.5D, Relâmpago Dourado e Entrega do Vaso
 * ========================================================================== */
export const Cena02Olimpo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const bgShift = interpolate(frame, [0, 190], [18, -22], { extrapolateRight: "clamp" });
  const midShift = interpolate(frame, [0, 190], [36, -34], { extrapolateRight: "clamp" });
  const boltFlash = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 10, stiffness: 180 } });
  const pulse = 0.85 + Math.sin(frame * 0.18) * 0.15;

  return (
    <SceneMotionWrapper whipIn scaleFrom={1.02} scaleTo={1.08}>
      <StainedGlassBackdrop
        palette={[C.safira, C.ametista, C.safiraDeep, C.ametistaDeep]}
        seedPrefix="c02"
      />
      <FloatingEmbers count={18} color={C.ambarGlow} seedPrefix="c02" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        {/* Camada BG: Colunas do Templo do Olimpo */}
        <g transform={`translate(${bgShift}, 0)`}>
          {[160, 340, 660, 840].map((x, idx) => (
            <g key={idx}>
              <rect x={x - 36} y={460} width={72} height={740} fill={idx % 2 === 0 ? C.safiraDeep : C.ametistaDeep} stroke={C.chumbo} strokeWidth={7} />
              <rect x={x - 48} y={440} width={96} height={32} fill={C.ambar} stroke={C.chumbo} strokeWidth={6} />
              <rect x={x - 48} y={1185} width={96} height={32} fill={C.ambar} stroke={C.chumbo} strokeWidth={6} />
            </g>
          ))}
          {/* Frontão grego em vitral */}
          <polygon points={`110,440 ${cx},270 910,440`} fill={C.safira} fillOpacity={0.85} stroke={C.chumbo} strokeWidth={8} />
          <circle cx={cx} cy={385} r={34} fill={C.luz} stroke={C.chumbo} strokeWidth={6} />
        </g>

        {/* Camada MID: Zeus (Relâmpago) + Silhueta de Pandora (Esmeralda) + Vaso */}
        <g transform={`translate(${midShift * 0.4}, 0)`}>
          {/* Relâmpago de Zeus descendo do topo */}
          <g
            transform={`translate(${cx - 120}, 520) scale(${boltFlash})`}
            style={{ filter: `brightness(${(1 + pulse * 0.25).toFixed(2)})` }}
          >
            <polygon
              points="40,0 -40,150 22,150 -25,310 95,120 30,120"
              fill={C.luz}
              stroke={C.chumbo}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <polygon
              points="40,0 -15,135 28,135 -10,260 72,125 25,125"
              fill={C.ambarGlow}
              fillOpacity={0.85}
            />
          </g>

          {/* Silhueta estilizada de Pandora em vitral Esmeralda */}
          <g transform={`translate(${cx + 135}, 860)`}>
            <circle cx={0} cy={-165} r={54} fill={C.luz} stroke={C.chumbo} strokeWidth={7} />
            {/* Coroa grega */}
            <path d="M -46 -195 L -22 -225 L 0 -202 L 22 -225 L 46 -195 Z" fill={C.ambarGlow} stroke={C.chumbo} strokeWidth={6} />
            {/* Manto em vitral esmeralda */}
            <polygon points="-70,-105 70,-105 115,240 -115,240" fill={C.esmeralda} stroke={C.chumbo} strokeWidth={8} />
            <polygon points="0,-105 70,-105 115,240 15,240" fill={C.esmeraldaDeep} stroke={C.chumbo} strokeWidth={6} />
          </g>

          {/* Presente proibido flutuando no centro entre Zeus e Pandora */}
          <g transform={`translate(${cx - 10}, ${915 + Math.sin(frame * 0.1) * 14})`}>
            <circle r={115} fill={C.ambarGlow} fillOpacity={0.28 * pulse} />
            <polygon points="-72,-44 72,-44 58,64 -58,64" fill={C.ambar} stroke={C.chumbo} strokeWidth={7} />
            <polygon points="-84,-44 84,-44 68,-82 -68,-82" fill={C.rubi} stroke={C.chumbo} strokeWidth={7} />
            <circle cx={0} cy={8} r={16} fill={C.luz} stroke={C.chumbo} strokeWidth={5} />
          </g>
        </g>
      </svg>

      <MedallionBadge text="OLIMPO" subtext="O PRESENTE DE ZEUS" borderColor={C.ambar} top={SAFE.top + 16} delay={4} fontSize={48} />
    </SceneMotionWrapper>
  );
};

/* ============================================================================
 * CENA 03 — VASO SELADO: Ânfora Voronoi + Correntes Douradas + Selo JAMAIS ABRA
 * ========================================================================== */
export const Cena03VasoSelado: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const cy = 860;
  const chainLock = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 12, stiffness: 130 } });
  const sealPulse = 1 + Math.sin(frame * 0.24) * 0.05;

  return (
    <SceneMotionWrapper whipIn scaleFrom={0.98} scaleTo={1.09}>
      <StainedGlassBackdrop
        palette={[C.ambarDeep, C.rubiDeep, C.safiraDeep, C.ametistaDeep]}
        seedPrefix="c03"
      />
      <FloatingEmbers count={20} color={C.ambarGlow} seedPrefix="c03" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        {/* Halo de vitral atrás da ânfora */}
        <circle cx={cx} cy={cy} r={310} fill={C.ambar} fillOpacity={0.18} stroke={C.chumbo} strokeWidth={8} />
        <circle cx={cx} cy={cy} r={245} fill={C.safira} fillOpacity={0.25} stroke={C.chumbo} strokeWidth={7} />

        {/* Grande Ânfora / Vaso Sagrado em células de vitral */}
        <g transform={`translate(${cx}, ${cy})`}>
          {/* Alças laterais */}
          <path d="M -135 -140 Q -230 -90 -160 35" fill="none" stroke={C.ambarGlow} strokeWidth={24} strokeLinecap="round" />
          <path d="M -135 -140 Q -230 -90 -160 35" fill="none" stroke={C.chumbo} strokeWidth={8} strokeLinecap="round" />
          <path d="M 135 -140 Q 230 -90 160 35" fill="none" stroke={C.ambarGlow} strokeWidth={24} strokeLinecap="round" />
          <path d="M 135 -140 Q 230 -90 160 35" fill="none" stroke={C.chumbo} strokeWidth={8} strokeLinecap="round" />

          {/* Corpo facetado do vaso */}
          <polygon points="-95,-235 95,-235 120,-175 -120,-175" fill={C.ambar} stroke={C.chumbo} strokeWidth={8} />
          <polygon points="-120,-175 120,-175 180,-30 -180,-30" fill={C.rubi} stroke={C.chumbo} strokeWidth={8} />
          <polygon points="-180,-30 0,-30 -60,210 -125,210" fill={C.ambarGlow} stroke={C.chumbo} strokeWidth={8} />
          <polygon points="0,-30 180,-30 125,210 -60,210" fill={C.safira} stroke={C.chumbo} strokeWidth={8} />
          <polygon points="-125,210 125,210 145,260 -145,260" fill={C.ambarDeep} stroke={C.chumbo} strokeWidth={8} />

          {/* Correntes de luz dourada travando com spring */}
          <g opacity={chainLock} transform={`scale(${interpolate(chainLock, [0, 1], [1.45, 1])})`}>
            <line x1={-220} y1={-120} x2={220} y2={130} stroke={C.luz} strokeWidth={18} strokeLinecap="round" />
            <line x1={-220} y1={-120} x2={220} y2={130} stroke={C.chumbo} strokeWidth={6} strokeDasharray="16 14" />
            <line x1={220} y1={-120} x2={-220} y2={130} stroke={C.luz} strokeWidth={18} strokeLinecap="round" />
            <line x1={220} y1={-120} x2={-220} y2={130} stroke={C.chumbo} strokeWidth={6} strokeDasharray="16 14" />

            {/* Selo circular central rubi */}
            <g transform={`scale(${sealPulse})`}>
              <circle cx={0} cy={5} r={88} fill={C.chumbo} stroke={C.rubi} strokeWidth={10} />
              <circle cx={0} cy={5} r={68} fill={C.rubiDeep} stroke={C.luz} strokeWidth={4} />
              <path d="M -26 -22 L 26 30 M 26 -22 L -26 30" stroke={C.luz} strokeWidth={12} strokeLinecap="round" />
            </g>
          </g>
        </g>
      </svg>

      <MedallionBadge text="JAMAIS ABRA" subtext="ORDEM DIVINA" borderColor={C.rubi} top={SAFE.top + 16} delay={6} fontSize={48} />
    </SceneMotionWrapper>
  );
};

/* ============================================================================
 * CENA 04 — A CURIOSIDADE: Perfil de Pandora + Chama Pulsante em Vitral
 * ========================================================================== */
export const Cena04Curiosidade: React.FC = () => {
  const frame = useCurrentFrame();
  const cx = SAFE.centerX;
  const cy = 835;
  const flameScale = 1 + Math.sin(frame * 0.24) * 0.1;
  const flameTilt = Math.sin(frame * 0.18) * 5;

  return (
    <SceneMotionWrapper whipIn scaleFrom={1.0} scaleTo={1.07}>
      <StainedGlassBackdrop
        palette={[C.ametista, C.safira, C.rubiDeep, C.ambarDeep]}
        seedPrefix="c04"
      />
      <FloatingEmbers count={26} color={C.ambarGlow} seedPrefix="c04" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        {/* Raios de vitral irradiando do centro */}
        <g transform={`translate(${cx}, ${cy})`}>
          {Array.from({ length: 16 }).map((_, i) => {
            const ang = (i * 360) / 16 + frame * 0.2;
            const lit = interpolate(frame, [i * 2, i * 2 + 16], [0.4, 1.15], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <polygon
                key={i}
                points="0,0 -34,-360 34,-360"
                fill={i % 2 === 0 ? C.ambar : C.ametista}
                fillOpacity={0.34}
                stroke={C.chumbo}
                strokeWidth={6}
                transform={`rotate(${ang})`}
                style={{ filter: `brightness(${lit.toFixed(2)})` }}
              />
            );
          })}

          {/* Medalhão circular do rosto/perfil estilizado de Pandora */}
          <circle r={240} fill={C.safiraDeep} stroke={C.chumbo} strokeWidth={10} />
          {/* Cabelos / Manto em ametista */}
          <path d="M -210 120 Q -230 -180 0 -220 Q 170 -200 180 40 L 120 210 L -150 210 Z" fill={C.ametista} stroke={C.chumbo} strokeWidth={8} />
          {/* Rosto em tons dourados quentes */}
          <path d="M -90 -130 Q 40 -150 105 -50 L 130 5 L 95 25 L 105 85 Q 55 155 -65 135 Q -120 20 -90 -130 Z" fill={C.luz} fillOpacity={0.92} stroke={C.chumbo} strokeWidth={8} />
          {/* Olho brilhante focado na chama */}
          <ellipse cx={45} cy={-25} rx={26} ry={14} fill={C.chumbo} />
          <circle cx={52} cy={-25} r={8} fill={C.ambarGlow} />

          {/* Chama viva da Curiosidade pulsando à frente */}
          <g transform={`translate(0, 175) rotate(${flameTilt}) scale(${flameScale})`}>
            <path
              d="M 0 -175 C 75 -90 95 10 0 85 C -95 10 -75 -90 0 -175 Z"
              fill={C.rubi}
              stroke={C.chumbo}
              strokeWidth={8}
            />
            <path
              d="M 0 -120 C 48 -60 58 10 0 65 C -58 10 -48 -60 0 -120 Z"
              fill={C.ambarGlow}
              stroke={C.chumbo}
              strokeWidth={6}
            />
            <path
              d="M 0 -65 C 24 -28 28 8 0 42 C -28 8 -24 -28 0 -65 Z"
              fill={C.luz}
            />
          </g>
        </g>
      </svg>

      <MedallionBadge text="A CURIOSIDADE" subtext="UMA CHAMA IMPOSSÍVEL DE CALAR" borderColor={C.ambar} top={SAFE.top + 16} delay={5} fontSize={44} />
    </SceneMotionWrapper>
  );
};

/* ============================================================================
 * CENA 05 — A FECHADURA DOURADA: ECU com Dutch Angle 4°, Mão Avançando
 * ========================================================================== */
export const Cena05Fechadura: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cx = SAFE.centerX;
  const cy = 850;
  const handReach = interpolate(frame, [0, Math.max(1, durationInFrames - 18)], [290, 48], {
    extrapolateRight: "clamp",
  });
  const lockFlash = interpolate(frame, [durationInFrames - 28, durationInFrames - 6], [0.4, 1.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneMotionWrapper whipIn scaleFrom={1.06} scaleTo={1.16} rotateDeg={4}>
      <StainedGlassBackdrop
        palette={[C.safiraDeep, C.ametistaDeep, C.chumboSoft, C.safira]}
        seedPrefix="c05"
        dim={0.85}
      />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        {/* Raios escapando pelas frestas da fechadura */}
        <g transform={`translate(${cx}, ${cy})`} opacity={lockFlash}>
          {[-55, -22, 18, 52, 140, 210].map((deg, idx) => (
            <polygon
              key={idx}
              points="0,0 -18,-420 18,-420"
              fill={C.luz}
              fillOpacity={0.32}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>

        {/* Grande Fechadura Dourada em Close-Up */}
        <g transform={`translate(${cx}, ${cy})`}>
          <rect x={-260} y={-140} width={520} height={280} rx={24} fill={C.safiraDeep} stroke={C.chumbo} strokeWidth={10} />
          <polygon points="-260,-140 260,-140 220,-50 -220,-50" fill={C.ametistaDeep} stroke={C.chumbo} strokeWidth={8} />
          {/* Escudo dourado da fechadura */}
          <path
            d="M 0 -135 L 110 -75 L 95 95 L 0 155 L -95 95 L -110 -75 Z"
            fill={C.ambarGlow}
            stroke={C.chumbo}
            strokeWidth={10}
            style={{ filter: `brightness(${lockFlash.toFixed(2)})` }}
          />
          <circle cx={0} cy={-18} r={34} fill={C.chumbo} stroke={C.luz} strokeWidth={4} />
          <polygon points="-16,-8 16,-8 28,82 -28,82" fill={C.chumbo} />
        </g>

        {/* Mão estilizada em vitral aproximando-se da fechadura */}
        <g transform={`translate(${cx + handReach}, ${cy + 140 + handReach * 0.35}) rotate(-28)`}>
          <path
            d="M -60 -120 Q -40 -175 -10 -120 L -5 -30 L 30 -145 Q 60 -160 65 -115 L 40 -10 L 85 -95 Q 110 -105 112 -65 L 65 45 L 140 160 L -90 220 L -110 45 Z"
            fill={C.luz}
            fillOpacity={0.94}
            stroke={C.chumbo}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          <line x1={-40} y1={20} x2={55} y2={30} stroke={C.ambar} strokeWidth={6} />
        </g>
      </svg>

      <MedallionBadge text="A FECHADURA" subtext="O INSTANTE DECISIVO" borderColor={C.ambarGlow} top={SAFE.top + 16} delay={4} fontSize={46} />
    </SceneMotionWrapper>
  );
};

/* ============================================================================
 * CENA 06 — CLÍMAX: Abertura Explosiva + 4 Medalhões (DOR, ÓDIO, DOENÇA, MEDO)
 * ========================================================================== */
export const Cena06Abertura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const lidBurst = spring({ frame, fps, config: { damping: 9, stiffness: 190 } });
  const flashOpacity = interpolate(frame, [0, 3, 14], [0.92, 0.8, 0], { extrapolateRight: "clamp" });

  const evils = [
    { label: "DOR", startFrame: 42, x: SAFE.left + 20, y: 490 },
    { label: "ÓDIO", startFrame: 66, x: SAFE.left + SAFE.width / 2 + 12, y: 490 },
    { label: "DOENÇA", startFrame: 92, x: SAFE.left + 20, y: 635 },
    { label: "MEDO", startFrame: 122, x: SAFE.left + SAFE.width / 2 + 12, y: 635 },
  ];

  return (
    <SceneMotionWrapper whipIn={false} scaleFrom={1.12} scaleTo={1.0} shakeIntensity={22} shakeFrames={16}>
      <StainedGlassBackdrop
        palette={[C.rubi, C.ametista, C.rubiDeep, C.chumboSoft]}
        seedPrefix="c06"
      />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        {/* Espirais sombrias e estilhaços subindo da caixa aberta */}
        {Array.from({ length: 18 }).map((_, i) => {
          const prog = interpolate(frame, [i * 2, 190], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const angle = (random(`c06-a-${i}`) - 0.5) * 1.6;
          const dist = prog * (420 + random(`c06-d-${i}`) * 580);
          const x = cx + Math.sin(angle) * dist;
          const y = 1120 - Math.cos(angle * 0.6) * dist;
          const sz = 28 + random(`c06-s-${i}`) * 46;
          const rot = frame * (i % 2 === 0 ? 3 : -3) + i * 25;
          return (
            <polygon
              key={i}
              points={`0,${-sz} ${sz * 0.7},${sz * 0.6} ${-sz * 0.7},${sz * 0.4}`}
              fill={i % 3 === 0 ? C.rubi : i % 3 === 1 ? C.ametista : C.chumbo}
              stroke={C.chumbo}
              strokeWidth={6}
              transform={`translate(${x}, ${y}) rotate(${rot})`}
            />
          );
        })}

        {/* Caixa aberta explodindo na parte inferior central */}
        <g transform={`translate(${cx}, 1090)`}>
          <polygon points="-160,-40 160,-40 130,130 -130,130" fill={C.rubiDeep} stroke={C.chumbo} strokeWidth={9} />
          <polygon points="-160,-40 0,-40 -25,130 -130,130" fill={C.ambar} stroke={C.chumbo} strokeWidth={7} />
          {/* Tampa arremessada */}
          <g transform={`translate(-150, -45) rotate(${interpolate(lidBurst, [0, 1], [0, -118])})`}>
            <polygon points="0,0 320,0 290,-65 25,-65" fill={C.ambarGlow} stroke={C.chumbo} strokeWidth={9} />
          </g>
          {/* Fumaça/raios saindo da abertura */}
          <polygon points="-145,-40 145,-40 310,-460 -310,-460" fill={C.rubi} fillOpacity={0.35} />
        </g>
      </svg>

      {/* 4 Medalhões-Relâmpago sincronizados com as palavras */}
      {evils.map((ev) => {
        const p = spring({
          frame: Math.max(0, frame - ev.startFrame),
          fps,
          config: { damping: 11, stiffness: 180 },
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
              padding: "20px 14px",
              borderRadius: 16,
              backgroundColor: "rgba(20, 20, 24, 0.92)",
              border: `3.5px solid ${C.rubi}`,
              boxShadow: `0 12px 30px rgba(0,0,0,0.65), 0 0 26px ${C.rubi}77`,
              textAlign: "center",
              zIndex: 62,
              opacity: p,
              transform: `scale(${interpolate(p, [0, 1], [0.5, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_TITLE,
                fontWeight: 700,
                fontSize: 44,
                letterSpacing: "0.08em",
                color: C.luz,
                textShadow: `0 0 14px ${C.rubi}`,
              }}
            >
              {ev.label}
            </div>
          </div>
        );
      })}

      {/* Flash inicial de abertura */}
      <AbsoluteFill style={{ backgroundColor: C.luz, opacity: flashOpacity, pointerEvents: "none", zIndex: 70 }} />

      <MedallionBadge text="OS MALES LIBERTOS" borderColor={C.rubi} top={SAFE.top + 16} delay={2} fontSize={44} />
    </SceneMotionWrapper>
  );
};

/* ============================================================================
 * CENA 07 — A CHAMA DE ELPIS: Interior do Vaso + Luz Dourada da Esperança
 * ========================================================================== */
export const Cena07Esperanca: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = SAFE.centerX;
  const cy = 885;
  const reveal = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 14, stiffness: 100 } });
  const pulse = 1 + Math.sin(frame * 0.16) * 0.08;

  return (
    <SceneMotionWrapper whipIn scaleFrom={1.0} scaleTo={1.07}>
      <StainedGlassBackdrop
        palette={[C.safiraDeep, C.esmeraldaDeep, C.ambarDeep, C.chumboSoft]}
        seedPrefix="c07"
        dim={interpolate(reveal, [0, 1], [0.48, 1.05])}
      />
      <FloatingEmbers count={30} color={C.luz} seedPrefix="c07" />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", zIndex: 20 }}>
        <defs>
          <radialGradient id="c07-elpis" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={C.luz} stopOpacity="1" />
            <stop offset="40%" stopColor={C.ambarGlow} stopOpacity="0.65" />
            <stop offset="75%" stopColor={C.esmeralda} stopOpacity="0.28" />
            <stop offset="100%" stopColor={C.chumbo} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Anéis de vitral irradiando da chama de Elpis */}
        <g transform={`translate(${cx}, ${cy})`}>
          <circle r={370 * pulse * Math.max(0.25, reveal)} fill="url(#c07-elpis)" />
          {[280, 210, 140].map((r, idx) => (
            <circle
              key={r}
              r={r * Math.max(0.2, reveal)}
              fill={idx === 0 ? C.esmeralda : idx === 1 ? C.ambar : C.luz}
              fillOpacity={0.22 + idx * 0.12}
              stroke={C.chumbo}
              strokeWidth={7}
            />
          ))}

          {/* Corte transversal do fundo do vaso */}
          <path
            d="M -220 -180 Q -260 40 -145 230 L 145 230 Q 260 40 220 -180 Z"
            fill="none"
            stroke={C.chumbo}
            strokeWidth={18}
          />
          <path
            d="M -220 -180 Q -260 40 -145 230 L 145 230 Q 260 40 220 -180 Z"
            fill="none"
            stroke={C.ambar}
            strokeWidth={5}
            strokeOpacity={0.75}
          />

          {/* Chama Dourada de Elpis (Esperança) */}
          <g transform={`translate(0, 40) scale(${pulse * Math.max(0.15, reveal)})`}>
            <path
              d="M 0 -195 C 88 -95 104 20 0 110 C -104 20 -88 -95 0 -195 Z"
              fill={C.ambarGlow}
              stroke={C.chumbo}
              strokeWidth={8}
            />
            <path
              d="M 0 -135 C 54 -65 62 18 0 82 C -62 18 -54 -65 0 -135 Z"
              fill={C.luz}
              stroke={C.chumbo}
              strokeWidth={5}
            />
            <circle cx={0} cy={10} r={24} fill="#FFFFFF" opacity={0.9} />
          </g>
        </g>
      </svg>

      <MedallionBadge text="ESPERANÇA" subtext="ELPIS — A ÚLTIMA LUZ" borderColor={C.esmeraldaGlow} top={SAFE.top + 16} delay={16} fontSize={50} />
    </SceneMotionWrapper>
  );
};

/* ============================================================================
 * CENA 08 — CTA: Painel Duplo em Vitral (ABRIRIA vs DEIXARIA FECHADA)
 * ========================================================================== */
export const Cena08Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftActive = Math.sin(frame * 0.14) >= 0;
  const popLeft = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 13, stiffness: 140 } });
  const popRight = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 13, stiffness: 140 } });
  const popCta = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 12, stiffness: 140 } });

  const archW = SAFE.width / 2 - 18;

  return (
    <SceneMotionWrapper whipIn scaleFrom={1.0} scaleTo={1.04}>
      <StainedGlassBackdrop
        palette={[C.safiraDeep, C.rubiDeep, C.esmeraldaDeep, C.ambarDeep]}
        seedPrefix="c08"
      />
      <FloatingEmbers count={28} color={C.luz} seedPrefix="c08" />

      {/* Painel Duplo em Arcos Góticos dentro da safe zone TikTok */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 180,
          left: SAFE.left,
          width: SAFE.width,
          display: "flex",
          justifyContent: "space-between",
          gap: 24,
          zIndex: 50,
        }}
      >
        {/* Arco Esquerdo: ABRIRIA */}
        <div
          style={{
            width: archW,
            height: 460,
            borderRadius: "200px 200px 24px 24px",
            background: `linear-gradient(180deg, ${C.rubi} 0%, ${C.ambar} 100%)`,
            border: `7px solid ${C.chumbo}`,
            boxShadow: leftActive
              ? `0 0 38px ${C.ambarGlow}, inset 0 0 28px rgba(254,243,199,0.45)`
              : "0 12px 26px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
            textAlign: "center",
            filter: `brightness(${leftActive ? 1.15 : 0.78})`,
            transform: `scale(${interpolate(popLeft, [0, 1], [0.8, 1])})`,
            opacity: popLeft,
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 14 }}>🔥</div>
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 700,
              fontSize: 40,
              color: C.luz,
              letterSpacing: "0.06em",
              textShadow: "0 3px 10px rgba(0,0,0,0.85)",
            }}
          >
            ABRIRIA
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 24,
              fontWeight: 700,
              color: C.luz,
              backgroundColor: "rgba(20,20,24,0.65)",
              padding: "6px 16px",
              borderRadius: 10,
            }}
          >
            A CURIOSIDADE
          </div>
        </div>

        {/* Arco Direito: DEIXARIA FECHADA */}
        <div
          style={{
            width: archW,
            height: 460,
            borderRadius: "200px 200px 24px 24px",
            background: `linear-gradient(180deg, ${C.safira} 0%, ${C.esmeralda} 100%)`,
            border: `7px solid ${C.chumbo}`,
            boxShadow: !leftActive
              ? `0 0 38px ${C.esmeraldaGlow}, inset 0 0 28px rgba(254,243,199,0.45)`
              : "0 12px 26px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
            textAlign: "center",
            filter: `brightness(${!leftActive ? 1.15 : 0.78})`,
            transform: `scale(${interpolate(popRight, [0, 1], [0.8, 1])})`,
            opacity: popRight,
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 14 }}>🔒</div>
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 700,
              fontSize: 34,
              color: C.luz,
              letterSpacing: "0.05em",
              lineHeight: 1.15,
              textShadow: "0 3px 10px rgba(0,0,0,0.85)",
            }}
          >
            DEIXARIA FECHADA
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 24,
              fontWeight: 700,
              color: C.luz,
              backgroundColor: "rgba(20,20,24,0.65)",
              padding: "6px 16px",
              borderRadius: 10,
            }}
          >
            A OBEDIÊNCIA
          </div>
        </div>
      </div>

      {/* Medalhão inferior CTA */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 685,
          left: SAFE.left,
          width: SAFE.width,
          display: "flex",
          justifyContent: "center",
          zIndex: 55,
          opacity: popCta,
          transform: `scale(${interpolate(popCta, [0, 1], [0.85, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(20, 20, 24, 0.92)",
            border: `3.5px solid ${C.ambarGlow}`,
            borderRadius: 20,
            padding: "18px 38px",
            textAlign: "center",
            boxShadow: `0 12px 34px rgba(0,0,0,0.65), 0 0 28px ${C.ambar}66`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 700,
              fontSize: 40,
              letterSpacing: "0.08em",
              color: C.luz,
            }}
          >
            COMENTA E SEGUE
          </div>
        </div>
      </div>

      <MedallionBadge text="O QUE VOCÊ FARIA?" borderColor={C.ambar} top={SAFE.top + 16} delay={2} fontSize={44} />
    </SceneMotionWrapper>
  );
};
