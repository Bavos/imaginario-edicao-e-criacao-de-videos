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
import { cena, segStart } from "./data";
import {
  C,
  CONTENT_W,
  FONT_BODY,
  FONT_MONO,
  FONT_TITLE,
  H,
  SAFE,
  SPRING,
  SPRING_SNAP,
  W,
} from "./tokens";
import { Kicker, Pop, SourceBadge, Whip, cardStyle, clamp01, useSp } from "./ui";

/* ═══════════════════ CENA 1 — GANCHO (+400% & 1 EM 5) ═══════════════════ */

const ProjetosRow: React.FC<{ startAt: number }> = ({ startAt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = f - startAt;
  const hitAt = 16; // momento do [SFX: impact]

  return (
    <div style={{ width: "100%", marginTop: 28 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 14,
          width: "100%",
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const isWinner = i === 2;
          const s = spring({ frame: local - i * 3, fps, config: SPRING_SNAP });
          const reveal = clamp01(local, hitAt, hitAt + 8);
          const failOp = isWinner ? 0 : reveal;
          const winGlow = isWinner ? reveal : 0;
          const shake =
            !isWinner && local >= hitAt && local < hitAt + 10
              ? (random(`fail-shake-${i}-${local}`) - 0.5) * 10
              : 0;

          const border = isWinner
            ? winGlow > 0.2
              ? C.green
              : C.border
            : failOp > 0.2
              ? C.red
              : C.border;
          const bg = isWinner && winGlow > 0.2 ? "rgba(16, 185, 129, 0.14)" : C.card;

          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: 210,
                borderRadius: 24,
                background: bg,
                border: `3px solid ${border}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                position: "relative",
                transform: `scale(${Math.max(0, s) * (isWinner && winGlow > 0.2 ? 1.07 : 1)}) translateX(${shake}px)`,
                opacity: isWinner ? 1 : 1 - failOp * 0.42,
                boxShadow: isWinner
                  ? `0 0 ${46 * winGlow}px rgba(16, 185, 129, 0.6)`
                  : "0 8px 24px rgba(0, 0, 0, 0.35)",
              }}
            >
              {/* Ícone minimalista de pasta/projeto */}
              <svg width={58} height={58} viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"
                  stroke={isWinner && winGlow > 0.2 ? C.green : failOp > 0.2 ? C.muted : C.blue}
                  strokeWidth={2}
                  fill={
                    isWinner && winGlow > 0.2
                      ? "rgba(16, 185, 129, 0.25)"
                      : "rgba(59, 130, 246, 0.12)"
                  }
                />
              </svg>

              {/* Status X ou Check */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 48,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_TITLE,
                  fontWeight: 900,
                  fontSize: 30,
                  background: isWinner
                    ? winGlow > 0.15
                      ? C.green
                      : C.border
                    : failOp > 0.15
                      ? C.red
                      : C.border,
                  color: isWinner ? "#04130D" : "#FFFFFF",
                  transform: `scale(${0.7 + 0.3 * reveal})`,
                }}
              >
                {isWinner ? (winGlow > 0.15 ? "✓" : "•") : failOp > 0.15 ? "✕" : "•"}
              </div>

              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: isWinner && winGlow > 0.2 ? C.green : C.muted,
                }}
              >
                P{i + 1}
              </div>
            </div>
          );
        })}
      </div>

      {/* Destaque resumo abaixo dos ícones */}
      <Pop delay={startAt + 18}>
        <div
          style={{
            marginTop: 34,
            ...cardStyle(C.green),
            background: "rgba(16, 185, 129, 0.1)",
            padding: "24px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONT_TITLE,
                fontWeight: 900,
                fontSize: 54,
                color: C.green,
                lineHeight: 1.05,
              }}
            >
              1 EM 5
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: 28,
                color: C.text,
                marginTop: 4,
              }}
            >
              projetos dão retorno positivo
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 800,
              fontSize: 44,
              color: C.red,
              padding: "10px 18px",
              borderRadius: 16,
              background: C.redSoft,
              border: `2px solid ${C.red}`,
            }}
          >
            80% ✕
          </div>
        </div>
      </Pop>
    </div>
  );
};

const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = cena("gancho").frame_inicio;
  const splitAt = segStart(1) - c0; // início da 2ª frase ("mas só 1 em cada 5...")

  const count = Math.round(
    interpolate(f, [6, Math.max(40, splitAt - 18)], [0, 400], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
  );
  const sBig = useSp(0);
  const compacto = clamp01(f, splitAt - 6, splitAt + 12);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SAFE.top + 10,
          width: CONTENT_W,
        }}
      >
        <Kicker label="ROI de IA • 2026" color={C.blue} />

        {/* Contador +400% */}
        <div
          style={{
            marginTop: 26,
            ...cardStyle(C.blue),
            padding: compacto > 0.5 ? "26px 34px" : "56px 38px",
            display: "flex",
            flexDirection: "column",
            alignItems: compacto > 0.5 ? "flex-start" : "center",
            boxShadow: `0 0 ${48 - compacto * 20}px rgba(59, 130, 246, 0.35)`,
            transform: `scale(${0.86 + 0.14 * sBig})`,
            transformOrigin: "center top",
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 26,
              color: C.muted,
              textTransform: "uppercase",
              letterSpacing: 1.5,
            }}
          >
            Uso de IA nas empresas
          </div>
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 900,
              fontSize: interpolate(compacto, [0, 1], [186, 112], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              lineHeight: 0.98,
              color: C.blue,
              letterSpacing: -5,
              marginTop: 8,
            }}
          >
            +{count}%
          </div>
        </div>

        {/* Grade de 5 projetos */}
        {f >= splitAt - 8 ? <ProjetosRow startAt={splitAt - 4} /> : null}
      </div>

      <SourceBadge source="Fonte: Gartner (2026) • InfoMoney" />
    </AbsoluteFill>
  );
};

/* ═══════════════════ CENA 2 — GAP DE PRODUTIVIDADE (50% vs 16%) ═══════════════════ */

const Gap: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = cena("gap").frame_inicio;
  const realAt = segStart(3) - c0; // início de "mas o ganho real é de apenas 16%"

  const pProm = interpolate(f, [12, 56], [0, 50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pReal = interpolate(f, [realAt - 4, realAt + 28], [0, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  const maxBarH = 440;
  const hProm = (pProm / 55) * maxBarH;
  const hReal = (pReal / 55) * maxBarH;

  const stalled = f >= realAt + 24;
  const shakeX =
    stalled && f < realAt + 38
      ? (random(`gap-stall-${f}`) - 0.5) * 12
      : 0;
  const pulse = stalled ? 0.55 + 0.45 * Math.sin((f - realAt) / 4) : 0;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SAFE.top + 10,
          width: CONTENT_W,
        }}
      >
        <Kicker label="O Gap Real" color={C.red} />

        <Pop delay={2}>
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 900,
              fontSize: 70,
              lineHeight: 1.04,
              color: C.text,
              letterSpacing: -2,
              marginTop: 20,
            }}
          >
            PROMESSA <span style={{ color: C.muted }}>VS.</span>{" "}
            <span style={{ color: C.red }}>REALIDADE</span>
          </div>
        </Pop>

        {/* Card do Gráfico de Barras */}
        <Pop delay={6}>
          <div
            style={{
              marginTop: 28,
              ...cardStyle(C.border),
              padding: "36px 38px 34px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 26,
                fontWeight: 600,
                color: C.muted,
                marginBottom: 20,
              }}
            >
              Ganho de produtividade reportado (%)
            </div>

            {/* Área do gráfico com linhas de grade */}
            <div
              style={{
                position: "relative",
                height: maxBarH + 92,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-around",
                paddingTop: 48,
                paddingBottom: 62,
                boxSizing: "border-box",
              }}
            >
              {[0, 25, 50].map((val) => {
                const bottomPx = 62 + (val / 55) * maxBarH;
                return (
                  <div
                    key={val}
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: bottomPx,
                      borderBottom: `1.5px dashed ${C.border}`,
                      display: "flex",
                      justifyContent: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 20,
                        color: C.muted,
                        transform: "translateY(-24px)",
                        background: C.card,
                        paddingRight: 8,
                      }}
                    >
                      {val}%
                    </span>
                  </div>
                );
              })}

              {/* Barra PROMESSA (50%) */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 240,
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_TITLE,
                    fontWeight: 900,
                    fontSize: 64,
                    color: C.muted,
                    marginBottom: 10,
                  }}
                >
                  {Math.round(pProm)}%
                </div>
                <div
                  style={{
                    width: 190,
                    height: hProm,
                    borderRadius: "20px 20px 8px 8px",
                    backgroundImage:
                      "repeating-linear-gradient(-45deg, rgba(139,148,158,0.22) 0px, rgba(139,148,158,0.22) 10px, rgba(48,54,61,0.3) 10px, rgba(48,54,61,0.3) 20px)",
                    border: `4px dashed ${C.muted}`,
                    boxSizing: "border-box",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 8,
                    fontFamily: FONT_MONO,
                    fontWeight: 800,
                    fontSize: 26,
                    color: C.muted,
                    letterSpacing: 1,
                  }}
                >
                  PROMESSA
                </div>
              </div>

              {/* Barra REALIDADE (16%) */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 240,
                  zIndex: 2,
                  transform: `translateX(${shakeX}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_TITLE,
                    fontWeight: 900,
                    fontSize: 68,
                    color: C.red,
                    marginBottom: 10,
                    textShadow: stalled ? `0 0 ${24 * pulse}px rgba(239,68,68,0.75)` : "none",
                  }}
                >
                  {Math.round(pReal)}%
                </div>
                <div
                  style={{
                    width: 190,
                    height: hReal,
                    borderRadius: "20px 20px 8px 8px",
                    background: "linear-gradient(180deg, #F87171 0%, #EF4444 55%, #991B1B 100%)",
                    border: `3px solid ${C.red}`,
                    boxShadow: `0 0 ${32 * pulse}px rgba(239, 68, 68, 0.55)`,
                    boxSizing: "border-box",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 8,
                    fontFamily: FONT_MONO,
                    fontWeight: 800,
                    fontSize: 26,
                    color: C.red,
                    letterSpacing: 1,
                  }}
                >
                  REALIDADE
                </div>
              </div>
            </div>

            {/* Alerta do Gap */}
            {stalled ? (
              <Pop delay={realAt + 24}>
                <div
                  style={{
                    marginTop: 10,
                    padding: "16px 24px",
                    borderRadius: 18,
                    background: C.redSoft,
                    border: `2.5px solid ${C.red}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 14,
                    fontFamily: FONT_TITLE,
                    fontWeight: 900,
                    fontSize: 32,
                    color: C.red,
                    boxShadow: `0 0 ${26 * pulse}px rgba(239,68,68,0.35)`,
                  }}
                >
                  <span>⚠</span>
                  <span>GAP DE −34 PONTOS PERCENTUAIS</span>
                </div>
              </Pop>
            ) : null}
          </div>
        </Pop>
      </div>

      <SourceBadge source="Fonte: Gartner • CIO Conference 2026" />
    </AbsoluteFill>
  );
};

/* ═══════════════════ CENA 3 — O QUE MUDA EM 2027 (BENTO GRID) ═══════════════════ */

const TrendCard: React.FC<{
  delay: number;
  num: string;
  titulo: string;
  sub: string;
  accent: string;
  icon: React.ReactNode;
}> = ({ delay, num, titulo, sub, accent, icon }) => (
  <Pop delay={delay}>
    <div
      style={{
        ...cardStyle(accent),
        padding: "24px 28px",
        display: "flex",
        alignItems: "center",
        gap: 24,
        boxShadow: `0 12px 32px rgba(0,0,0,0.45), 0 0 24px ${accent}26`,
      }}
    >
      <div
        style={{
          width: 78,
          height: 78,
          borderRadius: 20,
          background: `${accent}22`,
          border: `2px solid ${accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flex: "none",
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: FONT_TITLE,
            fontWeight: 900,
            fontSize: 38,
            color: C.text,
            lineHeight: 1.08,
          }}
        >
          {titulo}
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 600,
            fontSize: 26,
            color: C.muted,
            marginTop: 4,
          }}
        >
          {sub}
        </div>
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontWeight: 800,
          fontSize: 34,
          color: accent,
        }}
      >
        {num}
      </div>
    </div>
  </Pop>
);

const Tendencias: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = cena("tendencias").frame_inicio;
  const d1 = segStart(5) - c0; // Resultado > Horas
  const d2 = segStart(6) - c0; // Agentes de Compra
  const d3 = segStart(7) - c0; // Dados Próprios
  const d4 = segStart(8) - c0; // Alerta 63% -> 15%

  const bar63 = interpolate(f, [d4 + 6, d4 + 34], [0, 63], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const bar15 = interpolate(f, [d4 + 12, d4 + 38], [0, 15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const alertPulse = f >= d4 ? 0.55 + 0.45 * Math.sin((f - d4) / 4) : 0;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SAFE.top + 4,
          width: CONTENT_W,
        }}
      >
        <Kicker label="Tendências 2027" color={C.blue} />

        <Pop delay={2}>
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 900,
              fontSize: 66,
              lineHeight: 1.04,
              color: C.text,
              letterSpacing: -2,
              marginTop: 16,
              marginBottom: 22,
            }}
          >
            O QUE MUDA EM <span style={{ color: C.blue }}>2027</span>
          </div>
        </Pop>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <TrendCard
            delay={d1}
            num="01"
            titulo="Resultado > Horas"
            sub="Service as Software"
            accent={C.blue}
            icon={
              <svg width={40} height={40} viewBox="0 0 24 24" fill="none">
                <path d="M4 17l6-6 4 4 6-8" stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
                <path d="M15 7h5v5" stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />

          <TrendCard
            delay={d2}
            num="02"
            titulo="Agentes de Compra"
            sub="E-commerce autônomo"
            accent="#38BDF8"
            icon={
              <svg width={40} height={40} viewBox="0 0 24 24" fill="none">
                <path d="M6 6h15l-1.5 9H7.5L6 6z" stroke="#38BDF8" strokeWidth={2.4} strokeLinejoin="round" />
                <circle cx={9} cy={20} r={1.8} fill="#38BDF8" />
                <circle cx={18} cy={20} r={1.8} fill="#38BDF8" />
                <path d="M3 4h2l1 2" stroke="#38BDF8" strokeWidth={2.4} strokeLinecap="round" />
              </svg>
            }
          />

          <TrendCard
            delay={d3}
            num="03"
            titulo="Dados Próprios"
            sub="Vantagem competitiva real"
            accent={C.green}
            icon={
              <svg width={40} height={40} viewBox="0 0 24 24" fill="none">
                <ellipse cx={12} cy={6} rx={8} ry={3} stroke={C.green} strokeWidth={2.4} />
                <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke={C.green} strokeWidth={2.4} />
                <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke={C.green} strokeWidth={2.4} />
              </svg>
            }
          />

          {/* Card 4 — Alerta Governança */}
          <Pop delay={d4}>
            <div
              style={{
                ...cardStyle(C.red),
                background: "rgba(239, 68, 68, 0.1)",
                padding: "24px 28px",
                boxShadow: `0 0 ${34 * alertPulse}px rgba(239, 68, 68, 0.4)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: FONT_TITLE,
                  fontWeight: 900,
                  fontSize: 32,
                  color: C.text,
                  marginBottom: 16,
                }}
              >
                <span style={{ color: C.red }}>⚠</span>
                <span>
                  <span style={{ color: C.blue }}>63%</span> querem IA agêntica → Só{" "}
                  <span style={{ color: C.red }}>15%</span> têm governança
                </span>
              </div>

              {/* Barra 63% */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
                <span style={{ width: 150, fontFamily: FONT_MONO, fontSize: 22, color: C.muted, fontWeight: 700 }}>
                  QUEREM
                </span>
                <div style={{ flex: 1, height: 26, borderRadius: 99, background: "#0D1117", overflow: "hidden", border: `1.5px solid ${C.border}` }}>
                  <div style={{ width: `${bar63}%`, height: "100%", background: C.blue, borderRadius: 99 }} />
                </div>
                <span style={{ width: 68, textAlign: "right", fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800, color: C.blue }}>
                  {Math.round(bar63)}%
                </span>
              </div>

              {/* Barra 15% */}
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ width: 150, fontFamily: FONT_MONO, fontSize: 22, color: C.muted, fontWeight: 700 }}>
                  PRONTOS
                </span>
                <div style={{ flex: 1, height: 26, borderRadius: 99, background: "#0D1117", overflow: "hidden", border: `1.5px solid ${C.border}` }}>
                  <div style={{ width: `${bar15}%`, height: "100%", background: C.red, borderRadius: 99 }} />
                </div>
                <span style={{ width: 68, textAlign: "right", fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800, color: C.red }}>
                  {Math.round(bar15)}%
                </span>
              </div>
            </div>
          </Pop>
        </div>
      </div>

      <SourceBadge source="Fonte: Quality Digital / Gartner • InfoMoney" />
    </AbsoluteFill>
  );
};

/* ═══════════════════ CENA 4 — CONCLUSÃO E CTA ═══════════════════ */

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = cena("cta").frame_inicio;
  const brandAt = segStart(10) - c0; // início de "Iamazing School."
  const subAt = segStart(11) - c0; // início de "IA aprendido de verdade."

  // Morph suave entre frase-tese e tela final
  const phase = clamp01(f, brandAt - 12, brandAt + 4);
  const thesisOp = 1 - phase;
  const brandOp = phase;

  const sThesis = spring({ frame: f - 2, fps, config: SPRING });
  const sBrand1 = spring({ frame: f - brandAt, fps, config: SPRING });
  const sBrand2 = spring({ frame: f - (brandAt + 6), fps, config: SPRING });
  const sSub = spring({ frame: f - subAt, fps, config: SPRING });
  const pulso = 1 + 0.015 * Math.sin(f / 8);

  return (
    <AbsoluteFill>
      {/* Glow radial de fundo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 46% 42%, rgba(59,130,246,${0.18 + 0.22 * brandOp}), transparent 62%)`,
        }}
      />

      {/* Parte A: IA = Força de Trabalho | Humano = Comando */}
      {thesisOp > 0.02 ? (
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            top: SAFE.top + 130,
            width: CONTENT_W,
            opacity: thesisOp,
            transform: `scale(${(0.88 + 0.12 * sThesis) * (1 - phase * 0.14)}) translateY(${-phase * 40}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div
            style={{
              ...cardStyle(C.blue),
              padding: "46px 40px",
              textAlign: "center",
              boxShadow: "0 0 40px rgba(59,130,246,0.28)",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 700, color: C.blue, letterSpacing: 2 }}>
              INTELIGÊNCIA ARTIFICIAL
            </div>
            <div style={{ fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 64, color: C.text, marginTop: 10 }}>
              IA = Força de Trabalho
            </div>
          </div>

          <div
            style={{
              ...cardStyle(C.green),
              background: "rgba(16, 185, 129, 0.1)",
              padding: "46px 40px",
              textAlign: "center",
              boxShadow: "0 0 44px rgba(16,185,129,0.3)",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 700, color: C.green, letterSpacing: 2 }}>
              DECISÃO &amp; GOVERNANÇA
            </div>
            <div style={{ fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 64, color: C.text, marginTop: 10 }}>
              Humano = Comando
            </div>
          </div>
        </div>
      ) : null}

      {/* Parte B: Tela Final IAMAZING SCHOOL */}
      {brandOp > 0.02 ? (
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            top: SAFE.top + 160,
            width: CONTENT_W,
            textAlign: "center",
            opacity: brandOp,
            transform: `scale(${pulso})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_TITLE,
              fontWeight: 900,
              fontSize: 138,
              lineHeight: 0.94,
              color: C.text,
              letterSpacing: -6,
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
              fontSize: 138,
              lineHeight: 0.94,
              color: C.blue,
              letterSpacing: -6,
              transform: `scale(${0.6 + 0.4 * sBrand2})`,
              opacity: clamp01(sBrand2, 0, 0.3),
            }}
          >
            SCHOOL
          </div>
          <div
            style={{
              marginTop: 42,
              fontFamily: FONT_TITLE,
              fontWeight: 800,
              fontSize: 58,
              color: C.yellow,
              letterSpacing: -1,
              transform: `scale(${0.7 + 0.3 * sSub}) translateY(${(1 - sSub) * 30}px)`,
              opacity: clamp01(sSub, 0, 0.3),
            }}
          >
            IA aprendido de verdade.
          </div>
        </div>
      ) : null}

      {/* Partículas determinísticas sutis */}
      {Array.from({ length: 16 }).map((_, i) => {
        const px = random(`roi-p-x-${i}`) * (W - SAFE.right - 20);
        const py0 = random(`roi-p-y-${i}`) * H;
        const vel = 0.6 + random(`roi-p-v-${i}`) * 1.4;
        const y = (py0 - f * vel * 2 + H * 4) % H;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: y,
              width: 7,
              height: 7,
              borderRadius: 7,
              background: i % 2 === 0 ? C.blue : C.green,
              opacity: 0.28,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const GanchoCena: React.FC = () => (
  <Whip disable>
    <Gancho />
  </Whip>
);

export const GapCena: React.FC = () => (
  <Whip>
    <Gap />
  </Whip>
);

export const TendenciasCena: React.FC = () => (
  <Whip>
    <Tendencias />
  </Whip>
);

export const CtaCena: React.FC = () => (
  <Whip>
    <Cta />
  </Whip>
);
