import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BEATS,
  FONT_DISPLAY,
  PALETTE,
  SCENES,
  SPRING_POP,
  SPRING_SLAM,
} from "./constants";
import { SceneShell } from "./SceneShell";
import {
  HeatmapClockMiniSvg,
  ReferenceChartMiniSvg,
  SearchBarMiniSvg,
} from "./SvgAssets";

/**
 * Scene4 (660–900f | 8s) — Pesquisa & Estratégia
 * Fundo #FFFDF7 com acentos roxo #7C3AED e amarelo #FACC15
 * 3 mini-cards em cascata + slam final "SEM ADIVINHAÇÃO" com check animado
 */
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });

  const c1Local = Math.max(0, BEATS.s4TermosLocal - 8);
  const c2Local = Math.max(c1Local + 14, BEATS.s4HorariosLocal - 8);
  const c3Local = Math.max(c2Local + 14, BEATS.s4RefsLocal - 8);
  const slamLocal = BEATS.s4SlamLocal;

  const s1 = spring({ frame: Math.max(0, frame - c1Local), fps, config: SPRING_POP });
  const s2 = spring({ frame: Math.max(0, frame - c2Local), fps, config: SPRING_POP });
  const s3 = spring({ frame: Math.max(0, frame - c3Local), fps, config: SPRING_POP });
  const slamSpr = spring({ frame: Math.max(0, frame - slamLocal), fps, config: SPRING_SLAM });

  // Digitação automática na barra de busca
  const fullQuery = "como crescer no youtube 2026";
  const typedLen = Math.round(
    interpolate(frame, [c1Local + 4, c1Local + 48], [0, fullQuery.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const showCaret = Math.floor(frame / 7) % 2 === 0;

  // Destaque do melhor horário em verde-menta
  const heatHighlight = interpolate(frame, [c2Local + 6, c2Local + 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gráficos subindo
  const chartGrow = interpolate(frame, [c3Local + 4, c3Local + 34], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const checkDraw = interpolate(frame, [slamLocal + 6, slamLocal + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={PALETTE.cream}
      dotColor="rgba(124,58,237,0.14)"
      blobColors={[
        "rgba(124,58,237,0.14)",
        "rgba(250,204,21,0.22)",
        "rgba(16,185,129,0.14)",
      ]}
      accentColor={PALETTE.purple}
      globalFrameOffset={SCENES.scene4.from}
      entrance="zoomPunch"
      shakeEvents={[{ frame: slamLocal, intensity: 12, duration: 10 }]}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
          paddingTop: 18,
        }}
      >
        {/* Manchete */}
        <div
          style={{
            textAlign: "center",
            transform: `scale(${interpolate(titleSpr, [0, 1], [0.88, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: PALETTE.purple,
              color: PALETTE.white,
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 800,
              padding: "9px 24px",
              borderRadius: 999,
              border: `4px solid ${PALETTE.ink}`,
              marginBottom: 10,
            }}
          >
            PESQUISA &amp; ESTRATÉGIA
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 68,
              fontWeight: 900,
              lineHeight: 1.0,
              color: PALETTE.ink,
              letterSpacing: "-0.025em",
            }}
          >
            ANTES DE <span style={{ color: PALETTE.purple }}>POSTAR</span>
          </div>
        </div>

        {/* Mini-card 1: Termos buscados */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.white,
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `8px 8px 0 ${PALETTE.ink}`,
            borderRadius: 26,
            padding: "20px 26px",
            transform: `translateX(${(1 - s1) * -120}px) scale(${0.92 + 0.08 * s1})`,
            opacity: interpolate(frame - c1Local, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: FONT_DISPLAY,
              fontSize: 34,
              fontWeight: 900,
              color: PALETTE.ink,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                backgroundColor: PALETTE.sun,
                border: `4px solid ${PALETTE.ink}`,
                borderRadius: 10,
                padding: "2px 12px",
                fontSize: 26,
              }}
            >
              1
            </span>
            Termos buscados
          </div>
          <SearchBarMiniSvg typedText={fullQuery.slice(0, typedLen)} showCaret={showCaret} />
        </div>

        {/* Mini-card 2: Melhor horário */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.white,
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `8px 8px 0 ${PALETTE.ink}`,
            borderRadius: 26,
            padding: "20px 26px",
            transform: `translateX(${(1 - s2) * 120}px) scale(${0.92 + 0.08 * s2})`,
            opacity: interpolate(frame - c2Local, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: FONT_DISPLAY,
              fontSize: 34,
              fontWeight: 900,
              color: PALETTE.ink,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                backgroundColor: PALETTE.mint,
                color: PALETTE.ink,
                border: `4px solid ${PALETTE.ink}`,
                borderRadius: 10,
                padding: "2px 12px",
                fontSize: 26,
              }}
            >
              2
            </span>
            Melhor horário
          </div>
          <HeatmapClockMiniSvg highlight={heatHighlight} />
        </div>

        {/* Mini-card 3: Canais de referência */}
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.white,
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `8px 8px 0 ${PALETTE.ink}`,
            borderRadius: 26,
            padding: "20px 26px",
            transform: `translateX(${(1 - s3) * -120}px) scale(${0.92 + 0.08 * s3})`,
            opacity: interpolate(frame - c3Local, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: FONT_DISPLAY,
              fontSize: 34,
              fontWeight: 900,
              color: PALETTE.ink,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                backgroundColor: PALETTE.purple,
                color: PALETTE.white,
                border: `4px solid ${PALETTE.ink}`,
                borderRadius: 10,
                padding: "2px 12px",
                fontSize: 26,
              }}
            >
              3
            </span>
            Canais de referência
          </div>
          <ReferenceChartMiniSvg grow={chartGrow} />
        </div>

        {/* Slam final: SEM ADIVINHAÇÃO com check animado */}
        {frame >= slamLocal - 2 && (
          <div
            style={{
              marginTop: 6,
              backgroundColor: PALETTE.mint,
              color: PALETTE.ink,
              border: `7px solid ${PALETTE.ink}`,
              boxShadow: `10px 10px 0 ${PALETTE.ink}`,
              borderRadius: 28,
              padding: "18px 34px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              transform: `scale(${slamSpr}) rotate(-2deg)`,
            }}
          >
            <svg width={56} height={56} viewBox="0 0 60 60">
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
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 50,
                fontWeight: 900,
                letterSpacing: "-0.02em",
              }}
            >
              SEM ADIVINHAÇÃO
            </span>
          </div>
        )}
      </div>
    </SceneShell>
  );
};
