import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SEGMENTS, WordTiming } from "./data";
import { C, FONT_BODY, SAFE } from "./tokens";

const WORDS_PER_BLOCK = 4;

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
        alignItems: "flex-start",
        paddingBottom: SAFE.bottom + 14, // Safe zone TikTok (y <= 1484)
        paddingLeft: SAFE.left,
        paddingRight: SAFE.right,
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      <div
        style={{
          width: SAFE.width,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 14px",
            maxWidth: SAFE.width - 16,
            padding: "16px 28px",
            borderRadius: 6,
            backgroundColor: "rgba(244, 239, 230, 0.93)",
            border: `2.5px solid ${C.tinta}`,
            boxShadow: "0 10px 28px rgba(17, 17, 17, 0.18), 4px 4px 0px rgba(17, 17, 17, 0.85)",
            fontFamily: FONT_BODY,
          }}
        >
          {active.words.map((w, i) => {
            const isCurrent = i === active.activeIdx;
            return (
              <span
                key={`${w.word}-${i}`}
                style={{
                  fontSize: 42,
                  fontWeight: 700,
                  lineHeight: 1.18,
                  padding: isCurrent ? "3px 12px" : "3px 2px",
                  borderRadius: 4,
                  backgroundColor: isCurrent ? C.hanko : "transparent",
                  color: isCurrent ? C.luzPapel : C.tinta,
                  transform: isCurrent ? "scale(1.06)" : "scale(1)",
                  display: "inline-block",
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
