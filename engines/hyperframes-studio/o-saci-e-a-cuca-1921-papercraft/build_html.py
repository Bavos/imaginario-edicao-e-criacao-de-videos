#!/usr/bin/env python3
"""
Gera os 4 arquivos HTML HyperFrames (16:9 + 3 Shorts 9:16) a partir de
assets/legendas/o-saci-e-a-cuca-1921-cards.json com legendas UX/IX 40+ sincronizadas.
Zero cards/títulos no canto superior esquerdo; sem karaokê; 150ms crossfade.
"""
import json
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[2]
TIMING_JSON = REPO / "assets/legendas/o-saci-e-a-cuca-1921-cards.json"

HTML_TEMPLATE = """<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>{title}</title>
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: {w}px;
    height: {h}px;
    overflow: hidden;
    background: #14222B;
    font-family: 'Atkinson Hyperlegible', 'Inter', system-ui, -apple-system, sans-serif;
  }}
  #stage {{
    position: relative;
    width: {w}px;
    height: {h}px;
    overflow: hidden;
    background: #14222B;
  }}
  .bg-layer {{
    position: absolute;
    inset: -3%;
    background-size: cover;
    background-repeat: no-repeat;
    will-change: transform, opacity;
  }}
  #warm-glow {{
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(circle at 50% 40%, rgba(233,196,106,0.52) 0%, rgba(231,111,81,0.16) 45%, rgba(20,34,43,0) 76%);
    mix-blend-mode: screen;
    opacity: 0.30;
  }}
  #vignette {{
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(180deg, rgba(14,17,22,0.12) 0%, rgba(14,17,22,0) 26%, rgba(14,17,22,0) 64%, rgba(14,17,22,0.48) 100%);
  }}
  #fx-canvas {{
    position: absolute;
    inset: 0;
    width: {w}px;
    height: {h}px;
    pointer-events: none;
  }}
  #subtitle-wrap {{
    position: absolute;
    left: 0;
    right: 0;
    bottom: {sub_bottom}px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 48px;
    pointer-events: none;
    opacity: 0;
  }}
  #subtitle-box {{
    max-width: {sub_max_w}px;
    padding: {sub_pad};
    border-radius: 18px;
    background: rgba(14, 17, 22, 0.86);
    color: #F7F4EB;
    font-family: 'Atkinson Hyperlegible', 'Inter', system-ui, sans-serif;
    font-size: {sub_font}px;
    font-weight: 700;
    line-height: 1.28;
    text-align: center;
    letter-spacing: 0.01em;
    box-shadow: 0 12px 32px rgba(0,0,0,0.38);
  }}
</style>
</head>
<body>
  <div id="stage">
    <div id="layer-a" class="bg-layer"></div>
    <div id="layer-b" class="bg-layer"></div>
    <div id="warm-glow"></div>
    <canvas id="fx-canvas"></canvas>
    <div id="vignette"></div>
    <div id="subtitle-wrap">
      <div id="subtitle-box"></div>
    </div>
  </div>
  <script src="player.js"></script>
  <script>
    window.initPapercraftPlayer({{
      width: {w},
      height: {h},
      totalDuration: {total_dur},
      clipStart: {clip_start},
      clipEnd: {clip_end},
      scenes: {scenes_json},
      cards: {cards_json}
    }});
  </script>
</body>
</html>
"""


def main():
    meta = json.loads(TIMING_JSON.read_text(encoding="utf-8"))
    total_dur = float(meta["duration"])
    scenes = meta["scenes"]
    cards = meta["cards"]
    smap = {s["id"]: s for s in scenes}

    specs = [
        (
            "index-16x9.html",
            "O Saci e a Cuca (1921) — Papercraft 2.5D (16:9)",
            1920, 1080, 56, 1480, "18px 34px", 46,
            0.0, total_dur,
        ),
        (
            "short-01-garrafa-e-peneira.html",
            "Short 01 — A Garrafa e a Peneira de Cruzeta (9:16)",
            1080, 1920, 180, 980, "18px 30px", 34,
            float(smap["b01_pedrinho_barnabe"]["start"]),
            float(smap["b02_captura_garrafa"]["end"]),
        ),
        (
            "short-02-uma-noite-em-sete-anos.html",
            "Short 02 — Uma Noite em Sete Anos (9:16)",
            1080, 1920, 180, 980, "18px 30px", 34,
            float(smap["b04_aviso_coruja"]["start"]),
            float(smap["b05_sono_sete_anos"]["end"]),
        ),
        (
            "short-03-curiosidades-da-cuca.html",
            "Short 03 — Curiosidades da Cuca (9:16)",
            1080, 1920, 180, 980, "18px 30px", 34,
            float(smap["b06_caverna_cuca"]["start"]),
            float(smap["b08_feitico_desfeito"]["end"]),
        ),
    ]

    scenes_json = json.dumps(scenes, ensure_ascii=False)
    cards_json = json.dumps(cards, ensure_ascii=False)

    for fname, title, w, h, sub_bottom, sub_max_w, sub_pad, sub_font, c0, c1 in specs:
        html = HTML_TEMPLATE.format(
            title=title,
            w=w,
            h=h,
            sub_bottom=sub_bottom,
            sub_max_w=sub_max_w,
            sub_pad=sub_pad,
            sub_font=sub_font,
            total_dur=total_dur,
            clip_start=c0,
            clip_end=c1,
            scenes_json=scenes_json,
            cards_json=cards_json,
        )
        out_path = HERE / fname
        out_path.write_text(html, encoding="utf-8")
        print(f"[ok] {out_path.name} ({w}x{h}, {c0:.2f}s..{c1:.2f}s -> {c1-c0:.2f}s)")


if __name__ == "__main__":
    main()
