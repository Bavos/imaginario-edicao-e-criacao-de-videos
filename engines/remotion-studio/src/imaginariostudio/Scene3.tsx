import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, PALETTE } from "./constants";
import { SceneShell } from "./SceneShell";
import { CompassIcon, CubeIcon, FeatherIcon, ShieldCheckIcon, WaveIcon } from "./SvgAssets";

const AGENTS = [
  {
    name: "@diretor",
    role: "Escuta sua visão e orquestra tudo",
    color: PALETTE.blue,
    delay: 35,
    Icon: CompassIcon,
  },
  {
    name: "@roteirista",
    role: "Dá emoção, ritmo e storyboard",
    color: PALETTE.violet,
    delay: 82,
    Icon: FeatherIcon,
  },
  {
    name: "@audio-sync",
    role: "Voz natural, SFX e legendas exatas",
    color: PALETTE.coral,
    delay: 132,
    Icon: WaveIcon,
  },
  {
    name: "@dev-motion",
    role: "Transforma cenas em animação fluida",
    color: PALETTE.sky,
    delay: 185,
    Icon: CubeIcon,
  },
  {
    name: "@qa-render",
    role: "Audita cada detalhe até o MP4 final",
    color: PALETTE.mint,
    delay: 230,
    Icon: ShieldCheckIcon,
  },
] as const;

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 160 } });
  const pulse = 1 + Math.sin(frame * 0.14) * 0.04;

  const spineHeight = interpolate(frame, [30, 245], [0, 820], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={`linear-gradient(168deg, #0D1630 0%, #15234A 52%, #1E1B4B 100%)`}
      haloColorA={PALETTE.sky}
      haloColorB={PALETTE.violet}
      dark
      whipIn="left"
    >
      {/* Chip de comando /video */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: headerIn,
          transform: `translateY(${(1 - headerIn) * 24}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 24px",
            borderRadius: 16,
            backgroundColor: PALETTE.yellow,
            color: PALETTE.ink,
            fontFamily: FONT_DISPLAY,
            fontSize: 32,
            fontWeight: 700,
            transform: `scale(${pulse})`,
            boxShadow: `0 8px 24px ${PALETTE.yellow}44`,
          }}
        >
          <span>/video</span>
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 25,
            fontWeight: 700,
            color: "#CBD5E1",
            letterSpacing: "0.06em",
          }}
        >
          SWARM • 5 AGENTES
        </div>
      </div>

      {/* Título da cena */}
      <div
        style={{
          marginTop: 22,
          fontFamily: FONT_DISPLAY,
          fontSize: 64,
          fontWeight: 700,
          lineHeight: 1.04,
          color: PALETTE.white,
          opacity: headerIn,
        }}
      >
        UM COMANDO.{" "}
        <span style={{ color: PALETTE.yellow }}>UM TIME INTEIRO.</span>
      </div>

      {/* Lista vertical dos 5 agentes com linha de conexão */}
      <div
        style={{
          position: "relative",
          marginTop: 34,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* Linha conectora vertical animada */}
        <div
          style={{
            position: "absolute",
            left: 44,
            top: 40,
            width: 4,
            height: spineHeight,
            background: `linear-gradient(180deg, ${PALETTE.blue}, ${PALETTE.violet}, ${PALETTE.coral}, ${PALETTE.sky}, ${PALETTE.mint})`,
            borderRadius: 4,
            opacity: 0.75,
          }}
        />

        {AGENTS.map((agent, idx) => {
          const p = spring({
            frame: frame - agent.delay,
            fps,
            config: { damping: 14, stiffness: 170 },
          });
          const isHighlighted =
            frame >= agent.delay &&
            (idx === AGENTS.length - 1 || frame < AGENTS[idx + 1].delay);
          const IconComp = agent.Icon;

          return (
            <div
              key={agent.name}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 22,
                padding: "20px 24px",
                borderRadius: 22,
                backgroundColor: isHighlighted
                  ? "rgba(30, 41, 74, 0.98)"
                  : "rgba(15, 23, 42, 0.84)",
                border: `2.5px solid ${isHighlighted ? agent.color : "rgba(148,163,184,0.22)"}`,
                boxShadow: isHighlighted
                  ? `0 12px 28px ${agent.color}38`
                  : "0 6px 16px rgba(0, 0, 0, 0.25)",
                opacity: p,
                transform: `translateX(${(1 - p) * 65}px) scale(${isHighlighted ? 1.02 : 0.98 + p * 0.02})`,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 18,
                  backgroundColor: agent.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: `0 6px 18px ${agent.color}55`,
                }}
              >
                <IconComp size={36} color={PALETTE.white} />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 34,
                    fontWeight: 700,
                    color: PALETTE.white,
                    lineHeight: 1.1,
                  }}
                >
                  {agent.name}
                </div>
                <div
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 26,
                    fontWeight: 600,
                    color: "#CBD5E1",
                    lineHeight: 1.2,
                  }}
                >
                  {agent.role}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};
