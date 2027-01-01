import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DATA, FONT_BODY, FONT_DISPLAY, PALETTE, SAFE, SAFE_W } from "./constants";

interface Screen2DProps {
  sceneNumber: 1 | 2 | 3 | 4 | 5;
  sceneFrame: number;
}

export const Screen2D: React.FC<Screen2DProps> = ({ sceneNumber, sceneFrame }) => {
  const { fps } = useVideoConfig();
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 16, stiffness: 160 } });
  const globalFrame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(globalFrame * 0.2);

  const borderColor =
    sceneNumber === 4
      ? `rgba(239, 68, 68, ${0.65 + pulse * 0.35})`
      : sceneNumber === 3
      ? PALETTE.amber
      : sceneNumber === 5
      ? PALETTE.green
      : PALETTE.cyan;

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: SAFE.top + 8,
        width: SAFE_W,
        minHeight: 540,
        borderRadius: 26,
        backgroundColor: "rgba(11, 18, 32, 0.94)",
        border: `4px solid ${borderColor}`,
        boxShadow: `0 20px 50px rgba(0, 0, 0, 0.55), 0 0 28px ${borderColor}33`,
        padding: "28px 30px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        opacity: enter,
        transform: `translateY(${(1 - enter) * -18}px) scale(${0.97 + enter * 0.03})`,
        zIndex: 20,
      }}
    >
      {sceneNumber === 1 && <ScreenScene1 frame={sceneFrame} fps={fps} />}
      {sceneNumber === 2 && <ScreenScene2 frame={sceneFrame} fps={fps} />}
      {sceneNumber === 3 && <ScreenScene3 frame={sceneFrame} fps={fps} />}
      {sceneNumber === 4 && <ScreenScene4 frame={sceneFrame} fps={fps} />}
      {sceneNumber === 5 && <ScreenScene5 frame={sceneFrame} fps={fps} />}
    </div>
  );
};

const ScreenScene1: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const numIn = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 150 } });
  const count = Math.round(interpolate(frame, [6, 48], [0, DATA.copacabanaSemLuz], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div
        style={{
          alignSelf: "flex-start",
          padding: "8px 18px",
          borderRadius: 999,
          backgroundColor: `${PALETTE.amber}28`,
          border: `2px solid ${PALETTE.amber}`,
          fontFamily: FONT_BODY,
          fontSize: 24,
          fontWeight: 800,
          color: PALETTE.amber,
        }}
      >
        {DATA.dataHora}
      </div>

      <div style={{ transform: `scale(${0.92 + numIn * 0.08})`, transformOrigin: "left center" }}>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 44,
            fontWeight: 700,
            color: PALETTE.white,
            lineHeight: 1.05,
          }}
        >
          COPACABANA:
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 66,
            fontWeight: 700,
            color: PALETTE.red,
            lineHeight: 1.02,
          }}
        >
          {count.toLocaleString("pt-BR")} SEM LUZ
        </div>
      </div>

      <div
        style={{
          padding: "16px 20px",
          borderRadius: 16,
          backgroundColor: "rgba(30, 45, 69, 0.9)",
          borderLeft: `6px solid ${PALETTE.amber}`,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.white }}>
          Desligamento por &ldquo;segurança&rdquo; pós-réveillon
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: "#CBD5E1" }}>
          (na quinta 31/12: {DATA.copacabanaQuinta})
        </div>
      </div>
    </div>
  );
};

const ScreenScene2: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const bar1 = interpolate(frame, [4, 42], [0, 41], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar2 = interpolate(frame, [16, 62], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const chipIn = spring({ frame: frame - 42, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 700, color: PALETTE.white }}>
          RIO SEM ENERGIA
        </div>
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 14,
            backgroundColor: PALETTE.red,
            fontFamily: FONT_DISPLAY,
            fontSize: 28,
            fontWeight: 700,
            color: PALETTE.white,
            transform: `scale(${0.75 + chipIn * 0.25})`,
            opacity: chipIn,
          }}
        >
          {DATA.variacaoPct} ({DATA.variacaoAbs})
        </div>
      </div>

      {/* Barras comparativas */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: "#CBD5E1" }}>
            <span>{DATA.rioOntemLabel}</span>
            <span>{DATA.rioOntem.toLocaleString("pt-BR")}</span>
          </div>
          <div style={{ marginTop: 8, height: 34, borderRadius: 10, backgroundColor: "#1E293B", overflow: "hidden" }}>
            <div style={{ width: `${bar1}%`, height: "100%", backgroundColor: PALETTE.cyan, borderRadius: 10 }} />
          </div>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 30, fontWeight: 800, color: PALETTE.white }}>
            <span>{DATA.rioHojeLabel}</span>
            <span style={{ color: PALETTE.amber }}>{DATA.rioHoje.toLocaleString("pt-BR")}</span>
          </div>
          <div style={{ marginTop: 8, height: 42, borderRadius: 10, backgroundColor: "#1E293B", overflow: "hidden" }}>
            <div style={{ width: `${bar2}%`, height: "100%", backgroundColor: PALETTE.red, borderRadius: 10 }} />
          </div>
        </div>
      </div>

      {/* Faixa Top 5 */}
      <div
        style={{
          marginTop: 6,
          padding: "14px 18px",
          borderRadius: 14,
          backgroundColor: "rgba(30, 45, 69, 0.92)",
          fontFamily: FONT_BODY,
          fontSize: 24,
          fontWeight: 600,
          color: PALETTE.slateLight,
          lineHeight: 1.32,
        }}
      >
        <strong style={{ color: PALETTE.amber }}>Top 5: </strong>
        {DATA.top5}
      </div>
    </div>
  );
};

