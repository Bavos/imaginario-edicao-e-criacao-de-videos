import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, PALETTE, SAFE, SAFE_W } from "./constants";
import captionsData from "../../../../assets/legendas/imaginario-studio-45s.json";

interface WordTiming {
  word: string;
  start: number;
  end: number;
}

interface CaptionSegment {
  id: number;
  scene_id: string;
  start: number;
  end: number;
  text: string;
  words: WordTiming[];
}

const SEGMENTS: CaptionSegment[] = (captionsData as { segments: CaptionSegment[] }).segments;

function buildChunksNoOrphans(words: WordTiming[]): WordTiming[][] {
  const n = words.length;
  if (n <= 4) return [words];
  const numChunks = Math.ceil(n / 4);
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

export const RetentionCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = frame / fps;

  const activeSeg = SEGMENTS.find((s) => now >= s.start - 0.08 && now <= s.end + 0.18);
  if (!activeSeg) return null;

  const chunks = buildChunksNoOrphans(activeSeg.words);
  let activeChunk = chunks.find(
    (ch) => now >= ch[0].start - 0.08 && now <= ch[ch.length - 1].end + 0.14
  );
  if (!activeChunk) {
    activeChunk = now < chunks[0][0].start ? chunks[0] : chunks[chunks.length - 1];
  }

  const fadeIn = interpolate(now, [activeSeg.start - 0.08, activeSeg.start + 0.04], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(now, [activeSeg.end + 0.06, activeSeg.end + 0.18], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        bottom: SAFE.bottom + 6,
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
          gap: "6px 12px",
          padding: "16px 26px",
          maxWidth: SAFE_W,
          backgroundColor: PALETTE.ink,
          borderRadius: 18,
          border: `2px solid rgba(255, 255, 255, 0.18)`,
          boxShadow: "0 14px 32px rgba(0, 0, 0, 0.48)",
        }}
      >
        {activeChunk.map((w, idx) => {
          const isCurrent = now >= w.start && now <= w.end + 0.05;
          return (
            <span
              key={`${activeSeg.id}-${idx}-${w.word}`}
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 40,
                fontWeight: 700,
                lineHeight: 1.15,
                color: isCurrent ? PALETTE.yellow : PALETTE.white,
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
