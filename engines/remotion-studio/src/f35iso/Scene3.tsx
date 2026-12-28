import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, IMAGES, PALETTE, RADIAL_SOFT_MASK, SCENES, SPRING_CLEAN } from "./constants";
import { SceneShell } from "./SceneShell";

const METRICS = [
  { label: "VELOCIDADE", value: "MACH 1,6", sub: "~1.960 km/h" },
  { label: "RAIO DE COMBATE", value: "~1.093 km", sub: "Comb. interno" },
  { label: "LIMITE", value: "ATÉ 9G", sub: "Alta agilidade" },
] as const;

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: SPRING_CLEAN });
  const call1 = interpolate(frame, [26, 56], [240, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const call2 = interpolate(frame, [52, 82], [240, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const call3 = interpolate(frame, [78, 108], [240, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cardsIn = spring({ frame: frame - 20, fps, config: SPRING_CLEAN });

  return (
    <SceneShell label="MOTOR & SENSORES" accent={PALETTE.orange} globalFrameOffset={SCENES.scene3.from}>
      {/* Título */}
      <div
        style={{
          opacity: interpolate(headerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(headerIn, [0, 1], [14, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 54,
            fontWeight: 700,
            color: PALETTE.text,
            lineHeight: 1.0,
          }}
        >
          POTÊNCIA &amp; SENSORES
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 600,
            color: PALETTE.orange,
            marginTop: 6,
          }}
        >
          Motor F135-PW-100 • Fusão total de dados
        </div>
      </div>

      {/* Palco 2.5D com 03-f35-iso-motor-sensores + chamadas laranja */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 670,
          marginTop: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 874,
            height: 660,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            maskImage: RADIAL_SOFT_MASK,
            WebkitMaskImage: RADIAL_SOFT_MASK,
          }}
        >
          <Img
            src={staticFile(IMAGES.motorSensores)}
            style={{
              width: "100%",
              height: "156%",
              objectFit: "cover",
              objectPosition: "50% 49%",
              mixBlendMode: "multiply",
              filter: "contrast(1.07) brightness(1.03)",
            }}
          />
        </div>

        {/* Linhas de chamada laranja #EA580C (nariz, cockpit, motor) */}
        <svg
          viewBox="0 0 874 670"
          fill="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        >
          {/* Motor F135 */}
          <polyline
            points="540,285 600,130 850,130"
            stroke={PALETTE.orange}
            strokeWidth="3"
            strokeDasharray="240"
            strokeDashoffset={call1}
          />
          <circle cx="540" cy="285" r="7" fill={PALETTE.orange} opacity={frame > 26 ? 1 : 0} />

          {/* Cockpit / EODAS */}
          <polyline
            points="220,382 145,195 16,195"
            stroke={PALETTE.orange}
            strokeWidth="3"
            strokeDasharray="240"
            strokeDashoffset={call2}
          />
          <circle cx="220" cy="382" r="7" fill={PALETTE.orange} opacity={frame > 52 ? 1 : 0} />

          {/* Nariz / Radar AESA */}
          <polyline
            points="108,452 150,558 430,558"
            stroke={PALETTE.orange}
            strokeWidth="3"
            strokeDasharray="240"
            strokeDashoffset={call3}
          />
          <circle cx="108" cy="452" r="7" fill={PALETTE.orange} opacity={frame > 78 ? 1 : 0} />
        </svg>

        {/* Labels de chamada */}
        <div
          style={{
            position: "absolute",
            top: 66,
            right: 8,
            padding: "8px 14px",
            backgroundColor: PALETTE.cardSolid,
            border: `1.5px solid ${PALETTE.orange}`,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 22,
            fontWeight: 700,
            color: PALETTE.text,
            opacity: interpolate(frame, [34, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Motor F135-PW-100
        </div>

        <div
          style={{
            position: "absolute",
            top: 126,
            left: 6,
            padding: "8px 14px",
            backgroundColor: PALETTE.cardSolid,
            border: `1.5px solid ${PALETTE.orange}`,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 21,
            fontWeight: 700,
            color: PALETTE.text,
            opacity: interpolate(frame, [60, 74], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          EODAS 360° (capacete)
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 58,
            left: 148,
            padding: "8px 14px",
            backgroundColor: PALETTE.cardSolid,
            border: `1.5px solid ${PALETTE.orange}`,
            borderRadius: 6,
            fontFamily: FONT_DISPLAY,
            fontSize: 22,
            fontWeight: 700,
            color: PALETTE.text,
            opacity: interpolate(frame, [84, 98], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Radar AESA AN/APG-81
        </div>
      </div>

      {/* 3 cards de performance */}
      <div
        style={{
          marginTop: 10,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 12,
          opacity: interpolate(cardsIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(cardsIn, [0, 1], [14, 0])}px)`,
        }}
      >
        {METRICS.map((m) => (
          <div
            key={m.label}
            style={{
              padding: "14px 12px",
              backgroundColor: PALETTE.card,
              border: `1.5px solid ${PALETTE.border}`,
              borderTop: `4px solid ${PALETTE.orange}`,
              borderRadius: 8,
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(15,23,42,0.07)",
            }}
          >
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 700, color: PALETTE.textSub }}>
              {m.label}
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: PALETTE.text,
                lineHeight: 1.1,
                marginTop: 4,
              }}
            >
              {m.value}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 600, color: PALETTE.orange, marginTop: 2 }}>
              {m.sub}
            </div>
          </div>
        ))}
      </div>
    </SceneShell>
  );
};
