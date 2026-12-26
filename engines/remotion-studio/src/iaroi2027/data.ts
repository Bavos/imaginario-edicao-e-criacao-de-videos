import legendasJson from "../../../../assets/legendas/ia-roi-2027.json";
import sfxJson from "../../../../assets/sfx/ia-roi-2027-sfx.json";

export interface Palavra {
  word: string;
  start: number;
  end: number;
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
export const AUDIO_FILE = "audio/ia-roi-2027.wav";

export const cena = (nome: string): CenaRange => {
  const c = CENAS.find((x) => x.cena === nome);
  if (!c) {
    throw new Error(`Cena não encontrada no mapa de SFX: ${nome}`);
  }
  return c;
};

/** Frame absoluto (30fps) em que o segmento de narração começa. */
export const segStart = (id: number): number =>
  Math.round(SEGMENTOS[id].start * 30);
