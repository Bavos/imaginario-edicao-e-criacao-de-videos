#!/usr/bin/env python3
"""
Renderizador local determinístico para composições HyperFrames no workspace meu-estudio.
Usa Playwright (Chromium headless) + PyAV (libx264 + aac), sem depender de binário ffmpeg externo.
"""
import argparse
import array
import io
import math
import os
import sys
import wave
import av
from PIL import Image
from playwright.sync_api import sync_playwright


def load_audio_mono_44k(path: str) -> array.array:
    container = av.open(path)
    stream = container.streams.audio[0]
    resampler = av.AudioResampler(format="flt", layout="mono", rate=44100)
    out = array.array("f")
    for frame in container.decode(stream):
        for rf in resampler.resample(frame):
            out.frombytes(bytes(rf.planes[0])[: rf.samples * 4])
    for rf in resampler.resample(None):
        out.frombytes(bytes(rf.planes[0])[: rf.samples * 4])
    container.close()
    return out


def load_wav_mono_44k(path: str) -> array.array:
    with wave.open(path, "rb") as wf:
        raw = wf.readframes(wf.getnframes())
    pcm = array.array("h")
    pcm.frombytes(raw)
    return array.array("f", (s / 32768.0 for s in pcm))


def mix_audio(voice_path: str, duration: float, sfx_events: list[tuple[float, str, float]]) -> array.array:
    sr = 44100
    total_samples = int(math.ceil(duration * sr))
    mix = array.array("f", [0.0] * total_samples)

    # Load and gently normalize voiceover
    voice = load_audio_mono_44k(voice_path)
    peak = max((abs(x) for x in voice), default=1.0)
    gain = min(1.8, 0.88 / max(peak, 1e-4))
    n_voice = min(total_samples, len(voice))
    for i in range(n_voice):
        mix[i] += voice[i] * gain

    # Mix subtle SFX at cue timestamps
    for cue_sec, wav_path, vol in sfx_events:
        if not os.path.exists(wav_path):
            continue
        sfx = load_wav_mono_44k(wav_path)
        start_idx = int(cue_sec * sr)
        for j, s in enumerate(sfx):
            idx = start_idx + j
            if 0 <= idx < total_samples:
                mix[idx] += s * vol

    # Soft limiter so audio never clips
    for i in range(total_samples):
        v = mix[i]
        if v > 0.95:
            mix[i] = 0.95 + 0.04 * math.tanh((v - 0.95) * 4.0)
        elif v < -0.95:
            mix[i] = -0.95 + 0.04 * math.tanh((v + 0.95) * 4.0)

    return mix


def render_mp4(html_path: str, audio_path: str, output_path: str, fps: int = 30, width: int = 1080, height: int = 1920):
    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
    html_url = f"file://{os.path.abspath(html_path)}"

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
        page.goto(html_url, wait_until="load")
        duration = float(page.evaluate('window.__timelines["main"].duration()'))
        total_frames = int(math.ceil(duration * fps))
        print(f"Rendering {total_frames} frames ({duration:.2f}s @ {fps}fps, {width}x{height})...")

        sfx_dir = os.path.abspath(os.path.join(os.path.dirname(html_path), "../../assets/sfx"))
        sfx_events = [
            (0.82, os.path.join(sfx_dir, "impact-80s.wav"), 0.24),
            (3.20, os.path.join(sfx_dir, "whoosh-80s.wav"), 0.24),
            (8.30, os.path.join(sfx_dir, "whoosh-80s.wav"), 0.22),
            (8.45, os.path.join(sfx_dir, "clique-neon.wav"), 0.20),
            (9.35, os.path.join(sfx_dir, "clique-neon.wav"), 0.20),
            (10.80, os.path.join(sfx_dir, "clique-neon.wav"), 0.20),
            (15.02, os.path.join(sfx_dir, "impact-80s.wav"), 0.25),
            (18.28, os.path.join(sfx_dir, "clique-neon.wav"), 0.24),
        ]
        mixed_mono = mix_audio(audio_path, duration, sfx_events)

        container = av.open(output_path, mode="w", format="mp4", options={"movflags": "+faststart"})
        vstream = container.add_stream("libx264", rate=fps)
        vstream.width = width
        vstream.height = height
        vstream.pix_fmt = "yuv420p"
        vstream.options = {"crf": "18", "preset": "medium"}

        astream = container.add_stream("aac", rate=44100)
        astream.layout = "stereo"
        astream.bit_rate = 192000

        # Render video frames deterministically
        for f_idx in range(total_frames):
            t = f_idx / fps
            page.evaluate(f'window.__timelines["main"].seek({t:.6f})')
            png_bytes = page.screenshot(type="png")
            img = Image.open(io.BytesIO(png_bytes)).convert("RGB")
            vframe = av.VideoFrame.from_image(img)
            vframe.pts = f_idx
            for packet in vstream.encode(vframe):
                container.mux(packet)
            if (f_idx + 1) % 60 == 0 or f_idx == total_frames - 1:
                print(f"  Frame {f_idx + 1}/{total_frames} ({(f_idx + 1) * 100 // total_frames}%)", flush=True)

        for packet in vstream.encode():
            container.mux(packet)

        # Encode stereo 44.1kHz AAC audio in 1024-sample chunks (s16 packed)
        sr = 44100
        chunk_size = 1024
        pts = 0
        for pos in range(0, len(mixed_mono), chunk_size):
            chunk = mixed_mono[pos : pos + chunk_size]
            n = len(chunk)
            stereo = array.array("h")
            for s in chunk:
                iv = max(-32767, min(32767, int(s * 32767)))
                stereo.append(iv)
                stereo.append(iv)
            aframe = av.AudioFrame(format="s16", layout="stereo", samples=n)
            aframe.sample_rate = sr
            aframe.pts = pts
            aframe.planes[0].update(stereo.tobytes())
            pts += n
            for packet in astream.encode(aframe):
                container.mux(packet)

        for packet in astream.encode():
            container.mux(packet)

        container.close()
        browser.close()
        print(f"Done! Saved MP4 to {output_path} ({os.path.getsize(output_path) / (1024*1024):.2f} MB)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Render HyperFrames HTML composition to MP4 via Playwright + PyAV")
    parser.add_argument("--html", required=True)
    parser.add_argument("--audio", required=True)
    parser.add_argument("--out", required=True)
    parser.add_argument("--fps", type=int, default=30)
    parser.add_argument("--width", type=int, default=1080)
    parser.add_argument("--height", type=int, default=1920)
    args = parser.parse_args()
    render_mp4(args.html, args.audio, args.out, args.fps, args.width, args.height)