const ScreenScene3: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const alertIn = spring({ frame: frame - 35, fps, config: { damping: 14, stiffness: 160 } });
  const tempFill = interpolate(frame, [4, 48], [25, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        {/* Termômetro SVG inline */}
        <svg width="68" height="128" viewBox="0 0 68 128" style={{ flexShrink: 0 }}>
          <rect x="22" y="8" width="24" height="82" rx="12" fill="#1E293B" stroke={PALETTE.amber} strokeWidth="4" />
          <rect x="28" y={90 - tempFill * 0.72} width="12" height={tempFill * 0.72} rx="6" fill={PALETTE.red} />
          <circle cx="34" cy="100" r="20" fill={PALETTE.red} stroke={PALETTE.amber} strokeWidth="4" />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.amber, lineHeight: 1.04 }}>
            {DATA.tempPico}
          </div>
          <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontSize: 27, fontWeight: 700, color: PALETTE.white }}>
            {DATA.tempNota}
          </div>
        </div>
      </div>

      <div style={{ padding: "14px 20px", borderRadius: 16, backgroundColor: "rgba(30, 45, 69, 0.92)", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 27, fontWeight: 700, color: PALETTE.white }}>
          Onda de calor + aumento do consumo
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.cyan }}>
          Light afirma: {DATA.lightEquipes}
        </div>
      </div>

      <div
        style={{
          alignSelf: "flex-start",
          padding: "10px 20px",
          borderRadius: 14,
          backgroundColor: `${PALETTE.red}28`,
          border: `2px solid ${PALETTE.red}`,
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 800,
          color: "#FCA5A5",
          opacity: alertIn,
          transform: `translateY(${(1 - alertIn) * 14}px)`,
        }}
      >
        Ruas e prazo não informados
      </div>
    </div>
  );
};

const ScreenScene4: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const numIn = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 170 } });
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 22, paddingTop: 18 }}>
      <div
        style={{
          alignSelf: "flex-start",
          padding: "8px 18px",
          borderRadius: 999,
          backgroundColor: `${PALETTE.red}28`,
          border: `2px solid ${PALETTE.red}`,
          fontFamily: FONT_BODY,
          fontSize: 24,
          fontWeight: 800,
          color: "#FCA5A5",
        }}
      >
        IMPACTO NO COMÉRCIO
      </div>

      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 58,
          fontWeight: 700,
          color: PALETTE.amber,
          lineHeight: 1.05,
          transform: `scale(${0.86 + numIn * 0.14})`,
          transformOrigin: "left center",
        }}
      >
        {DATA.prejuizoDia}
      </div>

      <div
        style={{
          padding: "20px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(30, 45, 69, 0.92)",
          borderLeft: `6px solid ${PALETTE.red}`,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.white }}>
          Perdas em bares e restaurantes (Abrasel-RJ)
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: "#CBD5E1" }}>
          Alta temporada de réveillon
        </div>
      </div>
    </div>
  );
};

const ScreenScene5: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const row1 = spring({ frame: frame - 18, fps, config: { damping: 14, stiffness: 165 } });
  const row2 = spring({ frame: frame - 42, fps, config: { damping: 14, stiffness: 165 } });
  const row3 = spring({ frame: frame - 68, fps, config: { damping: 14, stiffness: 165 } });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 700, color: PALETTE.green }}>
        RESSARCIMENTO • LIGHT
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div
          style={{
            padding: "14px 20px",
            borderRadius: 16,
            backgroundColor: "rgba(30, 45, 69, 0.94)",
            border: `2px solid ${PALETTE.cyan}`,
            fontFamily: FONT_BODY,
            fontSize: 29,
            fontWeight: 700,
            color: PALETTE.white,
            opacity: row1,
            transform: `translateX(${(1 - row1) * 28}px)`,
          }}
        >
          Internet: Agência Virtual da Light
        </div>

        <div
          style={{
            padding: "16px 20px",
            borderRadius: 16,
            backgroundColor: `${PALETTE.amber}22`,
            border: `3px solid ${PALETTE.amber}`,
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            fontWeight: 700,
            color: PALETTE.amber,
            opacity: row2,
            transform: `translateX(${(1 - row2) * 28}px)`,
          }}
        >
          Telefone: {DATA.telefone}
        </div>

        <div
          style={{
            padding: "14px 20px",
            borderRadius: 16,
            backgroundColor: "rgba(30, 45, 69, 0.94)",
            border: `2px solid ${PALETTE.green}`,
            fontFamily: FONT_BODY,
            fontSize: 29,
            fontWeight: 700,
            color: PALETTE.white,
            opacity: row3,
            transform: `translateX(${(1 - row3) * 28}px)`,
          }}
        >
          Presencial: {DATA.agencias}
        </div>
      </div>

      <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: "#CBD5E1" }}>
        {DATA.fonte}
      </div>
    </div>
  );
};
