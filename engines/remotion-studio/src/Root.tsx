import React from "react";
import { Composition } from "remotion";
import {
  StarterWhiteboard,
  StarterWhiteboardProps,
} from "./compositions/StarterWhiteboard";
import { ESTILO_PADRAO } from "./theme";

const defaultProps: StarterWhiteboardProps = {
  titulo: "Meu Estúdio Programático",
  subtitulo: "Remotion Studio pronto — estilo Quadro Branco + Whisper Sync",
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
    </>
  );
};
