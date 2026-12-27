import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT_BODY, FONT_MONO, SAFE, noise2D } from "./tokens";

/** Fundo Dark Mode editorial de mercado tecnológico com grid e glow controlado. */
export const TechBackdrop: React.FC<{
  accent?: "red" | "cyan" | "amber";
}> = ({ accent = "red" }) => {
  const frame = useCurrentFrame();
  const drift = noise2D(7, frame * 0.02, 0.5) * 14;
  const glowColor =
    accent === "red"
      ? "rgba(239, 68, 68, 0.16)"
      : accent === "amber"
        ? "rgba(245, 158, 11, 0.14)"
        : "rgba(56, 189, 248, 0.16)";

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      {/* Glow radial superior */}
      <div
        style={{
          position: "absolute",
          top: -120 + drift,
          left: "50%",
          width: 1100,
          height: 1100,
          transform: "translateX(-50%)",
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(11,17,32,0) 68%)`,
        }}
      />
      {/* Glow secundário ciano na base */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          right: -180,
          width: 760,
          height: 760,
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.10) 0%, rgba(11,17,32,0) 70%)",
        }}
      />
      {/* Grid de telemetria */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(30,41,59,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(30,41,59,0.55) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          opacity: 0.48,
        }}
      />
    </AbsoluteFill>
  );
};

/** Ticker sutil de mercado tecnológico no topo (fora da área principal, dentro da safe zone). */
export const MarketTicker: React.FC = () => {
  const frame = useCurrentFrame();
  const text =
    "CYBER-FIN // ALERTA GLOBAL   •   AI-ATTACKS: CRÍTICO   •   CHINA: +50 INSTITUIÇÕES   •   BANCOS CENTRAIS: 70%+ RISCO 24H   •   BCE: RESERVA EM ESPÉCIE   •   DEFESA: US$ 25 BI   •   ";
  const offset = (frame * 2.4) % 1480;

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top - 52,
        left: 0,
        right: 0,
        height: 36,
        backgroundColor: "rgba(17, 24, 39, 0.85)",
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          transform: `translateX(${-offset}px)`,
          fontFamily: FONT_MONO,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: 1.5,
          color: C.muted,
        }}
      >
        <span>{text}</span>
        <span>{text}</span>
      </div>
    </div>
  );
};

/** Selo de fonte discreto ancorado acima da safe zone inferior (22%). */
export const SourceFooter: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: SAFE.bottom + 4,
        left: SAFE.left,
        right: SAFE.right,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 18,
          fontWeight: 600,
          color: C.muted,
          letterSpacing: 0.8,
          opacity: 0.82,
          backgroundColor: "rgba(11, 17, 32, 0.72)",
          padding: "5px 14px",
          borderRadius: 999,
          border: `1px solid ${C.border}`,
        }}
      >
        Fonte: InfoMoney • BCE • OMFIF • BCG
      </div>
    </div>
  );
};

/** Badge editorial de alerta com LED pulsante determinístico. */
export const StatusBadge: React.FC<{
  label: string;
  tone?: "red" | "cyan" | "amber";
}> = ({ label, tone = "red" }) => {
  const frame = useCurrentFrame();
  const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin((frame / 10) * Math.PI * 2));
  const color = tone === "red" ? C.red : tone === "amber" ? C.amber : C.cyan;
  const bg = tone === "red" ? C.redDim : tone === "amber" ? C.amberDim : C.cyanDim;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        backgroundColor: bg,
        border: `1.5px solid ${color}`,
        borderRadius: 999,
        padding: "10px 22px",
      }}
    >
      <div
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: color,
          opacity: pulse,
          boxShadow: `0 0 14px ${color}`,
        }}
      />
      <span
        style={{
          fontFamily: FONT_MONO,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: 1.8,
          color,
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
    </div>
  );
};

/** Card translúcido padrão Dark Mode UI. */
export const EditorialCard: React.FC<{
  children: React.ReactNode;
  accentColor?: string;
  style?: React.CSSProperties;
}> = ({ children, accentColor = C.border, style }) => {
  return (
    <div
      style={{
        backgroundColor: C.card,
        border: `1.5px solid ${accentColor}`,
        borderRadius: 20,
        padding: "24px 28px",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Container rigorosamente dentro das Safe Zones 9:16. */
export const SafeStage: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top,
        bottom: SAFE.bottom,
        left: SAFE.left,
        right: SAFE.right,
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT_BODY,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Transição suave editorial (fade + micro slide vertical em 7 frames). */
export const SceneReveal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ty = interpolate(frame, [0, 7], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ opacity: op, transform: `translateY(${ty}px)` }}>
      {children}
    </AbsoluteFill>
  );
};
