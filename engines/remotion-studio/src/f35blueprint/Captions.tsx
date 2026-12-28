import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, PALETTE, SAFE, SAFE_W } from "./constants";
import captionsData from "../../../../assets/legendas/f35-blueprint-tiktok-30s.json";

interface WordTiming {
  word: string;
  start: number;
  end: number;
}

interface CaptionSegment {
  id: number;
  start: number;
  end: number;
  text: string;
  words: WordTiming[];
}

const SEGMENTS: CaptionSegment[] = (captionsData as { segments: CaptionSegment[] }).segments;

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = frame / fps;

  const activeSeg = SEGMENTS.find((s) => now >= s.start - 0.08 && now <= s.end + 0.14);
  if (!activeSeg) return null;

  // Divide segmentos longos em chunks de até 6 palavras para leitura rápida no TikTok
  const chunkSize = 6;
  const words = activeSeg.words;
  let activeIdx = words.findIndex((w) => now >= w.start && now <= w.end);
  if (activeIdx === -1) {
    activeIdx = now < words[0].start ? 0 : words.length - 1;
  }
  const chunkIndex = Math.floor(activeIdx / chunkSize);
  const visibleWords = words.slice(chunkIndex * chunkSize, chunkIndex * chunkSize + chunkSize);

  const fadeIn = interpolate(now, [activeSeg.start - 0.08, activeSeg.start + 0.06], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        bottom: SAFE.bottom + 24,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
        opacity: fadeIn,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "6px 10px",
          padding: "12px 20px",
          maxWidth: SAFE_W - 12,
          backgroundColor: "rgba(4, 16, 30, 0.88)",
          border: `1.5px solid ${PALETTE.cyanLine}`,
          borderRadius: 6,
          boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
        }}
      >
        {visibleWords.map((w, idx) => {
          const globalIdx = chunkIndex * chunkSize + idx;
          const isCurrent = globalIdx === activeIdx;
          const isPast = now > w.end;
          return (
            <span
              key={`${activeSeg.id}-${globalIdx}-${w.word}`}
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 32,
                fontWeight: isCurrent ? 700 : 600,
                lineHeight: 1.15,
                color: isCurrent
                  ? PALETTE.amber
                  : isPast
                  ? PALETTE.text
                  : "rgba(241, 245, 249, 0.72)",
                textShadow: isCurrent ? "0 0 12px rgba(245,158,11,0.45)" : "none",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
