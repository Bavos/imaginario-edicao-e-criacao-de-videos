import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "./fonts";
import {
  AUDIO_FILE,
  FONT_DISPLAY,
  PALETTE,
  SAFE,
  SAFE_W,
  SCENES,
  SFX_CUES,
  VOICE_VOLUME,
} from "./constants";
import { LowPolyScene } from "./LowPolyScene";
import { Screen2D } from "./Screen2D";
import { RetentionCaptions } from "./Captions";

const SceneBadgeCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 105, fps, config: { damping: 14, stiffness: 165 } });
  const pulse = 1 + Math.sin(frame * 0.16) * 0.03;

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        bottom: SAFE.bottom + 150,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 45,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 20}px) scale(${pulse})`,
      }}
    >
      <div
        style={{
          padding: "14px 30px",
          borderRadius: 999,
          backgroundColor: PALETTE.amber,
          color: "#0B1220",
          fontFamily: FONT_DISPLAY,
          fontSize: 32,
          fontWeight: 700,
          boxShadow: "0 12px 28px rgba(0, 0, 0, 0.5)",
          border: "3px solid #FFFFFF",
        }}
      >
        Ficou sem luz? Comenta seu bairro
      </div>
    </div>
  );
};

export const LightCopacabanaLowPolyVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.studioBg }}>
      {/* Áudio das 2 vozes masculinas pt-BR (volume seguro 0.75) */}
      <Audio src={staticFile(AUDIO_FILE)} volume={VOICE_VOLUME} />

      {/* Palco 3D Low-Poly (@remotion/three) */}
      <LowPolyScene />

      {/* Telão 2D nítido em cada Sequence com desmontagem limpa */}
      <Sequence from={SCENES.scene1.from} durationInFrames={SCENES.scene1.duration}>
        <Screen2D sceneNumber={1} sceneFrame={frame - SCENES.scene1.from} />
      </Sequence>

      <Sequence from={SCENES.scene2.from} durationInFrames={SCENES.scene2.duration}>
        <Screen2D sceneNumber={2} sceneFrame={frame - SCENES.scene2.from} />
      </Sequence>

      <Sequence from={SCENES.scene3.from} durationInFrames={SCENES.scene3.duration}>
        <Screen2D sceneNumber={3} sceneFrame={frame - SCENES.scene3.from} />
      </Sequence>

      <Sequence from={SCENES.scene4.from} durationInFrames={SCENES.scene4.duration}>
        <Screen2D sceneNumber={4} sceneFrame={frame - SCENES.scene4.from} />
      </Sequence>

      <Sequence from={SCENES.scene5.from} durationInFrames={SCENES.scene5.duration}>
        <Screen2D sceneNumber={5} sceneFrame={frame - SCENES.scene5.from} />
        <SceneBadgeCTA />
      </Sequence>

      {/* Legendas sincronizadas por palavra dentro da safe zone */}
      <RetentionCaptions />

      {/* SFX sutis (0.14–0.17) */}
      {SFX_CUES.map((cue, idx) => (
        <Sequence
          key={`${cue.frame}-${cue.file}-${idx}`}
          from={cue.frame}
          durationInFrames={cue.durationInFrames}
        >
          <Audio src={staticFile(`sfx/${cue.file}`)} volume={cue.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
