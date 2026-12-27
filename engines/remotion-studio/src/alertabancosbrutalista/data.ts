import legendasJson from "../../../../assets/legendas/alerta-bancos-ia-brutalista-40s.json";
import sfxJson from "../../../../assets/sfx/alerta-bancos-ia-brutalista-40s-sfx.json";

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
export const AUDIO_FILE = "audio/alerta-bancos-ia-brutalista-40s.wav";

export const cena = (nome: string): CenaTiming => {
  const c = CENAS.find((x) => x.cena === nome);
  if (!c) {
    throw new Error(`Cena não encontrada no mapa de SFX: ${nome}`);
  }
  return c;
};
