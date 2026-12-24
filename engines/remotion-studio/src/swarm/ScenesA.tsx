import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { C, CONTENT_W, FONT_BODY, FONT_MONO, FONT_TITLE, SAFE, SPRING } from "./tokens";
import { Pop, Whip, cardStyle, clamp01, useSp } from "./ui";

/* ───────────── CENA 1 — GANCHO (tipografia cinética + chat travado) ───────────── */

const CORTE = 62; // frame local do corte (whoosh)

const Bolha: React.FC<{ texto: string; lado: "u" | "ia"; i: number }> = ({ texto, lado, i }) => {
  const rot = (random(`bolha-rot-${i}`) - 0.5) * 5;
  const dx = (random(`bolha-dx-${i}`) - 0.5) * 30;
  return (
    <div
      style={{
        alignSelf: lado === "u" ? "flex-end" : "flex-start",
        maxWidth: 640,
        padding: "20px 26px",
        borderRadius: 24,
        background: lado === "u" ? C.blue : "#21262D",
        color: C.text,
        fontFamily: FONT_BODY,
        fontWeight: 600,
        fontSize: 34,
        transform: `rotate(${rot}deg) translateX(${dx}px)`,
        border: `2px solid ${lado === "u" ? "#2563EB" : C.border}`,
      }}
    >
      {texto}
    </div>
  );
};

export const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (f < CORTE) {
    const inv = [0, 1, 12, 13, 24, 25].includes(f);
    const sH = spring({ frame: f, fps, config: SPRING });
    const sE = spring({ frame: f - 7, fps, config: SPRING });
    const shake = f > 30 ? (random(`gancho-shake-${f}`) - 0.5) * 6 : 0;
    return (
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          background: inv ? "#FFFFFF" : "transparent",
          paddingLeft: SAFE.left,
          paddingRight: SAFE.right,
        }}
      >
        <div style={{ textAlign: "center", fontFamily: FONT_TITLE, fontWeight: 900, transform: `translateX(${shake}px)` }}>
          <div
            style={{
              fontSize: 232,
              lineHeight: 0.95,
              color: inv ? C.bg : C.blue,
              transform: `scale(${0.4 + 0.6 * sH})`,
              opacity: clamp01(sH, 0, 0.3),
              letterSpacing: -6,
            }}
          >
            HORAS
          </div>
          <div
            style={{
              fontSize: 120,
              lineHeight: 1,
              color: inv ? C.bg : C.text,
              transform: `scale(${0.4 + 0.6 * sE})`,
              opacity: clamp01(sE, 0, 0.3),
              letterSpacing: -3,
              marginTop: 10,
              // pisca em alto contraste
              ...(f > 36 && f % 10 < 3 ? { color: C.yellow } : {}),
            }}
          >
            EDITANDO?
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Parte B — janela de chat travada e bagunçada
  const g = f - CORTE;
  const slide = clamp01(g, 0, 8);
  const shakeX = (random(`chat-shake-x-${g}`) - 0.5) * 10;
  const shakeY = (random(`chat-shake-y-${g}`) - 0.5) * 6;
  const alertaOn = g % 12 < 8;
  const pontos = ".".repeat((Math.floor(g / 6) % 3) + 1);
  return (
    <AbsoluteFill style={{ paddingLeft: SAFE.left, paddingTop: SAFE.top + 20 }}>
      <div
        style={{
          width: CONTENT_W,
          transform: `translateX(${(1 - slide) * 900 + shakeX}px) translateY(${shakeY}px)`,
          filter: `blur(${(1 - slide) * 18}px)`,
        }}
      >
        <div style={{ ...cardStyle(C.red), overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "20px 26px", background: "#0B0F14", borderBottom: `2px solid ${C.border}` }}>
            {[C.red, C.yellow, C.green].map((c) => (
              <div key={c} style={{ width: 20, height: 20, borderRadius: 20, background: c }} />
            ))}
            <div style={{ marginLeft: 12, color: C.muted, fontFamily: FONT_MONO, fontSize: 26 }}>chat — uma única IA</div>
          </div>
          <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20, height: 700 }}>
            <Bolha i={0} lado="u" texto="faz o vídeo inteiro pra mim" />
            <Bolha i={1} lado="ia" texto="Claro! Roteiro, voz, animação, legenda..." />
            <Bolha i={2} lado="u" texto="e a legenda tá fora de sincronia" />
            <Bolha i={3} lado="ia" texto={`esqueci o roteiro. refazendo tudo${pontos}`} />
            <Bolha i={4} lado="u" texto="??? travou de novo" />
          </div>
        </div>
        <div
          style={{
            marginTop: 26,
            padding: "22px 28px",
            borderRadius: 22,
            background: alertaOn ? C.red : "#7F1D1D",
            color: "#fff",
            fontFamily: FONT_TITLE,
            fontWeight: 900,
            fontSize: 40,
            textAlign: "center",
            boxShadow: alertaOn ? `0 0 50px ${C.red}` : "none",
          }}
        >
          ⚠ ERRO: CONTEXTO ESTOUROU
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────── CENA 2 — SOLUÇÃO: ESTÚDIO SWARM (Bento Grid + linhas luminosas) ───────────── */

