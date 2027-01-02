import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETTE, SCENES } from "./constants";

interface PaperWorldProps {
  children: React.ReactNode;
}

export const PaperWorld: React.FC<PaperWorldProps> = ({ children }) => {
  const frame = useCurrentFrame();

  // Parallax contínuo do muro de papel e calçada
  const wallOffset = (frame * 0.85) % 360;
  const grainX = Math.sin(frame * 0.19) * 18;
  const grainY = Math.cos(frame * 0.15) * 14;

  // Aquecimento sutil de cor nas cenas 2, 4, 5 e 8
  const warmMix = (() => {
    if (frame >= SCENES.scene2.from && frame < SCENES.scene3.from) return 0.55;
    if (frame >= SCENES.scene4.from && frame < SCENES.scene5.from) return 0.45;
    if (frame >= SCENES.scene5.from && frame < SCENES.scene6.from) return 0.72;
    if (frame >= SCENES.scene8.from && frame < SCENES.scene9.from) return 0.65;
    return 0;
  })();

  const sageWash =
    frame >= SCENES.scene5.from && frame < SCENES.scene6.from
      ? interpolate(frame, [SCENES.scene5.from, SCENES.scene5.from + 30, SCENES.scene6.from - 25, SCENES.scene6.from], [0, 0.35, 0.35, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const isSeaHorizon = frame >= SCENES.scene10.from;
  const seaReveal = isSeaHorizon
    ? interpolate(frame, [SCENES.scene10.from, SCENES.scene10.from + 60], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const outroFade =
    frame >= SCENES.outro.from
      ? interpolate(frame, [SCENES.outro.from, SCENES.outro.from + 45, SCENES.outro.from + 76, SCENES.outro.from + 90], [0, 0.52, 0.52, 0.9], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const subtleScale =
    frame >= SCENES.outro.from
      ? interpolate(frame, [SCENES.outro.from, SCENES.outro.from + 90], [1, 0.96], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.paperLight,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ transform: `scale(${subtleScale})` }}>
        {/* Céu de papel algodão */}
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, #ECE7DE 0%, ${PALETTE.paperLight} 46%, #CFC9BE 100%)`,
          }}
        />

        {/* Muro contínuo em parallax (P&B texturizado) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 460,
            height: 760,
            background: `linear-gradient(180deg, #ADA79D 0%, ${PALETTE.paperWall} 55%, #827C72 100%)`,
            borderTop: "4px solid rgba(26, 26, 29, 0.25)",
            borderBottom: "4px solid rgba(26, 26, 29, 0.3)",
            opacity: 1 - seaReveal * 0.82,
          }}
        >
          {/* Juntas verticais e manchas sutis de tijolo/reboco em parallax */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "repeating-linear-gradient(90deg, transparent 0px, transparent 176px, rgba(26,26,29,0.08) 176px, rgba(26,26,29,0.08) 180px), repeating-linear-gradient(0deg, transparent 0px, transparent 92px, rgba(255,255,255,0.08) 92px, rgba(255,255,255,0.08) 95px)",
              backgroundPosition: `-${wallOffset}px 0px, 0px 0px`,
            }}
          />
          {/* Borda rasgada sutil no topo do muro */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: -18,
              height: 22,
              backgroundColor: PALETTE.paperLight,
              clipPath:
                "polygon(0% 0%, 100% 0%, 100% 60%, 92% 95%, 83% 50%, 71% 88%, 59% 42%, 47% 92%, 34% 48%, 21% 85%, 9% 45%, 0% 78%)",
            }}
          />
        </div>

        {/* Horizonte de mar sereno em P&B luminoso (Cena 10 & Outro) */}
        {seaReveal > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 520,
              height: 760,
              opacity: seaReveal,
              background:
                "linear-gradient(180deg, #E8E3D9 0%, #B8C4CE 32%, #7D95A8 56%, #5B7C99 78%, #2E3B46 100%)",
            }}
          >
            {/* Reflexos lentos de luz sobre a água */}
            {[0, 1, 2, 3, 4].map((idx) => {
              const rx = 180 + Math.sin(frame * 0.03 + idx * 1.4) * 32;
              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    left: rx + idx * 35,
                    top: 300 + idx * 54,
                    width: 340 - idx * 34,
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.35)",
                  }}
                />
              );
            })}
          </div>
        )}

        {/* Calçada */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 700,
            background: "linear-gradient(180deg, #6E6A63 0%, #3E3C39 48%, #232224 100%)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: 6,
              backgroundColor: "rgba(255, 255, 255, 0.22)",
            }}
          />
        </div>

        {/* Lavagem quente nostálgica / verde-sálvia sutil */}
        {warmMix > 0 && (
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at 65% 28%, rgba(217, 155, 67, ${warmMix * 0.38}) 0%, rgba(200, 125, 68, ${warmMix * 0.16}) 52%, transparent 78%)`,
              pointerEvents: "none",
            }}
          />
        )}
        {sageWash > 0 && (
          <AbsoluteFill
            style={{
              background: `linear-gradient(180deg, rgba(107, 142, 120, ${sageWash}) 0%, rgba(217, 155, 67, ${sageWash * 0.4}) 100%)`,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Camada de micro-grão leve em CSS (zero feTurbulence pesado) */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "radial-gradient(rgba(26,26,29,0.055) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "18px 18px, 24px 24px",
            backgroundPosition: `${grainX}px ${grainY}px, ${-grainX * 0.6}px ${grainY * 0.8}px`,
            pointerEvents: "none",
          }}
        />

        {/* Conteúdo das cenas + personagens */}
        {children}

        {/* Vinheta radial editorial */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 52%, rgba(20, 20, 24, 0.45) 100%)",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>

      {/* Fade-out suave até quase preto no Outro */}
      {outroFade > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#0D0D10",
            opacity: outroFade,
            pointerEvents: "none",
            zIndex: 90,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
