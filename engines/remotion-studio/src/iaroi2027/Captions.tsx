import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALAVRAS, Palavra } from "./data";
import { C, FONT_TITLE, SAFE } from "./tokens";

interface Grupo {
  palavras: Palavra[];
  start: number;
  end: number;
}

/** Agrupa palavras em blocos de 2 a 4 palavras (quebrando em fim de frase). */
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
    const pausaMedia = /[,;:]$/.test(w.word);
    if (fimFrase || atual.length >= 3 || (atual.length >= 2 && pausaMedia)) {
      fechar();
    }
  });
  fechar();

  // Funde bloco solitário de 1 palavra com o anterior (máx. 4 palavras)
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
    const fim = prox ? Math.min(prox.start, GRUPOS[i].end + 0.4) : GRUPOS[i].end + 0.45;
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
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "4px 18px",
          opacity: entrada,
          transform: `scale(${0.92 + 0.08 * entrada})`,
          fontFamily: FONT_TITLE,
          fontWeight: 900,
          fontSize: 64,
          lineHeight: 1.12,
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        {g.palavras.map((w, i) => {
          const ativa = t >= w.start && t < w.end + 0.05;
          const passada = t >= w.end + 0.05;
          return (
            <span
              key={`${w.word}-${i}`}
              style={{
                color: ativa ? C.yellow : "#FFFFFF",
                opacity: ativa || passada ? 1 : 0.72,
                transform: ativa ? "scale(1.1)" : "scale(1)",
                background: ativa ? "rgba(59, 130, 246, 0.25)" : "transparent",
                padding: ativa ? "0 10px" : "0 2px",
                borderRadius: 12,
                textShadow:
                  "0 0 4px #000, 0 4px 0 #000, 0 0 22px rgba(0,0,0,0.95), 3px 3px 0 #000, -3px 3px 0 #000",
                WebkitTextStroke: ativa ? `1.5px ${C.blue}` : "0px transparent",
                paintOrder: "stroke fill",
              }}
            >
              {w.word.replace(/[.,;:!?]+$/, "")}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
