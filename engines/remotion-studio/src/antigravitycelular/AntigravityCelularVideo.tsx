import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, SFX, cena } from "./data";
import { Captions } from "./Captions";
import {
  CtaIamazingCena,
  GanchoCena,
  NovidadeCena,
  ProvaRealCena,
  RemoteAgentsCena,
} from "./Scenes";
import { C, FONT_BODY } from "./tokens";

const SFX_VOLUME = 0.2; // -14 dB em relação à voz

export const AntigravityCelularVideo: React.FC = () => {
  const c1 = cena("gancho");
  const c2 = cena("novidade");
  const c3 = cena("remote_agents");
  const c4 = cena("prova_real");
  const c5 = cena("cta_iamazing");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.black,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Narração pt-BR (normalizada para -14 LUFS no pipeline FFmpeg do GitHub Actions) */}
      <Audio src={staticFile(AUDIO_FILE)} volume={1} />

      <Sequence from={c1.frame_inicio} durationInFrames={c1.frame_fim - c1.frame_inicio}>
        <GanchoCena />
      </Sequence>

      <Sequence from={c2.frame_inicio} durationInFrames={c2.frame_fim - c2.frame_inicio}>
        <NovidadeCena />
      </Sequence>

      <Sequence from={c3.frame_inicio} durationInFrames={c3.frame_fim - c3.frame_inicio}>
        <RemoteAgentsCena />
      </Sequence>

      <Sequence from={c4.frame_inicio} durationInFrames={c4.frame_fim - c4.frame_inicio}>
        <ProvaRealCena />
      </Sequence>

      <Sequence from={c5.frame_inicio} durationInFrames={c5.frame_fim - c5.frame_inicio}>
        <CtaIamazingCena />
      </Sequence>

      {/* Legendas cinéticas brutalistas integradas */}
      <Captions />

      {/* Camada de SFX sincronizada com impactos e transições */}
      {SFX.map((cue, i) => (
        <Sequence key={`${cue.frame}-${i}`} from={cue.frame} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${cue.arquivo}`)} volume={SFX_VOLUME} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
