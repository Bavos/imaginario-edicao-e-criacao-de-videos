import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { C, CONTENT_W, FONT_BODY, FONT_MONO, FONT_TITLE, H, SAFE, SPRING, W } from "./tokens";
import { CheckBadge, Pop, Whip, cardStyle, clamp01, useSp } from "./ui";

/* ───────────── CENA 4 — 24 ESTILOS + TRAVA DE SEGURANÇA ───────────── */

const TILE_W = 280;
const TILE_H = 340;
const TILE_GAP = 24;
const NOMES = ["Quadro Branco", "Isométrico", "Papel Recortado", "Holograma", "Cyberpunk"];

const TilePreview: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  if (i === 0) {
    const d = clamp01(f % 40, 0, 30);
    return (
      <div style={{ width: "100%", height: "100%", background: "#F5F5F0", position: "relative" }}>
        <svg width="100%" height="100%" viewBox="0 0 280 260">
          <path d="M30 190 C 80 60, 140 240, 250 80" fill="none" stroke="#E63946" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
          <circle cx={70} cy={80} r={34} fill="none" stroke="#1A1A1A" strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
        </svg>
      </div>
    );
  }
  if (i === 1) {
    const up = Math.sin(f / 8) * 6;
    return (
      <div style={{ width: "100%", height: "100%", background: "#0F2A43" }}>
        <svg width="100%" height="100%" viewBox="0 0 280 260">
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(${70 + k * 70}, ${150 - k * 30 - (k === 1 ? up : 0)})`}>
              <polygon points="0,-40 40,-20 0,0 -40,-20" fill="#60A5FA" />
              <polygon points="-40,-20 0,0 0,50 -40,30" fill="#2563EB" />
              <polygon points="40,-20 0,0 0,50 40,30" fill="#1E40AF" />
            </g>
          ))}
        </svg>
      </div>
    );
  }
  if (i === 2) {
    const sh = Math.sin(f / 10) * 8;
    return (
      <div style={{ width: "100%", height: "100%", background: "#FDE68A", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -20 + sh, top: 120, width: 330, height: 160, background: "#F87171", borderRadius: "60% 40% 0 0", boxShadow: "0 10px 0 rgba(0,0,0,.2)" }} />
        <div style={{ position: "absolute", left: -40 - sh, top: 160, width: 360, height: 140, background: "#34D399", borderRadius: "50% 50% 0 0", boxShadow: "0 10px 0 rgba(0,0,0,.2)" }} />
        <div style={{ position: "absolute", left: 180, top: 30, width: 70, height: 70, background: "#FB923C", borderRadius: 70, boxShadow: "0 6px 0 rgba(0,0,0,.2)" }} />
      </div>
    );
  }
  if (i === 3) {
    const y = (f * 3) % 260;
    return (
      <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg,#022C3A,#0891B2)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, rgba(103,232,249,.25) 0px, rgba(103,232,249,.25) 2px, transparent 2px, transparent 8px)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 14, background: "rgba(103,232,249,.7)", filter: "blur(4px)" }} />
        <div style={{ position: "absolute", left: 70, top: 60, width: 140, height: 140, border: "4px solid #67E8F9", borderRadius: 140, boxShadow: "0 0 30px #22D3EE" }} />
      </div>
    );
  }
  const off = (f * 2) % 40;
  return (
    <div style={{ width: "100%", height: "100%", background: "#12002B", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -40, right: -40, bottom: 0, height: 160, backgroundImage: "linear-gradient(#F0ABFC 2px, transparent 2px), linear-gradient(90deg, #F0ABFC 2px, transparent 2px)", backgroundSize: "40px 40px", backgroundPosition: `0px ${off}px`, transform: "perspective(200px) rotateX(55deg)", transformOrigin: "bottom" }} />
      <div style={{ position: "absolute", left: 90, top: 50, width: 100, height: 100, borderRadius: 100, background: "linear-gradient(#FDE047,#EC4899)", boxShadow: "0 0 40px #EC4899" }} />
    </div>
  );
};

const Tile: React.FC<{ i: number }> = ({ i }) => (
  <div style={{ width: TILE_W, height: TILE_H, flex: "none", ...cardStyle(C.border), overflow: "hidden", display: "flex", flexDirection: "column" }}>
    <div style={{ height: 260 }}>
      <TilePreview i={i} />
    </div>
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 28, color: C.text }}>{NOMES[i]}</div>
  </div>
);

const CICLO = NOMES.length * (TILE_W + TILE_GAP);

const Faixa: React.FC<{ top: number; dir: 1 | -1; offset: number }> = ({ top, dir, offset }) => {
  const f = useCurrentFrame();
  const x = dir === 1 ? -((f * 15 + offset) % CICLO) : -CICLO + ((f * 15 + offset) % CICLO);
  const ordem = dir === 1 ? [0, 1, 2, 3, 4] : [4, 3, 2, 1, 0];
  return (
    <div style={{ position: "absolute", left: SAFE.left, top, width: CONTENT_W, height: TILE_H, overflow: "hidden" }}>
      <div style={{ display: "flex", gap: TILE_GAP, transform: `translateX(${x}px)` }}>
        {[0, 1, 2, 3].flatMap((rep) => ordem.map((n) => <Tile key={`${rep}-${n}`} i={n} />))}
      </div>
    </div>
  );
};

export const EstilosTrava: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cont = Math.round(interpolate(f, [0, 40], [0, 24], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const sCont = useSp(0);

  const MODAL_IN = 124;
  const CLICK = 189; // alinhado ao SFX "pop" de aprovação (29,8s)
  const sModal = spring({ frame: f - MODAL_IN, fps, config: SPRING });
  const carrosselOp = 1 - 0.78 * clamp01(f, MODAL_IN - 6, MODAL_IN + 10);
  const safeOp = clamp01(f, 96, 120) * (1 - clamp01(f, 150, 175));

  const BTN = { x: 540, y: 1010 };
  const cx = interpolate(f, [MODAL_IN + 20, CLICK - 4], [880, BTN.x + 10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(f, [MODAL_IN + 20, CLICK - 4], [1300, BTN.y + 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const press = f >= CLICK && f < CLICK + 8;
  const aprovado = f >= CLICK + 4;

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: SAFE.left, top: SAFE.top - 10, width: CONTENT_W, fontFamily: FONT_TITLE, fontWeight: 900, color: C.text, opacity: carrosselOp }}>
        <div style={{ fontSize: 150, lineHeight: 0.95, color: C.yellow, transform: `scale(${0.7 + 0.3 * sCont})`, transformOrigin: "left center", letterSpacing: -5 }}>{cont}</div>
        <div style={{ fontSize: 70, marginTop: -6 }}>ESTILOS EM CÓDIGO</div>
      </div>
      <div style={{ opacity: carrosselOp, filter: `blur(${(1 - carrosselOp) * 7}px)` }}>
        <Faixa top={640} dir={1} offset={0} />
        <Faixa top={640 + TILE_H + 30} dir={-1} offset={160} />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: safeOp, pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: SAFE.left, top: SAFE.top, width: CONTENT_W, height: H - SAFE.top - SAFE.bottom, border: `4px dashed ${C.blue}`, borderRadius: 12, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: SAFE.left + 12, top: SAFE.top + 10, fontFamily: FONT_MONO, color: C.blue, fontSize: 26 }}>SAFE ZONE 9:16</div>
      </div>

      {f >= MODAL_IN - 2 ? (
        <>
          <div style={{ position: "absolute", inset: 0, background: `rgba(13,17,23,${0.55 * clamp01(f, MODAL_IN, MODAL_IN + 8)})` }} />
          <div
            style={{
              position: "absolute",
              left: SAFE.left + 30,
              top: 640,
              width: CONTENT_W - 60,
              ...cardStyle(aprovado ? C.green : C.yellow),
              padding: "44px 40px",
              boxSizing: "border-box",
              transform: `scale(${0.6 + 0.4 * sModal})`,
              opacity: clamp01(sModal, 0, 0.3),
              textAlign: "center",
              boxShadow: `0 0 70px ${aprovado ? "rgba(16,185,129,.5)" : "rgba(250,204,21,.35)"}`,
            }}
          >
            <div style={{ fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 60, color: C.yellow, letterSpacing: -1 }}>PRECISO DE VOCÊ</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: C.text, marginTop: 14 }}>Aprovar Preview?</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, color: C.muted, marginTop: 14 }}>Nada será renderizado sem o seu OK.</div>
            <div
              style={{
                margin: "40px auto 0",
                width: 420,
                padding: "26px 0",
                borderRadius: 20,
                background: C.green,
                color: "#04130D",
                fontFamily: FONT_TITLE,
                fontWeight: 900,
                fontSize: 50,
                transform: `scale(${press ? 0.93 : 1})`,
                boxShadow: press ? "0 0 0 14px rgba(16,185,129,.35)" : "0 0 40px rgba(16,185,129,.5)",
              }}
            >
              {aprovado ? "✓ APROVADO" : "[ APROVAR ]"}
            </div>
          </div>
          {!aprovado || f < CLICK + 14 ? (
            <div style={{ position: "absolute", left: cx, top: cy, fontSize: 64, transform: `scale(${press ? 0.85 : 1})`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.6))" }}>👆</div>
          ) : null}
        </>
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────────── CENA 5 — QA-RENDER ───────────── */

const CHECKS = ["1080p ✓", "-14 LUFS ✓", "MP4 Pronto ✓"];
const CHECK_AT = [54, 96, 138]; // alinhados aos SFX de pop do checklist

export const QaRender: React.FC = () => {
  const f = useCurrentFrame();
  const sair = interpolate(f, [160, 180], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const prog = clamp01(f, 20, 140);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: SAFE.left, top: 470, width: CONTENT_W, transform: `translateX(${-sair * 1100}px)` }}>
        <Pop delay={2}>
          <div style={{ ...cardStyle(C.blue), padding: "40px 38px", boxShadow: "0 0 60px rgba(59,130,246,.35)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <div style={{ fontSize: 72 }}>✅</div>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 800, fontSize: 52, color: C.text }}>@qa-render</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: C.muted }}>Audita • renderiza • exporta</div>
              </div>
            </div>
            <div style={{ marginTop: 34, height: 22, borderRadius: 22, background: "#0D1117", border: `2px solid ${C.border}`, overflow: "hidden" }}>
              <div style={{ width: `${prog * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.blue}, ${C.green})` }} />
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, color: C.muted, marginTop: 10 }}>exportando… {Math.round(prog * 100)}%</div>
            <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 18 }}>
              {CHECKS.map((c, i) => {
                const on = f >= CHECK_AT[i];
                return (
                  <div
                    key={c}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 20,
                      padding: "18px 26px",
                      borderRadius: 18,
                      background: on ? "rgba(16,185,129,.12)" : "#0D1117",
                      border: `2px solid ${on ? C.green : C.border}`,
                      fontFamily: FONT_MONO,
                      fontWeight: 800,
                      fontSize: 42,
                      color: on ? C.text : C.muted,
                    }}
                  >
                    <span style={{ flex: 1 }}>{c.replace(" ✓", "")}</span>
                    {on ? <CheckBadge delay={CHECK_AT[i]} size={52} /> : <div style={{ width: 52, height: 52, borderRadius: 52, border: `3px solid ${C.border}`, boxSizing: "border-box" }} />}
                  </div>
                );
              })}
            </div>
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────── CENA 6 — CTA FINAL ───────────── */

export const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame: f - 4, fps, config: SPRING });
  const s2 = spring({ frame: f - 11, fps, config: SPRING });
  const sTag = spring({ frame: f - 41, fps, config: SPRING });
  const pulso = 1 + 0.015 * Math.sin(f / 9);
  const flash = clamp01(f, 4, 8) * (1 - clamp01(f, 8, 18));
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingLeft: SAFE.left, paddingRight: SAFE.right, paddingBottom: 140 }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 45%, rgba(59,130,246,${0.25 + flash * 0.4}), transparent 62%)` }} />
      <div style={{ textAlign: "center", fontFamily: FONT_TITLE, fontWeight: 900, transform: `scale(${pulso})` }}>
        <div style={{ fontSize: 150, lineHeight: 0.95, color: C.text, letterSpacing: -6, transform: `scale(${0.5 + 0.5 * s1})`, opacity: clamp01(s1, 0, 0.25) }}>IAMAZING</div>
        <div style={{ fontSize: 150, lineHeight: 0.95, color: C.blue, letterSpacing: -6, transform: `scale(${0.5 + 0.5 * s2})`, opacity: clamp01(s2, 0, 0.25) }}>SCHOOL</div>
        <div
          style={{
            marginTop: 36,
            fontSize: 78,
            color: C.yellow,
            letterSpacing: -2,
            transform: `scale(${0.6 + 0.4 * sTag}) translateY(${(1 - sTag) * 40}px)`,
            opacity: clamp01(sTag, 0, 0.3),
          }}
        >
          IA de verdade.
        </div>
      </div>
      {Array.from({ length: 18 }).map((_, i) => {
        const px = random(`p-x-${i}`) * W;
        const py0 = random(`p-y-${i}`) * H;
        const vel = 0.6 + random(`p-v-${i}`) * 1.4;
        const y = (py0 - f * vel * 2 + H * 4) % H;
        const x = Math.min(px, W - SAFE.right - 10);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 8, height: 8, borderRadius: 8, background: i % 2 ? C.blue : C.green, opacity: 0.35 }} />;
      })}
    </AbsoluteFill>
  );
};

export const EstilosCena: React.FC = () => (
  <Whip>
    <EstilosTrava />
  </Whip>
);
export const QaCena: React.FC = () => (
  <Whip>
    <QaRender />
  </Whip>
);
export const CtaCena: React.FC = () => (
  <Whip>
    <Cta />
  </Whip>
);
