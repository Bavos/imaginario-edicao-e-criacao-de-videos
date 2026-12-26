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

/** Helper de fade-in/out suave em cada sub-plano */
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

/** Fundo estelar + cidade noturna minimalista reutilizável */
const NightCity: React.FC<{ scroll?: number; groundY?: number }> = ({
  scroll = 0,
  groundY = 1480,
}) => {
  const buildings = [
    { w: 140, h: 480, x: 0 },
    { w: 180, h: 640, x: 130 },
    { w: 130, h: 410, x: 300 },
    { w: 210, h: 720, x: 420 },
    { w: 160, h: 520, x: 620 },
    { w: 190, h: 620, x: 770 },
    { w: 170, h: 460, x: 950 },
  ];
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="sky-night" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={C.nightDeep} />
          <stop offset="70%" stopColor={C.night} />
          <stop offset="100%" stopColor="#131B2E" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky-night)" />
      {/* Estrelas determinísticas */}
      {Array.from({ length: 28 }).map((_, i) => (
        <circle
          key={i}
          cx={random(`star-x-${i}`) * W}
          cy={80 + random(`star-y-${i}`) * 700}
          r={1.5 + random(`star-r-${i}`) * 2.5}
          fill="#E2E8F0"
          opacity={0.3 + random(`star-o-${i}`) * 0.55}
        />
      ))}
      {/* Lua suave */}
      <circle cx={860} cy={430} r={54} fill="#FEF3C7" opacity={0.85} />
      <circle cx={860} cy={430} r={110} fill="#F59E0B" opacity={0.08} />
      {/* Prédios */}
      <g transform={`translate(${-(scroll % 240)}, 0)`}>
        {[0, 1].map((rep) => (
          <g key={rep} transform={`translate(${rep * 1080}, 0)`}>
            {buildings.map((b, i) => {
              const by = groundY - b.h;
              return (
                <g key={i}>
                  <rect
                    x={b.x}
                    y={by}
                    width={b.w}
                    height={b.h}
                    fill={C.building}
                    stroke={C.buildingEdge}
                    strokeWidth={2}
                  />
                  {/* Janelas quentes */}
                  {Array.from({ length: 6 }).map((__, r) =>
                    Array.from({ length: 2 }).map((___, c) => {
                      const lit = random(`win-${i}-${r}-${c}`) > 0.42;
                      if (!lit) return null;
                      return (
                        <rect
                          key={`${r}-${c}`}
                          x={b.x + 26 + c * (b.w - 78)}
                          y={by + 44 + r * 72}
                          width={26}
                          height={36}
                          rx={4}
                          fill={C.windowWarm}
                          opacity={0.78}
                        />
                      );
                    }),
                  )}
                </g>
              );
            })}
          </g>
        ))}
      </g>
      {/* Calçada */}
      <rect x={0} y={groundY} width={W} height={H - groundY} fill="#0A0E17" />
      <line x1={0} y1={groundY} x2={W} y2={groundY} stroke="#1E293B" strokeWidth={4} />
    </svg>
  );
};

/* ═══════════════════ ATO 1 — GANCHO & NEUROPLASTICIDADE ═══════════════════ */

