import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, SFX, cena } from "./data";
import { Captions } from "./Captions";
import {
  CasoChinaBrutalCena,
  ContaFechamentoBrutalCena,
  EfeitoDominoBrutalCena,
  GanchoGlobalCena,
  RiscoApagaoBrutalCena,
} from "./Scenes";
import { C, FONT_BODY } from "./tokens";
import { SourceCredit } from "./ui";

const SFX_VOLUME = 0.2; // -14 dB em relação à voz

export const AlertaBancosBrutalistaVideo: React.FC = () => {
  const c1 = cena("gancho_global");
  const c2 = cena("caso_china_ia");
  const c3 = cena("risco_apagao");
  const c4 = cena("efeito_domino");
  const c5 = cena("conta_fechamento");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.black,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Narração pt-BR 40s com pausas dramáticas (normalizada em -14 LUFS no CI) */}
      <Audio src={staticFile(AUDIO_FILE)} volume={1} />

      <Sequence from={c1.frame_inicio} durationInFrames={c1.frame_fim - c1.frame_inicio}>
        <GanchoGlobalCena />
      </Sequence>

      <Sequence from={c2.frame_inicio} durationInFrames={c2.frame_fim - c2.frame_inicio}>
        <CasoChinaBrutalCena />
      </Sequence>

      <Sequence from={c3.frame_inicio} durationInFrames={c3.frame_fim - c3.frame_inicio}>
        <RiscoApagaoBrutalCena />
      </Sequence>

      <Sequence from={c4.frame_inicio} durationInFrames={c4.frame_fim - c4.frame_inicio}>
        <EfeitoDominoBrutalCena />
      </Sequence>

      <Sequence from={c5.frame_inicio} durationInFrames={c5.frame_fim - c5.frame_inicio}>
        <ContaFechamentoBrutalCena />
      </Sequence>

      {/* Legendas cinéticas brutalistas */}
      <Captions />

      {/* Crédito discreto de fontes acima da safe zone de 22% */}
      <SourceCredit />

      {/* SFX sincronizados com impactos, alertas e transições */}
      {SFX.map((cue, i) => (
        <Sequence key={`${cue.frame}-${i}`} from={cue.frame} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${cue.arquivo}`)} volume={SFX_VOLUME} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
