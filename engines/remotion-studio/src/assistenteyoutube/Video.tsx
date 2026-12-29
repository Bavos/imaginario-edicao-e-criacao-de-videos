import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import {
  AUDIO_FILE,
  PALETTE,
  SCENES,
  SFX_CUES,
  VOICE_VOLUME,
} from "./constants";
import { RetentionCaptions } from "./Captions";
import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";
import { Scene4 } from "./Scene4";
import { Scene5 } from "./Scene5";
import { Scene6 } from "./Scene6";

export const AssistenteYoutubeVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.cream }}>
      {/* Narração pt-BR limpa em nível seguro (0.75) + alimiter/loudnorm no GitHub Actions */}
      <Audio src={staticFile(AUDIO_FILE)} volume={VOICE_VOLUME} />

      <Sequence from={SCENES.scene1.from} durationInFrames={SCENES.scene1.duration}>
        <Scene1 />
      </Sequence>

      <Sequence from={SCENES.scene2.from} durationInFrames={SCENES.scene2.duration}>
        <Scene2 />
      </Sequence>

      <Sequence from={SCENES.scene3.from} durationInFrames={SCENES.scene3.duration}>
        <Scene3 />
      </Sequence>

      <Sequence from={SCENES.scene4.from} durationInFrames={SCENES.scene4.duration}>
        <Scene4 />
      </Sequence>

      <Sequence from={SCENES.scene5.from} durationInFrames={SCENES.scene5.duration}>
        <Scene5 />
      </Sequence>

      <Sequence from={SCENES.scene6.from} durationInFrames={SCENES.scene6.duration}>
        <Scene6 />
      </Sequence>

      {/* Legendas de retenção sincronizadas por palavra dentro da área segura */}
      <RetentionCaptions />

      {/* SFX cinéticos alegres (0.14–0.20, sem abafar a voz) */}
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
