import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SEGMENTS, WordTiming } from "./data";
import { C, FONT_BODY } from "./tokens";

const WORDS_PER_BLOCK = 5;

function findActiveChunk(timeSec: number): { words: WordTiming[]; activeIdx: number } | null {
  for (const seg of SEGMENTS) {
    if (timeSec >= seg.start - 0.08 && timeSec <= seg.end + 0.12) {
      const idx = seg.words.findIndex((w) => timeSec >= w.start - 0.05 && timeSec <= w.end + 0.08);
      const safeIdx = idx >= 0 ? idx : timeSec < seg.words[0].start ? 0 : seg.words.length - 1;
      const chunkStart = Math.floor(safeIdx / WORDS_PER_BLOCK) * WORDS_PER_BLOCK;
      return {
        words: seg.words.slice(chunkStart, chunkStart + WORDS_PER_BLOCK),
        activeIdx: safeIdx - chunkStart,
      };
    }
  }
  return null;
}

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;
  const active = findActiveChunk(timeSec);
  if (!active) return null;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 64, // Safe zone 16:9 (>= 54px)
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "12px 14px",
          maxWidth: 1520,
          padding: "16px 32px",
          borderRadius: 22,
          backgroundColor: "rgba(250, 243, 224, 0.94)",
          boxShadow: "0 10px 28px rgba(0,0,0,0.22)",
          fontFamily: FONT_BODY,
        }}
      >
        {active.words.map((w, i) => {
          const isCurrent = i === active.activeIdx;
          return (
            <span
              key={`${w.word}-${i}`}
              style={{
                fontSize: 40,
                fontWeight: isCurrent ? 700 : 600,
                lineHeight: 1.15,
                padding: isCurrent ? "4px 14px" : "4px 4px",
                borderRadius: 12,
                backgroundColor: isCurrent ? C.petroleo : "transparent",
                color: isCurrent ? C.branco : C.texto,
                transform: isCurrent ? "scale(1.06)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
