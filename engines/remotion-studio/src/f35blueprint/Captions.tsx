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

/**
 * Divide palavras em blocos equilibrados (3–5 palavras por bloco)
 * evitando palavras órfãs como "do mundo.", "em serviço.", "2088.".
 */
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
        bottom: 240,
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
          backgroundColor: "rgba(4, 16, 30, 0.92)",
          border: `1.5px solid ${PALETTE.cyanLine}`,
          borderRadius: 10,
          boxShadow: "0 10px 28px rgba(0,0,0,0.52)",
        }}
      >
        {activeChunk.map((w, idx) => {
          const isCurrent = now >= w.start && now <= w.end;
          const isPast = now > w.end;
          return (
            <span
              key={`${activeSeg.id}-${idx}-${w.word}`}
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 40,
                fontWeight: 700,
                lineHeight: 1.15,
                color: isCurrent
                  ? PALETTE.amber
                  : isPast
                  ? PALETTE.text
                  : "rgba(241, 245, 249, 0.80)",
                textShadow: isCurrent ? "0 0 14px rgba(245,158,11,0.45)" : "none",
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
