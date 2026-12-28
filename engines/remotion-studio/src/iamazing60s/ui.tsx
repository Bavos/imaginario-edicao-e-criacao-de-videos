import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, FONT_DISPLAY, SAFE, SPRING_PUNCH, SPRING_WHIP, SPRING_WORD, impactShake } from "./tokens";

export type FrameMode = "fullscreen-9x16" | "widescreen-blur";

interface FrameModeAdapterProps {
  src: string;
  mode?: FrameMode;
  startFrom?: number;
  playbackRate?: number;
  scale?: number;
  translateX?: number;
  translateY?: number;
  rotate?: number;
  /** Gradação cromática progressiva: cool (Ato 1) -> crisp (Ato 2) -> tealOrange (Ato 3). */
  grade?: "cool" | "crisp" | "tealOrange" | "endCard";
}

/**
 * Adaptador de enquadramento para `<OffthreadVideo>` com suporte a
 * `fullscreen-9x16` e `widescreen-blur`, garantindo 100% determinismo.
 */
export const FrameModeAdapter: React.FC<FrameModeAdapterProps> = ({
  src,
  mode = "fullscreen-9x16",
  startFrom = 0,
  playbackRate = 1,
  scale = 1,
  translateX = 0,
  translateY = 0,
  rotate = 0,
  grade = "cool",
}) => {
  const filterByGrade = {
    cool: "contrast(1.08) saturate(1.06) brightness(0.95)",
    crisp: "contrast(1.12) saturate(1.16) brightness(0.94)",
    tealOrange: "contrast(1.16) saturate(1.22) brightness(0.92)",
    endCard: "contrast(1.12) saturate(1.08) brightness(0.45) blur(4px)",
  }[grade];

  const transformStyle = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`;

  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, overflow: "hidden" }}>
      {mode === "widescreen-blur" ? (
        <>
          <OffthreadVideo
            src={staticFile(src)}
            muted
            startFrom={startFrom}
            playbackRate={playbackRate}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(36px) brightness(0.42) saturate(1.2)",
              transform: "scale(1.15)",
            }}
          />
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              transform: transformStyle,
            }}
          >
            <OffthreadVideo
              src={staticFile(src)}
              muted
              startFrom={startFrom}
              playbackRate={playbackRate}
              style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                filter: filterByGrade,
              }}
            />
          </AbsoluteFill>
        </>
      ) : (
        <OffthreadVideo
          src={staticFile(src)}
          muted
          startFrom={startFrom}
          playbackRate={playbackRate}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: filterByGrade,
            transform: transformStyle,
            transformOrigin: "center center",
          }}
        />
      )}

      {/* Gradiente sutil de contraste para leitura impecável das palavras e legendas */}
      <AbsoluteFill
        style={{
          background:
            grade === "endCard"
              ? "linear-gradient(180deg, rgba(4,7,18,0.84) 0%, rgba(7,12,28,0.72) 50%, rgba(4,7,18,0.92) 100%)"
              : "linear-gradient(180deg, rgba(4,7,18,0.48) 0%, rgba(4,7,18,0.12) 38%, rgba(4,7,18,0.18) 65%, rgba(4,7,18,0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Evolução cromática Teal & Orange (Ato 2/3) */}
      {(grade === "tealOrange" || grade === "crisp") && (
        <AbsoluteFill
          style={{
            background:
              grade === "tealOrange"
                ? "linear-gradient(135deg, rgba(0,229,255,0.14) 0%, transparent 48%, rgba(249,115,22,0.18) 100%)"
                : "linear-gradient(135deg, rgba(56,189,248,0.10) 0%, transparent 60%, rgba(250,204,21,0.08) 100%)",
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Vinheta cinematográfica sutil */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 48%, rgba(3,6,14,0.58) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

interface ImpactClipProps {
  src: string;
  durationInFrames: number;
  startFrom?: number;
  playbackRate?: number;
  transitionIn?: "punch" | "whip-left" | "whip-right" | "cut";
  grade?: "cool" | "crisp" | "tealOrange" | "endCard";
  kenBurnsTo?: number;
  shakeSeed?: number;
  shakeAmplitude?: number;
  /** Flash branco sutil (2 frames) no início da virada de ato. */
  flashOnEnter?: boolean;
  children?: React.ReactNode;
}

/**
 * Clipe cinematográfico com `ImpactTransitions`:
 * zoom punch (`spring` seco), whip pan horizontal (6–8 frames),
 * flash frame branco de 2 frames e micro-shake determinístico via `noise2D`.
 */
export const ImpactClip: React.FC<ImpactClipProps> = ({
  src,
  durationInFrames,
  startFrom = 0,
  playbackRate = 1,
  transitionIn = "punch",
  grade = "cool",
  kenBurnsTo = 1.09,
  shakeSeed = 42,
  shakeAmplitude = 10,
  flashOnEnter = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kb = interpolate(frame, [0, durationInFrames], [1.02, kenBurnsTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let punchScale = 1;
  let whipX = 0;

  if (transitionIn === "punch") {
    const sp = spring({ frame, fps, config: SPRING_PUNCH });
    punchScale = interpolate(sp, [0, 1], [1.18, 1.0]);
  } else if (transitionIn === "whip-left" || transitionIn === "whip-right") {
    const sp = spring({ frame, fps, config: SPRING_WHIP });
    const dir = transitionIn === "whip-left" ? 1 : -1;
    whipX = interpolate(sp, [0, 1], [dir * 1080, 0]);
    punchScale = interpolate(frame, [0, 8], [1.14, 1.0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const shake =
    transitionIn === "punch" || flashOnEnter
      ? impactShake(frame, 0, shakeAmplitude, 9, shakeSeed)
      : { x: 0, y: 0, rot: 0 };

  const flashOpacity =
    flashOnEnter && frame < 2
      ? interpolate(frame, [0, 2], [0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.ink }}>
      <FrameModeAdapter
        src={src}
        startFrom={startFrom}
        playbackRate={playbackRate}
        grade={grade}
        scale={kb * punchScale}
        translateX={whipX + shake.x}
        translateY={shake.y}
        rotate={shake.rot}
      />

      {children}

      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: C.white,
            opacity: flashOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

interface KineticWordItem {
  text: string;
  accent?: "white" | "yellow" | "blue";
  startFrame: number;
  endFrame: number;
  size?: number;
  eyebrow?: string;
}

/**
 * Palavras gigantes incentivadoras explodindo dentro das Safe Zones
 * (`15%` topo, `22%` base, `12%` direita, `5%` esquerda).
 */
export const KineticWordOverlay: React.FC<{
  words: KineticWordItem[];
  position?: "upper" | "center";
}> = ({ words, position = "upper" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = words.find((w) => frame >= w.startFrame && frame < w.endFrame);
  if (!active) return null;

  const localFrame = frame - active.startFrame;
  const dur = active.endFrame - active.startFrame;
  const sp = spring({ frame: localFrame, fps, config: SPRING_WORD });
  const scale = interpolate(sp, [0, 1], [1.45, 1.0]);
  const y = interpolate(sp, [0, 1], [28, 0]);
  const fadeOut = interpolate(localFrame, [Math.max(1, dur - 5), dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shake = impactShake(localFrame, 0, 8, 6, active.startFrame + 7);

  const color =
    active.accent === "yellow"
      ? C.yellow
      : active.accent === "blue"
        ? C.electricBlue
        : C.white;

  return (
    <AbsoluteFill
      style={{
        justifyContent: position === "upper" ? "flex-start" : "center",
        alignItems: "center",
        paddingTop: position === "upper" ? SAFE.top + 36 : SAFE.top,
        paddingBottom: SAFE.bottom + 140,
        paddingLeft: SAFE.left,
        paddingRight: SAFE.right,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: fadeOut,
          transform: `translate3d(${shake.x}px, ${y + shake.y}px, 0) scale(${scale})`,
          maxWidth: "100%",
        }}
      >
        {active.eyebrow && (
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontSize: 26,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: C.white,
              backgroundColor: "rgba(7, 9, 15, 0.78)",
              border: `2px solid ${color}`,
              borderRadius: 999,
              padding: "6px 20px",
              marginBottom: 14,
              boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
            }}
          >
            {active.eyebrow}
          </div>
        )}
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: active.size ?? 88,
            lineHeight: 0.96,
            letterSpacing: -2,
            textTransform: "uppercase",
            color,
            WebkitTextStroke: "4px rgba(7,9,15,0.92)",
            paintOrder: "stroke fill",
            textShadow:
              "0 10px 0 rgba(7,9,15,0.85), 0 18px 38px rgba(0,0,0,0.75)",
            wordBreak: "break-word",
          }}
        >
          {active.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Etiqueta sutil de marca no topo (dentro da safe zone de 15%). */
export const TopBrandBadge: React.FC<{ label?: string }> = ({
  label = "IAMAZING SCHOOL",
}) => {
  const frame = useCurrentFrame();
  const pulse = 0.7 + 0.3 * Math.sin(frame / 10);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "flex-start",
        paddingTop: SAFE.top - 10,
        paddingLeft: SAFE.left,
        paddingRight: SAFE.right,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: "rgba(7, 9, 15, 0.72)",
          border: "1.5px solid rgba(255,255,255,0.22)",
          borderRadius: 999,
          padding: "7px 16px",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: C.yellow,
            opacity: pulse,
            boxShadow: `0 0 10px ${C.yellow}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: 1.8,
            color: C.white,
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      </div>
    </AbsoluteFill>
  );
};
