import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALAVRAS, Palavra, cena } from "./data";
import { C, FONT_DISPLAY, SAFE } from "./tokens";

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
const END_CARD_START = cena("end_card").frame_inicio;

/**
 * `RetentionCaptions` — Legendas curtas (2 a 4 palavras) em alto contraste
 * (`#FACC15` amarelo vivo com contorno preto grosso), acima da safe zone de 22%.
 */
export const RetentionCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Esconde na tela final para manter o card IAMAZING SCHOOL 100% limpo
  if (frame >= END_CARD_START) return null;

  let idx = -1;
  for (let i = 0; i < GRUPOS.length; i++) {
    const prox = GRUPOS[i + 1];
    const fim = prox ? Math.min(prox.start, GRUPOS[i].end + 0.28) : GRUPOS[i].end + 0.35;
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
          gap: "4px 12px",
          backgroundColor: "rgba(5, 8, 18, 0.80)",
          border: `2.5px solid rgba(250, 204, 21, 0.78)`,
          borderRadius: 14,
          boxShadow: "0 10px 26px rgba(0,0,0,0.62)",
          padding: "10px 20px",
          opacity: entrada,
          transform: `translateY(${(1 - entrada) * 8}px)`,
          maxWidth: "96%",
        }}
      >
        {g.palavras.map((w, i) => {
          const ativa = t >= w.start - 0.02 && t < w.end + 0.04;
          const passada = t >= w.end + 0.04;
          const clean = w.word.replace(/[.,!?:;]+$/, "");
          if (!clean) return null;

          return (
            <span
              key={`${idx}-${i}-${w.word}`}
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 38,
                lineHeight: 1.12,
                textTransform: "uppercase",
                letterSpacing: -0.3,
                color: ativa ? C.yellow : C.white,
                WebkitTextStroke: "2px rgba(7,9,15,0.95)",
                paintOrder: "stroke fill",
                textShadow: ativa
                  ? "0 4px 0 rgba(7,9,15,0.95), 0 0 18px rgba(250,204,21,0.5)"
                  : "0 3px 0 rgba(7,9,15,0.9)",
                opacity: ativa || passada ? 1 : 0.72,
                transform: ativa ? "scale(1.09)" : "scale(1)",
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
