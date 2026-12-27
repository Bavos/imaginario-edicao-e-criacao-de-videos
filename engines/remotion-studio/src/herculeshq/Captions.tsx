import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALAVRAS, Palavra } from "./data";
import { C, FONT_COMIC, SAFE } from "./tokens";

interface Grupo {
  palavras: Palavra[];
  start: number;
  end: number;
}

/** Agrupa palavras em blocos curtos de 2 a 4 palavras (determinístico). */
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
    const fimFrase = /[.?!:]$/.test(w.word);
    const pausaVirgula = /,$/.test(w.word) && atual.length >= 2;
    const limite = atual.length >= 3;
    if (fimFrase || pausaVirgula || limite) {
      fechar();
    }
  });
  fechar();

  const out: Grupo[] = [];
  grupos.forEach((g) => {
    const prev = out[out.length - 1];
    if (g.palavras.length === 1 && prev && prev.palavras.length < 4) {
      prev.palavras = [...prev.palavras, ...g.palavras];
      prev.end = g.end;
    } else {
      out.push({ ...g });
    }
  });
  return out;
};

const GRUPOS = montarGrupos(PALAVRAS);

/** Legenda em estilo caixa retangular amarela de narrador de quadrinhos com borda preta grossa. */
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let idx = -1;
  for (let i = 0; i < GRUPOS.length; i++) {
    const prox = GRUPOS[i + 1];
    const fim = prox ? Math.min(prox.start, GRUPOS[i].end + 0.3) : GRUPOS[i].end + 0.45;
    if (t >= GRUPOS[i].start - 0.04 && t < fim) {
      idx = i;
      break;
    }
  }
  if (idx < 0) return null;

  const g = GRUPOS[idx];
  const entrada = interpolate(t, [g.start - 0.04, g.start + 0.06], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: SAFE.bottom + 14, // Centralizada acima da safe zone de 22%
        paddingLeft: SAFE.left,
        paddingRight: SAFE.right,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "6px 12px",
          backgroundColor: C.yellow,
          border: `6px solid ${C.ink}`,
          boxShadow: `9px 9px 0px ${C.ink}`,
          padding: "13px 22px",
          opacity: entrada,
          transform: `scale(${0.9 + 0.1 * entrada})`,
          maxWidth: "100%",
        }}
      >
        {g.palavras.map((w, i) => {
          const ativa = t >= w.start - 0.02 && t < w.end + 0.04;
          const passada = t >= w.end + 0.04;
          const clean = w.word.replace(/[.,!?:]+$/, "");
          if (!clean) return null;

          return (
            <span
              key={`${idx}-${i}-${w.word}`}
              style={{
                fontFamily: FONT_COMIC,
                fontWeight: 900,
                fontStyle: "italic",
                fontSize: 44,
                lineHeight: 1.06,
                textTransform: "uppercase",
                letterSpacing: -0.4,
                padding: ativa ? "3px 10px" : "3px 2px",
                backgroundColor: ativa ? C.red : "transparent",
                color: ativa ? C.white : C.ink,
                border: ativa ? `3px solid ${C.ink}` : "3px solid transparent",
                opacity: ativa || passada ? 1 : 0.72,
                transform: ativa ? "scale(1.08) rotate(-1.5deg)" : "scale(1)",
                display: "inline-block",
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
