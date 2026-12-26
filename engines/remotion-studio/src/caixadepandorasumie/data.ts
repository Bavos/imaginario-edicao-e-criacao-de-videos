import legendasJson from "../../../../assets/legendas/caixa-de-pandora-sumie.json";
import sfxJson from "../../../../assets/sfx/caixa-de-pandora-sumie-sfx.json";

export interface WordTiming {
  word: string;
  start: number;
  end: number;
}

export interface CaptionSegment {
  id: number;
  scene_id: string;
  start: number;
  end: number;
  text: string;
  words: WordTiming[];
}

export interface SceneTiming {
  cena: string;
  indice: number;
  start_sec: number;
  end_sec: number;
  frame_inicio: number;
  frame_fim: number;
}

export interface SfxEvent {
  tipo?: string;
  arquivo: string;
  tempo_seg: number;
  frame: number;
  volume_db: number;
  motivo?: string;
}

export const AUDIO_FILE = "audio/caixa-de-pandora.wav";
export const SEGMENTS: CaptionSegment[] = legendasJson.segments as CaptionSegment[];
export const CENAS: SceneTiming[] = sfxJson.cenas_sincronizadas_com_audio as SceneTiming[];
export const SFX_EVENTS: SfxEvent[] = (sfxJson.eventos as SfxEvent[]).map((ev) => ({
  ...ev,
  arquivo: ev.arquivo.replace(/^assets\//, ""),
}));

export function getCena(id: string): SceneTiming {
  const found = CENAS.find((c) => c.cena === id);
  if (!found) {
    throw new Error(`Cena não encontrada em caixa-de-pandora-sumie-sfx.json: ${id}`);
  }
  return found;
}
