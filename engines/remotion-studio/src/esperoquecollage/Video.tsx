import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import "./fonts";
import {
  AUDIO_PIANO,
  AUDIO_VOICE,
  PAPER_SFX,
  PIANO_VOLUME,
  TOTAL_FRAMES,
  VOICE_VOLUME,
} from "./constants";
import { PaperWorld } from "./PaperWorld";
import { CharactersRig } from "./CharactersRig";
import { ScenesOverlay } from "./ScenesOverlay";
import { PoeticCaptions } from "./PoeticCaptions";
import { FONT_EDITORIAL, FONT_HAND, PALETTE, SAFE, SAFE_W, SCENES } from "./constants";

const IamazingCtaOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(frame, [74, 88], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = enter * exit;
  const lift = interpolate(frame, [0, 22], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        top: 560,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 18,
        pointerEvents: "none",
        zIndex: 95,
        opacity,
        transform: `translateY(${lift}px)`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_HAND,
          fontSize: 40,
          fontWeight: 700,
          color: PALETTE.gold,
          textShadow: "0 2px 14px rgba(0,0,0,0.6)",
        }}
      >
        Feito com carinho na
      </div>

      <div
        style={{
          fontFamily: FONT_EDITORIAL,
          fontSize: 58,
          fontWeight: 600,
          letterSpacing: "0.02em",
          color: PALETTE.white,
          textShadow: "0 4px 22px rgba(0,0,0,0.65)",
        }}
      >
        Iamazing School
      </div>

      <div
        style={{
          width: 120,
          height: 3,
          borderRadius: 999,
          backgroundColor: PALETTE.gold,
        }}
      />

      <div
        style={{
          fontFamily: FONT_EDITORIAL,
          fontSize: 28,
          fontWeight: 400,
          color: "rgba(247, 242, 231, 0.92)",
          lineHeight: 1.3,
          textShadow: "0 2px 12px rgba(0,0,0,0.65)",
        }}
      >
        Aprenda a criar histórias com IA
      </div>

      <div
        style={{
          marginTop: 6,
          padding: "12px 28px",
          borderRadius: 999,
          border: `2px solid ${PALETTE.gold}`,
          backgroundColor: "rgba(26, 26, 29, 0.72)",
          fontFamily: FONT_EDITORIAL,
          fontSize: 26,
          fontWeight: 500,
          color: PALETTE.polaroid,
          letterSpacing: "0.03em",
        }}
      >
        Siga • Salve • Compartilhe
      </div>
    </div>
  );
};

export const EsperoQueCollageVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade-in (1.5s / 45f) e fade-out (2.0s / 60f) no piano suave
  const pianoGain =
    interpolate(frame, [0, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [TOTAL_FRAMES - 60, TOTAL_FRAMES], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill>
      {/* Duas vozes poéticas pt-BR (Charon = Senhor, Puck = Menino) */}
      <Audio src={staticFile(AUDIO_VOICE)} volume={VOICE_VOLUME} />

      {/* Piano felt minimalista e quente */}
      <Audio src={staticFile(AUDIO_PIANO)} volume={PIANO_VOLUME * pianoGain} />

      {/* Som sutil de papel / página nas cenas 2, 4 e 8 */}
      {PAPER_SFX.map((cue, idx) => (
        <Sequence key={`${cue.frame}-${idx}`} from={cue.frame} durationInFrames={cue.durationInFrames}>
          <Audio src={staticFile(`sfx/${cue.file}`)} volume={cue.volume} />
        </Sequence>
      ))}

      {/* Mundo de papel em parallax + personagens articulados + Polaroids + legendas poéticas */}
      <PaperWorld>
        <ScenesOverlay />
        <CharactersRig />
        <PoeticCaptions />
      </PaperWorld>

      {/* CTA poético final da Iamazing School */}
      <Sequence from={SCENES.outro.from} durationInFrames={SCENES.outro.duration}>
        <IamazingCtaOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
