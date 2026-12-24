import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { CENAS_AGENTES_INICIO } from "./cues";
import { segStart } from "./data";
import { C, CONTENT_W, FONT_BODY, FONT_MONO, FONT_TITLE, SAFE } from "./tokens";
import { CheckBadge, Pop, Whip, cardStyle, clamp01, useSp } from "./ui";

const TYPE_START = 6; // frame local do 1º caractere (sincroniza com SFX de digitação)
const TYPE_STEP = 8;
const ENTER_AT = 63;
const COMANDO = "/video";

/* mini-visuais de cada agente */

const MiniSafeZone: React.FC = () => {
  const f = useCurrentFrame();
  const dash = (f * 0.8) % 20;
  return (
    <svg width={110} height={170} viewBox="0 0 110 170">
      <rect x={4} y={4} width={102} height={162} rx={14} fill="#0D1117" stroke={C.border} strokeWidth={3} />
      <rect x={14} y={30} width={74} height={102} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="8 6" strokeDashoffset={-dash} />
      <rect x={20} y={118} width={60} height={8} rx={4} fill={C.yellow} />
    </svg>
  );
};

const MiniAtos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-end", height: 110 }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const p = clamp01(f, 6 + i * 8, 22 + i * 8);
        const h = [40, 62, 96, 78, 54][i];
        return (
          <div key={i} style={{ width: 28, height: h * p, background: i === 2 ? C.yellow : C.blue, borderRadius: 8, opacity: 0.4 + 0.6 * p }} />
        );
      })}
    </div>
  );
};

const MiniOnda: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div>
      <div style={{ display: "flex", gap: 5, alignItems: "center", height: 84 }}>
        {Array.from({ length: 16 }).map((_, i) => {
          const base = 0.35 + random(`onda-${i}`) * 0.65;
          const h = 14 + 64 * base * Math.abs(Math.sin(f / 4 + i * 0.7));
          return <div key={i} style={{ width: 9, height: h, borderRadius: 6, background: C.blue }} />;
        })}
      </div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: C.green, marginTop: 6 }}>
        {`{"word":"Whisper",`}
        <br />
        {` "start":${(f / 30).toFixed(2)}}`}
      </div>
    </div>
  );
};

const CODIGO = [
  "const f = useCurrentFrame();",
  "const s = spring({ frame: f,",
  "  fps, config: { damping: 12 }});",
  "const o = interpolate(f,",
  "  [0, 20], [0, 1],",
  "  { extrapolateRight: 'clamp' });",
  "return <AbsoluteFill>",
  "  <Title scale={s} />",
  "  <Audio src={voz} />",
  "</AbsoluteFill>;",
];

const MiniCodigo: React.FC = () => {
  const f = useCurrentFrame();
  const ty = -((f * 3) % (CODIGO.length * 26));
  return (
    <div style={{ width: 300, height: 118, overflow: "hidden", background: "#0D1117", borderRadius: 14, border: `2px solid ${C.border}`, padding: "8px 12px", boxSizing: "border-box" }}>
      <div style={{ transform: `translateY(${ty}px)`, fontFamily: FONT_MONO, fontSize: 18, color: "#79C0FF", lineHeight: "26px", whiteSpace: "pre" }}>
        {[...CODIGO, ...CODIGO].join("\n")}
      </div>
    </div>
  );
};

interface AgenteDef {
  nome: string;
  desc: string;
  icone: string;
  visual: React.ReactNode;
  seg: number;
}

const AGENTES: AgenteDef[] = [
  { nome: "@diretor", desc: "Briefing + Safe Zones", icone: "🎬", visual: <MiniSafeZone />, seg: 3 },
  { nome: "@roteirista", desc: "Ritmo + 5 Atos", icone: "✍️", visual: <MiniAtos />, seg: 4 },
  { nome: "@audio-sync", desc: "Onda sonora + JSON Whisper", icone: "🎙️", visual: <MiniOnda />, seg: 5 },
  { nome: "@dev-motion", desc: "Código React/Remotion", icone: "💻", visual: <MiniCodigo />, seg: 6 },
];

const CARD_H = 190;
const CARD_TOP = 470;
const CARD_GAP = 22;

const AgenteCard: React.FC<{ def: AgenteDef; top: number; cue: number }> = ({ def, top, cue }) => {
  const f = useCurrentFrame();
  const aceso = f >= cue;
  const ok = f >= cue + 26;
  const glow = aceso && !ok ? 0.5 + 0.5 * Math.sin((f - cue) / 2) : 0;
  const borda = ok ? C.green : aceso ? C.blue : C.border;
  return (
    <div style={{ position: "absolute", left: SAFE.left, top, width: CONTENT_W, height: CARD_H }}>
      <Pop delay={cue - 4} style={{ width: "100%", height: "100%" }}>
        <div
          style={{
            ...cardStyle(borda),
            height: "100%",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "0 30px",
            position: "relative",
            boxShadow: `0 14px 44px rgba(0,0,0,0.5), 0 0 ${glow * 40}px ${C.blue}`,
          }}
        >
          <div style={{ fontSize: 62 }}>{def.icone}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 800, color: C.text, fontSize: 40 }}>{def.nome}</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.muted, fontSize: 27, marginTop: 4 }}>{def.desc}</div>
          </div>
          <div style={{ marginRight: 54 }}>{def.visual}</div>
          <div style={{ position: "absolute", top: 14, right: 14 }}>{ok ? <CheckBadge delay={cue + 26} size={46} /> : null}</div>
        </div>
      </Pop>
    </div>
  );
};

export const Agentes: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 34], [1.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const nChars = f < TYPE_START ? 0 : Math.min(COMANDO.length, Math.floor((f - TYPE_START) / TYPE_STEP) + 1);
  const enter = f >= ENTER_AT;
  const flash = clamp01(f, ENTER_AT, ENTER_AT + 6) * (1 - clamp01(f, ENTER_AT + 6, ENTER_AT + 16));
  const cursor = Math.floor(f / 8) % 2 === 0;
  const sBar = useSp(0);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SAFE.top + 10,
          width: CONTENT_W,
          height: 130,
          transform: `scale(${zoom * (0.9 + 0.1 * sBar)})`,
          transformOrigin: "50% 0%",
        }}
      >
        <div
          style={{
            ...cardStyle(enter ? C.green : C.blue),
            height: "100%",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            padding: "0 34px",
            gap: 20,
            boxShadow: `0 0 ${30 + flash * 60}px rgba(59,130,246,${0.35 + flash * 0.5})`,
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 52, color: C.green, fontWeight: 800 }}>❯</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 62, color: C.yellow, fontWeight: 800 }}>
            {COMANDO.slice(0, nChars)}
            {!enter && cursor ? <span style={{ color: C.text }}>▌</span> : null}
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontFamily: FONT_MONO,
              fontSize: 28,
              color: enter ? C.green : C.muted,
              border: `2px solid ${enter ? C.green : C.border}`,
              borderRadius: 12,
              padding: "6px 16px",
              transform: `scale(${1 + flash * 0.25})`,
            }}
          >
            ⏎ Enter
          </span>
        </div>
      </div>

      {AGENTES.map((a, i) => (
        <AgenteCard key={a.nome} def={a} top={CARD_TOP + i * (CARD_H + CARD_GAP)} cue={segStart(a.seg) - CENAS_AGENTES_INICIO} />
      ))}
    </AbsoluteFill>
  );
};

export const AgentesCena: React.FC = () => (
  <Whip>
    <Agentes />
  </Whip>
);

void FONT_TITLE;
