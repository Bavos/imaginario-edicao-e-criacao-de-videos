import legendasJson from "../../../../assets/legendas/hercules-12-trabalhos-hq-45s.json";
import sfxJson from "../../../../assets/sfx/hercules-12-trabalhos-hq-45s-sfx.json";

export interface Palavra {
  word: string;
  start: number;
  end: number;
}

export interface CenaTiming {
  cena: string;
  frame_inicio: number;
  frame_fim: number;
}

export const PALAVRAS: Palavra[] = legendasJson.words;
export const SEGMENTOS = legendasJson.segments;
export const SFX = sfxJson.sfx;
export const CENAS: CenaTiming[] = sfxJson.cenas_sincronizadas_com_audio;
export const TRABALHOS_FRAMES: number[] = sfxJson.trabalhos_frames;
export const CTA_FRAMES = sfxJson.cta_frames;
export const PLAYBACK_RATE: number = sfxJson.playback_rate;
export const AUDIO_FILE = "audio/hercules-12-trabalhos-hq-45s.wav";

export const cena = (nome: string): CenaTiming => {
  const c = CENAS.find((x) => x.cena === nome);
  if (!c) {
    throw new Error(`Cena não encontrada no mapa de SFX: ${nome}`);
  }
  return c;
};
