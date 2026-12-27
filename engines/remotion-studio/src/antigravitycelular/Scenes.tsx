import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  SPRING_BOUNCE,
  SPRING_SLAM,
  SPRING_SNAP,
  impactShake,
  noise2D,
} from "./tokens";
import {
  BrutalArrowDown,
  BrutalistSticker,
  HazardBar,
  PhoneSticker,
  SafeStage,
  WhipPan,
  ZineBackdrop,
} from "./ui";

/**
 * CENA 1 (00:00–00:04 | Frames 0–120 local) — GANCHO
 * "Esqueça o computador. O Google Antigravity chegou no celular!"
 */
export const GanchoCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Batida seca piscando em ESQUEÇA O PC (frames 0..42)
  const strobe = frame < 44 && Math.floor(frame / 4) % 2 === 0;
  const pcScale = spring({ frame, fps, config: SPRING_SLAM });

  // Risco rosa choque em "ESQUEÇA O PC" no frame 42
  const strikeProgress = interpolate(frame, [40, 49], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Impacto principal "ANTIGRAVITY NO CELULAR!" no frame 50
  const showMain = frame >= 50;
  const mainSpring = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: SPRING_SLAM,
  });
  const shake1 = impactShake(frame, 2, 12, 10, 11);
  const shake2 = impactShake(frame, 50, 20, 14, 29);
  const sx = shake1.x + shake2.x;
  const sy = shake1.y + shake2.y;
  const sr = shake1.rot + shake2.rot;

  // Flash branco seco de 3 frames no impacto (frame 50..53)
  const flashOpacity = interpolate(frame, [50, 51, 55], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="dark" />
      <HazardBar position="top" label="ALERTA // NOVA ERA MOBILE" accent={C.yellow} />
      <HazardBar position="bottom" label="ANTIGRAVITY // CELULAR" accent={C.yellow} />

      <SafeStage
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 185,
          gap: 34,
          transform: `translate(${sx}px, ${sy}px) rotate(${sr}deg)`,
        }}
      >
        {/* Bloco 1: ESQUEÇA O PC (com risco rosa) */}
        <div
          style={{
            position: "relative",
            transform: `scale(${interpolate(pcScale, [0, 1], [1.45, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}) rotate(-2deg)`,
            backgroundColor: strobe ? C.yellow : C.black,
            border: `6px solid ${C.white}`,
            boxShadow: `12px 12px 0px ${C.pink}`,
            padding: "22px 34px",
            opacity: frame >= 50 ? 0.58 : 1,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 82,
              lineHeight: 0.95,
              color: strobe ? C.black : C.white,
              textTransform: "uppercase",
              letterSpacing: -2,
              textAlign: "center",
            }}
          >
            ESQUEÇA O PC
          </div>

          {/* Risco grosso rosa choque cruzando o texto */}
          {strikeProgress > 0 && (
            <div
              style={{
                position: "absolute",
                left: -18,
                right: -18,
                top: "46%",
                height: 18,
                backgroundColor: C.pink,
                border: `3px solid ${C.white}`,
                transform: `rotate(-4deg) scaleX(${strikeProgress})`,
                transformOrigin: "left center",
              }}
            />
          )}
        </div>

        {/* Bloco 2: ANTIGRAVITY NO CELULAR! */}
        {showMain && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              width: "100%",
              transform: `scale(${interpolate(mainSpring, [0, 1], [0.55, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
            }}
          >
            <BrutalistSticker
              text="GOOGLE // MOBILE"
              bg={C.pink}
              color={C.white}
              borderColor={C.white}
              rotate={3}
              delay={52}
              fontSize={30}
            />

            <div
              style={{
                backgroundColor: C.yellow,
                border: `7px solid ${C.white}`,
                boxShadow: `14px 14px 0px ${C.pink}`,
                padding: "26px 24px",
                width: "100%",
                textAlign: "center",
                transform: "rotate(-1.5deg)",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 84,
                  lineHeight: 0.96,
                  color: C.black,
                  letterSpacing: -2.5,
                  textTransform: "uppercase",
                }}
              >
                ANTIGRAVITY
              </div>
              <div
                style={{
                  marginTop: 12,
                  backgroundColor: C.black,
                  color: C.white,
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 74,
                  lineHeight: 1,
                  padding: "10px 18px",
                  letterSpacing: -1.5,
                  textTransform: "uppercase",
                  display: "inline-block",
                }}
              >
                NO CELULAR!
              </div>
            </div>
          </div>
        )}
      </SafeStage>

      {flashOpacity > 0 && (
        <AbsoluteFill style={{ backgroundColor: C.white, opacity: flashOpacity }} />
      )}
    </AbsoluteFill>
  );
};

/**
 * CENA 2 (00:04–00:08.73 | Frames 120–262 global -> 0–142 local) — NOVIDADE
 * "Com o novo app para Android e iOS, você comanda agentes de IA direto do bolso."
 */
export const NovidadeCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_BOUNCE });
  const phoneFloat = noise2D(19, frame * 0.08, 0.5) * 6;

  // Badges ANDROID (local 36 = global 156) e iOS (local 56 = global 176)
  const showAndroid = frame >= 36;
  const showIos = frame >= 56;
  const showTagline = frame >= 86;

  const taglineSpring = spring({
    frame: Math.max(0, frame - 86),
    fps,
    config: SPRING_SLAM,
  });

  const shake = impactShake(frame, 86, 12, 10, 53);

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="dark" />
      <HazardBar position="top" label="NOVO APP // ANDROID + IOS" accent={C.pink} />

      <WhipPan direction="left">
        <SafeStage
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: 185,
            gap: 28,
            transform: `translate(${shake.x}px, ${shake.y}px)`,
          }}
        >
          {/* Área superior: Smartphone Sticker + Badges Android / iOS */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 410,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                transform: `translateY(${phoneFloat}px)`,
              }}
            >
              <PhoneSticker
                scale={interpolate(phoneSpring, [0, 1], [0.4, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
                rotate={-5}
              />
            </div>

            {showAndroid && (
              <div style={{ position: "absolute", left: 16, top: 44 }}>
                <BrutalistSticker
                  text="ANDROID"
                  bg={C.yellow}
                  color={C.black}
                  borderColor={C.white}
                  rotate={-11}
                  delay={36}
                  fontSize={40}
                />
              </div>
            )}

            {showIos && (
              <div style={{ position: "absolute", right: 16, bottom: 52 }}>
                <BrutalistSticker
                  text="iOS"
                  bg={C.pink}
                  color={C.white}
                  borderColor={C.white}
                  rotate={10}
                  delay={56}
                  fontSize={46}
                />
              </div>
            )}
          </div>

          {/* Bloco cinético principal */}
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              opacity: showTagline ? 1 : 0,
              transform: `scale(${interpolate(taglineSpring, [0, 1], [0.7, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
            }}
          >
            <div
              style={{
                backgroundColor: C.white,
                color: C.black,
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 74,
                lineHeight: 0.98,
                padding: "16px 26px",
                border: `6px solid ${C.black}`,
                boxShadow: `12px 12px 0px ${C.yellow}`,
                textTransform: "uppercase",
                letterSpacing: -2,
                transform: "rotate(-1.5deg)",
                textAlign: "center",
              }}
            >
              AGENTES DE IA
            </div>
            <div
              style={{
                backgroundColor: C.pink,
                color: C.white,
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 64,
                lineHeight: 1,
                padding: "14px 28px",
                border: `5px solid ${C.white}`,
                boxShadow: `10px 10px 0px ${C.black}`,
                textTransform: "uppercase",
                letterSpacing: -1.5,
                transform: "rotate(1.5deg)",
                textAlign: "center",
              }}
            >
              DIRETO DO BOLSO
            </div>
          </div>
        </SafeStage>
      </WhipPan>
    </AbsoluteFill>
  );
};

/**
 * CENA 3 (00:08.73–00:16.60 | Frames 262–498 global -> 0–236 local) — REMOTE AGENTS
 * "E agora com Remote Agents nos planos pessoais, você dispara tarefas, acompanha tudo ao vivo e aprova entregas de qualquer lugar."
 */
export const RemoteAgentsCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { num: "01", title: "1. DISPARA TAREFAS", accent: C.yellow, textColor: C.black, start: 90, rot: -1.4 },
    { num: "02", title: "2. ACOMPANHA AO VIVO", accent: C.pink, textColor: C.white, start: 132, rot: 1.2 },
    { num: "03", title: "3. APROVA DE QUALQUER LUGAR", accent: C.black, textColor: C.yellow, start: 174, rot: -0.9 },
  ];

  const shakeA = impactShake(frame, 90, 8, 8, 61);
  const shakeB = impactShake(frame, 132, 8, 8, 67);
  const shakeC = impactShake(frame, 174, 11, 10, 71);
  const sx = shakeA.x + shakeB.x + shakeC.x;
  const sy = shakeA.y + shakeB.y + shakeC.y;

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="paper" />
      <HazardBar position="top" label="ZINE // PLANOS PESSOAIS LIBERADOS" accent={C.yellow} />

      <WhipPan direction="right">
        <SafeStage
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 22,
            paddingBottom: 185,
            gap: 26,
            transform: `translate(${sx}px, ${sy}px)`,
          }}
        >
          {/* Cabeçalho Zine + Selo REMOTE AGENTS */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              width: "100%",
            }}
          >
            <BrutalistSticker
              text="REMOTE AGENTS"
              bg={C.pink}
              color={C.white}
              borderColor={C.black}
              rotate={-3}
              delay={10}
              fontSize={56}
              style={{ boxShadow: `11px 11px 0px ${C.black}` }}
            />
            <div
              style={{
                backgroundColor: C.yellow,
                color: C.black,
                fontFamily: FONT_MONO,
                fontWeight: 900,
                fontSize: 28,
                padding: "8px 20px",
                border: `4px solid ${C.black}`,
                boxShadow: `6px 6px 0px ${C.black}`,
                letterSpacing: 1,
                textTransform: "uppercase",
                transform: "rotate(1.5deg)",
              }}
            >
              AGORA NOS PLANOS PESSOAIS
            </div>
          </div>

          {/* 3 Cards Brutalistas em stagger */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              width: "100%",
              marginTop: 18,
            }}
          >
            {cards.map((card, i) => {
              const local = frame - card.start;
              const s = spring({
                frame: Math.max(0, local),
                fps,
                config: SPRING_SNAP,
              });
              const active = local >= 0;
              const tx = interpolate(s, [0, 1], [i % 2 === 0 ? -900 : 900, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <div
                  key={card.num}
                  style={{
                    width: "100%",
                    backgroundColor: card.accent,
                    color: card.textColor,
                    border: `6px solid ${C.black}`,
                    boxShadow: `12px 12px 0px ${i === 2 ? C.pink : C.black}`,
                    padding: "26px 28px",
                    opacity: active ? 1 : 0,
                    transform: `translateX(${tx}px) rotate(${card.rot}deg)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 900,
                      fontSize: i === 2 ? 48 : 54,
                      lineHeight: 1.02,
                      textTransform: "uppercase",
                      letterSpacing: -1.5,
                    }}
                  >
                    {card.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontWeight: 900,
                      fontSize: 30,
                      padding: "6px 12px",
                      backgroundColor: i === 2 ? C.pink : C.white,
                      color: i === 2 ? C.white : C.black,
                      border: `4px solid ${C.black}`,
                      flexShrink: 0,
                    }}
                  >
                    OK
                  </div>
                </div>
              );
            })}
          </div>
        </SafeStage>
      </WhipPan>
    </AbsoluteFill>
  );
};

/**
 * CENA 4 (00:16.60–00:22.27 | Frames 498–668 global -> 0–170 local) — PROVA REAL
 * "Não é teoria. Este vídeo saiu de um comando no celular, foi pro GitHub e renderizou na nuvem."
 */
export const ProvaRealCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Marcos locais:
  // 0: "NÃO É TEORIA"
  // 35 (global 533): "CELULAR"
  // 103 (global 601): "GITHUB"
  // 138 (global 636): "NUVEM" + Sticker "100% REAL"
  const nodes = [
    { label: "CELULAR", sub: "PROMPT NO APP", start: 35, bg: C.yellow, color: C.black },
    { label: "GITHUB", sub: "COMMIT & PUSH", start: 103, bg: C.white, color: C.black },
    { label: "NUVEM", sub: "ACTIONS RENDER .MP4", start: 138, bg: C.pink, color: C.white },
  ];

  const shake0 = impactShake(frame, 0, 14, 10, 83);
  const shake3 = impactShake(frame, 138, 16, 12, 89);
  const sx = shake0.x + shake3.x;
  const sy = shake0.y + shake3.y;

  // Pulso das setas no ritmo
  const pulse = 1 + 0.08 * Math.sin((frame / 15) * Math.PI * 2);

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="dark" />
      <HazardBar position="top" label="PROVA REAL // PIPELINE AO VIVO" accent={C.yellow} />

      <SafeStage
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 14,
          paddingBottom: 185,
          gap: 16,
          transform: `translate(${sx}px, ${sy}px)`,
        }}
      >
        {/* Header NÃO É TEORIA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            marginBottom: 8,
          }}
        >
          <BrutalistSticker
            text="NÃO É TEORIA"
            bg={C.pink}
            color={C.white}
            borderColor={C.white}
            rotate={-2}
            delay={2}
            fontSize={44}
          />
          {frame >= 138 && (
            <BrutalistSticker
              text="100% REAL"
              bg={C.yellow}
              color={C.black}
              borderColor={C.white}
              rotate={8}
              delay={138}
              fontSize={38}
            />
          )}
        </div>

        {/* Diagrama brutalista 3 blocos + setas gigantes */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            gap: 12,
          }}
        >
          {nodes.map((node, idx) => {
            const local = frame - node.start;
            const visible = local >= 0;
            const s = spring({
              frame: Math.max(0, local),
              fps,
              config: SPRING_SLAM,
            });
            const scale = interpolate(s, [0, 1], [0.45, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <React.Fragment key={node.label}>
                <div
                  style={{
                    width: "94%",
                    backgroundColor: node.bg,
                    color: node.color,
                    border: `6px solid ${C.white}`,
                    boxShadow: `12px 12px 0px ${idx === 2 ? C.yellow : C.pink}`,
                    padding: "20px 28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: visible ? 1 : 0.14,
                    transform: `scale(${visible ? scale : 0.94}) rotate(${idx % 2 === 0 ? -1.2 : 1.2}deg)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 900,
                      fontSize: 74,
                      lineHeight: 0.95,
                      letterSpacing: -2,
                      textTransform: "uppercase",
                    }}
                  >
                    {node.label}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontWeight: 900,
                      fontSize: 22,
                      padding: "8px 12px",
                      backgroundColor: C.black,
                      color: C.yellow,
                      border: `3px solid ${C.white}`,
                      textTransform: "uppercase",
                    }}
                  >
                    {node.sub}
                  </div>
                </div>

                {idx < 2 && (
                  <div style={{ opacity: frame >= nodes[idx].start + 8 ? 1 : 0.18 }}>
                    <BrutalArrowDown color={idx === 0 ? C.yellow : C.pink} pulse={pulse} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </SafeStage>
    </AbsoluteFill>
  );
};

/**
 * CENA 5 (00:22.27–00:30.00 | Frames 668–900 global -> 0–232 local) — CTA IAMAZING SCHOOL
 * "Quer dominar esse fluxo? Iamazing School. IA na prática. Link na bio!"
 */
export const CtaIamazingCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Marcos locais:
  // 6 (global 674): "QUER DOMINAR ESSE FLUXO?"
  // 50 (global 718): "IAMAZING SCHOOL" + impacto
  // 88 (global 756): Selo rosa "IA NA PRÁTICA"
  // 122 (global 790): Barra "LINK NA BIO"
  const qSpring = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAP });
  const brandSpring = spring({ frame: Math.max(0, frame - 50), fps, config: SPRING_SLAM });
  const ctaSpring = spring({ frame: Math.max(0, frame - 122), fps, config: SPRING_BOUNCE });

  const shakeBrand = impactShake(frame, 50, 22, 14, 101);
  const shakeCta = impactShake(frame, 122, 14, 10, 107);
  const sx = shakeBrand.x + shakeCta.x;
  const sy = shakeBrand.y + shakeCta.y;

  const flash = interpolate(frame, [50, 51, 55], [0, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulso contínuo na barra LINK NA BIO após entrar
  const ctaPulse = frame >= 132 ? 1 + 0.035 * Math.sin(((frame - 132) / 10) * Math.PI * 2) : 1;

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="dark" />
      <HazardBar position="top" label="IAMAZING SCHOOL // IA NA PRÁTICA" accent={C.yellow} />
      <HazardBar position="bottom" label="LINK NA BIO // COMECE HOJE" accent={C.pink} />

      <SafeStage
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 185,
          gap: 30,
          transform: `translate(${sx}px, ${sy}px)`,
        }}
      >
        {/* Pergunta gancho final */}
        <div
          style={{
            backgroundColor: C.white,
            color: C.black,
            fontFamily: FONT_BODY,
            fontWeight: 800,
            fontSize: 38,
            padding: "12px 26px",
            border: `5px solid ${C.black}`,
            boxShadow: `8px 8px 0px ${C.yellow}`,
            textTransform: "uppercase",
            letterSpacing: 1,
            transform: `rotate(-1.5deg) scale(${interpolate(qSpring, [0, 1], [0.6, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
            opacity: frame >= 6 ? 1 : 0,
          }}
        >
          QUER DOMINAR ESSE FLUXO?
        </div>

        {/* Título gigante IAMAZING SCHOOL */}
        {frame >= 50 && (
          <div
            style={{
              width: "100%",
              textAlign: "center",
              backgroundColor: C.black,
              border: `8px solid ${C.yellow}`,
              boxShadow: `16px 16px 0px ${C.pink}`,
              padding: "30px 20px",
              transform: `scale(${interpolate(brandSpring, [0, 1], [0.45, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) rotate(-1deg)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 104,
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
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 104,
                lineHeight: 0.96,
                color: C.white,
                letterSpacing: -2,
                textTransform: "uppercase",
              }}
            >
              SCHOOL
            </div>
          </div>
        )}

        {/* Selo rosa inclinado IA NA PRÁTICA */}
        {frame >= 88 && (
          <BrutalistSticker
            text="IA NA PRÁTICA"
            bg={C.pink}
            color={C.white}
            borderColor={C.white}
            rotate={-4}
            delay={88}
            fontSize={52}
            style={{ boxShadow: `12px 12px 0px ${C.yellow}` }}
          />
        )}

        {/* Barra inferior LINK NA BIO (claramente acima da safe zone de 22% e da legenda) */}
        {frame >= 122 && (
          <div
            style={{
              marginTop: 8,
              width: "88%",
              backgroundColor: C.yellow,
              color: C.black,
              border: `6px solid ${C.white}`,
              boxShadow: `12px 12px 0px ${C.pink}`,
              padding: "22px 28px",
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 64,
              lineHeight: 1,
              letterSpacing: 1,
              textTransform: "uppercase",
              transform: `scale(${
                interpolate(ctaSpring, [0, 1], [0.5, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }) * ctaPulse
              })`,
            }}
          >
            LINK NA BIO →
          </div>
        )}
      </SafeStage>

      {flash > 0 && <AbsoluteFill style={{ backgroundColor: C.white, opacity: flash }} />}
    </AbsoluteFill>
  );
};
