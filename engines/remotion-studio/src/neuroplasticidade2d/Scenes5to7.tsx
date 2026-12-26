import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Character } from "./Character";
import { cena, segStart } from "./data";
import { C, FONT_TITLE, H, SPRING, W } from "./tokens";

const clamp01 = (v: number, a: number, b: number) =>
  interpolate(v, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const Shot: React.FC<{
  from: number;
  to: number;
  children: React.ReactNode;
}> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  if (f < from - 4 || f > to + 4) return null;
  const opIn = clamp01(f, from, from + 8);
  const opOut = 1 - clamp01(f, to - 8, to);
  return (
    <AbsoluteFill style={{ opacity: Math.min(opIn, opOut) }}>
      {children}
    </AbsoluteFill>
  );
};

/* ═══════════════════ ATO 5 — AÇÃO E ESTRANHEZA INICIAL ═══════════════════ */

export const Ato5Acao: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = cena("ato5_acao").frame_inicio;
  const dur = cena("ato5_acao").frame_fim - c0;
  const t1 = 76;
  const t2 = 152;
  const t3 = segStart(10) - c0;

  return (
    <AbsoluteFill>
      {/* Plano 5A: Cientista estilizado apontando para gráfico na lousa */}
      <Shot from={0} to={t1 + 6}>
        <AbsoluteFill style={{ background: C.night }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Lousa */}
          <rect x={160} y={560} width={760} height={440} rx={24} fill="#0F172A" stroke="#475569" strokeWidth={10} />
          {[0.32, 0.56, 0.78, 0.94].map((h, i) => {
            const p = clamp01(f, 8 + i * 8, 32 + i * 8);
            const bh = h * 280 * p;
            return (
              <rect
                key={i}
                x={240 + i * 155}
                y={920 - bh}
                width={92}
                height={bh}
                rx={12}
                fill={i === 3 ? C.green : C.futureStroke}
              />
            );
          })}
          {/* Cientista (jaleco branco simples sobre o personagem) */}
          <Character idSuffix="a5a" x={280} y={1460} scale={1.15} emotion="confiante" rightArmDeg={-125} />
          <rect x={232} y={1226} width={96} height={116} rx={26} fill="#F1F5F9" opacity={0.92} stroke={C.outline} strokeWidth={5} />
        </svg>
      </Shot>

      {/* Plano 5B: Holofote com esferas coloridas entrando no peito */}
      <Shot from={t1} to={t2 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Cone de luz */}
          <polygon points="440,0 640,0 880,1520 200,1520" fill="rgba(253, 224, 71, 0.08)" />
          {/* Esferas entrando no peito */}
          {[C.goldGlow, C.futureStroke, C.green, C.purple, C.windowWarm].map((col, i) => {
            const p = ((f - t1 + i * 14) % 56) / 56;
            const ang = i * 1.25;
            const sx = 540 + Math.cos(ang) * 380 * (1 - p);
            const sy = 1080 + Math.sin(ang) * 280 * (1 - p);
            return (
              <g key={i}>
                <circle cx={sx} cy={sy} r={34 * (1 - p * 0.4)} fill={col} opacity={0.28} />
                <circle cx={sx} cy={sy} r={16} fill={col} opacity={1 - p * 0.5} />
              </g>
            );
          })}
          <Character idSuffix="a5b" x={540} y={1460} scale={1.32} emotion="feliz" leftArmDeg={-40} rightArmDeg={40} />
        </svg>
      </Shot>

      {/* Plano 5C: Sentado na cama enquanto o Eu do Futuro abre porta iluminada */}
      <Shot from={t2} to={t3 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Porta iluminada à direita */}
          <rect x={630} y={660} width={280} height={680} rx={16} fill="#0F172A" stroke={C.futureStroke} strokeWidth={8} />
          <rect x={646} y={676} width={248} height={648} rx={10} fill="rgba(96, 165, 250, 0.25)" />
          {/* Luz vazando no chão */}
          <polygon points="630,1340 910,1340 1040,1540 420,1540" fill="rgba(96, 165, 250, 0.14)" />
          {/* Cama à esquerda */}
          <rect x={110} y={1200} width={360} height={160} rx={20} fill="#1E293B" stroke="#334155" strokeWidth={6} />
          <rect x={110} y={1140} width={110} height={70} rx={16} fill="#E2E8F0" />
          <Character idSuffix="a5c-y" x={300} y={1280} scale={1.08} emotion="surpreso" sitting />
          <Character idSuffix="a5c-f" x={760} y={1360} scale={1.18} variant="future" emotion="confiante" leftArmDeg={55} />
        </svg>
      </Shot>

      {/* Plano 5D: Equilibrando na corda bamba fina acima de estrada azul grossa */}
      <Shot from={t3} to={dur}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Estrada azul grossa (caminho antigo) */}
          <path d="M0 1460 Q 540 1280 1080 1460" fill="none" stroke={C.futureStroke} strokeWidth={46} opacity={0.28} />
          <path d="M0 1460 Q 540 1280 1080 1460" fill="none" stroke={C.futureStroke} strokeWidth={18} />
          <text x={540} y={1450} fill="#BAE6FD" fontFamily={FONT_TITLE} fontWeight={800} fontSize={28} textAnchor="middle">
            CAMINHO ANTIGO
          </text>
          {/* Corda bamba fina (novo hábito) */}
          <line x1={0} y1={1080} x2={1080} y2={1080} stroke={C.goldTop} strokeWidth={6} />
          <text x={540} y={1135} fill={C.goldTop} fontFamily={FONT_TITLE} fontWeight={800} fontSize={28} textAnchor="middle">
            NOVO HÁBITO
          </text>
          {/* Personagem se equilibrando */}
          <Character
            idSuffix="a5d"
            x={540 + Math.sin(f / 10) * 18}
            y={1080}
            scale={1.05}
            emotion="preocupado"
            leanDeg={Math.sin(f / 6) * 8}
            leftArmDeg={-86 + Math.sin(f / 6) * 14}
            rightArmDeg={86 + Math.sin(f / 6) * 14}
          />
        </svg>
      </Shot>
    </AbsoluteFill>
  );
};

