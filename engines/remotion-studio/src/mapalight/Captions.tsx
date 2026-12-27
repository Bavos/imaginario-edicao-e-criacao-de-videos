import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALAVRAS, Palavra } from "./data";
import { C, FONT_BODY, SAFE } from "./tokens";

interface Grupo {
  palavras: Palavra[];
  start: number;
  end: number;
}

/** Blocos curtos de 2 a 4 palavras (determinístico). */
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
    const fimFrase = /[.?!]$/.test(w.word);
    const pausaVirgula = /[,:]$/.test(w.word) && atual.length >= 2;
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

/** Legendas integradas ao visual de giz, sempre acima da safe zone de 22% e do crédito de fonte. */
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
  const entrada = interpolate(t, [g.start - 0.04, g.start + 0.07], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: SAFE.bottom + 48, // Acima do SourceFooter e da safe zone de 22%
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
          backgroundColor: "rgba(18, 24, 21, 0.90)",
          border: "2.5px dashed rgba(244, 244, 240, 0.55)",
          borderRadius: 16,
          padding: "12px 22px",
          boxShadow: "0 10px 26px rgba(0,0,0,0.45)",
          opacity: entrada,
          transform: `translateY(${(1 - entrada) * 8}px)`,
          maxWidth: "100%",
        }}
      >
        {g.palavras.map((w, i) => {
          const ativa = t >= w.start - 0.02 && t < w.end + 0.04;
          const passada = t >= w.end + 0.04;
          const clean = w.word.replace(/[,!?]+$/, "");
          if (!clean) return null;

          return (
            <span
              key={`${idx}-${i}-${w.word}`}
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 800,
                fontSize: 38,
                lineHeight: 1.15,
                letterSpacing: -0.3,
                padding: ativa ? "2px 10px" : "2px 2px",
                borderRadius: 8,
                backgroundColor: ativa ? C.yellow : "transparent",
                color: ativa ? C.boardDeep : C.chalk,
                opacity: ativa || passada ? 1 : 0.65,
                transform: ativa ? "scale(1.06)" : "scale(1)",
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
