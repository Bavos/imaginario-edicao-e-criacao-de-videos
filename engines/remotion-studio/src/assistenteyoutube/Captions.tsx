import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, PALETTE, SAFE, SAFE_W } from "./constants";
import captionsData from "../../../../assets/legendas/assistente-youtube-blockbuster-45s.json";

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

/**
 * Divide palavras em blocos equilibrados de 2 a 4 palavras (nunca deixa 1 palavra órfã).
 */
function buildChunksNoOrphans(words: WordTiming[]): WordTiming[][] {
  const n = words.length;
  if (n <= 4) return [words];

  // Escolhe quantidade de chunks para manter cada bloco entre 2 e 4 palavras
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

  // Garantia extra contra órfãs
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

  const activeSeg = SEGMENTS.find((s) => now >= s.start - 0.08 && now <= s.end + 0.22);
  if (!activeSeg) return null;

  const chunks = buildChunksNoOrphans(activeSeg.words);
  let activeChunk = chunks.find(
    (ch) => now >= ch[0].start - 0.08 && now <= ch[ch.length - 1].end + 0.14
  );
  if (!activeChunk) {
    activeChunk = now < chunks[0][0].start ? chunks[0] : chunks[chunks.length - 1];
  }

  const fadeIn = interpolate(now, [activeSeg.start - 0.08, activeSeg.start + 0.05], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(now, [activeSeg.end + 0.08, activeSeg.end + 0.22], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        bottom: SAFE.bottom + 12,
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
          gap: "8px 14px",
          padding: "18px 28px",
          maxWidth: SAFE_W,
          backgroundColor: PALETTE.ink,
          borderRadius: 22,
          border: `4px solid rgba(255, 255, 255, 0.20)`,
          boxShadow: "0 14px 34px rgba(15, 23, 42, 0.34)",
        }}
      >
        {activeChunk.map((w, idx) => {
          const isCurrent = now >= w.start && now <= w.end + 0.04;
          return (
            <span
              key={`${activeSeg.id}-${idx}-${w.word}`}
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 40,
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
                color: isCurrent ? PALETTE.sun : PALETTE.white,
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
  );
};
