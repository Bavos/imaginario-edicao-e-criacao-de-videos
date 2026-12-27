import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  SPRING_SNAP,
  SPRING_UI,
  alertShake,
} from "./tokens";
import {
  EditorialCard,
  SafeStage,
  SceneReveal,
  StatusBadge,
  TechBackdrop,
} from "./ui";

/**
 * CENA 1 (00:00–00:03.57 | 0–107 local) — GANCHO: ATAQUE GLOBAL
 * "Uma onda global de ataques com IA colocou os bancos em alerta máximo."
 */
export const GanchoGlobalCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_UI });
  const shake = alertShake(frame, 4, 9, 10, 11);

  // 4 regiões com pulso de radar escalonado
  const hotspots = [
    { id: "EUA", x: 185, y: 155, delay: 10 },
    { id: "EUROPA", x: 430, y: 135, delay: 22 },
    { id: "ÁSIA", x: 645, y: 175, delay: 34 },
    { id: "AM. LATINA", x: 265, y: 295, delay: 46 },
  ];

  // Sweep radial do radar (determinístico)
  const radarAngle = (frame * 5.2) % 360;

  return (
    <AbsoluteFill>
      <TechBackdrop accent="red" />
      <SafeStage
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 18,
          paddingBottom: 215,
          gap: 24,
          transform: `translate(${shake.x}px, ${shake.y}px)`,
        }}
      >
        <StatusBadge label="ALERTA CIBERNÉTICO • IA" tone="red" />

        <div
          style={{
            textAlign: "center",
            opacity: titleSpring,
            transform: `translateY(${(1 - titleSpring) * 18}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 66,
              lineHeight: 1.02,
              color: C.text,
              letterSpacing: -1.8,
              textTransform: "uppercase",
            }}
          >
            BANCOS EM
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 74,
              lineHeight: 1.02,
              color: C.red,
              letterSpacing: -2,
              textTransform: "uppercase",
              marginTop: 4,
            }}
          >
            ALERTA MÁXIMO
          </div>
        </div>

        {/* Mapa estilizado com radar vermelho */}
        <EditorialCard
          accentColor={C.red}
          style={{
            width: "100%",
            padding: "18px 20px",
            backgroundColor: "rgba(17, 24, 39, 0.92)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
              fontFamily: FONT_MONO,
              fontSize: 18,
              color: C.muted,
            }}
          >
            <span>RADAR GLOBAL // AMEAÇAS IA</span>
            <span style={{ color: C.red, fontWeight: 700 }}>NÍVEL CRÍTICO</span>
          </div>

          <svg width="100%" viewBox="0 0 820 400" style={{ display: "block" }}>
            <defs>
              <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={C.red} stopOpacity="0.28" />
                <stop offset="100%" stopColor={C.red} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Fundo do mapa com grade lat/lon */}
            <rect x={0} y={0} width={820} height={400} rx={12} fill="#070D1A" stroke={C.border} />
            {[80, 160, 240, 320].map((y) => (
              <line key={y} x1={0} y1={y} x2={820} y2={y} stroke={C.border} strokeWidth={1} strokeDasharray="4 6" />
            ))}
            {[164, 328, 492, 656].map((x) => (
              <line key={x} x1={x} y1={0} x2={x} y2={400} stroke={C.border} strokeWidth={1} strokeDasharray="4 6" />
            ))}

            {/* Silhuetas estilizadas dos continentes */}
            {/* América do Norte / EUA */}
            <path
              d="M95,95 L235,85 L270,145 L215,200 L150,195 L110,145 Z"
              fill="#1E293B"
              stroke={C.cyan}
              strokeOpacity={0.35}
              strokeWidth={2}
            />
            {/* América Latina */}
            <path
              d="M210,225 L285,235 L315,295 L270,365 L230,350 L218,285 Z"
              fill="#1E293B"
              stroke={C.cyan}
              strokeOpacity={0.35}
              strokeWidth={2}
            />
            {/* Europa */}
            <path
              d="M380,90 L485,85 L505,155 L435,175 L385,150 Z"
              fill="#1E293B"
              stroke={C.cyan}
              strokeOpacity={0.35}
              strokeWidth={2}
            />
            {/* África */}
            <path
              d="M395,195 L495,195 L515,275 L460,345 L410,285 Z"
              fill="#1E293B"
              stroke={C.borderLight}
              strokeWidth={1.5}
            />
            {/* Ásia */}
            <path
              d="M525,95 L725,105 L750,205 L665,245 L560,210 L520,150 Z"
              fill="#1E293B"
              stroke={C.cyan}
              strokeOpacity={0.35}
              strokeWidth={2}
            />

            {/* Círculos de radar concêntricos */}
            <circle cx={410} cy={200} r={175} fill="url(#radarGlow)" stroke={C.red} strokeOpacity={0.25} strokeWidth={1.5} />
            <circle cx={410} cy={200} r={115} fill="none" stroke={C.red} strokeOpacity={0.22} strokeWidth={1.5} />
            <g transform={`rotate(${radarAngle} 410 200)`}>
              <line x1={410} y1={200} x2={410} y2={25} stroke={C.red} strokeWidth={3} strokeOpacity={0.75} />
            </g>

            {/* Arcos de ataque entre regiões */}
            <path d="M645,175 Q420,55 185,155" fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray="8 6" strokeOpacity={0.7} />
            <path d="M645,175 Q530,90 430,135" fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray="8 6" strokeOpacity={0.7} />
            <path d="M430,135 Q340,220 265,295" fill="none" stroke={C.amber} strokeWidth={2} strokeDasharray="6 6" strokeOpacity={0.65} />

            {/* Hotspots com ondas de pulso */}
            {hotspots.map((h) => {
              const local = Math.max(0, frame - h.delay);
              const active = frame >= h.delay;
              const ringCycle = (local % 24) / 24;
              const ringR = 10 + ringCycle * 36;
              const ringOp = active ? (1 - ringCycle) * 0.85 : 0;

              return (
                <g key={h.id} opacity={active ? 1 : 0.2}>
                  <circle cx={h.x} cy={h.y} r={ringR} fill="none" stroke={C.red} strokeWidth={3} opacity={ringOp} />
                  <circle cx={h.x} cy={h.y} r={9} fill={C.red} stroke={C.text} strokeWidth={2} />
                  <rect x={h.x - 46} y={h.y + 14} width={92} height={24} rx={6} fill="rgba(11,17,32,0.9)" stroke={C.red} strokeWidth={1} />
                  <text
                    x={h.x}
                    y={h.y + 30}
                    textAnchor="middle"
                    fill={C.text}
                    fontFamily={FONT_MONO}
                    fontSize={13}
                    fontWeight={700}
                  >
                    {h.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </EditorialCard>
      </SafeStage>
    </AbsoluteFill>
  );
};

/**
 * CENA 2 (00:03.57–00:10.13 | 0–197 local) — CASO REAL + AUTONOMIA
 * "Só na China, hackers atingiram mais de cinquenta instituições de pagamento.
 *  Com IA autônoma, invasões acontecem em massa e em segundos."
 */
export const CasoChinaIaCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Contador animado de 0 até 50 (frames 12..58)
  const count = Math.round(
    interpolate(frame, [12, 58], [0, 50], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const barPct = interpolate(frame, [12, 62], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fase 2 (IA autônoma em massa): começa no frame local 106 (global 213)
  const massStart = 106;
  const massProgress = interpolate(frame, [massStart, massStart + 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shake = alertShake(frame, massStart, 8, 10, 31);

  const targets = [
    { label: "PAG-01", x: 110, y: 265, hitAt: 0.15 },
    { label: "PAG-02", x: 250, y: 290, hitAt: 0.30 },
    { label: "PAG-03", x: 400, y: 265, hitAt: 0.45 },
    { label: "PAG-04", x: 550, y: 290, hitAt: 0.60 },
    { label: "PAG-05", x: 690, y: 265, hitAt: 0.78 },
  ];

  const cardSpring = spring({ frame, fps, config: SPRING_UI });

  return (
    <AbsoluteFill>
      <TechBackdrop accent="red" />
      <SceneReveal>
        <SafeStage
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 16,
            paddingBottom: 215,
            gap: 22,
            transform: `translate(${shake.x}px, ${shake.y}px)`,
          }}
        >
          <StatusBadge label="INCIDENTE REAL • CHINA" tone="red" />

          {/* Card contador +50 INSTITUIÇÕES */}
          <EditorialCard
            accentColor={C.red}
            style={{
              width: "100%",
              transform: `scale(${0.94 + 0.06 * cardSpring})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                color: C.muted,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              INSTITUIÇÕES DE PAGAMENTO ATINGIDAS
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 16,
                marginTop: 8,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 108,
                  lineHeight: 0.95,
                  color: C.red,
                  letterSpacing: -3,
                }}
              >
                +{count}
              </span>
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 38,
                  color: C.text,
                  textTransform: "uppercase",
                }}
              >
                INSTITUIÇÕES
              </span>
            </div>

            {/* Barra vermelha de impacto */}
            <div
              style={{
                marginTop: 18,
                width: "100%",
                height: 16,
                backgroundColor: "#1E293B",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${barPct}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${C.amber}, ${C.red})`,
                  borderRadius: 999,
                }}
              />
            </div>
          </EditorialCard>

          {/* Gráfico de Rede: 1 nó de IA disparando conexões simultâneas */}
          <EditorialCard
            accentColor={frame >= massStart ? C.red : C.border}
            style={{ width: "100%", padding: "20px 22px" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.cyan,
                }}
              >
                ATAQUE EM MASSA // IA AUTÔNOMA
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: frame >= massStart ? C.red : C.muted,
                }}
              >
                {frame >= massStart ? "VELOCIDADE: SEGUNDOS" : "EM ESPERA"}
              </span>
            </div>

            <svg width="100%" viewBox="0 0 800 340" style={{ display: "block" }}>
              {/* Conexões do nó central IA para os 5 servidores */}
              {targets.map((t) => {
                const lineProg = interpolate(
                  massProgress,
                  [Math.max(0, t.hitAt - 0.18), t.hitAt],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );
                const hit = massProgress >= t.hitAt;
                const ex = 400 + (t.x - 400) * lineProg;
                const ey = 74 + (t.y - 74) * lineProg;

                return (
                  <g key={t.label}>
                    <line
                      x1={400}
                      y1={74}
                      x2={t.x}
                      y2={t.y}
                      stroke={C.border}
                      strokeWidth={2}
                      strokeDasharray="6 6"
                    />
                    {lineProg > 0 && (
                      <line
                        x1={400}
                        y1={74}
                        x2={ex}
                        y2={ey}
                        stroke={hit ? C.red : C.amber}
                        strokeWidth={4}
                      />
                    )}
                    {/* Nó do servidor bancário */}
                    <rect
                      x={t.x - 56}
                      y={t.y - 26}
                      width={112}
                      height={56}
                      rx={10}
                      fill={hit ? "rgba(239, 68, 68, 0.22)" : "#0F172A"}
                      stroke={hit ? C.red : C.cyan}
                      strokeWidth={2.5}
                    />
                    <text
                      x={t.x}
                      y={t.y - 2}
                      textAnchor="middle"
                      fill={C.text}
                      fontFamily={FONT_MONO}
                      fontSize={16}
                      fontWeight={700}
                    >
                      {t.label}
                    </text>
                    <text
                      x={t.x}
                      y={t.y + 18}
                      textAnchor="middle"
                      fill={hit ? C.red : C.cyan}
                      fontFamily={FONT_MONO}
                      fontSize={12}
                      fontWeight={700}
                    >
                      {hit ? "INVADIDO" : "ONLINE"}
                    </text>
                  </g>
                );
              })}

              {/* Nó Central: IA AUTÔNOMA */}
              <circle
                cx={400}
                cy={74}
                r={52}
                fill={frame >= massStart ? "rgba(239, 68, 68, 0.25)" : "rgba(56, 189, 248, 0.16)"}
                stroke={frame >= massStart ? C.red : C.cyan}
                strokeWidth={3.5}
              />
              <text
                x={400}
                y={68}
                textAnchor="middle"
                fill={C.text}
                fontFamily={FONT_DISPLAY}
                fontWeight={900}
                fontSize={22}
              >
                IA
              </text>
              <text
                x={400}
                y={90}
                textAnchor="middle"
                fill={frame >= massStart ? C.red : C.cyan}
                fontFamily={FONT_MONO}
                fontWeight={700}
                fontSize={13}
              >
                AUTÔNOMA
              </text>
            </svg>
          </EditorialCard>
        </SafeStage>
      </SceneReveal>
    </AbsoluteFill>
  );
};

/**
 * CENA 3 (00:10.13–00:16.53 | 0–192 local) — O RISCO DE APAGÃO
 * "O maior perigo? Um apagão de pagamentos. Mais de setenta por cento dos bancos centrais temem uma paralisação de vinte e quatro horas."
 */
export const RiscoApagaoCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Donut preenche até 72% (exibindo 70%+) entre frames 68..128
  const fillProg = interpolate(frame, [62, 122], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayPct = Math.round(
    interpolate(frame, [62, 122], [0, 70], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - fillProg);

  const offlineBlink = frame >= 30 && Math.floor(frame / 10) % 2 === 0;
  const cardSpring = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_SNAP });

  return (
    <AbsoluteFill>
      <TechBackdrop accent="red" />
      <SceneReveal>
        <SafeStage
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 16,
            paddingBottom: 215,
            gap: 22,
          }}
        >
          <StatusBadge label="RISCO SISTÊMICO • APAGÃO 24H" tone="red" />

          {/* Card principal: Donut 70%+ */}
          <EditorialCard
            accentColor={C.red}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <svg width={250} height={250} viewBox="0 0 250 250" style={{ flexShrink: 0 }}>
              <circle
                cx={125}
                cy={125}
                r={radius}
                fill="none"
                stroke="#1E293B"
                strokeWidth={22}
              />
              <circle
                cx={125}
                cy={125}
                r={radius}
                fill="none"
                stroke={C.red}
                strokeWidth={22}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 125 125)"
              />
              <text
                x={125}
                y={136}
                textAnchor="middle"
                fill={C.text}
                fontFamily={FONT_DISPLAY}
                fontWeight={900}
                fontSize={58}
              >
                {displayPct}%+
              </text>
            </svg>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  color: C.red,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                }}
              >
                PESQUISA OMFIF // BANCOS CENTRAIS
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 38,
                  lineHeight: 1.12,
                  color: C.text,
                  marginTop: 10,
                }}
              >
                Temem paralisação de{" "}
                <span style={{ color: C.red }}>24 horas</span> nos pagamentos
              </div>
            </div>
          </EditorialCard>

          {/* Grid inferior: Card "Apenas 8% têm pagamento offline" + Status Cartão/Pix OFFLINE 24H */}
          <div
            style={{
              display: "flex",
              gap: 20,
              width: "100%",
              opacity: cardSpring,
              transform: `translateY(${(1 - cardSpring) * 18}px)`,
            }}
          >
            {/* Card 8% */}
            <EditorialCard
              accentColor={C.amber}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  color: C.amber,
                  fontWeight: 700,
                }}
              >
                CONTINGÊNCIA
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 82,
                  lineHeight: 1,
                  color: C.amber,
                  margin: "12px 0",
                }}
              >
                8%
              </div>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 700,
                  fontSize: 26,
                  lineHeight: 1.22,
                  color: C.text,
                }}
              >
                Apenas 8% têm pagamento offline
              </div>
            </EditorialCard>

            {/* Card Cartão / Pix OFFLINE 24H */}
            <EditorialCard
              accentColor={C.red}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                backgroundColor: offlineBlink
                  ? "rgba(239, 68, 68, 0.16)"
                  : C.card,
              }}
            >
              <svg width={120} height={86} viewBox="0 0 120 86">
                <rect
                  x={6}
                  y={8}
                  width={108}
                  height={70}
                  rx={12}
                  fill="#0F172A"
                  stroke={C.red}
                  strokeWidth={3.5}
                />
                <rect x={6} y={24} width={108} height={14} fill={C.borderLight} />
                <rect x={18} y={50} width={34} height={12} rx={3} fill={C.muted} />
                {/* X vermelho de indisponível */}
                <line x1={26} y1={14} x2={94} y2={72} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
                <line x1={94} y1={14} x2={26} y2={72} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
              </svg>

              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 26,
                  color: C.muted,
                  letterSpacing: 1,
                }}
              >
                CARTÃO • PIX
              </div>

              <div
                style={{
                  backgroundColor: C.red,
                  color: C.text,
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: 22,
                  padding: "8px 16px",
                  borderRadius: 8,
                  letterSpacing: 1.2,
                }}
              >
                OFFLINE 24H
              </div>
            </EditorialCard>
          </div>
        </SafeStage>
      </SceneReveal>
    </AbsoluteFill>
  );
};

/**
 * CENA 4 (00:16.53–00:23.67 | 0–214 local) — EFEITO DOMINÓ E DINHEIRO FÍSICO
 * "Um único fornecedor invadido pode derrubar vários bancos juntos.
 *  O Banco Central Europeu já recomenda ter dinheiro em espécie para emergências."
 */
export const EfeitoDominoCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Efeito dominó começa no frame local 46 (global 542)
  const dominoStart = 46;
  const banks = [
    { name: "BANCO A", x: 115, dropAt: 52 },
    { name: "BANCO B", x: 305, dropAt: 64 },
    { name: "BANCO C", x: 495, dropAt: 76 },
    { name: "BANCO D", x: 685, dropAt: 88 },
  ];

  // Card BCE entra no frame local 108 (global 604)
  const bceSpring = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: SPRING_SNAP,
  });
  const shake = alertShake(frame, dominoStart, 8, 10, 47);

  return (
    <AbsoluteFill>
      <TechBackdrop accent="amber" />
      <SceneReveal>
        <SafeStage
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 16,
            paddingBottom: 215,
            gap: 24,
            transform: `translate(${shake.x}px, ${shake.y}px)`,
          }}
        >
          <StatusBadge label="EFEITO DOMINÓ • CONTÁGIO" tone="amber" />

          {/* Diagrama de Efeito Dominó: 1 fornecedor derrubando 4 bancos */}
          <EditorialCard accentColor={C.red} style={{ width: "100%", padding: "22px 20px" }}>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 18,
                color: C.muted,
                marginBottom: 12,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>PONTO ÚNICO DE FALHA</span>
              <span style={{ color: C.red, fontWeight: 700 }}>CASCATA ATIVA</span>
            </div>

            <svg width="100%" viewBox="0 0 800 320" style={{ display: "block" }}>
              {/* Conexões do fornecedor central aos 4 bancos */}
              {banks.map((b) => {
                const down = frame >= b.dropAt;
                return (
                  <g key={b.name}>
                    <line
                      x1={400}
                      y1={96}
                      x2={b.x}
                      y2={236}
                      stroke={down ? C.red : C.borderLight}
                      strokeWidth={down ? 4 : 2}
                      strokeDasharray={down ? undefined : "6 6"}
                    />
                    {/* Nó do banco */}
                    <rect
                      x={b.x - 76}
                      y={224}
                      width={152}
                      height={78}
                      rx={12}
                      fill={down ? "rgba(239, 68, 68, 0.22)" : "#0F172A"}
                      stroke={down ? C.red : C.cyan}
                      strokeWidth={2.5}
                    />
                    <text
                      x={b.x}
                      y={256}
                      textAnchor="middle"
                      fill={C.text}
                      fontFamily={FONT_DISPLAY}
                      fontWeight={800}
                      fontSize={20}
                    >
                      {b.name}
                    </text>
                    <text
                      x={b.x}
                      y={282}
                      textAnchor="middle"
                      fill={down ? C.red : C.cyan}
                      fontFamily={FONT_MONO}
                      fontWeight={700}
                      fontSize={15}
                    >
                      {down ? "OFFLINE" : "OPERANDO"}
                    </text>
                  </g>
                );
              })}

              {/* Fornecedor central */}
              <rect
                x={230}
                y={18}
                width={340}
                height={82}
                rx={14}
                fill={frame >= 12 ? "rgba(239, 68, 68, 0.26)" : "#111827"}
                stroke={C.red}
                strokeWidth={3.5}
              />
              <text
                x={400}
                y={54}
                textAnchor="middle"
                fill={C.text}
                fontFamily={FONT_DISPLAY}
                fontWeight={900}
                fontSize={26}
              >
                1 FORNECEDOR INVADIDO
              </text>
              <text
                x={400}
                y={82}
                textAnchor="middle"
                fill={C.red}
                fontFamily={FONT_MONO}
                fontWeight={700}
                fontSize={16}
              >
                STATUS: COMPROMETIDO
              </text>
            </svg>
          </EditorialCard>

          {/* Card editorial BCE com destaque âmbar */}
          <EditorialCard
            accentColor={C.amber}
            style={{
              width: "100%",
              backgroundColor: "rgba(245, 158, 11, 0.10)",
              opacity: frame >= 108 ? bceSpring : 0,
              transform: `translateY(${(1 - bceSpring) * 24}px)`,
              display: "flex",
              alignItems: "center",
              gap: 22,
            }}
          >
            {/* Ícone cédula / reserva física */}
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 16,
                backgroundColor: C.amberDim,
                border: `2px solid ${C.amber}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width={52} height={38} viewBox="0 0 52 38">
                <rect x={2} y={4} width={48} height={30} rx={5} fill="none" stroke={C.amber} strokeWidth={3} />
                <circle cx={26} cy={19} r={7} fill="none" stroke={C.amber} strokeWidth={3} />
                <line x1={9} y1={12} x2={9} y2={26} stroke={C.amber} strokeWidth={2.5} />
                <line x1={43} y1={12} x2={43} y2={26} stroke={C.amber} strokeWidth={2.5} />
              </svg>
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.amber,
                  letterSpacing: 1.2,
                }}
              >
                RECOMENDAÇÃO OFICIAL • EMERGÊNCIA
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 38,
                  lineHeight: 1.1,
                  color: C.text,
                  marginTop: 6,
                }}
              >
                BCE: reserva em dinheiro físico
              </div>
            </div>
          </EditorialCard>
        </SafeStage>
      </SceneReveal>
    </AbsoluteFill>
  );
};

