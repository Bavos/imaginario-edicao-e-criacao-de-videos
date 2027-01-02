import React from "react";
import { interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PALETTE, SAFE, SAFE_W, SCENES, stopMotionFrame } from "./constants";
import {
  CupSteamSvg,
  KiteSvg,
  NotebookSvg,
  PaperPlaneSvg,
  Polaroid,
  PressedFlowerSvg,
} from "./CollageElements";

const StageBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      left: SAFE.left,
      top: SAFE.top,
      width: SAFE_W,
      height: 760,
      pointerEvents: "none",
      zIndex: 18,
    }}
  >
    {children}
  </div>
);

const Scene2Collage: React.FC = () => {
  const f = stopMotionFrame(useCurrentFrame());
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 16, stiffness: 110 } });
  const tapeW = interpolate(f, [45, 110], [0, 260], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <StageBox>
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 60,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 60}px)`,
        }}
      >
        <Polaroid width={420} height={470} rotation={-3} caption="cura" tape="corners">
          {/* Rua ensolarada quente minimalista */}
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #F5D69E 0%, #E0A458 55%, #8D6A4A 100%)", position: "relative" }}>
            <div style={{ position: "absolute", right: 56, top: 44, width: 92, height: 92, borderRadius: "50%", backgroundColor: "rgba(255, 244, 214, 0.9)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "linear-gradient(180deg, #6E523A, #3C2F26)" }} />
            {/* Rachadura desenhada */}
            <svg width="100%" height="100%" viewBox="0 0 380 380" style={{ position: "absolute", inset: 0 }}>
              <path d="M188 18 L174 96 L204 168 L172 248 L194 345" stroke="#2D2620" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
            {/* Fita crepe dourada colando sobre a rachadura */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 158,
                width: tapeW,
                height: 36,
                backgroundColor: "rgba(217, 155, 67, 0.86)",
                transform: "rotate(-10deg)",
                boxShadow: "0 4px 10px rgba(0,0,0,0.22)",
              }}
            />
          </div>
        </Polaroid>
      </div>
    </StageBox>
  );
};

const Scene3Collage: React.FC = () => {
  const rawF = useCurrentFrame();
  const f = stopMotionFrame(rawF);
  const arc = interpolate(f, [0, 145], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <StageBox>
      {/* Aviãozinho de papel voltando em arco */}
      <div
        style={{
          position: "absolute",
          left: interpolate(arc, [0, 1], [60, 430]),
          top: interpolate(arc, [0, 0.5, 1], [120, 40, 360]),
          transform: `rotate(${interpolate(arc, [0, 1], [-12, 22])}deg)`,
          opacity: interpolate(f, [0, 18, 155, 178], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <PaperPlaneSvg size={130} />
      </div>
      {/* Pipa voltando */}
      <div
        style={{
          position: "absolute",
          left: interpolate(arc, [0, 1], [640, 440]),
          top: interpolate(arc, [0, 0.5, 1], [90, 20, 310]),
          transform: `rotate(${Math.sin(rawF * 0.08) * 10}deg)`,
          opacity: interpolate(f, [15, 35, 155, 178], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <KiteSvg size={135} />
      </div>
      {/* Caderno */}
      <div
        style={{
          position: "absolute",
          left: interpolate(arc, [0, 1], [240, 380]),
          top: interpolate(arc, [0, 1], [240, 420]),
          transform: `rotate(-8deg)`,
          opacity: interpolate(f, [25, 45, 155, 178], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <NotebookSvg size={150} />
      </div>
    </StageBox>
  );
};

const Scene4Collage: React.FC = () => {
  const f = stopMotionFrame(useCurrentFrame());
  const { fps } = useVideoConfig();
  const p1 = spring({ frame: f, fps, config: { damping: 16, stiffness: 120 } });
  const p2 = spring({ frame: f - 24, fps, config: { damping: 16, stiffness: 120 } });
  const pageSwing = Math.sin(useCurrentFrame() * 0.08) * 8;

  return (
    <StageBox>
      {/* Traços sutis de chuva fora das molduras */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const y = ((useCurrentFrame() * 8 + i * 110) % 620) - 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 40 + i * 125,
              top: y,
              width: 2,
              height: 44,
              backgroundColor: "rgba(91, 124, 153, 0.35)",
              transform: "rotate(12deg)",
            }}
          />
        );
      })}

      <div style={{ position: "absolute", left: 40, top: 75, opacity: p1, transform: `translateY(${(1 - p1) * 40}px)` }}>
        <Polaroid width={330} height={385} rotation={-6} caption="gentileza" tape="top">
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(160deg, #D9B382, #9A6D44)", display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
            {[110, 145, 95, 132, 120].map((h, idx) => (
              <div key={idx} style={{ width: 28, height: h, backgroundColor: idx % 2 === 0 ? "#5B7C99" : "#6B8E78", borderRadius: 3, alignSelf: "flex-end", marginBottom: 42, border: "2px solid #2D2620" }} />
            ))}
          </div>
        </Polaroid>
      </div>

      <div style={{ position: "absolute", right: 20, top: 135, opacity: p2, transform: `translateY(${(1 - p2) * 40}px)` }}>
        <Polaroid width={330} height={385} rotation={4} caption="pausa" tape="corners">
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(160deg, #E8D5B7, #C87D44)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ transform: `rotate(${pageSwing * 0.4}deg)` }}>
              <NotebookSvg size={185} />
            </div>
          </div>
        </Polaroid>
      </div>
    </StageBox>
  );
};

const Scene5Collage: React.FC = () => {
  const rawF = useCurrentFrame();
  const f = stopMotionFrame(rawF);
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 16, stiffness: 110 } });

  return (
    <StageBox>
      <div style={{ position: "absolute", left: 100, top: 120, opacity: enter, transform: `translateY(${Math.sin(rawF * 0.05) * 10}px)` }}>
        <CupSteamSvg phase={rawF} size={180} />
      </div>
      <div style={{ position: "absolute", right: 80, top: 140, opacity: enter, transform: `translateY(${Math.cos(rawF * 0.045) * 12}px) rotate(6deg)` }}>
        <NotebookSvg size={190} />
      </div>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 160 + i * 240 + Math.sin(rawF * 0.04 + i) * 18,
            top: 320 + Math.cos(rawF * 0.05 + i * 2) * 26,
            opacity: 0.85,
            transform: `rotate(${rawF * 0.4 + i * 40}deg)`,
          }}
        >
          <PressedFlowerSvg size={72} color={i === 1 ? PALETTE.sage : PALETTE.gold} />
        </div>
      ))}
    </StageBox>
  );
};

const Scene6Collage: React.FC = () => {
  const rawF = useCurrentFrame();
  const dashOffset = interpolate(rawF, [10, 145], [900, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <StageBox>
      {/* Setas de papel opacas conflitantes */}
      <div style={{ position: "absolute", left: 50, top: 130, padding: "10px 26px", backgroundColor: "#BDB7AC", color: PALETTE.charcoal, fontWeight: 700, fontSize: 28, transform: "rotate(-18deg)", opacity: 0.55 }}>
        ← por aqui
      </div>
      <div style={{ position: "absolute", right: 40, top: 210, padding: "10px 26px", backgroundColor: "#BDB7AC", color: PALETTE.charcoal, fontWeight: 700, fontSize: 28, transform: "rotate(14deg)", opacity: 0.55 }}>
        por ali →
      </div>

      {/* Linha tracejada dourada reta guiando os passos */}
      <svg width={SAFE_W} height="520" viewBox={`0 0 ${SAFE_W} 520`} style={{ position: "absolute", inset: 0 }}>
        <path
          d={`M${SAFE_W / 2 - 40} 500 L${SAFE_W / 2 - 40} 30`}
          stroke={PALETTE.gold}
          strokeWidth="9"
          strokeDasharray="22 18"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
        <polygon points={`${SAFE_W / 2 - 40},12 ${SAFE_W / 2 - 64},56 ${SAFE_W / 2 - 16},56`} fill={PALETTE.gold} />
      </svg>
    </StageBox>
  );
};

const Scene7Collage: React.FC = () => {
  const f = stopMotionFrame(useCurrentFrame());
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 16, stiffness: 105 } });

  return (
    <StageBox>
      <div style={{ position: "absolute", left: 210, top: 65, opacity: enter, transform: `scale(${0.92 + enter * 0.08})` }}>
        <Polaroid width={420} height={470} rotation={0} caption="eu mesmo" tape="top">
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #D9D4C9 0%, #8C8880 60%, #3E3D3B 100%)", position: "relative" }}>
            {/* Arco clássico minimalista + estrada aberta */}
            <svg width="100%" height="100%" viewBox="0 0 380 380">
              <path d="M90 300 V160 A100 100 0 0 1 290 160 V300" fill="none" stroke="#2D2D30" strokeWidth="26" />
              <polygon points="150,380 185,180 195,180 230,380" fill="#E8E3D9" opacity="0.85" />
            </svg>
          </div>
        </Polaroid>
      </div>
    </StageBox>
  );
};

const Scene8Collage: React.FC = () => {
  const rawF = useCurrentFrame();
  const f = stopMotionFrame(rawF);
  const { fps } = useVideoConfig();
  const leakX = interpolate(rawF, [0, 165], [-300, 950], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <StageBox>
      {[
        { x: 40, y: 110, rot: -9, cap: "afeto", delay: 0, col: PALETTE.gold },
        { x: 260, y: 60, rot: 2, cap: "memória", delay: 18, col: PALETTE.amber },
        { x: 480, y: 120, rot: 8, cap: "amor", delay: 36, col: PALETTE.sage },
      ].map((card) => {
        const p = spring({ frame: f - card.delay, fps, config: { damping: 15, stiffness: 120 } });
        return (
          <div key={card.cap} style={{ position: "absolute", left: card.x, top: card.y, opacity: p, transform: `translateY(${(1 - p) * 45}px)` }}>
            <Polaroid width={250} height={310} rotation={card.rot} caption={card.cap} tape="top">
              <div style={{ width: "100%", height: "100%", background: `linear-gradient(155deg, #F5E6C4, ${card.col})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <PressedFlowerSvg size={135} color={card.col === PALETTE.gold ? PALETTE.amber : PALETTE.gold} />
              </div>
            </Polaroid>
          </div>
        );
      })}

      {/* Light leak diagonal quente */}
      <div
        style={{
          position: "absolute",
          left: leakX,
          top: -80,
          width: 240,
          height: 820,
          background: "linear-gradient(90deg, transparent, rgba(217,155,67,0.34), transparent)",
          transform: "rotate(20deg)",
        }}
      />
    </StageBox>
  );
};

