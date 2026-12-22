import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ESTILO_PADRAO, WhisperWord } from "../theme";

interface WhisperCaptionProps {
  words: WhisperWord[];
  maxWordsPerGroup?: number;
  activeColor?: string;
  inactiveColor?: string;
}

/**
 * Renderiza legendas sincronizadas palavra por palavra a partir do JSON do Whisper,
 * destacando a palavra ativa em azul (#2563EB) conforme `referencia-de-estilo/estilo.md`.
 */
export const WhisperCaption: React.FC<WhisperCaptionProps> = ({
  words,
  maxWordsPerGroup = 5,
  activeColor = ESTILO_PADRAO.cores.legendaAtiva,
  inactiveColor = ESTILO_PADRAO.cores.legendaInativa,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  if (!words.length) {
    return null;
  }

  const activeIndex = words.findIndex(
    (w) => currentTime >= w.start && currentTime <= w.end
  );
  const fallbackIndex =
    activeIndex !== -1
      ? activeIndex
      : words.findIndex((w) => currentTime < w.start) - 1;
  const effectiveIndex = Math.max(0, fallbackIndex);

  const groupIndex = Math.floor(effectiveIndex / maxWordsPerGroup);
  const groupStart = groupIndex * maxWordsPerGroup;
  const visibleWords = words.slice(groupStart, groupStart + maxWordsPerGroup);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 96,
        left: 64,
        right: 64,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "12px 14px",
        padding: "16px 28px",
        borderRadius: 18,
        backgroundColor: "rgba(245, 245, 240, 0.92)",
        boxShadow: "0 10px 30px rgba(26, 26, 26, 0.08)",
        fontFamily: ESTILO_PADRAO.letras.corpo,
        fontSize: 42,
        fontWeight: 700,
        lineHeight: 1.25,
      }}
    >
      {visibleWords.map((item, idx) => {
        const isActive =
          currentTime >= item.start && currentTime <= item.end;
        return (
          <span
            key={`${groupStart + idx}-${item.start}`}
            style={{
              color: isActive ? "#FFFFFF" : inactiveColor,
              backgroundColor: isActive ? activeColor : "transparent",
              padding: isActive ? "2px 12px" : "2px 4px",
              borderRadius: 10,
              transform: isActive ? "scale(1.06)" : "scale(1)",
              transition: "transform 80ms ease-out",
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};