export const Ato1Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = cena("ato1_gancho").frame_inicio;
  const dur = cena("ato1_gancho").frame_fim - c0;
  const t1 = 88;
  const t2 = 176;
  const t3 = segStart(1) - c0;

  // Nós dourados do cérebro
  const nodes = [
    [400, 880],
    [490, 800],
    [600, 810],
    [680, 900],
    [540, 920],
    [450, 990],
    [620, 990],
    [540, 1060],
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 4],
    [1, 4],
    [2, 4],
    [3, 6],
    [4, 5],
    [4, 6],
    [5, 7],
    [6, 7],
  ];

  return (
    <AbsoluteFill>
      {/* Plano 1A: Caminhada noturna com Eu do Futuro */}
      <Shot from={0} to={t1 + 6}>
        <NightCity scroll={f * 1.4} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <Character
            idSuffix="a1-f"
            x={640 + Math.sin(f / 20) * 14}
            y={1480}
            scale={1.18}
            variant="future"
            emotion="confiante"
            walkPhase={f * 0.16}
            opacity={0.85}
          />
          <Character
            idSuffix="a1-y"
            x={420}
            y={1480}
            scale={1.18}
            variant="yellow"
            emotion="neutro"
            walkPhase={f * 0.16}
          />
        </svg>
      </Shot>

      {/* Plano 1B: Acena para o gato na janela com corações */}
      <Shot from={t1} to={t2 + 6}>
        <NightCity scroll={0} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Janela quente com gato */}
          <rect x={610} y={760} width={220} height={240} rx={14} fill="#FEF3C7" stroke="#92400E" strokeWidth={12} />
          <line x1={720} y1={760} x2={720} y2={1000} stroke="#92400E" strokeWidth={8} />
          {/* Silhueta fofa do gato */}
          <ellipse cx={720} cy={952} rx={36} ry={40} fill="#1E1B18" />
          <circle cx={720} cy={900} r={28} fill="#1E1B18" />
          <polygon points="696,884 704,856 716,880" fill="#1E1B18" />
          <polygon points="744,884 736,856 724,880" fill="#1E1B18" />
          <circle cx={710} cy={896} r={4} fill="#FACC15" />
          <circle cx={730} cy={896} r={4} fill="#FACC15" />
          {/* Corações subindo */}
          {[0, 1, 2].map((i) => {
            const p = ((f - t1 + i * 16) % 60) / 60;
            const hy = 840 - p * 180;
            const hx = 680 + i * 38 + Math.sin(p * 6) * 14;
            return (
              <text
                key={i}
                x={hx}
                y={hy}
                fontSize={44}
                opacity={1 - p}
                textAnchor="middle"
              >
                ❤️
              </text>
            );
          })}
          {/* Personagem acenando */}
          <Character
            idSuffix="a1b"
            x={370}
            y={1480}
            scale={1.32}
            emotion="feliz"
            rightArmDeg={-135 + Math.sin(f / 3.5) * 20}
          />
        </svg>
      </Shot>

      {/* Plano 1C: Zoom na cabeça revelando cérebro aberto com nós dourados */}
      <Shot from={t2} to={t3 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <circle cx={540} cy={930} r={340} fill="rgba(245, 158, 11, 0.08)" />
          {/* Silhueta da cabeça */}
          <circle cx={540} cy={940} r={270} fill="#161B26" stroke={C.goldTop} strokeWidth={8} />
          {/* Conexões neurais */}
          {edges.map(([a, b], i) => {
            const p = clamp01(f, t2 + 6 + i * 4, t2 + 24 + i * 4);
            return (
              <line
                key={i}
                x1={nodes[a][0]}
                y1={nodes[a][1]}
                x2={nodes[b][0]}
                y2={nodes[b][1]}
                stroke={C.goldGlow}
                strokeWidth={6}
                strokeLinecap="round"
                opacity={0.25 + p * 0.75}
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p}
              />
            );
          })}
          {/* Nós dourados */}
          {nodes.map(([nx, ny], i) => {
            const pulse = 1 + 0.18 * Math.sin((f + i * 8) / 5);
            return (
              <g key={i}>
                <circle cx={nx} cy={ny} r={28 * pulse} fill={C.goldGlow} opacity={0.25} />
                <circle cx={nx} cy={ny} r={14} fill={C.goldTop} stroke="#FFF" strokeWidth={3} />
              </g>
            );
          })}
        </svg>
      </Shot>

      {/* Plano 1D: Mapa neural escuro acendendo trilha azul com impulso dourado */}
      <Shot from={t3} to={dur}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Trilha neural principal */}
          {(() => {
            const p = clamp01(f, t3, t3 + 40);
            const pathD = "M120 1240 C 300 1120, 320 920, 540 940 C 760 960, 740 760, 960 680";
            return (
              <>
                <path d={pathD} fill="none" stroke="#1E3A8A" strokeWidth={24} strokeLinecap="round" opacity={0.5} />
                <path
                  d={pathD}
                  fill="none"
                  stroke={C.futureStroke}
                  strokeWidth={14}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - p}
                />
                {/* Impulso dourado correndo na trilha */}
                <circle
                  cx={120 + p * 840}
                  cy={1240 - p * 560 + Math.sin(p * Math.PI * 2) * 40}
                  r={22}
                  fill={C.goldGlow}
                  opacity={p > 0.05 ? 1 : 0}
                />
                <circle
                  cx={120 + p * 840}
                  cy={1240 - p * 560 + Math.sin(p * Math.PI * 2) * 40}
                  r={46}
                  fill={C.goldGlow}
                  opacity={0.25}
                />
              </>
            );
          })()}
          <Character
            idSuffix="a1d"
            x={300}
            y={1480}
            scale={1.1}
            emotion="surpreso"
            rightArmDeg={-60}
          />
        </svg>
      </Shot>
    </AbsoluteFill>
  );
};

