import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CTA_FRAMES, TRABALHOS_FRAMES } from "./data";
import {
  C,
  FONT_BODY,
  FONT_COMIC,
  SPRING_BOUNCE,
  SPRING_PANEL,
  SPRING_POP,
  comicShake,
} from "./tokens";
import {
  ComicBackdrop,
  HerculesHeroSVG,
  OnomatopoeiaBurst,
  PageTurn,
  SafeStage,
  SpeechBubble,
  TrabalhoBadgeSVG,
} from "./ui";

interface TrabalhoSpec {
  num: number;
  titulo: string;
  detalhe: string;
  sfxWord: string;
  accent: string;
  globalFrame: number;
  tilt: number;
}

/** Página de quadrinhos com 4 painéis inclinados entrando em sequência sincronizada com a voz. */
const BlocoQuatroTrabalhos: React.FC<{
  tituloBloco: string;
  backdrop: "paper" | "blue" | "inferno";
  sceneStartGlobal: number;
  direction: "left" | "right";
  items: TrabalhoSpec[];
}> = ({ tituloBloco, backdrop, sceneStartGlobal, direction, items }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-shake acumulado quando cada um dos 4 painéis entra
  let sx = 0;
  let sy = 0;
  items.forEach((it, idx) => {
    const localStart = Math.max(0, it.globalFrame - sceneStartGlobal);
    const sh = comicShake(frame, localStart, 11, 9, 21 + idx * 13);
    sx += sh.x;
    sy += sh.y;
  });

  // Qual trabalho está ativo no momento (para destacar o painel e disparar a onomatopeia)
  let activeIdx = -1;
  items.forEach((it, idx) => {
    const localStart = Math.max(0, it.globalFrame - sceneStartGlobal);
    if (frame >= localStart) activeIdx = idx;
  });

  const isDark = backdrop === "inferno";

  return (
    <AbsoluteFill>
      <ComicBackdrop variant={backdrop} showSpeedLines />
      <PageTurn direction={direction}>
        <SafeStage
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 8,
            paddingBottom: 195,
            gap: 16,
            transform: `translate(${sx}px, ${sy}px)`,
          }}
        >
          {/* Cabeçalho da página de HQ */}
          <div
            style={{
              backgroundColor: isDark ? C.red : C.ink,
              color: isDark ? C.white : C.yellow,
              border: `5px solid ${C.ink}`,
              boxShadow: `7px 7px 0px ${isDark ? C.yellow : C.red}`,
              padding: "8px 24px",
              fontFamily: FONT_COMIC,
              fontWeight: 900,
              fontStyle: "italic",
              fontSize: 30,
              letterSpacing: 1,
              textTransform: "uppercase",
              transform: "rotate(-1.5deg)",
            }}
          >
            {tituloBloco}
          </div>

          {/* 4 Painéis de Gibi empilhados com bordas grossas e inclinação alternada */}
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              position: "relative",
            }}
          >
            {items.map((item, idx) => {
              const localStart = Math.max(0, item.globalFrame - sceneStartGlobal);
              const visible = frame >= localStart;
              const isCurrent = idx === activeIdx;
              const s = spring({
                frame: Math.max(0, frame - localStart),
                fps,
                config: SPRING_PANEL,
              });
              const tx = interpolate(s, [0, 1], [idx % 2 === 0 ? -850 : 850, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <div
                  key={item.num}
                  style={{
                    position: "relative",
                    width: "100%",
                    backgroundColor: isCurrent
                      ? C.yellow
                      : isDark
                        ? "#1E1B2E"
                        : C.white,
                    color: isCurrent ? C.ink : isDark ? C.white : C.ink,
                    border: `6px solid ${C.ink}`,
                    boxShadow: `10px 10px 0px ${isCurrent ? C.red : C.ink}`,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    opacity: visible ? 1 : 0,
                    transform: `translateX(${tx}px) rotate(${item.tilt}deg) scale(${isCurrent ? 1.02 : 0.98})`,
                  }}
                >
                  <TrabalhoBadgeSVG num={item.num} accent={item.accent} />

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: FONT_COMIC,
                        fontWeight: 900,
                        fontStyle: "italic",
                        fontSize: 38,
                        lineHeight: 1.02,
                        letterSpacing: -0.8,
                        textTransform: "uppercase",
                      }}
                    >
                      {item.num} • {item.titulo}
                    </div>
                    <div
                      style={{
                        marginTop: 5,
                        fontFamily: FONT_BODY,
                        fontWeight: 800,
                        fontSize: 23,
                        color: isCurrent ? C.ink : isDark ? C.yellow : C.blue,
                        textTransform: "uppercase",
                      }}
                    >
                      {item.detalhe}
                    </div>
                  </div>

                  {/* Onomatopeia explodindo no canto direito do painel ativo */}
                  {isCurrent && (
                    <div style={{ position: "absolute", right: -16, top: -34, zIndex: 5 }}>
                      <OnomatopoeiaBurst
                        text={item.sfxWord}
                        bg={idx % 2 === 0 ? C.red : C.blue}
                        textColor={C.yellow}
                        delay={localStart}
                        rotate={idx % 2 === 0 ? 10 : -9}
                        size={170}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </SafeStage>
      </PageTurn>
    </AbsoluteFill>
  );
};

/**
 * CENA 1 (00:00–00:04 | 0–120 local) — O GANCHO ÉPICO
 * "Doze provas impossíveis. Um semideus em busca de perdão."
 */
export const GanchoEpicoCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_BOUNCE });
  const titleSpring = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_POP });
  const shake = comicShake(frame, 6, 18, 12, 7);

  return (
    <AbsoluteFill>
      <ComicBackdrop variant="yellow" showSpeedLines />
      <SafeStage
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 195,
          gap: 20,
          transform: `translate(${shake.x}px, ${shake.y}px) rotate(${shake.rot}deg)`,
        }}
      >
        {/* Balão gigante de título HQ */}
        <div
          style={{
            width: "100%",
            transform: `rotate(-2deg) scale(${interpolate(titleSpring, [0, 1], [0.4, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          <SpeechBubble bg={C.white}>
            <div
              style={{
                fontFamily: FONT_COMIC,
                fontWeight: 900,
                fontStyle: "italic",
                fontSize: 64,
                lineHeight: 0.96,
                color: C.red,
                WebkitTextStroke: `3px ${C.ink}`,
                paintOrder: "stroke fill",
                textShadow: `5px 5px 0px ${C.ink}`,
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              OS 12 TRABALHOS
              <br />
              <span style={{ color: C.blue }}>DE HÉRCULES!</span>
            </div>
          </SpeechBubble>
        </div>

        {/* Hércules em pose heróica + POW! explodindo */}
        <div
          style={{
            position: "relative",
            marginTop: 10,
            transform: `scale(${interpolate(heroSpring, [0, 1], [0.5, 1.05], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          <HerculesHeroSVG />
          <div style={{ position: "absolute", right: -58, top: -22 }}>
            <OnomatopoeiaBurst
              text="POW!"
              bg={C.red}
              textColor={C.yellow}
              delay={8}
              rotate={12}
              size={220}
            />
          </div>
          <div style={{ position: "absolute", left: -56, bottom: 10 }}>
            <OnomatopoeiaBurst
              text="ROAR!"
              bg={C.blue}
              textColor={C.white}
              delay={52}
              rotate={-12}
              size={190}
            />
          </div>
        </div>
      </SafeStage>
    </AbsoluteFill>
  );
};

/** CENA 2 — Bloco 1: Os 4 Monstros Terrestres (1 a 4) */
export const Bloco1MonstrosCena: React.FC<{ startFrame: number }> = ({ startFrame }) => (
  <BlocoQuatroTrabalhos
    tituloBloco="PARTE 1 • MONSTROS TERRESTRES"
    backdrop="paper"
    sceneStartGlobal={startFrame}
    direction="left"
    items={[
      {
        num: 1,
        titulo: "LEÃO DE NEMEIA",
        detalhe: "Estrangulado com as próprias mãos",
        sfxWord: "SMASH!",
        accent: C.red,
        globalFrame: TRABALHOS_FRAMES[0],
        tilt: -1.4,
      },
      {
        num: 2,
        titulo: "HIDRA DE LERNA",
        detalhe: "Serpente de cabeças regenerativas",
        sfxWord: "CHOP!",
        accent: C.blue,
        globalFrame: TRABALHOS_FRAMES[1],
        tilt: 1.3,
      },
      {
        num: 3,
        titulo: "CERVA DE OURO",
        detalhe: "Veloz como o vento — capturada viva",
        sfxWord: "WHOOSH!",
        accent: C.yellow,
        globalFrame: TRABALHOS_FRAMES[2],
        tilt: -1.1,
      },
      {
        num: 4,
        titulo: "JAVALI GIGANTE",
        detalhe: "Fera de Erimanto domada na neve",
        sfxWord: "BAM!",
        accent: C.red,
        globalFrame: TRABALHOS_FRAMES[3],
        tilt: 1.4,
      },
    ]}
  />
);

/** CENA 3 — Bloco 2: Provas de Força e Astúcia (5 a 8) */
export const Bloco2ForcaCena: React.FC<{ startFrame: number }> = ({ startFrame }) => (
  <BlocoQuatroTrabalhos
    tituloBloco="PARTE 2 • FORÇA E ASTÚCIA"
    backdrop="blue"
    sceneStartGlobal={startFrame}
    direction="right"
    items={[
      {
        num: 5,
        titulo: "ESTÁBULOS DE ÁUGIAS",
        detalhe: "Limpos desviando dois rios inteiros",
        sfxWord: "SPLASH!",
        accent: C.blue,
        globalFrame: TRABALHOS_FRAMES[4],
        tilt: -1.3,
      },
      {
        num: 6,
        titulo: "AVES DO ESTÍNFALO",
        detalhe: "Abatidas com flechas e bronze",
        sfxWord: "CLANG!",
        accent: C.yellow,
        globalFrame: TRABALHOS_FRAMES[5],
        tilt: 1.2,
      },
      {
        num: 7,
        titulo: "TOURO DE CRETA",
        detalhe: "Touro enfurecido amarrado no braço",
        sfxWord: "ROAR!",
        accent: C.red,
        globalFrame: TRABALHOS_FRAMES[6],
        tilt: -1.2,
      },
      {
        num: 8,
        titulo: "ÉGUAS DE DIOMEDES",
        detalhe: "Feras devoradoras enfim domadas",
        sfxWord: "STOMP!",
        accent: C.orange,
        globalFrame: TRABALHOS_FRAMES[7],
        tilt: 1.3,
      },
    ]}
  />
);

/** CENA 4 — Bloco 3: Além dos Limites do Mundo (9 a 12) */
export const Bloco3LimitesCena: React.FC<{ startFrame: number }> = ({ startFrame }) => (
  <BlocoQuatroTrabalhos
    tituloBloco="PARTE 3 • ALÉM DO MUNDO"
    backdrop="inferno"
    sceneStartGlobal={startFrame}
    direction="left"
    items={[
      {
        num: 9,
        titulo: "CINTURÃO DE HIPÓLITA",
        detalhe: "Batalha contra a Rainha das Amazonas",
        sfxWord: "SLASH!",
        accent: C.red,
        globalFrame: TRABALHOS_FRAMES[8],
        tilt: -1.4,
      },
      {
        num: 10,
        titulo: "BOIS DE GERIÃO",
        detalhe: "Vitória sobre o gigante de 3 corpos",
        sfxWord: "CRUSH!",
        accent: C.orange,
        globalFrame: TRABALHOS_FRAMES[9],
        tilt: 1.3,
      },
      {
        num: 11,
        titulo: "POMOS DE OURO",
        detalhe: "Segurou o céu inteiro no lugar de Atlas",
        sfxWord: "ZAP!",
        accent: C.yellow,
        globalFrame: TRABALHOS_FRAMES[10],
        tilt: -1.2,
      },
      {
        num: 12,
        titulo: "CÉRBERO DO SUBMUNDO",
        detalhe: "Cão de 3 cabeças arrastado do Hades",
        sfxWord: "BOOM!",
        accent: C.red,
        globalFrame: TRABALHOS_FRAMES[11],
        tilt: 1.4,
      },
    ]}
  />
);

/**
 * CENA 5 (00:35.7–00:45.0 | 1072–1350 global -> 0–278 local) — GLÓRIA & CTA IAMAZING SCHOOL
 * "Doze penitências. Um herói imortalizado. Quer aprender a dominar o Remotion e criar animações épicas?
 *  Iamazing School. IA na prática. Link na bio!"
 */
export const GloriaCtaCena: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaCutLocal = Math.max(0, CTA_FRAMES.iamazing - startFrame - 18); // Corte para tela final HQ
  const isCtaScreen = frame >= ctaCutLocal;

  const glorySpring = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_BOUNCE });
  const brandSpring = spring({
    frame: Math.max(0, frame - ctaCutLocal),
    fps,
    config: SPRING_POP,
  });
  const bubbleSpring = spring({
    frame: Math.max(0, frame - (CTA_FRAMES.pratica - startFrame)),
    fps,
    config: SPRING_POP,
  });
  const linkSpring = spring({
    frame: Math.max(0, frame - (CTA_FRAMES.link - startFrame)),
    fps,
    config: SPRING_BOUNCE,
  });

  const shake1 = comicShake(frame, 4, 14, 10, 89);
  const shake2 = comicShake(frame, ctaCutLocal, 18, 12, 97);
  const sx = shake1.x + shake2.x;
  const sy = shake1.y + shake2.y;

  const linkPulse =
    frame >= CTA_FRAMES.link - startFrame + 8
      ? 1 + 0.04 * Math.sin(((frame - (CTA_FRAMES.link - startFrame)) / 9) * Math.PI * 2)
      : 1;

  return (
    <AbsoluteFill>
      <ComicBackdrop variant={isCtaScreen ? "yellow" : "blue"} showSpeedLines />
      <SafeStage
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 195,
          gap: 24,
          transform: `translate(${sx}px, ${sy}px)`,
        }}
      >
        {!isCtaScreen ? (
          <>
            <div
              style={{
                backgroundColor: C.yellow,
                color: C.ink,
                border: `6px solid ${C.ink}`,
                boxShadow: `10px 10px 0px ${C.red}`,
                padding: "16px 28px",
                textAlign: "center",
                transform: "rotate(-2deg)",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_COMIC,
                  fontWeight: 900,
                  fontStyle: "italic",
                  fontSize: 54,
                  lineHeight: 1,
                  textTransform: "uppercase",
                }}
              >
                HERÓI IMORTALIZADO!
              </div>
            </div>

            <div
              style={{
                transform: `scale(${interpolate(glorySpring, [0, 1], [0.5, 1.08], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })})`,
              }}
            >
              <HerculesHeroSVG glory />
            </div>

            {frame >= CTA_FRAMES.remotion - startFrame && (
              <SpeechBubble bg={C.white}>
                <div
                  style={{
                    fontFamily: FONT_COMIC,
                    fontWeight: 900,
                    fontSize: 38,
                    color: C.ink,
                    textAlign: "center",
                    textTransform: "uppercase",
                  }}
                >
                  CRIE ANIMAÇÕES ÉPICAS COM{" "}
                  <span style={{ color: C.blue }}>REMOTION</span>!
                </div>
              </SpeechBubble>
            )}
          </>
        ) : (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              position: "relative",
            }}
          >
            {/* Estrela Pop Art COMECE HOJE! */}
            <div style={{ alignSelf: "flex-end", marginBottom: -30, zIndex: 4 }}>
              <OnomatopoeiaBurst
                text="COMECE HOJE!"
                bg={C.red}
                textColor={C.yellow}
                delay={ctaCutLocal + 6}
                rotate={10}
                size={215}
              />
            </div>

            {/* Logo gigante IAMAZING SCHOOL */}
            <div
              style={{
                width: "100%",
                backgroundColor: C.ink,
                border: `8px solid ${C.white}`,
                boxShadow: `16px 16px 0px ${C.red}`,
                padding: "30px 20px",
                textAlign: "center",
                transform: `rotate(-2deg) scale(${interpolate(brandSpring, [0, 1], [0.45, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_COMIC,
                  fontWeight: 900,
                  fontStyle: "italic",
                  fontSize: 98,
                  lineHeight: 0.92,
                  color: C.yellow,
                  letterSpacing: -3,
                  textTransform: "uppercase",
                }}
              >
                IAMAZING
              </div>
              <div
                style={{
                  fontFamily: FONT_COMIC,
                  fontWeight: 900,
                  fontStyle: "italic",
                  fontSize: 96,
                  lineHeight: 0.95,
                  color: C.white,
                  letterSpacing: -2,
                  textTransform: "uppercase",
                }}
              >
                SCHOOL
              </div>
            </div>

            {/* Balão de diálogo IA NA PRÁTICA! */}
            <div
              style={{
                transform: `rotate(2deg) scale(${interpolate(bubbleSpring, [0, 1], [0.4, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })})`,
                opacity: frame >= CTA_FRAMES.pratica - startFrame - 6 ? 1 : 0,
              }}
            >
              <SpeechBubble bg={C.white}>
                <div
                  style={{
                    fontFamily: FONT_COMIC,
                    fontWeight: 900,
                    fontStyle: "italic",
                    fontSize: 54,
                    color: C.blue,
                    textTransform: "uppercase",
                  }}
                >
                  IA NA PRÁTICA!
                </div>
              </SpeechBubble>
            </div>

            {/* Tag LINK NA BIO → */}
            <div
              style={{
                marginTop: 10,
                backgroundColor: C.red,
                color: C.white,
                border: `6px solid ${C.ink}`,
                boxShadow: `12px 12px 0px ${C.ink}`,
                padding: "20px 44px",
                fontFamily: FONT_COMIC,
                fontWeight: 900,
                fontStyle: "italic",
                fontSize: 58,
                letterSpacing: 1,
                textTransform: "uppercase",
                opacity: frame >= CTA_FRAMES.link - startFrame - 6 ? 1 : 0,
                transform: `scale(${
                  interpolate(linkSpring, [0, 1], [0.5, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }) * linkPulse
                })`,
              }}
            >
              LINK NA BIO →
            </div>
          </div>
        )}
      </SafeStage>
    </AbsoluteFill>
  );
};
