import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_EDITORIAL, PALETTE, SAFE, SAFE_W } from "./constants";
import captionsData from "../../../../assets/legendas/espero-que-senhor-menino-collage-65s.json";

interface WordTiming {
  word: string;
  start: number;
  end: number;
}

interface CaptionSegment {
  id: number;
  scene: number;
  speaker: "A" | "B";
  start: number;
  end: number;
  text: string;
  words: WordTiming[];
}

const SEGMENTS: CaptionSegment[] = (captionsData as { segments: CaptionSegment[] }).segments;

function chunkEditorial(words: WordTiming[]): WordTiming[][] {
  const target = 6;
  const n = words.length;
  if (n <= 7) return [words];
  const numChunks = Math.ceil(n / target);
  const base = Math.floor(n / numChunks);
  const rem = n % numChunks;
  const chunks: WordTiming[][] = [];
  let idx = 0;
  for (let i = 0; i < numChunks; i++) {
    const size = base + (i < rem ? 1 : 0);
    chunks.push(words.slice(idx, idx + size));
    idx += size;
  }
  if (chunks.length >= 2 && chunks[chunks.length - 1].length === 1) {
    const prev = chunks[chunks.length - 2];
    const last = chunks[chunks.length - 1];
    if (prev.length >= 3) {
      last.unshift(prev.pop()!);
    } else {
      prev.push(last[0]);
      chunks.pop();
    }
  }
  return chunks;
}

export const PoeticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = frame / fps;

  const activeSeg = SEGMENTS.find((s) => now >= s.start - 0.1 && now <= s.end + 0.25);
  if (!activeSeg) return null;

  const chunks = chunkEditorial(activeSeg.words);
  let activeChunk = chunks.find(
    (ch) => now >= ch[0].start - 0.1 && now <= ch[ch.length - 1].end + 0.2
  );
  if (!activeChunk) {
    activeChunk = now < chunks[0][0].start ? chunks[0] : chunks[chunks.length - 1];
  }

  const fadeIn = interpolate(now, [activeSeg.start - 0.1, activeSeg.start + 0.15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(now, [activeSeg.end + 0.08, activeSeg.end + 0.25], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        bottom: 430,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 60,
        opacity: fadeIn * fadeOut,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "4px 12px",
          maxWidth: SAFE_W - 24,
          textAlign: "center",
        }}
      >
        {activeChunk.map((w, idx) => {
          const isCurrent = now >= w.start && now <= w.end + 0.08;
          return (
            <span
              key={`${activeSeg.id}-${idx}-${w.word}`}
              style={{
                fontFamily: FONT_EDITORIAL,
                fontSize: 42,
                fontWeight: isCurrent ? 600 : 300,
                lineHeight: 1.28,
                color: PALETTE.white,
                opacity: isCurrent ? 1 : 0.78,
                textShadow: isCurrent
                  ? "0 2px 18px rgba(217, 155, 67, 0.55), 0 2px 12px rgba(0, 0, 0, 0.7)"
                  : "0 2px 12px rgba(0, 0, 0, 0.65)",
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