/* ═══════════════════ ATO 6 — HOJE E AMANHÃ ═══════════════════ */

export const Ato6HojeAmanha: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = cena("ato6_hoje_amanha").frame_inicio;
  const dur = cena("ato6_hoje_amanha").frame_fim - c0;
  const t1 = 80;
  const t2 = segStart(12) - c0;
  const t3 = t2 + 115;

  return (
    <AbsoluteFill>
      {/* Plano 6A: Olhando pela porta entreaberta */}
      <Shot from={0} to={t1 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <rect x={440} y={620} width={220} height={740} fill="rgba(96, 165, 250, 0.25)" />
          <polygon points="440,620 660,620 760,1480 320,1480" fill="rgba(96, 165, 250, 0.1)" />
          <rect x={320} y={620} width={120} height={740} fill="#1E293B" stroke="#475569" strokeWidth={6} />
          <rect x={660} y={620} width={120} height={740} fill="#1E293B" stroke="#475569" strokeWidth={6} />
          <Character idSuffix="a6a" x={540} y={1440} scale={1.2} emotion="surpreso" />
        </svg>
      </Shot>

      {/* Plano 6B: Eu do Futuro estende a mão */}
      <Shot from={t1} to={t2 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <circle cx={680} cy={1040} r={220} fill={C.futureStroke} opacity={0.14} />
          <Character idSuffix="a6b-y" x={330} y={1440} scale={1.2} emotion="neutro" rightArmDeg={-68} />
          <Character idSuffix="a6b-f" x={730} y={1440} scale={1.22} variant="future" emotion="feliz" facing={-1} rightArmDeg={-74} />
        </svg>
      </Shot>

      {/* Plano 6C: Dois degraus altos HOJE e AMANHÃ */}
      <Shot from={t2} to={t3 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Degrau HOJE */}
          <rect x={220} y={1200} width={340} height={280} rx={18} fill="#1E293B" stroke={C.goldTop} strokeWidth={6} />
          <text x={390} y={1350} fill={C.goldTop} fontFamily={FONT_TITLE} fontWeight={900} fontSize={54} textAnchor="middle">
            HOJE
          </text>
          {/* Degrau AMANHÃ */}
          <rect x={540} y={980} width={380} height={500} rx={18} fill="#0F2A43" stroke={C.futureStroke} strokeWidth={6} />
          <text x={730} y={1240} fill={C.futureCore} fontFamily={FONT_TITLE} fontWeight={900} fontSize={50} textAnchor="middle">
            AMANHÃ
          </text>
          {/* Subida animada */}
          {(() => {
            const p = clamp01(f, t2 + 12, t2 + 78);
            const yx = interpolate(p, [0, 0.5, 1], [320, 410, 620]);
            const yy = interpolate(p, [0, 0.5, 1], [1200, 1140, 980]);
            return (
              <>
                <Character idSuffix="a6c-f" x={770} y={980} scale={0.95} variant="future" emotion="feliz" facing={-1} rightArmDeg={-60} />
                <Character idSuffix="a6c-y" x={yx} y={yy} scale={0.95} emotion="feliz" rightArmDeg={-80} />
              </>
            );
          })()}
        </svg>
      </Shot>

      {/* Plano 6D: Fusão em um único personagem sorridente e confiante */}
      <Shot from={t3} to={dur}>
        <AbsoluteFill style={{ background: C.night }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {(() => {
            const p = clamp01(f, t3, t3 + 38);
            const dist = (1 - p) * 200;
            const halo = spring({ frame: f - (t3 + 32), fps, config: SPRING });
            return (
              <>
                <circle cx={540} cy={1120} r={260 * halo} fill={C.goldGlow} opacity={0.18} />
                <Character idSuffix="a6d-f" x={540 + dist} y={1460} scale={1.32} variant="future" emotion="confiante" opacity={1 - p * 0.85} />
                <Character idSuffix="a6d-y" x={540 - dist} y={1460} scale={1.32} emotion="confiante" />
              </>
            );
          })()}
        </svg>
      </Shot>
    </AbsoluteFill>
  );
};

/* ═══════════════════ ATO 7 — ENCERRAMENTO E CTA ═══════════════════ */

export const Ato7Cta: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = cena("ato7_cta").frame_inicio;
  const dur = cena("ato7_cta").frame_fim - c0;
  const brandAt = segStart(14) - c0;
  const subAt = segStart(15) - c0;

  const treeGrow = clamp01(f, 4, Math.max(40, brandAt - 14));
  const phase = clamp01(f, brandAt - 10, brandAt + 4);
  const sBrand1 = spring({ frame: f - brandAt, fps, config: SPRING });
  const sBrand2 = spring({ frame: f - (brandAt + 6), fps, config: SPRING });
  const sSub = spring({ frame: f - subAt, fps, config: SPRING });
  const pulso = 1 + 0.015 * Math.sin(f / 9);

  return (
    <AbsoluteFill>
      {/* Plano 7A: Campo noturno com nascer do sol, confetes e broto virando árvore dourada */}
      <Shot from={0} to={brandAt + 4}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="sunrise-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={C.nightDeep} />
              <stop offset="65%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#D97706" stopOpacity={0.65} />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#sunrise-grad)" />
          {/* Sol nascendo */}
          <circle cx={540} cy={1380 - treeGrow * 260} r={190} fill="#F59E0B" opacity={0.35 + treeGrow * 0.45} />
          <circle cx={540} cy={1380 - treeGrow * 260} r={120} fill="#FEF08A" opacity={0.8} />
          {/* Chão do campo */}
          <ellipse cx={540} cy={1560} rx={760} ry={220} fill="#0B1320" />
          {/* Árvore dourada crescendo */}
          <line
            x1={700}
            y1={1430}
            x2={700}
            y2={1430 - treeGrow * 340}
            stroke="#D97706"
            strokeWidth={18 + treeGrow * 10}
            strokeLinecap="round"
          />
          {treeGrow > 0.25 ? (
            <g opacity={clamp01(treeGrow, 0.25, 0.85)}>
              <circle cx={700} cy={1040} r={125 * treeGrow} fill={C.goldTop} opacity={0.9} />
              <circle cx={620} cy={1100} r={84 * treeGrow} fill={C.goldGlow} opacity={0.85} />
              <circle cx={785} cy={1100} r={86 * treeGrow} fill={C.windowWarm} opacity={0.88} />
            </g>
          ) : null}
          {/* Confetes determinísticos */}
          {Array.from({ length: 22 }).map((_, i) => {
            const cx = 120 + random(`cf-x-${i}`) * 840;
            const cy = ((random(`cf-y-${i}`) * 900 + f * (3 + random(`cf-v-${i}`) * 3)) % 980) + 460;
            const cols = [C.goldGlow, C.futureStroke, C.green, "#F472B6"];
            return (
              <rect
                key={i}
                x={cx}
                y={cy}
                width={12}
                height={18}
                rx={3}
                fill={cols[i % cols.length]}
                transform={`rotate(${(f * 4 + i * 35) % 360}, ${cx}, ${cy})`}
              />
            );
          })}
          {/* Personagem comemorando */}
          <Character
            idSuffix="a7"
            x={370}
            y={1440}
            scale={1.25}
            emotion="feliz"
            leftArmDeg={-148}
            rightArmDeg={-148}
          />
        </svg>
      </Shot>

      {/* Plano 7B: Tela final IAMAZING SCHOOL */}
      {phase > 0.02 ? (
        <AbsoluteFill
          style={{
            background: C.nightDeep,
            opacity: phase,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(circle at 50% 45%, rgba(96, 165, 250, 0.25), transparent 62%)",
            }}
          />
          <div style={{ textAlign: "center", transform: `scale(${pulso})` }}>
            <div
              style={{
                fontFamily: FONT_TITLE,
                fontWeight: 900,
                fontSize: 132,
                lineHeight: 0.94,
                color: C.text,
                letterSpacing: -5,
                transform: `scale(${0.6 + 0.4 * sBrand1})`,
                opacity: clamp01(sBrand1, 0, 0.3),
              }}
            >
              IAMAZING
            </div>
            <div
              style={{
                fontFamily: FONT_TITLE,
                fontWeight: 900,
                fontSize: 132,
                lineHeight: 0.94,
                color: C.futureStroke,
                letterSpacing: -5,
                transform: `scale(${0.6 + 0.4 * sBrand2})`,
                opacity: clamp01(sBrand2, 0, 0.3),
              }}
            >
              SCHOOL
            </div>
            <div
              style={{
                marginTop: 40,
                fontFamily: FONT_TITLE,
                fontWeight: 800,
                fontSize: 54,
                color: C.goldGlow,
                transform: `scale(${0.7 + 0.3 * sSub}) translateY(${(1 - sSub) * 24}px)`,
                opacity: clamp01(sSub, 0, 0.3),
              }}
            >
              IA aprendido de verdade.
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