/* ═══════════════════ ATO 2 — REPETIÇÃO E SINAPSES ═══════════════════ */

export const Ato2Repeticao: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = cena("ato2_repeticao").frame_inicio;
  const dur = cena("ato2_repeticao").frame_fim - c0;
  const t1 = 76;
  const t2 = segStart(3) - c0;
  const t3 = t2 + 95;

  return (
    <AbsoluteFill>
      {/* Plano 2A: Mesa jogando bolinhas de papel na lixeira */}
      <Shot from={0} to={t1 + 6}>
        <AbsoluteFill style={{ background: C.night }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Mesa */}
          <rect x={140} y={1160} width={380} height={24} rx={8} fill="#334155" />
          <rect x={180} y={1184} width={22} height={280} fill="#1E293B" />
          <rect x={460} y={1184} width={22} height={280} fill="#1E293B" />
          {/* Lixeira */}
          <polygon points="730,1300 880,1300 855,1464 755,1464" fill="#1E293B" stroke={C.futureStroke} strokeWidth={5} />
          {/* Bolinhas voando em arco */}
          {[0, 1, 2].map((i) => {
            const p = ((f + i * 24) % 50) / 50;
            const bx = 420 + p * 380;
            const by = 1040 - Math.sin(p * Math.PI) * 320 + p * 270;
            return (
              <circle
                key={i}
                cx={bx}
                cy={by}
                r={22}
                fill="#E2E8F0"
                stroke="#475569"
                strokeWidth={3}
              />
            );
          })}
          <Character
            idSuffix="a2a"
            x={300}
            y={1460}
            scale={1.15}
            emotion="feliz"
            rightArmDeg={-85 - Math.sin(f / 4) * 28}
          />
        </svg>
      </Shot>

      {/* Plano 2B: Pensamento em espiral orbitando a cabeça */}
      <Shot from={t1} to={t2 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Espirais orbitando */}
          {[0, 1, 2].map((i) => {
            const ang = (f * 0.1 + i * 2.1);
            const ox = 540 + Math.cos(ang) * (150 + i * 42);
            const oy = 840 + Math.sin(ang) * 70;
            return (
              <g key={i}>
                <ellipse
                  cx={540}
                  cy={840}
                  rx={150 + i * 42}
                  ry={70}
                  fill="none"
                  stroke={i % 2 === 0 ? C.goldTop : C.futureStroke}
                  strokeWidth={4}
                  strokeDasharray="18 14"
                  opacity={0.55}
                />
                <circle cx={ox} cy={oy} r={16} fill={C.goldGlow} />
              </g>
            );
          })}
          <Character idSuffix="a2b" x={540} y={1380} scale={1.55} emotion="neutro" />
        </svg>
      </Shot>

      {/* Plano 2C: Close animado de uma sinapse disparando partículas douradas */}
      <Shot from={t2} to={t3 + 6}>
        <AbsoluteFill style={{ background: "#060812" }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Neurônio esquerdo */}
          <path
            d="M0 900 C 200 900, 320 820, 410 920 C 460 970, 460 1030, 410 1080 C 320 1180, 200 1100, 0 1100 Z"
            fill="#172554"
            stroke={C.futureStroke}
            strokeWidth={8}
          />
          {/* Neurônio direito */}
          <path
            d="M1080 900 C 880 900, 760 820, 670 920 C 620 970, 620 1030, 670 1080 C 760 1180, 880 1100, 1080 1100 Z"
            fill="#172554"
            stroke={C.futureStroke}
            strokeWidth={8}
          />
          {/* Brilho na fenda sináptica */}
          <circle cx={540} cy={1000} r={160} fill={C.goldGlow} opacity={0.14 + 0.08 * Math.sin(f / 3)} />
          {/* Partículas douradas atravessando */}
          {Array.from({ length: 16 }).map((_, i) => {
            const p = ((f - t2 + i * 5) % 36) / 36;
            const px = 420 + p * 240;
            const py = 920 + random(`syn-y-${i}`) * 160 + Math.sin(p * 6 + i) * 14;
            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r={7 + random(`syn-r-${i}`) * 9}
                fill={C.goldGlow}
                opacity={Math.sin(p * Math.PI)}
              />
            );
          })}
        </svg>
      </Shot>

      {/* Plano 2D: Personagem relaxado tomando café no automático */}
      <Shot from={t3} to={dur}>
        <AbsoluteFill style={{ background: C.night }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Janela com lua */}
          <rect x={620} y={620} width={280} height={320} rx={16} fill="#0F172A" stroke="#334155" strokeWidth={8} />
          <circle cx={780} cy={740} r={42} fill="#FEF3C7" />
          {/* Halo de leveza / piloto automático */}
          <circle cx={420} cy={1050} r={220} fill={C.green} opacity={0.07} />
          <text
            x={540}
            y={710}
            fill={C.green}
            fontFamily={FONT_TITLE}
            fontWeight={800}
            fontSize={44}
            textAnchor="middle"
          >
            NO AUTOMÁTICO ✓
          </text>
          <Character
            idSuffix="a2d"
            x={420}
            y={1440}
            scale={1.38}
            emotion="feliz"
            holdingCoffee
            rightArmDeg={-25 + Math.sin(f / 10) * 6}
          />
        </svg>
      </Shot>
    </AbsoluteFill>
  );
};