interface Modulo {
  nome: string;
  desc: string;
  icone: string;
  x: number;
  y: number;
  w: number;
}

const GX = SAFE.left;
const CARD_W = 436;
const GAP = 24;
const CARD_H = 200;
const MODULOS: Modulo[] = [
  { nome: "@diretor", desc: "Orquestra + briefing", icone: "🎬", x: GX, y: 640, w: CARD_W },
  { nome: "@roteirista", desc: "Roteiro + storyboard", icone: "✍️", x: GX + CARD_W + GAP, y: 640, w: CARD_W },
  { nome: "@audio-sync", desc: "Voz + Whisper + SFX", icone: "🎙️", x: GX, y: 640 + CARD_H + GAP, w: CARD_W },
  { nome: "@dev-motion", desc: "Cenas em Remotion", icone: "💻", x: GX + CARD_W + GAP, y: 640 + CARD_H + GAP, w: CARD_W },
  { nome: "@qa-render", desc: "Auditoria + render final", icone: "✅", x: GX, y: 640 + 2 * (CARD_H + GAP), w: CONTENT_W },
];

export const Solucao: React.FC = () => {
  const f = useCurrentFrame();
  const sFolder = useSp(14);
  const linha = clamp01(f, 80, 190);
  const centros = MODULOS.map((m) => ({ x: m.x + m.w / 2, y: m.y + CARD_H / 2 }));
  const pts = centros.map((c) => `${c.x},${c.y}`).join(" ");
  const expand = clamp01(f, 60, 90);

  return (
    <AbsoluteFill>
      {/* Janela Antigravity */}
      <div style={{ position: "absolute", left: SAFE.left, top: SAFE.top, width: CONTENT_W }}>
        <Pop delay={4}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {[C.red, C.yellow, C.green].map((c) => (
              <div key={c} style={{ width: 18, height: 18, borderRadius: 18, background: c }} />
            ))}
            <div style={{ marginLeft: 10, color: C.muted, fontFamily: FONT_MONO, fontSize: 26 }}>Antigravity — Swarm</div>
          </div>
        </Pop>
        <Pop delay={8}>
          <div style={{ fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 118, color: C.text, letterSpacing: -3, lineHeight: 1.05, marginTop: 6 }}>
            ESTÚDIO <span style={{ color: C.blue }}>SWARM</span>
          </div>
        </Pop>
      </div>

      {/* Pasta meu-estudio */}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 470,
          width: CONTENT_W,
          height: 130,
          ...cardStyle(C.blue),
          display: "flex",
          alignItems: "center",
          gap: 24,
          padding: "0 34px",
          transform: `scale(${0.6 + 0.4 * sFolder})`,
          opacity: clamp01(sFolder, 0, 0.3),
          boxShadow: `0 0 ${40 * expand}px rgba(59,130,246,0.55)`,
        }}
      >
        <div style={{ fontSize: 64 }}>{expand > 0.5 ? "📂" : "📁"}</div>
        <div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 800, color: C.text, fontSize: 48 }}>meu-estudio/</div>
          <div style={{ fontFamily: FONT_BODY, color: C.muted, fontSize: 26 }}>5 módulos • linha de montagem</div>
        </div>
      </div>

      {/* Linhas luminosas */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polyline
          points={pts}
          fill="none"
          stroke={C.blue}
          strokeWidth={14}
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - linha}
          opacity={0.35}
          style={{ filter: "blur(8px)" }}
        />
        <polyline
          points={pts}
          fill="none"
          stroke="#93C5FD"
          strokeWidth={4}
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - linha}
        />
      </svg>

      {/* Módulos */}
      {MODULOS.map((m, i) => (
        <div key={m.nome} style={{ position: "absolute", left: m.x, top: m.y, width: m.w, height: CARD_H }}>
          <Pop delay={62 + i * 14} style={{ width: "100%", height: "100%" }}>
            <div style={{ ...cardStyle(i === 4 ? C.green : C.border), height: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 22, padding: "0 30px" }}>
              <div style={{ fontSize: 62 }}>{m.icone}</div>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 800, color: C.text, fontSize: 38 }}>{m.nome}</div>
                <div style={{ fontFamily: FONT_BODY, color: C.muted, fontSize: 26, marginTop: 4 }}>{m.desc}</div>
              </div>
              <div style={{ marginLeft: "auto", fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 54, color: C.blue }}>{i + 1}</div>
            </div>
          </Pop>
        </div>
      ))}
    </AbsoluteFill>
  );
};

export const GanchoCena: React.FC = () => (
  <Whip>
    <Gancho />
  </Whip>
);
export const SolucaoCena: React.FC = () => (
  <Whip>
    <Solucao />
  </Whip>
);

// evita aviso de import não usado quando interpolate não é necessário
void interpolate;
