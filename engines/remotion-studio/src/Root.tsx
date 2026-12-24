import React from "react";
import { Composition } from "remotion";
import {
  StarterWhiteboard,
  StarterWhiteboardProps,
} from "./compositions/StarterWhiteboard";
import { ESTILO_PADRAO } from "./theme";
import { SwarmVideo } from "./swarm/SwarmVideo";
import { FPS, H, TOTAL_FRAMES, W } from "./swarm/tokens";

const defaultProps: StarterWhiteboardProps = {
  titulo: "Imaginário",
  subtitulo: "Edição e Criação de Vídeos — Remotion Studio + Whisper Sync",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EstudioHorizontal"
        component={StarterWhiteboard}
        durationInFrames={150}
        fps={ESTILO_PADRAO.fps}
        width={1920}
        height={1080}
        defaultProps={defaultProps}
      />
      <Composition
        id="EstudioVertical"
        component={StarterWhiteboard}
        durationInFrames={150}
        fps={ESTILO_PADRAO.fps}
        width={1080}
        height={1920}
        defaultProps={defaultProps}
      />
      <Composition
        id="SwarmAntigravity"
        component={SwarmVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={W}
        height={H}
      />
    </>
  );
};
