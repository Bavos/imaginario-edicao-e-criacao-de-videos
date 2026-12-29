import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BEATS,
  FONT_DISPLAY,
  PALETTE,
  SCENES,
  SPRITES,
  SPRING_POP,
  SPRING_SLAM,
} from "./constants";
import { AvatarRig } from "./AvatarRig";
import { SceneShell } from "./SceneShell";
import {
  HeatmapClockMiniSvg,
  ReferenceChartMiniSvg,
  SearchBarMiniSvg,
} from "./SvgAssets";

/**
 * Scene4 (660–900f | 8s) — Pesquisa & Estratégia
 * Avatar 04-avatar-pesquisa + 3 mini-cards em cascata + slam final "SEM ADIVINHAÇÃO" (~820f global)
 */
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const c1Local = Math.max(0, BEATS.s4TermosLocal - 8);
  const c2Local = Math.max(c1Local + 14, BEATS.s4HorariosLocal - 8);
  const c3Local = Math.max(c2Local + 14, BEATS.s4RefsLocal - 8);
  const slamLocal = BEATS.s4SlamLocal; // 160f local = 820f global

  const s1 = spring({ frame: Math.max(0, frame - c1Local), fps, config: SPRING_POP });
  const s2 = spring({ frame: Math.max(0, frame - c2Local), fps, config: SPRING_POP });
  const s3 = spring({ frame: Math.max(0, frame - c3Local), fps, config: SPRING_POP });
  const slamSpr = spring({ frame: Math.max(0, frame - slamLocal), fps, config: SPRING_SLAM });

  const fullQuery = "como crescer no youtube 2026";
  const typedLen = Math.round(interpolate(frame, [c1Local + 4, c1Local + 46], [0, fullQuery.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const showCaret = Math.floor(frame / 7) % 2 === 0;
  const heatHighlight = interpolate(frame, [c2Local + 6, c2Local + 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const chartGrow = interpolate(frame, [c3Local + 4, c3Local + 32], [0.1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const checkDraw = interpolate(frame, [slamLocal + 6, slamLocal + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell
      background={PALETTE.cream}
      dotColor="rgba(124,58,237,0.14)"
      blobColors={["rgba(124,58,237,0.14)", "rgba(250,204,21,0.22)", "rgba(16,185,129,0.14)"]}
      accentColor={PALETTE.purple}
      globalFrameOffset={SCENES.scene4.from}
      entrance="zoomPunch"
      shakeEvents={[{ frame: slamLocal, intensity: 12, duration: 10 }]}
      avatar={
        <AvatarRig
          sprite={SPRITES.pesquisa}
          globalFrameOffset={SCENES.scene4.from}
          height={510}
          offsetX={-16}
        />
      }
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, paddingTop: 4 }}>
        <div
          style={{
            textAlign: "center",
            transform: `scale(${interpolate(titleSpr, [0, 1], [0.88, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: PALETTE.purple,
              color: PALETTE.white,
              fontFamily: FONT_DISPLAY,
              fontSize: 26,
              fontWeight: 800,
              padding: "7px 22px",
              borderRadius: 999,
              border: `4px solid ${PALETTE.ink}`,
              marginBottom: 8,
            }}
          >
            PESQUISA &amp; ESTRATÉGIA
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 900, lineHeight: 0.98, color: PALETTE.ink }}>
            ANTES DE <span style={{ color: PALETTE.purple }}>POSTAR</span>
          </div>
        </div>

        {/* 1) Termos buscados */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.white,
            border: `5px solid ${PALETTE.ink}`,
            boxShadow: `7px 7px 0 ${PALETTE.ink}`,
            borderRadius: 22,
            padding: "14px 22px",
            transform: `translateX(${(1 - s1) * -100}px) scale(${0.92 + 0.08 * s1})`,
            opacity: interpolate(frame - c1Local, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: PALETTE.ink, marginBottom: 8 }}>
            1. Termos buscados
          </div>
          <div style={{ transform: "scale(0.92)", transformOrigin: "left top", marginBottom: -6 }}>
            <SearchBarMiniSvg typedText={fullQuery.slice(0, typedLen)} showCaret={showCaret} />
          </div>
        </div>

        {/* 2) Melhor horário */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.white,
            border: `5px solid ${PALETTE.ink}`,
            boxShadow: `7px 7px 0 ${PALETTE.ink}`,
            borderRadius: 22,
            padding: "14px 22px",
            transform: `translateX(${(1 - s2) * 100}px) scale(${0.92 + 0.08 * s2})`,
            opacity: interpolate(frame - c2Local, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: PALETTE.ink, marginBottom: 8 }}>
            2. Melhor horário
          </div>
          <div style={{ transform: "scale(0.92)", transformOrigin: "left top", marginBottom: -12 }}>
            <HeatmapClockMiniSvg highlight={heatHighlight} />
          </div>
        </div>

        {/* 3) Canais de referência */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.white,
            border: `5px solid ${PALETTE.ink}`,
            boxShadow: `7px 7px 0 ${PALETTE.ink}`,
            borderRadius: 22,
            padding: "14px 22px",
            transform: `translateX(${(1 - s3) * -100}px) scale(${0.92 + 0.08 * s3})`,
            opacity: interpolate(frame - c3Local, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: PALETTE.ink, marginBottom: 8 }}>
            3. Canais de referência
          </div>
          <div style={{ transform: "scale(0.88)", transformOrigin: "left top", marginBottom: -16 }}>
            <ReferenceChartMiniSvg grow={chartGrow} />
          </div>
        </div>

        {/* Slam final: SEM ADIVINHAÇÃO */}
        {frame >= slamLocal - 2 && (
          <div
            style={{
              backgroundColor: PALETTE.mint,
              color: PALETTE.ink,
              border: `6px solid ${PALETTE.ink}`,
              boxShadow: `8px 8px 0 ${PALETTE.ink}`,
              borderRadius: 24,
              padding: "12px 28px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              transform: `scale(${slamSpr}) rotate(-2deg)`,
              marginTop: 2,
            }}
          >
            <svg width={46} height={46} viewBox="0 0 60 60">
              <circle cx={30} cy={30} r={26} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={5} />
              <path
                d="M 16 31 L 26 41 L 45 20"
                fill="none"
                stroke={PALETTE.ink}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={52}
                strokeDashoffset={52 * (1 - checkDraw)}
              />
            </svg>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 900 }}>
              SEM ADIVINHAÇÃO
            </span>
          </div>
        )}
      </div>
    </SceneShell>
  );
};
