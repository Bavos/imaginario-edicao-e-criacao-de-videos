import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, SFX_EVENTS, getCena } from "./data";
import { Captions } from "./Captions";
import { GothicArchFrame, SunbeamSweep } from "./StainedGlassDefs";
import {
  Cena01Gancho,
  Cena02Olimpo,
  Cena03VasoSelado,
  Cena04Curiosidade,
  Cena05Fechadura,
  Cena06Abertura,
  Cena07Esperanca,
  Cena08Cta,
} from "./Scenes";
import { C, FONT_BODY } from "./tokens";

const SFX_VOLUME = 0.158; // -16 dB (estilo.md → volume_sfx_db)

const SCENE_COMPONENTS: Array<{ id: string; Comp: React.FC }> = [
  { id: "gancho_curiosidade", Comp: Cena01Gancho },
  { id: "olimpo_zeus", Comp: Cena02Olimpo },
  { id: "vaso_selado", Comp: Cena03VasoSelado },
  { id: "chama_curiosidade", Comp: Cena04Curiosidade },
  { id: "fechadura_dourada", Comp: Cena05Fechadura },
  { id: "abertura_explosiva", Comp: Cena06Abertura },
  { id: "chama_esperanca", Comp: Cena07Esperanca },
  { id: "cta_pandora", Comp: Cena08Cta },
];

export const CaixaDePandoraVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.chumbo, fontFamily: FONT_BODY }}>
      {/* Narração feminina PT-BR (Gemini TTS — Aoede) */}
      <Audio src={staticFile(AUDIO_FILE)} volume={1} />

      {/* 8 cenas em vitral animado sincronizadas com a narração */}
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

      {/* Moldura de arco gótico em chumbo + varredura solar global */}
      <GothicArchFrame accent={C.ambar} />
      <SunbeamSweep speed={1.15} opacity={0.22} />

      {/* Legendas sincronizadas palavra por palavra dentro da safe zone TikTok */}
      <Captions />
    </AbsoluteFill>
  );
};
