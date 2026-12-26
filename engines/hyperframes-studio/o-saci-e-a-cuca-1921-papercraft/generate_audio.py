#!/usr/bin/env python3
"""
Gera:
  1. assets/audio/o-saci-e-a-cuca-1921-puck.wav         (Gemini TTS Puck, pt-BR, 24kHz PCM)
  2. assets/audio/o-saci-e-a-cuca-1921-instrumental.wav (Trilha 100% instrumental: xilofone, flauta, pizzicato; 48kHz stereo)
  3. assets/legendas/o-saci-e-a-cuca-1921-cards.json    (Legendas UX/IX 40+ sincronizadas à duração real de cada bloco)
"""
import base64
import json
import math
import os
import pathlib
import struct
import time
import urllib.error
import urllib.request
import wave

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[2]
MANIFEST = HERE / "roteiro-cenas.json"
VOICE_OUT = REPO / "assets/audio/o-saci-e-a-cuca-1921-puck.wav"
MUSIC_OUT = REPO / "assets/audio/o-saci-e-a-cuca-1921-instrumental.wav"
CARDS_OUT = REPO / "assets/legendas/o-saci-e-a-cuca-1921-cards.json"
CACHE_DIR = HERE / ".tts_cache"

TTS_MODEL = "gemini-2.5-flash-preview-tts"
SAMPLE_RATE_TTS = 24000
PAUSE_BETWEEN_BLOCKS = 0.45


def get_api_keys():
    keys = []
    for k in ("GEMINI_TTS_API_KEY", "GEMINI_API_KEY", "GEMINI"):
        v = os.environ.get(k, "").strip()
        if v and v not in keys:
            keys.append((k, v))
    return keys


def synth_block_pcm(text: str, block_id: str) -> bytes:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    cache_file = CACHE_DIR / f"{block_id}.pcm"
    if cache_file.exists() and cache_file.stat().st_size > 4000:
        print(f"  [cache] {block_id}: {cache_file.stat().st_size} bytes", flush=True)
        return cache_file.read_bytes()

    keys = get_api_keys()
    if not keys:
        raise RuntimeError("Nenhuma chave Gemini TTS configurada.")

    prompt = (
        "Narre em português do Brasil com tom caloroso, expressivo, ritmo claro e pausado "
        "de contador de histórias clássico para todas as idades, sem acelerar demais:\n\n"
        + text
    )
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": "Puck"
                    }
                }
            },
        },
    }
    data = json.dumps(payload).encode("utf-8")

    last_err = None
    for key_name, api_key in keys:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{TTS_MODEL}:generateContent?key={api_key}"
        for attempt in range(4):
            req = urllib.request.Request(
                url,
                data=data,
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=90) as resp:
                    body = json.loads(resp.read().decode("utf-8"))
                parts = body["candidates"][0]["content"]["parts"]
                for part in parts:
                    inline = part.get("inlineData") or part.get("inline_data")
                    if inline and inline.get("data"):
                        pcm = base64.b64decode(inline["data"])
                        cache_file.write_bytes(pcm)
                        print(f"  [ok:{key_name}] {block_id}: {len(pcm)} bytes ({len(pcm)/(SAMPLE_RATE_TTS*2):.2f}s)", flush=True)
                        return pcm
                raise RuntimeError(f"Resposta sem áudio inline para {block_id}")
            except urllib.error.HTTPError as e:
                err_txt = e.read().decode("utf-8", errors="ignore")[:300]
                last_err = f"{key_name} HTTP {e.code}: {err_txt}"
                print(f"  [warn] {block_id} attempt {attempt+1} ({key_name}): HTTP {e.code}", flush=True)
                if e.code == 429:
                    wait = 10 * (2 ** attempt)
                    time.sleep(wait)
                    continue
                break
            except Exception as e:
                last_err = f"{key_name}: {e}"
                print(f"  [warn] {block_id} attempt {attempt+1}: {e}", flush=True)
                time.sleep(4 * (attempt + 1))

    raise RuntimeError(f"Falha ao sintetizar {block_id}: {last_err}")


def trim_silence_pcm(pcm: bytes, sr: int = 24000, thresh: int = 220, pad_sec: float = 0.08) -> bytes:
    n = len(pcm) // 2
    if n == 0:
        return pcm
    samples = struct.unpack(f"<{n}h", pcm)
    first = 0
    for i, s in enumerate(samples):
        if abs(s) > thresh:
            first = i
            break
    last = n - 1
    for i in range(n - 1, -1, -1):
        if abs(samples[i]) > thresh:
            last = i
            break
    pad = int(sr * pad_sec)
    a = max(0, first - pad)
    b = min(n, last + pad)
    return pcm[a * 2 : b * 2]


def wrap_ux40_cards(text: str, max_chars: int = 38) -> list[str]:
    """Divide o texto em cartões de no máximo 2 linhas (~38-40 chars por linha), sem karaokê."""
    words = text.split()
    lines = []
    cur = ""
    for w in words:
        cand = f"{cur} {w}".strip()
        if len(cand) <= max_chars:
            cur = cand
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)

    cards = []
    for i in range(0, len(lines), 2):
        chunk = lines[i : i + 2]
        cards.append("\n".join(chunk))
    return cards


