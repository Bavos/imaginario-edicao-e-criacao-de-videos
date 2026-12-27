import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALAVRAS, Palavra } from "./data";
import { C, FONT_DISPLAY, SAFE, noise2D } from "./tokens";

interface Grupo {
  palavras: Palavra[];
  start: number;
  end: number;
}

/** Agrupa palavras em blocos cinéticos de 2 a 4 palavras (determinístico). */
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

  // Evita bloco órfão de 1 palavra fundindo com o anterior quando possível (máx. 4)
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
  const tilt = noise2D(41, idx, 0.5) * 2.2;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: SAFE.bottom + 14,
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
          gap: "8px 14px",
          backgroundColor: C.black,
          border: `5px solid ${C.white}`,
          boxShadow: `10px 10px 0px ${C.pink}`,
          padding: "14px 24px",
          opacity: entrada,
          transform: `rotate(${tilt}deg) scale(${0.88 + 0.12 * entrada})`,
          maxWidth: "100%",
        }}
      >
        {g.palavras.map((w, i) => {
          const ativa = t >= w.start - 0.02 && t < w.end + 0.04;
          const passada = t >= w.end + 0.04;
          const clean = w.word.replace(/[.,!?:]+$/, "");

          return (
            <span
              key={`${idx}-${i}-${w.word}`}
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 52,
                lineHeight: 1.05,
                textTransform: "uppercase",
                letterSpacing: -0.5,
                padding: ativa ? "4px 12px" : "4px 4px",
                backgroundColor: ativa ? C.yellow : "transparent",
                color: ativa ? C.black : C.white,
                opacity: ativa || passada ? 1 : 0.65,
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
