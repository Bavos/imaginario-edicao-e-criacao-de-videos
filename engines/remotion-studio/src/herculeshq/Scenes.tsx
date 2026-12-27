import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CTA_FRAMES, TRABALHOS_FRAMES } from "./data";
import { C, comicShake } from "./tokens";

/** Dimensões base da página A4 (594.96 x 841.92) encaixada na largura de 1080px. */
const PAGE_W = 1080;
const PAGE_H = 1528;

/**
 * Moldura cinematográfica de Motion Comic: renderiza a página ilustrada da HQ
 * com câmera determinística (scale + translateX/Y focando o ponto (px, py) em [0..1]).
 */
const MotionComicFrame: React.FC<{
  src: string;
  scale: number;
  px: number;
  py: number;
  shakeX?: number;
  shakeY?: number;
  shakeRot?: number;
  fadeInFrames?: number;
}> = ({
  src,
  scale,
  px,
  py,
  shakeX = 0,
  shakeY = 0,
  shakeRot = 0,
  fadeInFrames = 6,
}) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Traz o ponto (px, py) da página para o centro da tela 1080x1920
  const txPct = (0.5 - px) * 100;
  const tyPct = (0.5 - py) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#14110E",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        opacity: fade,
      }}
    >
      {/* Camada de fundo borrada suave para preencher qualquer margem em zoom-out (ex: capa) */}
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "blur(26px) brightness(0.45)",
          transform: "scale(1.12)",
        }}
      />

      {/* Página principal da HQ com movimento de câmera */}
      <div
        style={{
          width: PAGE_W,
          height: PAGE_H,
          position: "relative",
          transformOrigin: "50% 50%",
          transform: `translate3d(${shakeX}px, ${shakeY}px, 0) rotate(${shakeRot}deg) scale(${scale}) translate(${txPct}%, ${tyPct}%)`,
          boxShadow: "0 24px 70px rgba(0, 0, 0, 0.75)",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>

      {/* Vinheta cinematográfica sutil nas bordas */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(0,0,0,0.42) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Passeio de câmera 2x2 pelos 4 quadrinhos de uma página da HQ:
 * Superior-Esquerdo -> Superior-Direito -> Inferior-Esquerdo -> Inferior-Direito.
 * Cada transição dispara exatamente no frame da fala do respectivo trabalho.
 */
const FourPanelTourCena: React.FC<{
  src: string;
  sceneStartGlobal: number;
  panelGlobalFrames: [number, number, number, number];
  seedOffset: number;
}> = ({ src, sceneStartGlobal, panelGlobalFrames, seedOffset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Coordenadas exatas dos 4 quadrinhos nas páginas 2, 3 e 4 (layout 2x2 A4)
  const panels: Array<{ px: number; py: number }> = [
    { px: 0.31, py: 0.34 }, // Superior-Esquerdo (1, 5, 9)
    { px: 0.69, py: 0.34 }, // Superior-Direito  (2, 6, 10)
    { px: 0.31, py: 0.72 }, // Inferior-Esquerdo (3, 7, 11)
    { px: 0.69, py: 0.72 }, // Inferior-Direito  (4, 8, 12)
  ];

  // Frames locais de transição para os quadrinhos 2, 3 e 4
  const localStarts = panelGlobalFrames.map((gf) => Math.max(0, gf - sceneStartGlobal));
  const camSpringCfg = { damping: 14, stiffness: 150, mass: 0.9 };

  // Progresso acumulado de câmera entre Q1 -> Q2 -> Q3 -> Q4 via springs determinísticos
  let px = panels[0].px;
  let py = panels[0].py;
  for (let i = 1; i < 4; i++) {
    const s = spring({
      frame: Math.max(0, frame - localStarts[i]),
      fps,
      config: camSpringCfg,
    });
    const clamped = interpolate(s, [0, 1], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    px += (panels[i].px - panels[i - 1].px) * clamped;
    py += (panels[i].py - panels[i - 1].py) * clamped;
  }

  // Ken Burns suave (zoom-in de 1.85 para 1.97 dentro de cada quadrinho)
  let activeIdx = 0;
  for (let i = 1; i < 4; i++) {
    if (frame >= localStarts[i]) activeIdx = i;
  }
  const panelElapsed = Math.max(0, frame - localStarts[activeIdx]);
  const panelZoom = interpolate(panelElapsed, [0, 75], [1.85, 1.97], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pequeno "breathing" de zoom-out rápido durante a transição entre quadrinhos
  let transDip = 0;
  for (let i = 1; i < 4; i++) {
    const dt = frame - localStarts[i];
    if (dt >= 0 && dt <= 16) {
      transDip -= Math.sin((dt / 16) * Math.PI) * 0.12;
    }
  }

  // Micro-shake sutil determinístico na chegada de cada trabalho
  let sx = 0;
  let sy = 0;
  let sr = 0;
  localStarts.forEach((st, idx) => {
    const sh = comicShake(frame, st + 4, 8, 9, seedOffset + idx * 17);
    sx += sh.x;
    sy += sh.y;
    sr += sh.rot * 0.45;
  });

  return (
    <MotionComicFrame
      src={src}
      scale={panelZoom + transDip}
      px={px}
      py={py}
      shakeX={sx}
      shakeY={sy}
      shakeRot={sr}
    />
  );
};

/**
 * CENA 1 (00:00–00:04 | 01-capa.png) — Zoom-in dramático na capa do herói.
 */
export const GanchoEpicoCena: React.FC = () => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 120], [1.02, 1.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const py = interpolate(frame, [0, 120], [0.49, 0.46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shake = comicShake(frame, 6, 12, 11, 13);

  return (
    <MotionComicFrame
      src="assets/hercules-hq/01-capa.png"
      scale={scale}
      px={0.5}
      py={py}
      shakeX={shake.x}
      shakeY={shake.y}
      shakeRot={shake.rot * 0.5}
      fadeInFrames={8}
    />
  );
};

/**
 * CENA 2 (00:04–00:13.5 | 02-parte1-monstros.png) — 1. Leão -> 2. Hidra -> 3. Cerva -> 4. Javali.
 */
export const Bloco1MonstrosCena: React.FC<{ startFrame: number }> = ({ startFrame }) => (
  <FourPanelTourCena
    src="assets/hercules-hq/02-parte1-monstros.png"
    sceneStartGlobal={startFrame}
    panelGlobalFrames={[
      TRABALHOS_FRAMES[0],
      TRABALHOS_FRAMES[1],
      TRABALHOS_FRAMES[2],
      TRABALHOS_FRAMES[3],
    ]}
    seedOffset={31}
  />
);

/**
 * CENA 3 (00:13.5–00:24 | 03-parte2-forca.png) — 5. Estábulos -> 6. Aves -> 7. Touro -> 8. Éguas.
 */
export const Bloco2ForcaCena: React.FC<{ startFrame: number }> = ({ startFrame }) => (
  <FourPanelTourCena
    src="assets/hercules-hq/03-parte2-forca.png"
    sceneStartGlobal={startFrame}
    panelGlobalFrames={[
      TRABALHOS_FRAMES[4],
      TRABALHOS_FRAMES[5],
      TRABALHOS_FRAMES[6],
      TRABALHOS_FRAMES[7],
    ]}
    seedOffset={71}
  />
);

/**
 * CENA 4 (00:24–00:35.7 | 04-parte3-alem.png) — 9. Hipólita -> 10. Gerião -> 11. Pomos -> 12. Cérbero.
 */
export const Bloco3LimitesCena: React.FC<{ startFrame: number }> = ({ startFrame }) => (
  <FourPanelTourCena
    src="assets/hercules-hq/04-parte3-alem.png"
    sceneStartGlobal={startFrame}
    panelGlobalFrames={[
      TRABALHOS_FRAMES[8],
      TRABALHOS_FRAMES[9],
      TRABALHOS_FRAMES[10],
      TRABALHOS_FRAMES[11],
    ]}
    seedOffset={113}
  />
);

/**
 * CENA 5 (00:35.7–00:45 | 05-conclusao-cta.png) — Abre no topo (Hércules imortalizado)
 * e faz pan vertical suave descendo para fechar no banner inferior da Iamazing School — IA na prática.
 */
export const GloriaCtaCena: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Início do pan vertical quando começa a fala de CTA ("Quer aprender a dominar o Remotion...")
  const panStart = Math.max(20, CTA_FRAMES.remotion - startFrame);
  const panEnd = Math.max(panStart + 45, CTA_FRAMES.iamazing - startFrame + 10);

  const panLinear = interpolate(frame, [panStart, panEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Smoothstep cúbico para pan cinematográfico super suave
  const panEased = panLinear * panLinear * (3 - 2 * panLinear);

  const py = 0.34 + (0.76 - 0.34) * panEased;
  const baseScale = 1.44 + (1.28 - 1.44) * panEased;
  // Leve zoom-in final de assentamento no banner Iamazing School
  const endSettle = interpolate(frame, [panEnd, 278], [0, 0.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shakeHero = comicShake(frame, 4, 10, 10, 151);
  const shakeCta = comicShake(frame, Math.max(0, CTA_FRAMES.iamazing - startFrame), 10, 10, 173);

  // Pulso sutil de luz dourada no banner final
  const ctaGlow = spring({
    frame: Math.max(0, frame - (CTA_FRAMES.iamazing - startFrame)),
    fps,
    config: { damping: 14, stiffness: 120, mass: 1 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <MotionComicFrame
        src="assets/hercules-hq/05-conclusao-cta.png"
        scale={baseScale + endSettle}
        px={0.5}
        py={py}
        shakeX={shakeHero.x + shakeCta.x}
        shakeY={shakeHero.y + shakeCta.y}
        shakeRot={(shakeHero.rot + shakeCta.rot) * 0.4}
        fadeInFrames={8}
      />
      {/* Brilho sutil nas bordas ao assentar no CTA */}
      {frame >= CTA_FRAMES.iamazing - startFrame && (
        <AbsoluteFill
          style={{
            boxShadow: `inset 0 0 ${Math.round(36 * ctaGlow)}px rgba(250, 204, 21, 0.35)`,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
