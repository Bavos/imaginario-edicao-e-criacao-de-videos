import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CTA_FRAMES, PALAVRAS, Palavra } from "./data";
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

/** Legendas curtas e discretas acima da safe zone inferior (22%) para não cobrir a arte da HQ. */
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Oculta na reta final do banner Iamazing School para deixar a arte 100% limpa
  if (frame >= CTA_FRAMES.iamazing) return null;

  let idx = -1;
  for (let i = 0; i < GRUPOS.length; i++) {
    const prox = GRUPOS[i + 1];
    const fim = prox ? Math.min(prox.start, GRUPOS[i].end + 0.25) : GRUPOS[i].end + 0.35;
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
        paddingBottom: SAFE.bottom + 8,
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
          gap: "4px 10px",
          backgroundColor: "rgba(10, 10, 10, 0.84)",
          border: `3px solid ${C.yellow}`,
          borderRadius: 10,
          boxShadow: "0 8px 20px rgba(0,0,0,0.55)",
          padding: "8px 16px",
          opacity: entrada * 0.94,
          transform: `translateY(${(1 - entrada) * 6}px)`,
          maxWidth: "94%",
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
                fontWeight: 800,
                fontSize: 32,
                lineHeight: 1.12,
                textTransform: "uppercase",
                letterSpacing: -0.2,
                padding: ativa ? "2px 8px" : "2px 2px",
                borderRadius: 6,
                backgroundColor: ativa ? C.yellow : "transparent",
                color: ativa ? C.ink : C.white,
                opacity: ativa || passada ? 1 : 0.7,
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
