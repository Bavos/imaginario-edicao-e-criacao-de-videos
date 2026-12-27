import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { AUDIO_FILE, SFX, cena } from "./data";
import { Captions } from "./Captions";
import {
  CasoChinaIaCena,
  CustoFechamentoCena,
  EfeitoDominoCena,
  GanchoGlobalCena,
  RiscoApagaoCena,
} from "./Scenes";
import { C, FONT_BODY } from "./tokens";
import { MarketTicker, SourceFooter } from "./ui";

const SFX_VOLUME = 0.18; // -15 dB em relação à voz

export const AlertaBancosIAVideo: React.FC = () => {
  const c1 = cena("gancho_global");
  const c2 = cena("caso_china_ia");
  const c3 = cena("risco_apagao");
  const c4 = cena("efeito_domino");
  const c5 = cena("custo_fechamento");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bg,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Narração pt-BR jornalística (normalizada para -14 LUFS no CI) */}
      <Audio src={staticFile(AUDIO_FILE)} volume={1} />

      <Sequence from={c1.frame_inicio} durationInFrames={c1.frame_fim - c1.frame_inicio}>
        <GanchoGlobalCena />
      </Sequence>

      <Sequence from={c2.frame_inicio} durationInFrames={c2.frame_fim - c2.frame_inicio}>
        <CasoChinaIaCena />
      </Sequence>

      <Sequence from={c3.frame_inicio} durationInFrames={c3.frame_fim - c3.frame_inicio}>
        <RiscoApagaoCena />
      </Sequence>

      <Sequence from={c4.frame_inicio} durationInFrames={c4.frame_fim - c4.frame_inicio}>
        <EfeitoDominoCena />
      </Sequence>

      <Sequence from={c5.frame_inicio} durationInFrames={c5.frame_fim - c5.frame_inicio}>
        <CustoFechamentoCena />
      </Sequence>

      {/* Ticker sutil de mercado tecnológico no topo */}
      <MarketTicker />

      {/* Legendas curtas sincronizadas acima da safe zone inferior */}
      <Captions />

      {/* Selo de fontes discreto na base (acima da safe zone de 22%) */}
      <SourceFooter />

      {/* Camada de SFX sincronizada aos dados e transições */}
      {SFX.map((cue, i) => (
        <Sequence key={`${cue.frame}-${i}`} from={cue.frame} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${cue.arquivo}`)} volume={SFX_VOLUME} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
