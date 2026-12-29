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
import { ShieldCheckSvg, UploadStudioMockupSvg } from "./SvgAssets";

/**
 * Scene5 (900–1140f | 8s) — Segurança & Controle
 * Avatar 05-avatar-aprovando (joinha) no momento da aprovação
 */
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: SPRING_SLAM });
  const mockSpr = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_POP });
  const nlLocal = BEATS.s5NaoListadoLocal;
  const approveLocal = Math.max(nlLocal + 8, BEATS.s5AprovarLocal);
  const badgeSpr = spring({ frame: Math.max(0, frame - approveLocal), fps, config: SPRING_SLAM });

  const uploadPct = interpolate(frame, [8, 80], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fullTitle = "Como Automatizar Vídeos no YouTube";
  const tLen = Math.round(interpolate(frame, [28, 84], [0, fullTitle.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const fullDesc = "Passo a passo + dicas de horários...";
  const dLen = Math.round(interpolate(frame, [56, 110], [0, fullDesc.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  const move = interpolate(frame, [96, nlLocal], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - move, 3);
  const cursorX = interpolate(ease, [0, 1], [670, 426]);
  const cursorY = interpolate(ease, [0, 1], [230, 526]) - Math.sin(move * Math.PI) * 32;
  const clickRipple = interpolate(frame, [nlLocal, nlLocal + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const selectedOption = frame >= nlLocal ? "nao_listado" : "publico";
  const shieldCheck = interpolate(frame, [nlLocal + 4, nlLocal + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell
      background={`linear-gradient(170deg, ${PALETTE.mint} 0%, #D1FAE5 58%, ${PALETTE.cream} 100%)`}
      dotColor="rgba(15,23,42,0.11)"
      blobColors={["rgba(255,255,255,0.45)", "rgba(16,185,129,0.22)", "rgba(250,204,21,0.20)"]}
      accentColor={PALETTE.ink}
      globalFrameOffset={SCENES.scene5.from}
      entrance="whipLeft"
      flashAtFrames={[0]}
      avatar={
        <AvatarRig
          sprite={SPRITES.aprovando}
          globalFrameOffset={SCENES.scene5.from}
          enterFrame={0}
          height={510}
          offsetX={-12}
        />
      }
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, paddingTop: 4 }}>
        <div
          style={{
            textAlign: "center",
            transform: `scale(${interpolate(titleSpr, [0, 1], [0.88, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: PALETTE.ink,
              color: PALETTE.mint,
              fontFamily: FONT_DISPLAY,
              fontSize: 26,
              fontWeight: 800,
              padding: "7px 22px",
              borderRadius: 999,
              marginBottom: 8,
            }}
          >
            SEGURANÇA &amp; CONTROLE
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 900, lineHeight: 0.98, color: PALETTE.ink }}>
            VOCÊ NO COMANDO
          </div>
        </div>

        {/* Upload Mockup escalado para o palco superior */}
        <div
          style={{
            transform: `translateY(${(1 - mockSpr) * 40}px) scale(${0.76 + 0.08 * mockSpr})`,
            transformOrigin: "center top",
            marginBottom: -92,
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

        {/* Selo REVISÃO HUMANA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            backgroundColor: PALETTE.white,
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `8px 8px 0 ${PALETTE.ink}`,
            borderRadius: 24,
            padding: "12px 26px",
            transform: `scale(${frame >= nlLocal ? badgeSpr : 0.88})`,
            opacity: interpolate(frame - nlLocal, [0, 6], [0.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <ShieldCheckSvg size={72} checkProg={shieldCheck} />
          <div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.05 }}>
              REVISÃO HUMANA
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 800, color: PALETTE.mint }}>
              Salvo como Não listado
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
