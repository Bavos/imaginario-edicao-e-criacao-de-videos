import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, IMAGES, PALETTE } from "./constants";
import { SceneShell } from "./SceneShell";
import { CheckCircleIcon, CursorSvg } from "./SvgAssets";

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const paperIn = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 160 } });
  const controlIn = spring({ frame: frame - 74, fps, config: { damping: 14, stiffness: 145 } });

  const paperZoom = interpolate(frame, [0, 90], [1.02, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor deslizando até o botão "Aprovar"
  const cursorX = interpolate(frame, [92, 134], [280, 48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [92, 134], [120, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clicked = frame >= 136;
  const btnScale = clicked
    ? 0.94 + spring({ frame: frame - 136, fps, config: { damping: 10, stiffness: 220 } }) * 0.06
    : 1;

  return (
    <SceneShell
      background={`linear-gradient(170deg, ${PALETTE.cream} 0%, #ECFDF5 58%, #E0F2FE 100%)`}
      haloColorA={PALETTE.mint}
      haloColorB={PALETTE.yellow}
      whipIn="up"
    >
      {/* Vitrine Papercraft 2.5D -> Blockbuster */}
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 25,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: PALETTE.inkSoft,
        }}
      >
        CATÁLOGO DE ESTILOS VISUAIS
      </div>

      <div
        style={{
          marginTop: 14,
          position: "relative",
          height: 440,
          borderRadius: 28,
          overflow: "hidden",
          border: `3px solid ${PALETTE.ink}`,
          boxShadow: "0 18px 38px rgba(15, 23, 42, 0.18)",
          opacity: paperIn,
          transform: `scale(${0.92 + paperIn * 0.08})`,
        }}
      >
        <Img
          src={staticFile(IMAGES.cenaPapercraft)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${paperZoom})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(11,16,32,0.12) 0%, rgba(11,16,32,0.72) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            bottom: 22,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 14,
              backgroundColor: PALETTE.yellow,
              color: PALETTE.ink,
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            PAPERCRAFT 2.5D
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 14,
              backgroundColor: PALETTE.coral,
              color: PALETTE.white,
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            BLOCKBUSTER
          </div>
        </div>
      </div>

      {/* Card Você no Controle (HITL) */}
      <div
        style={{
          marginTop: 28,
          padding: "30px 28px",
          borderRadius: 28,
          backgroundColor: PALETTE.white,
          border: `3px solid ${PALETTE.mint}`,
          boxShadow: "0 18px 42px rgba(16, 185, 129, 0.2)",
          opacity: controlIn,
          transform: `translateY(${(1 - controlIn) * 50}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 48,
            fontWeight: 700,
            color: PALETTE.ink,
            lineHeight: 1.06,
          }}
        >
          VOCÊ NO <span style={{ color: PALETTE.mint }}>CONTROLE</span>
        </div>

        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 16 }}>
          {["Roteiro aprovado por você", "Preview validado antes do render", "Render final com o seu OK"].map(
            (label, idx) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <CheckCircleIcon size={34} color={idx === 2 && !clicked ? "#94A3B8" : PALETTE.mint} />
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 29,
                    fontWeight: 700,
                    color: PALETTE.ink,
                  }}
                >
                  {label}
                </span>
              </div>
            )
          )}
        </div>

        {/* Botão Aprovar + Cursor animado */}
        <div
          style={{
            position: "relative",
            marginTop: 26,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              padding: "16px 46px",
              borderRadius: 18,
              backgroundColor: clicked ? PALETTE.mint : PALETTE.ink,
              color: PALETTE.white,
              fontFamily: FONT_DISPLAY,
              fontSize: 32,
              fontWeight: 700,
              transform: `scale(${btnScale})`,
              boxShadow: clicked ? "0 10px 26px rgba(16, 185, 129, 0.45)" : "0 8px 20px rgba(15, 23, 42, 0.25)",
            }}
          >
            {clicked ? "APROVADO ✓" : "APROVAR E RENDERIZAR"}
          </div>

          <div
            style={{
              position: "absolute",
              right: 120,
              top: 28,
              transform: `translate(${cursorX}px, ${cursorY}px)`,
              pointerEvents: "none",
            }}
          >
            <CursorSvg size={48} />
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
