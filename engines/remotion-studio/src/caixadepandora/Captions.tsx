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
        paddingBottom: SAFE.bottom + 14, // Acima da zona de legenda/descrição do TikTok (y <= 1484)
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
            gap: "10px 12px",
            maxWidth: SAFE.width - 16,
            padding: "16px 26px",
            borderRadius: 18,
            backgroundColor: "rgba(20, 20, 24, 0.90)",
            border: `2.5px solid ${C.ambar}`,
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(254, 243, 199, 0.22)",
            fontFamily: FONT_BODY,
          }}
        >
          {active.words.map((w, i) => {
            const isCurrent = i === active.activeIdx;
            return (
              <span
                key={`${w.word}-${i}`}
                style={{
                  fontSize: 44,
                  fontWeight: isCurrent ? 700 : 600,
                  lineHeight: 1.15,
                  padding: isCurrent ? "4px 12px" : "4px 2px",
                  borderRadius: 10,
                  backgroundColor: isCurrent ? "rgba(217, 119, 6, 0.28)" : "transparent",
                  color: isCurrent ? C.legendaAtiva : C.legendaInativa,
                  textShadow: isCurrent
                    ? "0 0 14px rgba(254, 243, 199, 0.65)"
                    : "0 2px 6px rgba(0, 0, 0, 0.8)",
                  transform: isCurrent ? "scale(1.07)" : "scale(1)",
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
