import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALAVRAS, Palavra } from "./data";
import { C, FONT_TITLE, SAFE } from "./tokens";

interface Grupo {
  palavras: Palavra[];
  start: number;
  end: number;
}

/** Blocos de 2 a 4 palavras (quebra em fim de frase). Pré-computado, determinístico. */
const montarGrupos = (ws: Palavra[]): Grupo[] => {
  const grupos: Grupo[] = [];
  let atual: Palavra[] = [];
  const fechar = () => {
    if (atual.length) {
      grupos.push({
        palavras: atual,
        start: atual[0].start,
        end: atual[atual.length - 1].end,
      });
      atual = [];
    }
  };
  ws.forEach((w, i) => {
    atual.push(w);
    const fimFrase = /[.?!]$/.test(w.word);
    const limite = atual.length >= 3 || (atual.length >= 2 && /[,:]$/.test(w.word));
    if (fimFrase || limite) {
      // evita grupo final com 1 palavra sobrando
      const restante = ws[i + 1];
      if (!fimFrase && restante && /[.?!]$/.test(restante.word) && atual.length >= 2) {
        fechar();
      } else {
        fechar();
      }
    }
  });
  fechar();
  // funde grupos de 1 palavra com o vizinho quando possível (máx. 4)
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
    const proximo = GRUPOS[i + 1];
    const fim = proximo ? Math.min(proximo.start, GRUPOS[i].end + 0.45) : GRUPOS[i].end + 0.45;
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
        paddingBottom: SAFE.bottom + 12,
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
          gap: "6px 22px",
          opacity: entrada,
          transform: `scale(${0.92 + 0.08 * entrada})`,
          fontFamily: FONT_TITLE,
          fontWeight: 900,
          fontSize: 82,
          lineHeight: 1.08,
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        {g.palavras.map((w, i) => {
          const ativa = t >= w.start && t < w.end + 0.04;
          const passada = t >= w.end;
          return (
            <span
              key={`${w.word}-${i}`}
              style={{
                color: ativa ? C.yellow : passada ? "#FFFFFF" : "#FFFFFF",
                opacity: ativa || passada ? 1 : 0.72,
                transform: ativa ? "scale(1.12)" : "scale(1)",
                textShadow:
                  "0 0 3px #000, 0 4px 0 #000, 0 0 24px rgba(0,0,0,0.9), 4px 4px 0 #000, -4px 4px 0 #000",
                WebkitTextStroke: ativa ? `2px ${C.blue}` : "0px transparent",
                paintOrder: "stroke fill",
              }}
            >
              {w.word.replace(/[.,!?:]+$/, "")}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
