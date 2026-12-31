/* Deterministic 2.5D HyperFrames player for O Saci e a Cuca (1921) — Papercraft
 * Zero stickers, zero labels, zero top-left cards.
 * Upper two-thirds: vibrant layered 2.5D papercraft motion + bespoke particles.
 * Lower third: UX/IX 40+ Atkinson Hyperlegible cards (150ms crossfade, no karaoke).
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

  window.initPapercraftPlayer = function (opts) {
    const W = opts.width;
    const H = opts.height;
    const isVertical = H > W;
    const clipStart = opts.clipStart || 0;
    const clipEnd = opts.clipEnd || opts.totalDuration || 120.0;
    const SCENES = opts.scenes || [];
    const CARDS = opts.cards || [];

    const layerA = document.getElementById("layer-a");
    const layerB = document.getElementById("layer-b");
    const glow = document.getElementById("warm-glow");
    const canvas = document.getElementById("fx-canvas");
    const ctx = canvas.getContext("2d");
    const subWrap = document.getElementById("subtitle-wrap");
    const subBox = document.getElementById("subtitle-box");

    canvas.width = W;
    canvas.height = H;

    // Preload all unique scene images
    const imgUrls = [...new Set(SCENES.map((s) => s.img))];
    window.__imagesReady = Promise.all(
      imgUrls.map(
        (u) =>
          new Promise((resolve) => {
            const im = new Image();
            im.onload = resolve;
            im.onerror = resolve;
            im.src = u;
          })
      )
    );

    function drawPaperLeaf(x, y, sz, rot, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.shadowColor = "rgba(0,0,0,0.26)";
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 4;
      ctx.beginPath();
      ctx.moveTo(0, -sz);
      ctx.quadraticCurveTo(sz * 0.72, 0, 0, sz);
      ctx.quadraticCurveTo(-sz * 0.72, 0, 0, -sz);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.16)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -sz * 0.85);
      ctx.lineTo(0, sz * 0.85);
      ctx.stroke();
      ctx.restore();
    }

    function drawParticles(fx, t, sceneLocal) {
      ctx.clearRect(0, 0, W, H);

      if (fx === "dust_warm") {
        for (let i = 0; i < 24; i++) {
          const bx = hash(i + 2.1) * W;
          const by = hash(i + 8.3) * (H * 0.68);
          const dx = Math.sin(t * 0.55 + i * 1.7) * 28;
          const dy = Math.cos(t * 0.45 + i * 1.3) * 18;
          const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.9 + i));
          const r = (isVertical ? 4 : 5) + (i % 3) * 2;
          const g = ctx.createRadialGradient(bx + dx, by + dy, 0, bx + dx, by + dy, r * 3.6);
          g.addColorStop(0, `rgba(255,244,204,${0.85 * pulse})`);
          g.addColorStop(0.5, `rgba(233,196,106,${0.32 * pulse})`);
          g.addColorStop(1, "rgba(233,196,106,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx + dx, by + dy, r * 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (fx === "whirlwind") {
        const leafColors = ["#E76F51", "#E9C46A", "#2A9D8F", "#D9480F", "#F4A261"];
        const count = 42;
        for (let i = 0; i < count; i++) {
          const ang = t * 3.1 + i * 0.42;
          const rad = 55 + (i / count) * (isVertical ? 360 : 480);
          const x = W * 0.5 + Math.cos(ang) * rad;
          const y = H * 0.40 + Math.sin(ang) * (rad * 0.34) + (hash(i + 1.1) - 0.5) * 200;
          const rot = t * (i % 2 === 0 ? 3.2 : -2.8) + i;
          const sz = (isVertical ? 11 : 13) + (i % 4) * 3;
          drawPaperLeaf(x, y, sz, rot, leafColors[i % leafColors.length]);
        }
      }

      if (fx === "fireflies" || fx === "sparkle_night") {
        const n = fx === "sparkle_night" ? 34 : 26;
        for (let i = 0; i < n; i++) {
          const bx = hash(i + 1.3) * W;
          const by = hash(i + 9.7) * (H * 0.68);
          const dx = Math.sin(t * (0.65 + hash(i) * 0.7) + i * 2.1) * 32;
          const dy = Math.cos(t * (0.55 + hash(i + 4) * 0.6) + i * 1.4) * 22;
          const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.5 + i));
          const r = (isVertical ? 4.5 : 5.5) + (i % 3) * 2.5;
          const g = ctx.createRadialGradient(bx + dx, by + dy, 0, bx + dx, by + dy, r * 4.0);
          g.addColorStop(0, `rgba(255,248,210,${0.95 * pulse})`);
          g.addColorStop(0.42, `rgba(233,196,106,${0.44 * pulse})`);
          g.addColorStop(1, "rgba(233,196,106,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx + dx, by + dy, r * 4.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (fx === "cave_mist") {
        for (let i = 0; i < 14; i++) {
          const prog = (t * 0.14 + hash(i + 3.1)) % 1;
          const x = W * (0.12 + 0.76 * hash(i + 7.2)) + Math.sin(t * 0.8 + i) * 38;
          const y = H * 0.58 - prog * (H * 0.24);
          const r = (isVertical ? 48 : 64) + prog * 40;
          const alpha = Math.sin(prog * Math.PI) * 0.14;
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, `rgba(125,211,252,${alpha})`);
          g.addColorStop(1, "rgba(125,211,252,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (fx === "water_drop") {
        // Subtle glowing droplets + magical cyan shimmer falling in the upper two-thirds
        const cycle = (sceneLocal % 3.2) / 3.2;
        const dropX = W * 0.50;
        const dropY = lerp(H * 0.24, H * 0.52, cycle * cycle);
        const dropAlpha = cycle < 0.85 ? 0.92 : (1 - cycle) / 0.15;
        ctx.save();
        ctx.globalAlpha = clamp(dropAlpha, 0, 1);
        const glowR = isVertical ? 36 : 44;
        const g = ctx.createRadialGradient(dropX, dropY, 0, dropX, dropY, glowR);
        g.addColorStop(0, "rgba(186,230,253,0.95)");
        g.addColorStop(0.45, "rgba(56,189,248,0.45)");
        g.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(dropX, dropY, glowR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (cycle > 0.78) {
          const rp = (cycle - 0.78) / 0.22;
          ctx.save();
          ctx.strokeStyle = `rgba(186,230,253,${(1 - rp) * 0.75})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(dropX, H * 0.52, 18 + rp * 95, 6 + rp * 26, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (fx === "golden_burst") {
        const colors = ["#E9C46A", "#FAF3E0", "#E76F51", "#2A9D8F"];
        for (let i = 0; i < 40; i++) {
          const spd = 55 + hash(i + 1.1) * 75;
          const x = hash(i + 4.3) * W + Math.sin(t * 1.4 + i) * 30;
          const y = ((t * spd + hash(i + 8.8) * (H + 160)) % (H + 160)) - 80;
          const rot = t * (i % 2 === 0 ? 2.2 : -1.9) + i;
          const sz = (isVertical ? 9 : 11) + (i % 3) * 3;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.fillStyle = colors[i % colors.length];
          ctx.shadowColor = "rgba(0,0,0,0.22)";
          ctx.shadowBlur = 6;
          ctx.shadowOffsetY = 3;
          ctx.fillRect(-sz * 0.55, -sz * 0.3, sz * 1.1, sz * 0.6);
          ctx.restore();
        }
      }
    }

    function applyLayer(el, scene, prog) {
      el.style.backgroundImage = `url(${scene.img})`;
      el.style.backgroundPosition = scene.origin || "50% 38%";
      const s = lerp(scene.s0, scene.s1, easeInOut(prog));
      const x = isVertical ? 0 : lerp(scene.x0, scene.x1, easeInOut(prog));
      const y = lerp(scene.y0, scene.y1, easeInOut(prog));
      el.style.transform = `scale(${s.toFixed(4)}) translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0)`;
    }

    function renderAt(globalTime) {
      const t = clamp(globalTime, 0, opts.totalDuration || 125.0);
      let idx = SCENES.findIndex((s) => t >= s.start && t < s.end);
      if (idx < 0) idx = SCENES.length - 1;
      const cur = SCENES[idx];
      const local = t - cur.start;
      const dur = Math.max(0.1, cur.end - cur.start);
      const prog = clamp(local / dur, 0, 1);

      const fadeDur = 0.45;
      if (idx > 0 && local < fadeDur) {
        const prev = SCENES[idx - 1];
        applyLayer(layerA, prev, 1.0);
        applyLayer(layerB, cur, prog);
        layerA.style.opacity = "1";
        layerB.style.opacity = easeInOut(local / fadeDur).toFixed(3);
      } else {
        applyLayer(layerA, cur, prog);
        layerA.style.opacity = "1";
        layerB.style.opacity = "0";
      }

      glow.style.opacity = ((cur.warm || 0.4) * 0.34).toFixed(3);
      drawParticles(cur.fx, t, local);

      // UX/IX 40+ Subtitles with 150ms crossfade (no karaoke)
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