/* ═══════════════════ ATO 3 — OS DOIS SENTIDOS ═══════════════════ */

export const Ato3Sentidos: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = cena("ato3_sentidos").frame_inicio;
  const dur = cena("ato3_sentidos").frame_fim - c0;
  const t1 = segStart(5) - c0;
  const t2 = segStart(6) - c0;
  const t3 = t2 + 95;

  const paineis = [
    { label: "PACIÊNCIA", bg: "#1E293B", color: C.cyan, emoji: "🚌" },
    { label: "CORAGEM", bg: "#1E1B4B", color: C.goldTop, emoji: "🎤" },
    { label: "GRATIDÃO", bg: "#1C1917", color: C.windowWarm, emoji: "🌅" },
  ];

  return (
    <AbsoluteFill>
      {/* Plano 3A: Encruzilhada noturna (sombra vs luz) */}
      <Shot from={0} to={t1 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Lado esquerdo sombra / lado direito luz */}
          <polygon points="0,1500 540,1080 540,1500" fill="rgba(239,68,68,0.12)" />
          <polygon points="540,1080 1080,1500 540,1500" fill="rgba(34,197,94,0.16)" />
          {/* Poste e placas */}
          <rect x={528} y={760} width={24} height={700} fill="#475569" />
          <polygon points="540,800 220,800 180,842 220,884 540,884" fill="#3B0D14" stroke={C.red} strokeWidth={4} />
          <text x={365} y={856} fill="#FCA5A5" fontFamily={FONT_TITLE} fontWeight={800} fontSize={32} textAnchor="middle">
            MEDO
          </text>
          <polygon points="540,910 860,910 900,952 860,994 540,994" fill="#052E16" stroke={C.green} strokeWidth={4} />
          <text x={715} y={966} fill="#86EFAC" fontFamily={FONT_TITLE} fontWeight={800} fontSize={32} textAnchor="middle">
            CRESCER
          </text>
          <Character idSuffix="a3a" x={540} y={1480} scale={1.1} emotion="neutro" />
        </svg>
      </Shot>

      {/* Plano 3B: Preocupado com ícones vermelhos ao redor */}
      <Shot from={t1} to={t2 + 6}>
        <AbsoluteFill style={{ background: "#0F080A" }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {["⚠️", "⏰", "🔔", "❓", "💢"].map((ic, i) => {
            const ang = f * 0.09 + (i * Math.PI * 2) / 5;
            const ix = 540 + Math.cos(ang) * 280;
            const iy = 960 + Math.sin(ang) * 180;
            return (
              <g key={i}>
                <circle cx={ix} cy={iy} r={48} fill="rgba(239,68,68,0.18)" stroke={C.red} strokeWidth={3} />
                <text x={ix} y={iy + 16} fontSize={44} textAnchor="middle">
                  {ic}
                </text>
              </g>
            );
          })}
          <Character
            idSuffix="a3b"
            x={540 + Math.sin(f / 6) * 90}
            y={1440}
            scale={1.2}
            emotion="preocupado"
            walkPhase={f * 0.25}
          />
        </svg>
      </Shot>

      {/* Plano 3C: 3 painéis horizontais empilhados */}
      <Shot from={t2} to={t3 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep, padding: "540px 72px 0", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 28 }}>
          {paineis.map((p, i) => {
            const s = spring({ frame: f - (t2 + i * 16), fps, config: SPRING });
            return (
              <div
                key={p.label}
                style={{
                  height: 250,
                  borderRadius: 28,
                  background: p.bg,
                  border: `4px solid ${p.color}`,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 44px",
                  gap: 32,
                  transform: `scale(${0.75 + 0.25 * s}) translateX(${(1 - s) * (i % 2 === 0 ? -200 : 200)}px)`,
                  opacity: clamp01(s, 0, 0.35),
                  boxShadow: `0 0 36px ${p.color}33`,
                }}
              >
                <div style={{ fontSize: 100 }}>{p.emoji}</div>
                <div
                  style={{
                    fontFamily: FONT_TITLE,
                    fontWeight: 900,
                    fontSize: 64,
                    color: p.color,
                    letterSpacing: -1,
                  }}
                >
                  {p.label}
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      </Shot>

      {/* Plano 3D: Personagem sorrindo alcançando ícones luminosos */}
      <Shot from={t3} to={dur}>
        <AbsoluteFill style={{ background: C.night }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {["✨", "💛", "🌟", "🌿"].map((ic, i) => {
            const fx = 280 + i * 170;
            const fy = 780 + Math.sin(f / 8 + i * 1.4) * 32;
            return (
              <g key={i}>
                <circle cx={fx} cy={fy} r={52} fill={C.goldGlow} opacity={0.18} />
                <text x={fx} y={fy + 18} fontSize={54} textAnchor="middle">
                  {ic}
                </text>
              </g>
            );
          })}
          <Character
            idSuffix="a3d"
            x={540}
            y={1460}
            scale={1.3}
            emotion="feliz"
            leftArmDeg={-135}
            rightArmDeg={-145}
          />
        </svg>
      </Shot>
    </AbsoluteFill>
  );
};

/* ═══════════════════ ATO 4 — PADRÕES E IDENTIDADE ═══════════════════ */

export const Ato4Padroes: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = cena("ato4_padroes").frame_inicio;
  const dur = cena("ato4_padroes").frame_fim - c0;
  const t1 = 62;
  const t2 = 122;
  const t3 = segStart(8) - c0;

  return (
    <AbsoluteFill>
      {/* Plano 4A: Espelho do banheiro triste */}
      <Shot from={0} to={t1 + 6}>
        <AbsoluteFill style={{ background: "#0B1120" }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <rect x={220} y={560} width={640} height={680} rx={40} fill="#1E293B" stroke="#475569" strokeWidth={14} />
          <rect x={256} y={596} width={568} height={608} rx={26} fill="#0F172A" />
          {/* Reflexo sutil */}
          <Character idSuffix="a4a-ref" x={540} y={1360} scale={1.35} emotion="triste" opacity={0.45} />
          {/* Brilho diagonal no vidro */}
          <polygon points="280,620 420,620 260,940 260,780" fill="rgba(255,255,255,0.06)" />
        </svg>
      </Shot>

      {/* Plano 4B: Deitado no sofá olhando celular */}
      <Shot from={t1} to={t2 + 6}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* Sofá */}
          <rect x={160} y={1080} width={760} height={240} rx={42} fill="#1E293B" stroke="#334155" strokeWidth={6} />
          <rect x={140} y={1200} width={800} height={140} rx={28} fill="#334155" />
          {/* Luz azul do celular */}
          <circle cx={680} cy={1040} r={140} fill={C.futureStroke} opacity={0.2} />
          <rect x={680} y={990} width={36} height={64} rx={8} fill="#E0F2FE" stroke="#0F172A" strokeWidth={4} />
          <Character idSuffix="a4b" x={460} y={1260} scale={1.08} emotion="triste" leanDeg={-20} sitting />
        </svg>
      </Shot>

      {/* Plano 4C: Caminhando com folhas de calendário voando */}
      <Shot from={t2} to={t3 + 6}>
        <NightCity scroll={f * 1.8} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: 8 }).map((_, i) => {
            const px = (W + 100 - ((f * (6 + i * 0.5) + i * 160) % (W + 240)));
            const py = 620 + i * 80 + Math.sin(f / 8 + i) * 30;
            const rot = (f * 3 + i * 40) % 360;
            return (
              <g key={i} transform={`translate(${px}, ${py}) rotate(${rot})`}>
                <rect x={-34} y={-40} width={68} height={80} rx={8} fill="#F8FAFC" stroke="#475569" strokeWidth={3} />
                <rect x={-34} y={-40} width={68} height={22} rx={6} fill={C.red} />
              </g>
            );
          })}
          <Character idSuffix="a4c" x={480} y={1480} scale={1.15} emotion="neutro" walkPhase={f * 0.18} />
        </svg>
      </Shot>

      {/* Plano 4D: Parede de azulejos girando uma peça mudando o padrão */}
      <Shot from={t3} to={dur}>
        <AbsoluteFill style={{ background: C.nightDeep }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: 3 }).map((_, r) =>
            Array.from({ length: 3 }).map((__, c) => {
              const tx = 240 + c * 200;
              const ty = 640 + r * 200;
              const isCenter = r === 1 && c === 1;
              const rot = isCenter
                ? interpolate(f, [t3 + 6, t3 + 32], [0, 180], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.cubic),
                  })
                : 0;
              return (
                <g key={`${r}-${c}`} transform={`translate(${tx + 90}, ${ty + 90}) rotate(${rot})`}>
                  <rect
                    x={-88}
                    y={-88}
                    width={176}
                    height={176}
                    rx={20}
                    fill={isCenter ? "#052E16" : "#161B26"}
                    stroke={isCenter ? C.green : C.buildingEdge}
                    strokeWidth={isCenter ? 6 : 4}
                  />
                  <path
                    d="M-55 55 L55 -55"
                    stroke={isCenter ? C.green : C.futureStroke}
                    strokeWidth={16}
                    strokeLinecap="round"
                  />
                </g>
              );
            }),
          )}
          <Character idSuffix="a4d" x={230} y={1500} scale={1.1} emotion="confiante" rightArmDeg={-110} />
        </svg>
      </Shot>
    </AbsoluteFill>
  );
};