/**
 * CENA 5 (00:23.67–00:30.00 | 0–190 local) — CUSTO BILIONÁRIO + FECHAMENTO
 * "A conta para blindar o sistema já chega a vinte e cinco bilhões de dólares.
 *  A IA acelerou o futuro — e o risco também."
 */
export const CustoFechamentoCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Barras animadas: US$ 12 bi -> US$ 25 bi (frames 12..82)
  const bar12 = interpolate(frame, [10, 42], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bar25 = interpolate(frame, [38, 84], [0, 25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fechamento entra no frame local 112 (global 822)
  const closeSpring = spring({
    frame: Math.max(0, frame - 112),
    fps,
    config: SPRING_SNAP,
  });
  const shake = alertShake(frame, 68, 8, 10, 73);

  return (
    <AbsoluteFill>
      <TechBackdrop accent="cyan" />
      <SceneReveal>
        <SafeStage
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 16,
            paddingBottom: 215,
            gap: 24,
            transform: `translate(${shake.x}px, ${shake.y}px)`,
          }}
        >
          <StatusBadge label="CUSTO DE BLINDAGEM • BCG" tone="cyan" />

          {/* Gráfico de Barras Comparativo: US$ 12 bi -> US$ 25 bi */}
          <EditorialCard accentColor={C.cyan} style={{ width: "100%", padding: "24px 28px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  color: C.muted,
                  fontWeight: 700,
                }}
              >
                GASTO ANUAL EM CIBERSEGURANÇA
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  color: C.red,
                  fontWeight: 700,
                }}
              >
                +108%
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-around",
                height: 310,
                paddingTop: 28,
                borderBottom: `2px solid ${C.borderLight}`,
              }}
            >
              {/* Barra 1: US$ 12 bi */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 240 }}>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 900,
                    fontSize: 40,
                    color: C.cyan,
                    marginBottom: 10,
                  }}
                >
                  US$ {Math.round(bar12)} bi
                </div>
                <div
                  style={{
                    width: 150,
                    height: Math.round((bar12 / 25) * 210),
                    background: `linear-gradient(180deg, ${C.cyan}, rgba(56,189,248,0.35))`,
                    borderRadius: "12px 12px 0 0",
                    border: `2px solid ${C.cyan}`,
                  }}
                />
              </div>

              {/* Barra 2: US$ 25 bi */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 260 }}>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 900,
                    fontSize: 48,
                    color: C.red,
                    marginBottom: 10,
                  }}
                >
                  US$ {Math.round(bar25)} bi
                </div>
                <div
                  style={{
                    width: 165,
                    height: Math.round((bar25 / 25) * 210),
                    background: `linear-gradient(180deg, ${C.red}, rgba(239,68,68,0.38))`,
                    borderRadius: "12px 12px 0 0",
                    border: `2px solid ${C.red}`,
                    boxShadow: "0 0 28px rgba(239, 68, 68, 0.35)",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                marginTop: 12,
                fontFamily: FONT_MONO,
                fontSize: 19,
                color: C.muted,
                fontWeight: 700,
              }}
            >
              <span>CICLO ANTERIOR</span>
              <span style={{ color: C.text }}>CENÁRIO ATUAL</span>
            </div>
          </EditorialCard>

          {/* Fechamento limpo */}
          <EditorialCard
            accentColor={C.red}
            style={{
              width: "100%",
              textAlign: "center",
              background:
                "linear-gradient(135deg, rgba(17,24,39,0.95) 0%, rgba(30,41,59,0.85) 100%)",
              opacity: frame >= 112 ? closeSpring : 0,
              transform: `scale(${0.92 + 0.08 * closeSpring})`,
              padding: "24px 26px",
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 38,
                lineHeight: 1.15,
                color: C.text,
                letterSpacing: 0.4,
                textTransform: "uppercase",
              }}
            >
              <span style={{ color: C.cyan }}>IA NA PRÁTICA</span> •{" "}
              <span style={{ color: C.red }}>SEGURANÇA EM ALERTA</span>
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_MONO,
                fontSize: 19,
                color: C.muted,
                letterSpacing: 1,
              }}
            >
              InfoMoney • BCE • OMFIF • BCG
            </div>
          </EditorialCard>
        </SafeStage>
      </SceneReveal>
    </AbsoluteFill>
  );
};
