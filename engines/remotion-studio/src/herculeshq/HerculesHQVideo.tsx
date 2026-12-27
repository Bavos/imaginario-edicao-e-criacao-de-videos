import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, PLAYBACK_RATE, SFX, cena } from "./data";
import { Captions } from "./Captions";
import {
  Bloco1MonstrosCena,
  Bloco2ForcaCena,
  Bloco3LimitesCena,
  GanchoEpicoCena,
  GloriaCtaCena,
} from "./Scenes";
import { C, FONT_BODY } from "./tokens";

const SFX_VOLUME = 0.2; // -14 dB em relação à voz

export const HerculesHQVideo: React.FC = () => {
  const c1 = cena("gancho_epico");
  const c2 = cena("bloco1_monstros");
  const c3 = cena("bloco2_forca");
  const c4 = cena("bloco3_limites");
  const c5 = cena("gloria_cta");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.paper,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Narração épica pt-BR sincronizada em 45s (normalizada -14 LUFS no CI) */}
      <Audio src={staticFile(AUDIO_FILE)} playbackRate={PLAYBACK_RATE} volume={1} />

      <Sequence from={c1.frame_inicio} durationInFrames={c1.frame_fim - c1.frame_inicio}>
        <GanchoEpicoCena />
      </Sequence>

      <Sequence from={c2.frame_inicio} durationInFrames={c2.frame_fim - c2.frame_inicio}>
        <Bloco1MonstrosCena startFrame={c2.frame_inicio} />
      </Sequence>

      <Sequence from={c3.frame_inicio} durationInFrames={c3.frame_fim - c3.frame_inicio}>
        <Bloco2ForcaCena startFrame={c3.frame_inicio} />
      </Sequence>

      <Sequence from={c4.frame_inicio} durationInFrames={c4.frame_fim - c4.frame_inicio}>
        <Bloco3LimitesCena startFrame={c4.frame_inicio} />
      </Sequence>

      <Sequence from={c5.frame_inicio} durationInFrames={c5.frame_fim - c5.frame_inicio}>
        <GloriaCtaCena startFrame={c5.frame_inicio} />
      </Sequence>

      {/* Legendas em caixa retangular amarela de HQ */}
      <Captions />

      {/* SFX sincronizados com cada trabalho, virada de página e CTA */}
      {SFX.map((cue, i) => (
        <Sequence key={`${cue.frame}-${i}`} from={cue.frame} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${cue.arquivo}`)} volume={SFX_VOLUME} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
