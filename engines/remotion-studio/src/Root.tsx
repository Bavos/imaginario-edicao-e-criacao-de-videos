import React from "react";
import { Composition } from "remotion";
import {
  StarterWhiteboard,
  StarterWhiteboardProps,
} from "./compositions/StarterWhiteboard";
import { ESTILO_PADRAO } from "./theme";
import { SwarmVideo } from "./swarm/SwarmVideo";
import { FPS, H, TOTAL_FRAMES, W } from "./swarm/tokens";
import { IaRoi2027Video } from "./iaroi2027/IaRoi2027Video";
import { Neuroplasticidade2DVideo } from "./neuroplasticidade2d/Neuroplasticidade2DVideo";
import {
  FPS as NEURO_FPS,
  H as NEURO_H,
  TOTAL_FRAMES as NEURO_FRAMES,
  W as NEURO_W,
} from "./neuroplasticidade2d/tokens";
import {
  FPS as ROI_FPS,
  H as ROI_H,
  TOTAL_FRAMES as ROI_FRAMES,
  W as ROI_W,
} from "./iaroi2027/tokens";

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
      <Composition
        id="IaRoi2027"
        component={IaRoi2027Video}
        durationInFrames={ROI_FRAMES}
        fps={ROI_FPS}
        width={ROI_W}
        height={ROI_H}
      />
      <Composition
        id="Neuroplasticidade2D"
        component={Neuroplasticidade2DVideo}
        durationInFrames={NEURO_FRAMES}
        fps={NEURO_FPS}
        width={NEURO_W}
        height={NEURO_H}
      />
    </>
  );
};
