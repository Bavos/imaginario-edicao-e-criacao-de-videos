import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ESTILO_PADRAO, WhisperWord } from "../theme";
import { WhisperCaption } from "../components/WhisperCaption";

export interface StarterWhiteboardProps {
  titulo: string;
  subtitulo: string;
  palavras?: WhisperWord[];
}

const EXEMPLO_WHISPER: WhisperWord[] = [
  { word: "Bem-vindo", start: 0.2, end: 0.9 },
  { word: "ao", start: 0.9, end: 1.1 },
  { word: "meu-estudio", start: 1.1, end: 1.9 },
  { word: "com", start: 1.9, end: 2.2 },
  { word: "Remotion!", start: 2.2, end: 3.1 },
];

export const StarterWhiteboard: React.FC<StarterWhiteboardProps> = ({
  titulo,
  subtitulo,
  palavras = EXEMPLO_WHISPER,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrada = spring({
    frame,
    fps,
    config: ESTILO_PADRAO.animacao.springConfig,
  });

  const translateY = interpolate(entrada, [0, 1], [60, 0]);
  const strokeProgress = interpolate(frame, [10, 42], [420, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ESTILO_PADRAO.cores.fundo,
        color: ESTILO_PADRAO.cores.primario,
        justifyContent: "center",
        alignItems: "center",
        padding: 96,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `translateY(${translateY}px) scale(${interpolate(entrada, [0, 1], [0.92, 1])})`,
          opacity: entrada,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: ESTILO_PADRAO.letras.titulo,
            fontSize: 108,
            fontWeight: 700,
            lineHeight: 1.05,
            color: ESTILO_PADRAO.cores.primario,
          }}
        >
          {titulo}
        </h1>

        <svg
          width="440"
          height="24"
          viewBox="0 0 440 24"
          style={{ marginTop: 12, marginBottom: 24 }}
        >
          <path
            d="M 10 15 Q 220 2 430 14"
            fill="none"
            stroke={ESTILO_PADRAO.cores.destaque}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="420"
            strokeDashoffset={strokeProgress}
          />
        </svg>

        <p
          style={{
            margin: 0,
            maxWidth: 960,
            fontFamily: ESTILO_PADRAO.letras.corpo,
            fontSize: 36,
            fontWeight: 500,
            color: "#3F3F46",
          }}
        >
          {subtitulo}
        </p>
      </div>

      <WhisperCaption words={palavras} />
    </AbsoluteFill>
  );
};
