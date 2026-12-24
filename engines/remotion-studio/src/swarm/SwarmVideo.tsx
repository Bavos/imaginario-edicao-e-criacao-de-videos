import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, SFX, cena } from "./data";
import { Captions } from "./Captions";
import { GanchoCena, SolucaoCena } from "./ScenesA";
import { AgentesCena } from "./ScenesB";
import { CtaCena, EstilosCena, QaCena } from "./ScenesC";
import { C, FONT_BODY } from "./tokens";

const SFX_VOLUME = 0.158; // -16 dB (estilo.md → volume_sfx_db)

interface Cue {
  frame: number;
  arquivo: string;
}

/** Expande a entrada "digitacao" em 6 cliques (um por tecla de "/video"). */
const CUES: Cue[] = SFX.flatMap((s): Cue[] =>
  s.tipo === "digitacao"
    ? Array.from({ length: 6 }, (_, k) => ({ frame: s.frame + k * 8, arquivo: s.arquivo }))
    : [{ frame: s.frame, arquivo: s.arquivo }],
);

export const SwarmVideo: React.FC = () => {
  const g = cena("gancho");
  const s = cena("solucao_swarm");
  const a = cena("agentes");
  const e = cena("estilos_trava");
  const q = cena("qa_render");
  const c = cena("cta_final");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bg,
        backgroundImage: "radial-gradient(rgba(48,54,61,0.55) 1.6px, transparent 1.6px)",
        backgroundSize: "54px 54px",
        fontFamily: FONT_BODY,
      }}
    >
      {/* Narração (SFX = -16 dB; trilha ausente → ducking -18 dB aplicável quando houver trilha) */}
      <Audio src={staticFile(AUDIO_FILE)} volume={1} />

      <Sequence from={g.frame_inicio} durationInFrames={g.frame_fim - g.frame_inicio}>
        <GanchoCena />
      </Sequence>
      <Sequence from={s.frame_inicio} durationInFrames={s.frame_fim - s.frame_inicio}>
        <SolucaoCena />
      </Sequence>
      <Sequence from={a.frame_inicio} durationInFrames={a.frame_fim - a.frame_inicio}>
        <AgentesCena />
      </Sequence>
      <Sequence from={e.frame_inicio} durationInFrames={e.frame_fim - e.frame_inicio}>
        <EstilosCena />
      </Sequence>
      <Sequence from={q.frame_inicio} durationInFrames={q.frame_fim - q.frame_inicio}>
        <QaCena />
      </Sequence>
      <Sequence from={c.frame_inicio} durationInFrames={c.frame_fim - c.frame_inicio}>
        <CtaCena />
      </Sequence>

      <Captions />

      {CUES.map((cue, i) => (
        <Sequence key={`${cue.frame}-${i}`} from={cue.frame} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${cue.arquivo}`)} volume={SFX_VOLUME} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
