import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, PLAYBACK_RATE, SFX, cena } from "./data";
import { Captions } from "./Captions";
import {
  CanaisChamadoCena,
  ComoAcessarCena,
  FechamentoSalveCena,
  GanchoLuzCena,
  MapaAneelCena,
} from "./Scenes";
import { C, FONT_BODY } from "./tokens";
import { ChalkboardBackdrop, SourceFooter } from "./ui";

const SFX_VOLUME = 0.16; // -16 dB em relação à voz

export const MapaLightVideo: React.FC = () => {
  const c1 = cena("gancho_luz");
  const c2 = cena("mapa_aneel");
  const c3 = cena("como_acessar");
  const c4 = cena("canais_chamado");
  const c5 = cena("fechamento_salve");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.board,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Quadro-negro texturizado contínuo ao fundo */}
      <ChalkboardBackdrop />

      {/* Narração didática pt-BR (normalizada em -14 LUFS no CI) */}
      <Audio src={staticFile(AUDIO_FILE)} playbackRate={PLAYBACK_RATE} volume={1} />

      <Sequence from={c1.frame_inicio} durationInFrames={c1.frame_fim - c1.frame_inicio}>
        <GanchoLuzCena />
      </Sequence>

      <Sequence from={c2.frame_inicio} durationInFrames={c2.frame_fim - c2.frame_inicio}>
        <MapaAneelCena />
      </Sequence>

      <Sequence from={c3.frame_inicio} durationInFrames={c3.frame_fim - c3.frame_inicio}>
        <ComoAcessarCena />
      </Sequence>

      <Sequence from={c4.frame_inicio} durationInFrames={c4.frame_fim - c4.frame_inicio}>
        <CanaisChamadoCena />
      </Sequence>

      <Sequence from={c5.frame_inicio} durationInFrames={c5.frame_fim - c5.frame_inicio}>
        <FechamentoSalveCena />
      </Sequence>

      {/* Legendas curtas integradas ao giz */}
      <Captions />

      {/* Crédito discreto na base acima da safe zone de 22% */}
      <SourceFooter />

      {/* SFX leves sincronizados com traços, cliques e transições */}
      {SFX.map((cue, i) => (
        <Sequence key={`${cue.frame}-${i}`} from={cue.frame} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${cue.arquivo}`)} volume={SFX_VOLUME} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
