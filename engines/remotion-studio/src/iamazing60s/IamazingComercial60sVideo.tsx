import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, PLAYBACK_RATE, SFX, cena } from "./data";
import { RetentionCaptions } from "./Captions";
import {
  Cena01Entrada,
  Cena02Estacoes,
  Cena03Jovem1,
  Cena04Jovem2,
  Cena05Jovem3,
  Cena06Comunidade,
  Cena07EndCard,
} from "./Scenes";
import { C, FONT_BODY } from "./tokens";

const SFX_VOLUME_BY_TIPO: Record<string, number> = {
  punch: 0.24,
  whoosh: 0.18,
  pop: 0.16,
  riser: 0.22,
};

export const IamazingComercial60sVideo: React.FC = () => {
  const c1 = cena("entrada");
  const c2 = cena("estacoes");
  const c3 = cena("jovem1");
  const c4 = cena("jovem2");
  const c5 = cena("jovem3");
  const c6 = cena("comunidade");
  const c7 = cena("end_card");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.ink,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Narração feminina energética pt-BR sincronizada em 60s (normalizada -14 LUFS no CI) */}
      <Audio src={staticFile(AUDIO_FILE)} playbackRate={PLAYBACK_RATE} volume={1} />

      <Sequence from={c1.frame_inicio} durationInFrames={c1.frame_fim - c1.frame_inicio}>
        <Cena01Entrada />
      </Sequence>

      <Sequence from={c2.frame_inicio} durationInFrames={c2.frame_fim - c2.frame_inicio}>
        <Cena02Estacoes />
      </Sequence>

      <Sequence from={c3.frame_inicio} durationInFrames={c3.frame_fim - c3.frame_inicio}>
        <Cena03Jovem1 />
      </Sequence>

      <Sequence from={c4.frame_inicio} durationInFrames={c4.frame_fim - c4.frame_inicio}>
        <Cena04Jovem2 />
      </Sequence>

      <Sequence from={c5.frame_inicio} durationInFrames={c5.frame_fim - c5.frame_inicio}>
        <Cena05Jovem3 />
      </Sequence>

      <Sequence from={c6.frame_inicio} durationInFrames={c6.frame_fim - c6.frame_inicio}>
        <Cena06Comunidade />
      </Sequence>

      <Sequence from={c7.frame_inicio} durationInFrames={c7.frame_fim - c7.frame_inicio}>
        <Cena07EndCard />
      </Sequence>

      {/* Legendas curtas de retenção acima da safe zone de 22% */}
      <RetentionCaptions />

      {/* SFX sincronizados com cortes, whip pans, palavras-chave e riser final */}
      {SFX.map((cue, i) => (
        <Sequence
          key={`${cue.frame}-${cue.arquivo}-${i}`}
          from={cue.frame}
          durationInFrames={cue.tipo === "riser" ? 60 : 40}
        >
          <Audio
            src={staticFile(`sfx/${cue.arquivo}`)}
            volume={SFX_VOLUME_BY_TIPO[cue.tipo] ?? 0.18}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
