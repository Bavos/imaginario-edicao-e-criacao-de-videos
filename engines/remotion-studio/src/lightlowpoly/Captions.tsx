import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, PALETTE, SAFE, SAFE_W } from "./constants";
import captionsData from "../../../../assets/legendas/light-copacabana-lowpoly-30s.json";

interface WordTiming {
  word: string;
  start: number;
  end: number;
}

interface CaptionSegment {
  id: number;
  scene: number;
  speaker: "morador" | "analista";
  start: number;
  end: number;
  text: string;
  words: WordTiming[];
}

const SEGMENTS: CaptionSegment[] = (captionsData as { segments: CaptionSegment[] }).segments;

function chunkThreeWords(words: WordTiming[]): WordTiming[][] {
  const chunks: WordTiming[][] = [];
  for (let i = 0; i < words.length; i += 3) {
    chunks.push(words.slice(i, i + 3));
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

  const activeSeg = SEGMENTS.find((s) => now >= s.start - 0.06 && now <= s.end + 0.14);
  if (!activeSeg) return null;

  const chunks = chunkThreeWords(activeSeg.words);
  let activeChunk = chunks.find(
    (ch) => now >= ch[0].start - 0.06 && now <= ch[ch.length - 1].end + 0.12
  );
  if (!activeChunk) {
    activeChunk = now < chunks[0][0].start ? chunks[0] : chunks[chunks.length - 1];
  }

  const fadeIn = interpolate(now, [activeSeg.start - 0.06, activeSeg.start + 0.03], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(now, [activeSeg.end + 0.05, activeSeg.end + 0.14], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const highlightColor = activeSeg.speaker === "morador" ? PALETTE.orange : PALETTE.cyan;

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        bottom: SAFE.bottom + 8,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        pointerEvents: "none",
        zIndex: 60,
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* Tag discreta do falante */}
      <div
        style={{
          padding: "4px 16px",
          borderRadius: 999,
          backgroundColor: highlightColor,
          color: "#0B1220",
          fontFamily: FONT_DISPLAY,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {activeSeg.speaker === "morador" ? "Morador" : "Analista"}
      </div>

      {/* Legendas centrais 54px com contorno escuro grosso (1–3 palavras) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "4px 14px",
          maxWidth: SAFE_W,
          textAlign: "center",
        }}
      >
        {activeChunk.map((w, idx) => {
          const isCurrent = now >= w.start && now <= w.end + 0.05;
          return (
            <span
              key={`${activeSeg.id}-${idx}-${w.word}`}
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 54,
                fontWeight: 700,
                lineHeight: 1.08,
                color: isCurrent ? PALETTE.amber : PALETTE.white,
                WebkitTextStroke: "3px #0B1220",
                paintOrder: "stroke fill",
                textShadow: "0 6px 14px rgba(0, 0, 0, 0.78)",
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
