import legendasJson from "../../../../assets/legendas/neuroplasticidade-2d.json";
import sfxJson from "../../../../assets/sfx/neuroplasticidade-2d-sfx.json";

export interface Palavra {
  word: string;
  start: number;
  end: number;
  highlight?: boolean;
}

export interface CenaRange {
  cena: string;
  frame_inicio: number;
  frame_fim: number;
}

export const PALAVRAS: Palavra[] = legendasJson.words;
export const SEGMENTOS = legendasJson.segments;
export const SFX = sfxJson.sfx;
export const CENAS: CenaRange[] = sfxJson.cenas_sincronizadas_com_audio;
export const AUDIO_FILE = "audio/neuroplasticidade-2d.wav";

export const cena = (nome: string): CenaRange => {
  const c = CENAS.find((x) => x.cena === nome);
  if (!c) {
    throw new Error(`Cena não encontrada no mapa de SFX: ${nome}`);
  }
  return c;
};

export const segStart = (id: number): number =>
  Math.round(SEGMENTOS[id].start * 30);
