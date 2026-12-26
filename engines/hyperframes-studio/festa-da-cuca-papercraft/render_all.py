#!/usr/bin/env python3
"""
Deterministic HyperFrames 2.5D papercraft renderer (Playwright Chromium + FFmpeg).
Renders:
  - exportacao/a-festa-da-cuca-papercraft-16x9.mp4   (1920x1080, 24fps, H.264 + AAC 48kHz)
  - exportacao/short-01-saci-espirro-9x16.mp4         (1080x1920, 24fps, H.264 + AAC 48kHz)
  - exportacao/short-02-gargalhada-cuca-9x16.mp4      (1080x1920, 24fps, H.264 + AAC 48kHz)
  - exportacao/short-03-contagem-ano-novo-9x16.mp4    (1080x1920, 24fps, H.264 + AAC 48kHz)
Audio mastering:
  - Voice (Puck): EQ +2.5 dB @ 3 kHz
  - Instrumental (strictly melodic, zero vocals): sidechain auto-ducking -13 dB
  - Master: loudnorm I=-14 LUFS, TP=-1.5, LRA=11, 48kHz stereo AAC 192k
"""
import os
import pathlib
import subprocess
import sys
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[2]
VOICE = REPO / "assets/audio/festa-da-cuca-puck.wav"
MUSIC = REPO / "assets/audio/festa-da-cuca-instrumental.wav"
MASTER_AUDIO = REPO / "exportacao/festa-da-cuca-puck-master.wav"
OUT_DIR = REPO / "exportacao"
FPS = 24

JOBS = [
    ("index-16x9.html", 1920, 1080, 0.0, 115.41, "a-festa-da-cuca-papercraft-16x9.mp4"),
    ("short-01-saci.html", 1080, 1920, 52.73, 75.71, "short-01-saci-espirro-9x16.mp4"),
    ("short-02-gargalhada.html", 1080, 1920, 75.71, 90.05, "short-02-gargalhada-cuca-9x16.mp4"),
    ("short-03-contagem.html", 1080, 1920, 90.05, 106.04, "short-03-contagem-ano-novo-9x16.mp4"),
]

def run(cmd):
    print(">>", " ".join(str(c) for c in cmd), flush=True)
    subprocess.run(cmd, check=True)

def master_audio(duration: float):
    """EQ +2.5dB @ 3kHz on Puck voice + sidechain -13dB auto-ducking on instrumental + -14 LUFS."""
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    # 0.22387 ~= -13 dB baseline reduction floor when compressed
    fc = (
        f"[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,"
        f"equalizer=f=3000:width_type=q:w=1.2:g=2.5,apad=whole_dur={duration:.3f}[voice];"
        f"[1:a]aresample=48000,atrim=0:{duration:.3f},volume=0.55[music_raw];"
        f"[music_raw][voice]sidechaincompress=threshold=0.025:ratio=6:attack=35:release=280:makeup=1:level_sc=1[music_duck];"
        f"[voice][music_duck]amix=inputs=2:duration=first:normalize=0,"
        f"loudnorm=I=-14:TP=-1.5:LRA=11[out]"
    )
    run([
        "ffmpeg", "-y",
        "-i", str(VOICE),
        "-i", str(MUSIC),
        "-filter_complex", fc,
        "-map", "[out]",
        "-ar", "48000",
        "-ac", "2",
        str(MASTER_AUDIO),
    ])

def render_job(playwright, html_name: str, w: int, h: int, c0: float, c1: float, out_name: str):
    dur = c1 - c0
    total_frames = int(round(dur * FPS))
    html_url = (HERE / html_name).as_uri()
    out_mp4 = OUT_DIR / out_name
    print(f"\n=== Rendering {out_name}: {w}x{h} @ {FPS}fps, {dur:.2f}s ({total_frames} frames) ===", flush=True)

    ffmpeg_proc = subprocess.Popen([
        "ffmpeg", "-y",
        "-f", "image2pipe",
        "-vcodec", "mjpeg",
        "-r", str(FPS),
        "-i", "-",
        "-ss", f"{c0:.3f}",
        "-t", f"{dur:.3f}",
        "-i", str(MASTER_AUDIO),
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "20",
        "-pix_fmt", "yuv420p",
        "-r", str(FPS),
        "-c:a", "aac",
        "-b:a", "192k",
        "-ar", "48000",
        "-shortest",
        "-movflags", "+faststart",
        str(out_mp4),
    ], stdin=subprocess.PIPE)

    browser = playwright.chromium.launch(args=[
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu-sandbox",
    ])
    page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
    page.goto(html_url, wait_until="load")
    page.evaluate("window.__imagesReady")
    page.wait_for_timeout(120)

    for fi in range(total_frames):
        local_sec = fi / FPS
        page.evaluate(f"window.seekTo({local_sec:.5f})")
        jpg_bytes = page.screenshot(type="jpeg", quality=92)
        ffmpeg_proc.stdin.write(jpg_bytes)
        if fi % (FPS * 10) == 0:
            print(f"  [{out_name}] frame {fi}/{total_frames} ({100.0*fi/total_frames:.1f}%)", flush=True)

    ffmpeg_proc.stdin.close()
    ret = ffmpeg_proc.wait()
    browser.close()
    if ret != 0:
        raise RuntimeError(f"ffmpeg failed with exit code {ret} for {out_name}")

    # Validate with ffprobe
    run([
        "ffprobe", "-v", "error",
        "-show_entries", "stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate",
        "-show_entries", "format=duration,size",
        "-of", "default=nw=1",
        str(out_mp4),
    ])

def main():
    only = set(sys.argv[1:])
    master_audio(115.41)
    with sync_playwright() as p:
        for job in JOBS:
            if only and job[5] not in only and job[0] not in only:
                continue
            render_job(p, *job)

if __name__ == "__main__":
    main()
