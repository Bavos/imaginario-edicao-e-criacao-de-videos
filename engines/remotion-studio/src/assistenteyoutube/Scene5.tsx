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
import { ShieldCheckSvg, UploadStudioMockupSvg } from "./SvgAssets";

/**
 * Scene5 (900–1140f | 8s) — Segurança & Controle
 * Whip pan para verde-menta #10B981 + creme #FFFDF7
 * Mockup de upload 0->100%, digitação de Título/Descrição, cursor selecionando NÃO LISTADO + escudo
 */
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const mockSpr = spring({ frame: Math.max(0, frame - 10), fps, config: SPRING_POP });

  const nlLocal = BEATS.s5NaoListadoLocal;
  const approveLocal = Math.max(nlLocal + 10, BEATS.s5AprovarLocal);
  const badgeSpr = spring({ frame: Math.max(0, frame - approveLocal), fps, config: SPRING_SLAM });

  // Barra de progresso 0% -> 100%
  const uploadPct = interpolate(frame, [10, 82], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Digitação rápida de Título e Descrição
  const fullTitle = "Como Automatizar Vídeos no YouTube";
  const tLen = Math.round(
    interpolate(frame, [32, 86], [0, fullTitle.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const fullDesc = "Passo a passo completo + dicas de horários...";
  const dLen = Math.round(
    interpolate(frame, [60, 114], [0, fullDesc.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Cursor deslizando suavemente até "Não listado"
  const move = interpolate(frame, [96, nlLocal], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ease = 1 - Math.pow(1 - move, 3);
  const cursorX = interpolate(ease, [0, 1], [670, 426]);
  const cursorY = interpolate(ease, [0, 1], [230, 526]) - Math.sin(move * Math.PI) * 32;
  const clickRipple = interpolate(frame, [nlLocal, nlLocal + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const selectedOption = frame >= nlLocal ? "nao_listado" : "publico";
  const shieldCheck = interpolate(frame, [nlLocal + 4, nlLocal + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      background={`linear-gradient(170deg, ${PALETTE.mint} 0%, #D1FAE5 58%, ${PALETTE.cream} 100%)`}
      dotColor="rgba(15,23,42,0.11)"
      blobColors={[
        "rgba(255,255,255,0.45)",
        "rgba(16,185,129,0.22)",
        "rgba(250,204,21,0.20)",
      ]}
      accentColor={PALETTE.ink}
      globalFrameOffset={SCENES.scene5.from}
      entrance="whipLeft"
      flashAtFrames={[0]}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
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
              backgroundColor: PALETTE.ink,
              color: PALETTE.mint,
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 800,
              padding: "9px 24px",
              borderRadius: 999,
              marginBottom: 10,
            }}
          >
            SEGURANÇA &amp; CONTROLE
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
            VOCÊ SEMPRE
            <br />
            NO COMANDO
          </div>
        </div>

        {/* Mockup de Upload */}
        <div
          style={{
            transform: `translateY(${(1 - mockSpr) * 54}px) scale(${0.92 + 0.08 * mockSpr})`,
          }}
        >
          <UploadStudioMockupSvg
            uploadPct={uploadPct}
            titleText={fullTitle.slice(0, tLen)}
            descText={fullDesc.slice(0, dLen)}
            selectedOption={selectedOption}
            cursorX={cursorX}
            cursorY={cursorY}
            clickRipple={clickRipple}
          />
        </div>

        {/* Selo Escudo Verde + REVISÃO HUMANA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            marginTop: 10,
            backgroundColor: PALETTE.white,
            border: `7px solid ${PALETTE.ink}`,
            boxShadow: `10px 10px 0 ${PALETTE.ink}`,
            borderRadius: 28,
            padding: "16px 32px",
            transform: `scale(${frame >= nlLocal ? badgeSpr : 0.88})`,
            opacity: interpolate(frame - nlLocal, [0, 6], [0.15, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <ShieldCheckSvg size={94} checkProg={shieldCheck} />
          <div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 40,
                fontWeight: 900,
                color: PALETTE.ink,
                lineHeight: 1.05,
              }}
            >
              REVISÃO HUMANA
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 32,
                fontWeight: 800,
                color: PALETTE.mint,
              }}
            >
              Salvo como Não listado
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
