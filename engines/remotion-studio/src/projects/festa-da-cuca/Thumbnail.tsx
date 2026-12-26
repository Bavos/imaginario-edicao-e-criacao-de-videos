import React from "react";
import { AbsoluteFill } from "remotion";
import "../../festadacuca/fonts";
import { CauldronPaper, CucaPaper, SaciPaper } from "../../festadacuca/Characters";
import { PaperStar } from "../../festadacuca/PaperDefs";
import { C, FONT_BODY, FONT_TITLE, PAPER_SHADOW } from "../../festadacuca/tokens";

/**
 * Capa / Thumbnail YouTube 16:9 (1280x720) — skill `.agent/skills/thumbnail`
 * Regra dos terços: título curto de alto contraste no terço esquerdo;
 * Cuca + Saci + Caldeirão dourado + fogos de papel nos dois terços direitos.
 */
export const FestaDaCucaThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.azulDeep,
        overflow: "hidden",
        padding: 64,
        fontFamily: FONT_TITLE,
      }}
    >
      {/* Brilho radial quente atrás dos personagens */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 72% 54%, rgba(233,196,106,0.68) 0%, rgba(42,157,143,0.45) 36%, rgba(27,50,60,0.98) 74%)",
        }}
      />

      {/* Moldura de caverna recortada */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, filter: PAPER_SHADOW }}
      >
        <path
          d="M 0 0 L 1280 0 L 1280 720 L 0 720 Z M 70 720 C 60 220 280 40 700 40 C 1100 40 1230 220 1230 720 Z"
          fill={C.azul}
          fillRule="evenodd"
        />
        <path
          d="M 0 560 Q 340 520 680 565 T 1280 545 L 1280 720 L 0 720 Z"
          fill="#2F5968"
        />
      </svg>

      {/* Estrelas de papel festivas */}
      <div style={{ position: "absolute", left: 520, top: 68 }}>
        <PaperStar size={78} color={C.mostarda} rotation={-14} />
      </div>
      <div style={{ position: "absolute", right: 72, top: 62 }}>
        <PaperStar size={92} color={C.terracota} rotation={18} />
      </div>
      <div style={{ position: "absolute", right: 340, top: 44 }}>
        <PaperStar size={60} color={C.creme} rotation={6} />
      </div>

      {/* Terço esquerdo: headline curta (3 palavras grandes) */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          width: "48%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "inline-block",
            alignSelf: "flex-start",
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: C.terracota,
            color: C.creme,
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            boxShadow: "0 8px 20px rgba(0,0,0,0.28)",
          }}
        >
          Ano Novo na Caverna
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 108,
            lineHeight: 0.94,
            fontWeight: 800,
            color: C.creme,
            textShadow: "0 10px 28px rgba(0,0,0,0.48)",
          }}
        >
          FESTA DA
          <br />
          <span style={{ color: C.mostarda }}>CUCA!</span>
        </h1>
      </div>

      {/* Dois terços direitos: Cuca, Saci e Caldeirão dourado */}
      <div style={{ position: "absolute", right: 245, bottom: 24, zIndex: 4 }}>
        <CucaPaper scale={1.15} mood="rindo" wave />
      </div>
      <div style={{ position: "absolute", right: 34, bottom: 32, zIndex: 3 }}>
        <SaciPaper scale={0.94} withSack={false} />
      </div>
      <div style={{ position: "absolute", right: 135, bottom: -16, zIndex: 5 }}>
        <CauldronPaper scale={0.78} withStars withAroma />
      </div>
    </AbsoluteFill>
  );
};
