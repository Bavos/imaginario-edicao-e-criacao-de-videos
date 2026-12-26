import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, SFX, cena } from "./data";
import { Captions } from "./Captions";
import {
  Ato1Gancho,
  Ato2Repeticao,
  Ato3Sentidos,
  Ato4Padroes,
} from "./Scenes1to4";
import { Ato5Acao, Ato6HojeAmanha, Ato7Cta } from "./Scenes5to7";
import { C, FONT_BODY } from "./tokens";

const SFX_VOLUME = 0.13; // -18 dB (sutil para não competir com a narração calma)

export const Neuroplasticidade2DVideo: React.FC = () => {
  const a1 = cena("ato1_gancho");
  const a2 = cena("ato2_repeticao");
  const a3 = cena("ato3_sentidos");
  const a4 = cena("ato4_padroes");
  const a5 = cena("ato5_acao");
  const a6 = cena("ato6_hoje_amanha");
  const a7 = cena("ato7_cta");

  return (
    <AbsoluteFill style={{ backgroundColor: C.nightDeep, fontFamily: FONT_BODY }}>
      <Audio src={staticFile(AUDIO_FILE)} volume={1} />

      <Sequence from={a1.frame_inicio} durationInFrames={a1.frame_fim - a1.frame_inicio}>
        <Ato1Gancho />
      </Sequence>
      <Sequence from={a2.frame_inicio} durationInFrames={a2.frame_fim - a2.frame_inicio}>
        <Ato2Repeticao />
      </Sequence>
      <Sequence from={a3.frame_inicio} durationInFrames={a3.frame_fim - a3.frame_inicio}>
        <Ato3Sentidos />
      </Sequence>
      <Sequence from={a4.frame_inicio} durationInFrames={a4.frame_fim - a4.frame_inicio}>
        <Ato4Padroes />
      </Sequence>
      <Sequence from={a5.frame_inicio} durationInFrames={a5.frame_fim - a5.frame_inicio}>
        <Ato5Acao />
      </Sequence>
      <Sequence from={a6.frame_inicio} durationInFrames={a6.frame_fim - a6.frame_inicio}>
        <Ato6HojeAmanha />
      </Sequence>
      <Sequence from={a7.frame_inicio} durationInFrames={a7.frame_fim - a7.frame_inicio}>
        <Ato7Cta />
      </Sequence>

      <Captions />

      {SFX.map((cue, i) => (
        <Sequence key={`${cue.frame}-${cue.tipo}-${i}`} from={cue.frame} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${cue.arquivo}`)} volume={SFX_VOLUME} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