const Scene9Collage: React.FC = () => {
  const rawF = useCurrentFrame();
  const rootDash = interpolate(rawF, [10, 175], [600, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <StageBox>
      <div style={{ position: "absolute", left: 230, top: 60 }}>
        <Polaroid width={360} height={320} rotation={-4} caption="raízes" tape="corners">
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #E8E3D9, #C8BFA8)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <NotebookSvg size={170} />
          </div>
        </Polaroid>
      </div>
      <svg width={SAFE_W} height="340" viewBox={`0 0 ${SAFE_W} 340`} style={{ position: "absolute", top: 380, left: 0 }}>
        <path
          d={`M420 320 C410 240 430 180 420 90 C380 120 340 140 280 145 M420 90 C465 118 515 132 575 138`}
          stroke={PALETTE.gold}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="600"
          strokeDashoffset={rootDash}
        />
      </svg>
    </StageBox>
  );
};

export const ScenesOverlay: React.FC = () => {
  return (
    <>
      <Sequence from={SCENES.scene2.from} durationInFrames={SCENES.scene2.duration}>
        <Scene2Collage />
      </Sequence>
      <Sequence from={SCENES.scene3.from} durationInFrames={SCENES.scene3.duration}>
        <Scene3Collage />
      </Sequence>
      <Sequence from={SCENES.scene4.from} durationInFrames={SCENES.scene4.duration}>
        <Scene4Collage />
      </Sequence>
      <Sequence from={SCENES.scene5.from} durationInFrames={SCENES.scene5.duration}>
        <Scene5Collage />
      </Sequence>
      <Sequence from={SCENES.scene6.from} durationInFrames={SCENES.scene6.duration}>
        <Scene6Collage />
      </Sequence>
      <Sequence from={SCENES.scene7.from} durationInFrames={SCENES.scene7.duration}>
        <Scene7Collage />
      </Sequence>
      <Sequence from={SCENES.scene8.from} durationInFrames={SCENES.scene8.duration}>
        <Scene8Collage />
      </Sequence>
      <Sequence from={SCENES.scene9.from} durationInFrames={SCENES.scene9.duration}>
        <Scene9Collage />
      </Sequence>
    </>
  );
};
