import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALAVRAS, Palavra } from "./data";
import { C, CAPTION_TOP, FONT_BODY, SAFE } from "./tokens";

interface Grupo {
  palavras: Palavra[];
  start: number;
  end: number;
}

/** Blocos curtos de 2 a 3 palavras, quebrando em pontuação final. */
const montarGrupos = (ws: Palavra[]): Grupo[] => {
  const grupos: Grupo[] = [];
  let atual: Palavra[] = [];
  const fechar = () => {
    if (atual.length > 0) {
      grupos.push({
        palavras: atual,
        start: atual[0].start,
        end: atual[atual.length - 1].end,
      });
      atual = [];
    }
  };
  ws.forEach((w) => {
    atual.push(w);
    const fim = /[.?!]$/.test(w.word);
    const pausa = /[,;:]$/.test(w.word);
    if (fim || atual.length >= 3 || (atual.length >= 2 && pausa)) {
      fechar();
    }
  });
  fechar();

  const out: Grupo[] = [];
  grupos.forEach((g) => {
    const prev = out[out.length - 1];
    if (g.palavras.length === 1 && prev && prev.palavras.length < 3) {
      prev.palavras = [...prev.palavras, ...g.palavras];
      prev.end = g.end;
    } else {
      out.push({ ...g });
    }
  });
  return out;
};

const GRUPOS = montarGrupos(PALAVRAS);

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let idx = -1;
  for (let i = 0; i < GRUPOS.length; i++) {
    const prox = GRUPOS[i + 1];
    const fim = prox ? Math.min(prox.start, GRUPOS[i].end + 0.35) : GRUPOS[i].end + 0.45;
    if (t >= GRUPOS[i].start - 0.04 && t < fim) {
      idx = i;
      break;
    }
  }
  if (idx < 0) return null;

  const g = GRUPOS[idx];
  const entrada = interpolate(t, [g.start - 0.04, g.start + 0.08], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: CAPTION_TOP,
        paddingLeft: SAFE.left,
        paddingRight: SAFE.right,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px 14px",
          opacity: entrada,
          transform: `translateY(${(1 - entrada) * 10}px)`,
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.18,
          textAlign: "center",
          padding: "10px 22px",
          borderRadius: 18,
          background: "rgba(5, 7, 12, 0.58)",
        }}
      >
        {g.palavras.map((w, i) => {
          const ativa = t >= w.start && t < w.end + 0.08;
          const isHl = Boolean(w.highlight);
          const clean = w.word.replace(/^['"]+|['"]+$/g, "");
          return (
            <span
              key={`${w.word}-${i}`}
              style={{
                color: isHl ? "#DCFCE7" : C.text,
                opacity: ativa || isHl ? 1 : 0.85,
                padding: isHl ? "2px 14px" : "2px 2px",
                borderRadius: 10,
                border: isHl ? `2.5px solid ${C.green}` : "2.5px solid transparent",
                background: isHl ? "rgba(34, 197, 94, 0.14)" : "transparent",
                boxShadow: isHl ? "0 0 18px rgba(34, 197, 94, 0.35)" : "none",
                textShadow: "0 2px 10px rgba(0,0,0,0.85)",
              }}
            >
              {clean}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
