import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, PALETTE, SAFE, SAFE_W } from "./constants";
import captionsData from "../../../../assets/legendas/f35-iso-armas-30s.json";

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

function buildBalancedChunks(words: WordTiming[]): WordTiming[][] {
  const n = words.length;
  if (n <= 5) return [words];
  const numChunks = Math.ceil(n / 5);
  const base = Math.floor(n / numChunks);
  const rem = n % numChunks;
  const chunks: WordTiming[][] = [];
  let idx = 0;
  for (let i = 0; i < numChunks; i++) {
    const size = base + (i < rem ? 1 : 0);
    chunks.push(words.slice(idx, idx + size));
    idx += size;
  }
  return chunks;
}

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = frame / fps;

  const activeSeg = SEGMENTS.find((s) => now >= s.start - 0.08 && now <= s.end + 0.14);
  if (!activeSeg) return null;

  const chunks = buildBalancedChunks(activeSeg.words);
  let activeChunk = chunks.find(
    (ch) => now >= ch[0].start - 0.08 && now <= ch[ch.length - 1].end + 0.14
  );
  if (!activeChunk) {
    activeChunk = now < chunks[0][0].start ? chunks[0] : chunks[chunks.length - 1];
  }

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
        bottom: 242,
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
          gap: "8px 12px",
          padding: "16px 24px",
          maxWidth: SAFE_W,
          backgroundColor: PALETTE.text,
          borderRadius: 10,
          boxShadow: "0 12px 30px rgba(15, 23, 42, 0.28)",
        }}
      >
        {activeChunk.map((w, idx) => {
          const isCurrent = now >= w.start && now <= w.end;
          return (
            <span
              key={`${activeSeg.id}-${idx}-${w.word}`}
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 40,
                fontWeight: 700,
                lineHeight: 1.14,
                color: isCurrent ? PALETTE.orangeLight : PALETTE.white,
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
