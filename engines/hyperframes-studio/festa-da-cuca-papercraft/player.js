/* Deterministic 2.5D HyperFrames player for A Festa da Cuca (Papercraft)
 * Zero stickers, zero labels, zero top-left cards.
 * Upper two-thirds: vibrant layered 2.5D papercraft motion + particles.
 * Lower third: UX/IX 40+ Atkinson Hyperlegible cards (150ms crossfade).
 */
(function () {
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }
  function easeInOut(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }
  function hash(seed) {
    let x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  // Exact real-audio scene beats aligned to festa-da-cuca-puck.wav (114.41s)
  const SCENE_DEFS = [
    // img, scale0, scale1, x0, x1, y0, y1, origin, fx, warm
    { id: "gancho", start: 0.0, end: 5.09, img: "img/c01_caverna_noite.jpg", s0: 1.02, s1: 1.12, x0: 0, x1: 0, y0: 0, y1: -2, origin: "50% 42%", fx: "fireflies", warm: 0.25 },
    { id: "floresta", start: 5.09, end: 11.62, img: "img/c01_caverna_noite.jpg", s0: 1.18, s1: 1.24, x0: -4, x1: 4, y0: -2, y1: 1, origin: "50% 46%", fx: "fireflies", warm: 0.35 },
    { id: "cuca_abraco", start: 11.62, end: 19.13, img: "img/c02_cuca_abraco.jpg", s0: 1.03, s1: 1.13, x0: 0, x1: 0, y0: 0, y1: -2, origin: "50% 38%", fx: "sparkle", warm: 0.4 },
    { id: "guirlandas", start: 19.13, end: 25.54, img: "img/c02_cuca_abraco.jpg", s0: 1.16, s1: 1.06, x0: 3, x1: -2, y0: 4, y1: 0, origin: "50% 24%", fx: "confetti_soft", warm: 0.45 },
    { id: "caldeirao", start: 25.54, end: 33.24, img: "img/c03_caldeirao_brigadeiro.jpg", s0: 1.02, s1: 1.15, x0: 0, x1: 0, y0: 1, y1: -2, origin: "50% 44%", fx: "steam", warm: 0.55 },
    { id: "curupira", start: 33.24, end: 39.23, img: "img/c04_curupira_chegada.jpg", s0: 1.02, s1: 1.12, x0: -2, x1: 2, y0: 0, y1: -1, origin: "50% 42%", fx: "sparkle", warm: 0.42 },
    { id: "iara", start: 39.23, end: 46.56, img: "img/c05_iara_canto.jpg", s0: 1.02, s1: 1.12, x0: 2, x1: -2, y0: 0, y1: -1, origin: "50% 40%", fx: "fireflies", warm: 0.45 },
    { id: "boitata", start: 46.56, end: 52.73, img: "img/c06_boitata_lanterna.jpg", s0: 1.03, s1: 1.14, x0: -2, x1: 2, y0: 0, y1: -1, origin: "50% 38%", fx: "lantern_glow", warm: 0.72 },
    { id: "saci_chegada", start: 52.73, end: 60.38, img: "img/c07_saci_redemoinho.jpg", s0: 1.03, s1: 1.14, x0: 2, x1: -2, y0: 1, y1: -1, origin: "50% 42%", fx: "whirlwind", warm: 0.52 },
    { id: "saci_espirro", start: 60.38, end: 66.87, img: "img/c08_saci_espirro_brigadeiro.jpg", s0: 1.02, s1: 1.12, x0: -1, x1: 1, y0: 1, y1: -1, origin: "50% 42%", fx: "sneeze_burst", warm: 0.62 },
    { id: "chuva_estrelas", start: 66.87, end: 75.71, img: "img/c08_saci_espirro_brigadeiro.jpg", s0: 1.14, s1: 1.04, x0: 2, x1: 0, y0: -2, y1: 0, origin: "62% 46%", fx: "confetti_heavy", warm: 0.72 },
    { id: "gargalhada", start: 75.71, end: 80.71, img: "img/c09_todos_amigos_final.jpg", s0: 1.02, s1: 1.12, x0: 0, x1: 0, y0: 0, y1: -1, origin: "50% 42%", fx: "confetti_soft", warm: 0.68 },
    { id: "brigadeiro_estrelado", start: 80.71, end: 90.05, img: "img/c03_caldeirao_brigadeiro.jpg", s0: 1.06, s1: 1.16, x0: 0, x1: 0, y0: 0, y1: -2, origin: "50% 44%", fx: "confetti_soft", warm: 0.78 },
    { id: "contagem", start: 90.05, end: 96.72, img: "img/c09_todos_amigos_final.jpg", s0: 1.02, s1: 1.12, x0: 0, x1: 0, y0: 1, y1: -1, origin: "50% 42%", fx: "countdown", warm: 0.85 },
    { id: "fogos", start: 96.72, end: 106.04, img: "img/c01_caverna_noite.jpg", s0: 1.03, s1: 1.12, x0: 0, x1: 0, y0: 2, y1: -2, origin: "50% 34%", fx: "fireworks", warm: 0.72 },
    { id: "cta", start: 106.04, end: 116.0, img: "img/c09_todos_amigos_final.jpg", s0: 1.03, s1: 1.08, x0: 0, x1: 0, y0: 0, y1: -1, origin: "50% 42%", fx: "confetti_soft", warm: 0.58 },
  ];

  window.initPapercraftPlayer = function (opts) {
    const W = opts.width;
    const H = opts.height;
    const isVertical = H > W;
    const clipStart = opts.clipStart || 0;
    const clipEnd = opts.clipEnd || 115.6;
    const CARDS = opts.cards || [];

    const stage = document.getElementById("stage");
    const layerA = document.getElementById("layer-a");
    const layerB = document.getElementById("layer-b");
    const glow = document.getElementById("warm-glow");
    const canvas = document.getElementById("fx-canvas");
    const ctx = canvas.getContext("2d");
    const subWrap = document.getElementById("subtitle-wrap");
    const subBox = document.getElementById("subtitle-box");
    const countdownEl = document.getElementById("countdown-num");

    canvas.width = W;
    canvas.height = H;

    // Preload all unique images
    const imgCache = {};
    const imgUrls = [...new Set(SCENE_DEFS.map((s) => s.img))];
    window.__imagesReady = Promise.all(
      imgUrls.map(
        (u) =>
          new Promise((resolve) => {
            const im = new Image();
            im.onload = () => {
              imgCache[u] = im;
              resolve();
            };
            im.onerror = resolve;
            im.src = u;
          })
      )
    );

    function drawRosette(cx, cy, radius, progress, colorA, colorB) {
      if (progress <= 0 || progress >= 1) return;
      const sc = 0.2 + 0.85 * easeInOut(Math.min(1, progress * 1.45));
      const alpha = progress < 0.65 ? 1 : 1 - (progress - 0.65) / 0.35;
      ctx.save();
      ctx.translate(cx, cy + progress * 44);
      ctx.rotate(progress * 0.35);
      ctx.scale(sc, sc);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.shadowColor = "rgba(0,0,0,0.34)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
      const petals = 24;
      for (let i = 0; i < petals; i++) {
        const a0 = (i * Math.PI * 2) / petals;
        const a1 = ((i + 0.92) * Math.PI * 2) / petals;
        ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a0) * radius * 0.72, Math.sin(a0) * radius * 0.72);
        ctx.lineTo(Math.cos(a1) * radius * 0.72, Math.sin(a1) * radius * 0.72);
        ctx.closePath();
        ctx.fill();
      }
      // Subtle radial pleat depth
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      for (let i = 0; i < petals; i += 2) {
        const a0 = (i * Math.PI * 2) / petals;
        ctx.strokeStyle = "rgba(0,0,0,0.16)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a0) * radius * 0.72, Math.sin(a0) * radius * 0.72);
        ctx.stroke();
      }
      ctx.fillStyle = "#FAF3E0";
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawParticles(fx, t, sceneLocal) {
      ctx.clearRect(0, 0, W, H);
      const colors = ["#E76F51", "#E9C46A", "#2A9D8F", "#FAF3E0"];

      if (fx === "fireflies" || fx === "sparkle" || fx === "lantern_glow") {
        const n = fx === "fireflies" ? 30 : 22;
        for (let i = 0; i < n; i++) {
          const bx = hash(i + 1.3) * W;
          const by = hash(i + 9.7) * (H * 0.72);
          const dx = Math.sin(t * (0.7 + hash(i) * 0.8) + i * 2.1) * 34;
          const dy = Math.cos(t * (0.6 + hash(i + 4) * 0.7) + i * 1.4) * 24;
          const pulse = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.4 + i));
          const r = (isVertical ? 5 : 6) + (i % 3) * 3;
          const g = ctx.createRadialGradient(bx + dx, by + dy, 0, bx + dx, by + dy, r * 4.2);
          g.addColorStop(0, `rgba(255,243,190,${0.95 * pulse})`);
          g.addColorStop(0.4, `rgba(233,196,106,${0.48 * pulse})`);
          g.addColorStop(1, "rgba(233,196,106,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx + dx, by + dy, r * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (fx === "steam") {
        for (let i = 0; i < 16; i++) {
          const prog = (t * 0.25 + hash(i + 3.1)) % 1;
          const x = W * 0.5 + (hash(i + 7.2) - 0.5) * (isVertical ? 260 : 340) + Math.sin(t * 1.8 + i) * 24;
          const y = H * 0.48 - prog * (H * 0.34);
          const r = 10 + prog * 28;
          ctx.fillStyle = `rgba(250,243,224,${(1 - prog) * 0.28})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (fx === "confetti_soft" || fx === "confetti_heavy" || fx === "whirlwind" || fx === "sneeze_burst") {
        const count = fx === "confetti_heavy" ? 74 : fx === "sneeze_burst" ? 64 : 34;
        for (let i = 0; i < count; i++) {
          let x, y;
          if (fx === "sneeze_burst") {
            const p = clamp(sceneLocal / 3.8, 0, 1);
            const ang = hash(i + 2.4) * Math.PI * 2;
            const dist = (0.08 + hash(i + 5.1) * 0.65) * Math.min(W, H) * easeInOut(p);
            x = W * 0.5 + Math.cos(ang) * dist;
            y = H * 0.42 + Math.sin(ang) * dist + p * p * 120;
          } else if (fx === "whirlwind") {
            const ang = t * 2.8 + i * 0.45;
            const rad = 60 + (i / count) * (isVertical ? 380 : 480);
            x = W * 0.5 + Math.cos(ang) * rad;
            y = H * 0.44 + Math.sin(ang) * (rad * 0.35) + (hash(i) - 0.5) * 180;
          } else {
            const spd = 65 + hash(i + 1.1) * 95;
            x = hash(i + 4.3) * W + Math.sin(t * 1.4 + i) * 32;
            y = ((t * spd + hash(i + 8.8) * (H + 200)) % (H + 200)) - 100;
          }
          const rot = t * (i % 2 === 0 ? 2.4 : -2.1) + i;
          const sz = (isVertical ? 11 : 13) + (i % 4) * 4;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.fillStyle = colors[i % colors.length];
          ctx.shadowColor = "rgba(0,0,0,0.22)";
          ctx.shadowBlur = 6;
          ctx.shadowOffsetY = 3;
          ctx.fillRect(-sz * 0.6, -sz * 0.32, sz * 1.2, sz * 0.64);
          ctx.restore();
        }
      }

      if (fx === "fireworks") {
        const bursts = [
          { t0: 0.2, x: W * 0.24, y: H * 0.24, r: isVertical ? 160 : 210, a: "#E76F51", b: "#E9C46A" },
          { t0: 1.4, x: W * 0.76, y: H * 0.22, r: isVertical ? 170 : 225, a: "#2A9D8F", b: "#FAF3E0" },
          { t0: 2.6, x: W * 0.50, y: H * 0.19, r: isVertical ? 185 : 250, a: "#E9C46A", b: "#E76F51" },
          { t0: 4.1, x: W * 0.32, y: H * 0.30, r: isVertical ? 150 : 195, a: "#FAF3E0", b: "#E76F51" },
          { t0: 5.4, x: W * 0.68, y: H * 0.28, r: isVertical ? 165 : 210, a: "#E9C46A", b: "#2A9D8F" },
          { t0: 6.8, x: W * 0.48, y: H * 0.22, r: isVertical ? 190 : 250, a: "#E76F51", b: "#FAF3E0" },
        ];
        for (const b of bursts) {
          const p = (sceneLocal - b.t0) / 2.6;
          drawRosette(b.x, b.y, b.r, p, b.a, b.b);
        }
      }
    }

    function applyLayer(el, scene, prog) {
      el.style.backgroundImage = `url(${scene.img})`;
      el.style.backgroundPosition = scene.origin || "50% 42%";
      const s = lerp(scene.s0, scene.s1, easeInOut(prog));
      const x = isVertical ? 0 : lerp(scene.x0, scene.x1, easeInOut(prog));
      const y = lerp(scene.y0, scene.y1, easeInOut(prog));
      el.style.transform = `scale(${s.toFixed(4)}) translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0)`;
    }

    function renderAt(globalTime) {
      const t = clamp(globalTime, 0, 116.0);
      let idx = SCENE_DEFS.findIndex((s) => t >= s.start && t < s.end);
      if (idx < 0) idx = SCENE_DEFS.length - 1;
      const cur = SCENE_DEFS[idx];
      const local = t - cur.start;
      const dur = Math.max(0.1, cur.end - cur.start);
      const prog = clamp(local / dur, 0, 1);

      // Smooth 0.45s crossfade between scenes
      const fadeDur = 0.45;
      if (idx > 0 && local < fadeDur) {
        const prev = SCENE_DEFS[idx - 1];
        applyLayer(layerA, prev, 1.0);
        applyLayer(layerB, cur, prog);
        layerA.style.opacity = "1";
        layerB.style.opacity = easeInOut(local / fadeDur).toFixed(3);
      } else {
        applyLayer(layerA, cur, prog);
        layerA.style.opacity = "1";
        layerB.style.opacity = "0";
      }

      glow.style.opacity = (cur.warm * 0.34).toFixed(3);

      // Countdown numeral ONLY during the exact spoken countdown window (no labels/stickers!)
      if (cur.fx === "countdown") {
        // Spoken "cinco, quatro, três, dois, um!" near end of contagem scene
        const ct = local;
        let txt = "";
        if (ct >= 2.2 && ct < 2.95) txt = "5";
        else if (ct >= 2.95 && ct < 3.65) txt = "4";
        else if (ct >= 3.65 && ct < 4.35) txt = "3";
        else if (ct >= 4.35 && ct < 5.05) txt = "2";
        else if (ct >= 5.05 && ct < 5.65) txt = "1";
        else if (ct >= 5.65) txt = "Feliz Ano Novo!";
        countdownEl.textContent = txt;
        countdownEl.style.opacity = txt ? "1" : "0";
        countdownEl.style.fontSize = txt.length > 2 ? (isVertical ? "86px" : "118px") : (isVertical ? "220px" : "260px");
      } else {
        countdownEl.style.opacity = "0";
      }

      drawParticles(cur.fx, t, local);

      // UX/IX 40+ Subtitles with 150ms crossfade
      let activeCard = null;
      for (const c of CARDS) {
        if (t >= c.start && t <= c.end) {
          activeCard = c;
          break;
        }
      }
      if (activeCard) {
        const fin = clamp((t - activeCard.start) / 0.15, 0, 1);
        const fout = clamp((activeCard.end - t) / 0.15, 0, 1);
        const lines = String(activeCard.text ?? "").split("\n");
        subBox.replaceChildren();
        lines.forEach((line, idx) => {
          if (idx > 0) subBox.appendChild(document.createElement("br"));
          subBox.appendChild(document.createTextNode(line));
        });
        subWrap.style.opacity = Math.min(fin, fout).toFixed(3);
      } else {
        subWrap.style.opacity = "0";
      }
    }

    window.seekTo = function (localSec) {
      renderAt(clipStart + localSec);
    };
    window.__duration = clipEnd - clipStart;
    renderAt(clipStart);
  };
})();
