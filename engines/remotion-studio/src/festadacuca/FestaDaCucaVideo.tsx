import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, SFX_EVENTS, getCena } from "./data";
import { Captions } from "./Captions";
import { PaperFiberOverlay } from "./PaperDefs";
import {
  Cena01Gancho,
  Cena02Floresta,
  Cena03CucaAbraco,
  Cena04Estrelas,
  Cena05Caldeirao,
  Cena06Curupira,
  Cena07Iara,
  Cena08Boitata,
  Cena09Saci,
  Cena10Espirro,
  Cena11ChuvaEstrelinhas,
  Cena12Gargalhada,
  Cena13Danca,
  Cena14Contagem,
  Cena15Fogos,
  Cena16Cta,
} from "./Scenes";
import { C, FONT_BODY } from "./tokens";

const SFX_VOLUME = 0.158; // -16 dB (estilo.md → volume_sfx_db)

const SCENE_COMPONENTS: Array<{ id: string; Comp: React.FC }> = [
  { id: "gancho_caverna", Comp: Cena01Gancho },
  { id: "floresta_vagalumes", Comp: Cena02Floresta },
  { id: "cuca_abraco", Comp: Cena03CucaAbraco },
  { id: "estrelas_guirlandas", Comp: Cena04Estrelas },
  { id: "caldeirao_brigadeiro", Comp: Cena05Caldeirao },
  { id: "chegada_curupira", Comp: Cena06Curupira },
  { id: "chegada_iara", Comp: Cena07Iara },
  { id: "chegada_boitata", Comp: Cena08Boitata },
  { id: "chegada_saci", Comp: Cena09Saci },
  { id: "espirro_saci", Comp: Cena10Espirro },
  { id: "chuva_estrelinhas", Comp: Cena11ChuvaEstrelinhas },
  { id: "gargalhada_amigos", Comp: Cena12Gargalhada },
  { id: "danca_brigadeiro", Comp: Cena13Danca },
  { id: "contagem_meia_noite", Comp: Cena14Contagem },
  { id: "fogos_de_papel", Comp: Cena15Fogos },
  { id: "cta_livro_popup", Comp: Cena16Cta },
];

export const FestaDaCucaVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.azulDeep, fontFamily: FONT_BODY }}>
      {/* Narração feminina (Gemini TTS — Aoede) */}
      <Audio src={staticFile(AUDIO_FILE)} volume={1} />

      {/* 16 cenas em camadas de papel recortado sincronizadas com o áudio */}
      {SCENE_COMPONENTS.map(({ id, Comp }) => {
        const s = getCena(id);
        return (
          <Sequence
            key={id}
            from={s.frame_inicio}
            durationInFrames={Math.max(1, s.frame_fim - s.frame_inicio)}
          >
            <Comp />
          </Sequence>
        );
      })}

      {/* Efeitos sonoros (SFX -16 dB) */}
      {SFX_EVENTS.map((ev, idx) => (
        <Sequence key={`sfx-${idx}`} from={Math.max(0, ev.frame)} durationInFrames={45}>
          <Audio src={staticFile(ev.arquivo)} volume={SFX_VOLUME} />
        </Sequence>
      ))}

      {/* Legendas sincronizadas palavra por palavra */}
      <Captions />

      {/* Textura orgânica sutil de fibra de papel */}
      <PaperFiberOverlay opacity={0.055} />
    </AbsoluteFill>
  );
};
