import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, SFX, cena } from "./data";
import { Captions } from "./Captions";
import { CtaCena, GanchoCena, GapCena, TendenciasCena } from "./Scenes";
import { C, FONT_BODY } from "./tokens";

const SFX_VOLUME = 0.16; // -16 dB (padrão estilo.md)

export const IaRoi2027Video: React.FC = () => {
  const g = cena("gancho");
  const gp = cena("gap");
  const t = cena("tendencias");
  const c = cena("cta");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bg,
        backgroundImage:
          "radial-gradient(rgba(48, 54, 61, 0.55) 1.5px, transparent 1.5px)",
        backgroundSize: "52px 52px",
        fontFamily: FONT_BODY,
      }}
    >
      {/* Narração principal */}
      <Audio src={staticFile(AUDIO_FILE)} volume={1} />

      <Sequence from={g.frame_inicio} durationInFrames={g.frame_fim - g.frame_inicio}>
        <GanchoCena />
      </Sequence>
      <Sequence from={gp.frame_inicio} durationInFrames={gp.frame_fim - gp.frame_inicio}>
        <GapCena />
      </Sequence>
      <Sequence from={t.frame_inicio} durationInFrames={t.frame_fim - t.frame_inicio}>
        <TendenciasCena />
      </Sequence>
      <Sequence from={c.frame_inicio} durationInFrames={c.frame_fim - c.frame_inicio}>
        <CtaCena />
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