def generate_instrumental(duration: float, out_path: pathlib.Path):
    """
    Trilha estritamente instrumental (zero vocais):
    - Xilofone de madeira (ataque percusivo + harmônicos 1, 3, 4x)
    - Flauta suave (senoide + leve vibrato + 2º harmônico quente)
    - Pizzicato de cordas no baixo (pulso folclórico em 6/8 brasileiro, Ré maior / Si menor)
    """
    sr = 48000
    total_samples = int(math.ceil(duration * sr))
    left = [0.0] * total_samples
    right = [0.0] * total_samples

    # Notas em Hz (D maior / B menor pentatônica + folclórica)
    NOTES = {
        "B2": 123.47, "D3": 146.83, "E3": 164.81, "F#3": 185.00, "G3": 196.00, "A3": 220.00, "B3": 246.94,
        "D4": 293.66, "E4": 329.63, "F#4": 369.99, "G4": 392.00, "A4": 440.00, "B4": 493.88,
        "D5": 587.33, "E5": 659.25, "F#5": 739.99, "G5": 783.99, "A5": 880.00, "B5": 987.77,
    }

    beat = 0.375  # 160 colcheias/min (valsa/baião leve)

    def add_xylophone(t0: float, freq: float, amp: float = 0.22, pan: float = 0.0):
        start = int(t0 * sr)
        dur = 0.42
        n = min(int(dur * sr), total_samples - start)
        if n <= 0 or start < 0:
            return
        gl = amp * (0.5 - 0.35 * pan)
        gr = amp * (0.5 + 0.35 * pan)
        two_pi = 2.0 * math.pi
        for i in range(n):
            t = i / sr
            env = math.exp(-t * 11.5) * min(1.0, t / 0.004)
            v = (
                math.sin(two_pi * freq * t)
                + 0.28 * math.sin(two_pi * freq * 3.0 * t) * math.exp(-t * 16.0)
                + 0.10 * math.sin(two_pi * freq * 4.0 * t) * math.exp(-t * 22.0)
            ) * env
            left[start + i] += v * gl
            right[start + i] += v * gr

    def add_pizzicato(t0: float, freq: float, amp: float = 0.24, pan: float = -0.25):
        start = int(t0 * sr)
        dur = 0.55
        n = min(int(dur * sr), total_samples - start)
        if n <= 0 or start < 0:
            return
        gl = amp * (0.5 - 0.35 * pan)
        gr = amp * (0.5 + 0.35 * pan)
        two_pi = 2.0 * math.pi
        for i in range(n):
            t = i / sr
            env = math.exp(-t * 7.5) * min(1.0, t / 0.006)
            v = (
                math.sin(two_pi * freq * t)
                + 0.42 * math.sin(two_pi * freq * 2.0 * t) * math.exp(-t * 10.0)
                + 0.16 * math.sin(two_pi * freq * 3.0 * t) * math.exp(-t * 15.0)
            ) * env
            left[start + i] += v * gl
            right[start + i] += v * gr

    def add_flute(t0: float, freq: float, dur: float, amp: float = 0.16, pan: float = 0.25):
        start = int(t0 * sr)
        n = min(int(dur * sr), total_samples - start)
        if n <= 0 or start < 0:
            return
        gl = amp * (0.5 - 0.35 * pan)
        gr = amp * (0.5 + 0.35 * pan)
        two_pi = 2.0 * math.pi
        for i in range(n):
            t = i / sr
            att = min(1.0, t / 0.09)
            rel = min(1.0, max(0.0, (dur - t) / 0.12))
            env = att * rel
            vib = 1.0 + 0.0055 * math.sin(two_pi * 5.2 * t)
            v = (
                math.sin(two_pi * freq * vib * t)
                + 0.18 * math.sin(two_pi * freq * 2.0 * vib * t)
            ) * env
            left[start + i] += v * gl
            right[start + i] += v * gr

    # Frases musicais em ciclos de 16 beats (6.0s): alegre/misterioso/triunfante
    pizz_seq = ["D3", "A3", "B2", "F#3", "G3", "D3", "A3", "E3"]
    xylo_seq_a = ["D5", None, "F#5", "A5", "G5", None, "F#5", "E5", "D5", "E5", "F#5", None, "A5", "G5", "F#5", "D5"]
    xylo_seq_b = ["B4", None, "D5", "F#5", "E5", None, "D5", "B4", "G4", "B4", "D5", None, "F#5", "E5", "D5", "A4"]
    flute_seq_a = [(0, "F#5", 1.8), (4, "A5", 1.6), (8, "G5", 1.8), (12, "F#5", 2.2)]
    flute_seq_b = [(0, "D5", 1.8), (4, "F#5", 1.6), (8, "E5", 1.8), (12, "D5", 2.2)]

    cycle_dur = 16 * beat
    num_cycles = int(math.ceil(duration / cycle_dur))
    for c in range(num_cycles):
        base_t = c * cycle_dur
        # Meio da história (blocos 4-6, ~45s-95s): modo mais misterioso (Si menor)
        mysterious = 42.0 <= base_t <= 96.0
        xseq = xylo_seq_b if mysterious else xylo_seq_a
        fseq = flute_seq_b if mysterious else flute_seq_a
        for step in range(16):
            ts = base_t + step * beat
            if ts >= duration:
                break
            if step % 2 == 0:
                pnote = pizz_seq[(step // 2) % len(pizz_seq)]
                add_pizzicato(ts, NOTES[pnote], amp=0.26, pan=-0.28)
            xnote = xseq[step]
            if xnote:
                pan = 0.25 if step % 2 == 0 else -0.18
                add_xylophone(ts, NOTES[xnote], amp=0.20, pan=pan)
        for offset_b, fnote, fdur_b in fseq:
            tf = base_t + offset_b * beat
            if tf < duration - 0.5:
                add_flute(tf, NOTES[fnote], fdur_b * beat, amp=0.14 if mysterious else 0.16, pan=0.22)

    # Fade in (1.0s) e fade out (2.2s) + soft clip
    fade_in = int(1.0 * sr)
    fade_out = int(2.2 * sr)
    pcm = bytearray(total_samples * 4)
    for i in range(total_samples):
        gain = 1.0
        if i < fade_in:
            gain *= i / fade_in
        if i > total_samples - fade_out:
            gain *= max(0.0, (total_samples - i) / fade_out)
        lv = max(-0.95, min(0.95, math.tanh(left[i] * gain)))
        rv = max(-0.95, min(0.95, math.tanh(right[i] * gain)))
        struct.pack_into("<hh", pcm, i * 4, int(lv * 32767), int(rv * 32767))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm)
    print(f"[ok] Trilha instrumental salva em {out_path} ({duration:.2f}s, 48kHz stereo)", flush=True)


def main():
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    blocks = manifest["blocks"]

    all_pcm = bytearray()
    # 0.30s respiro inicial
    lead_in = 0.30
    all_pcm.extend(b"\x00\x00" * int(SAMPLE_RATE_TTS * lead_in))
    cursor = lead_in

    scene_timings = []
    subtitle_cards = []

    for idx, blk in enumerate(blocks):
        print(f"[{idx+1}/{len(blocks)}] Sintetizando {blk['id']} (Puck)...", flush=True)
        raw_pcm = synth_block_pcm(blk["narration"], blk["id"])
        clean_pcm = trim_silence_pcm(raw_pcm, sr=SAMPLE_RATE_TTS)
        dur = len(clean_pcm) / (SAMPLE_RATE_TTS * 2)

        b_start = round(cursor, 3)
        b_end = round(cursor + dur, 3)
        all_pcm.extend(clean_pcm)

        # Distribuir cartões de legenda proporcionalmente ao número de caracteres reais falados
        card_texts = wrap_ux40_cards(blk["narration"], max_chars=38)
        weights = [max(1, len(c.replace("\n", " "))) for c in card_texts]
        total_w = sum(weights)
        c_cur = b_start
        for ci, c_text in enumerate(card_texts):
            c_dur = dur * (weights[ci] / total_w)
            c_end = b_end if ci == len(card_texts) - 1 else round(c_cur + c_dur, 3)
            subtitle_cards.append({
                "scene_id": blk["id"],
                "start": round(c_cur, 3),
                "end": c_end,
                "text": c_text,
            })
            c_cur = c_end

        pause = PAUSE_BETWEEN_BLOCKS if idx < len(blocks) - 1 else 0.80
        all_pcm.extend(b"\x00\x00" * int(SAMPLE_RATE_TTS * pause))
        next_cursor = cursor + dur + pause

        scene_timings.append({
            "id": blk["id"],
            "title": blk["title"],
            "img": blk["img"],
            "fx": blk["fx"],
            "warm": blk["warm"],
            "origin": blk["origin"],
            "s0": blk["s0"], "s1": blk["s1"],
            "x0": blk["x0"], "x1": blk["x1"],
            "y0": blk["y0"], "y1": blk["y1"],
            "start": round(0.0 if idx == 0 else cursor - PAUSE_BETWEEN_BLOCKS * 0.5, 3),
            "end": round(next_cursor, 3),
            "speech_start": b_start,
            "speech_end": b_end,
            "speech_dur": round(dur, 3),
        })
        cursor = next_cursor
        time.sleep(1.0)

    total_dur = round(cursor, 3)
    VOICE_OUT.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(VOICE_OUT), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE_TTS)
        wf.writeframes(all_pcm)
    print(f"\n[ok] Narração Puck salva em {VOICE_OUT} (duração total: {total_dur:.2f}s)", flush=True)

    CARDS_OUT.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "project": manifest["project"],
        "voice": "Puck",
        "duration": total_dur,
        "scenes": scene_timings,
        "cards": subtitle_cards,
    }
    CARDS_OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[ok] Legendas + tempos reais salvos em {CARDS_OUT} ({len(subtitle_cards)} cartões)", flush=True)

    generate_instrumental(total_dur + 1.5, MUSIC_OUT)


if __name__ == "__main__":
    main()
