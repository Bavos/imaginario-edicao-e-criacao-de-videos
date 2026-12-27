import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_DISPLAY,
  FONT_MONO,
  SPRING_BOUNCE,
  SPRING_SLAM,
  SPRING_SNAP,
  impactShake,
} from "./tokens";
import {
  BrutalArrowDown,
  BrutalistSticker,
  HazardBar,
  SafeStage,
  WhipPan,
  ZineBackdrop,
} from "./ui";

/**
 * CENA 1 (00:00–00:04.40 | 0–132 local) — GANCHO: ALERTA GLOBAL
 * "Uma onda global de ataques com IA colocou os bancos em alerta máximo."
 */
export const GanchoGlobalCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const block1Spring = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_SLAM });
  const showBlock2 = frame >= 66;
  const block2Spring = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: SPRING_SLAM,
  });

  const shake1 = impactShake(frame, 4, 14, 10, 11);
  const shake2 = impactShake(frame, 66, 20, 14, 23);
  const sx = shake1.x + shake2.x;
  const sy = shake1.y + shake2.y;
  const sr = shake1.rot + shake2.rot;

  const flash = interpolate(frame, [66, 67, 71], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="dark" />
      <HazardBar position="top" label="ALERTA GLOBAL // CIBERSEGURANÇA IA" accent={C.yellow} />
      <HazardBar position="bottom" label="SISTEMA BANCÁRIO // RISCO MÁXIMO" accent={C.yellow} />

      <SafeStage
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 215,
          gap: 30,
          transform: `translate(${sx}px, ${sy}px) rotate(${sr}deg)`,
        }}
      >
        <div style={{ alignSelf: "flex-end", marginRight: 10 }}>
          <BrutalistSticker
            text="GLOBAL"
            bg={C.alert}
            color={C.white}
            borderColor={C.white}
            shadowColor={C.yellow}
            rotate={7}
            delay={12}
            fontSize={40}
          />
        </div>

        {/* Bloco 1: ATAQUES COM IA */}
        <div
          style={{
            width: "100%",
            backgroundColor: C.black,
            border: `7px solid ${C.white}`,
            boxShadow: `14px 14px 0px ${C.alert}`,
            padding: "26px 24px",
            textAlign: "center",
            transform: `rotate(-2deg) scale(${interpolate(block1Spring, [0, 1], [1.4, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 88,
              lineHeight: 0.94,
              color: C.white,
              letterSpacing: -2.5,
              textTransform: "uppercase",
            }}
          >
            ATAQUES
            <br />
            <span style={{ color: C.yellow }}>COM IA</span>
          </div>
        </div>

        {/* Bloco 2: BANCOS EM ALERTA MÁXIMO! */}
        {showBlock2 && (
          <div
            style={{
              width: "100%",
              backgroundColor: C.yellow,
              border: `7px solid ${C.white}`,
              boxShadow: `14px 14px 0px ${C.alert}`,
              padding: "26px 22px",
              textAlign: "center",
              transform: `rotate(1.5deg) scale(${interpolate(block2Spring, [0, 1], [0.5, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 74,
                lineHeight: 0.96,
                color: C.black,
                letterSpacing: -2,
                textTransform: "uppercase",
              }}
            >
              BANCOS EM
            </div>
            <div
              style={{
                marginTop: 10,
                display: "inline-block",
                backgroundColor: C.alert,
                color: C.white,
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 66,
                lineHeight: 1,
                padding: "10px 20px",
                border: `4px solid ${C.black}`,
                letterSpacing: -1.5,
                textTransform: "uppercase",
              }}
            >
              ALERTA MÁXIMO!
            </div>
          </div>
        )}
      </SafeStage>

      {flash > 0 && <AbsoluteFill style={{ backgroundColor: C.white, opacity: flash }} />}
    </AbsoluteFill>
  );
};

/**
 * CENA 2 (00:04.40–00:13.52 | 0–274 local) — CASO REAL + VELOCIDADE DA IA
 * "Só na China, hackers invadiram mais de cinquenta instituições de pagamento.
 *  Com IA autônoma, os ataques acontecem em massa… e em segundos."
 */
export const CasoChinaBrutalCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fase 1 (0..142): +50 explodindo na tela + selo INSTITUIÇÕES INVADIDAS
  // Fase 2 (142..274): cascata IA AUTÔNOMA -> EM MASSA -> EM SEGUNDOS
  const isPhase2 = frame >= 142;

  const numSpring = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_BOUNCE });
  const count50 = Math.round(
    interpolate(frame, [24, 62], [0, 50], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const cascade = [
    { text: "IA AUTÔNOMA", start: 144, bg: C.black, color: C.white, rot: -2 },
    { text: "EM MASSA", start: 192, bg: C.yellow, color: C.black, rot: 1.8 },
    { text: "EM SEGUNDOS", start: 232, bg: C.alert, color: C.white, rot: -1.5 },
  ];

  const shakeA = impactShake(frame, 62, 16, 12, 31);
  const shakeB = impactShake(frame, 232, 18, 12, 37);
  const sx = shakeA.x + shakeB.x;
  const sy = shakeA.y + shakeB.y;

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="paper" />
      <HazardBar position="top" label="CASO REAL // CHINA // PAGAMENTOS" accent={C.alert} />

      <WhipPan direction="left">
        <SafeStage
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: 215,
            gap: 28,
            transform: `translate(${sx}px, ${sy}px)`,
          }}
        >
          {!isPhase2 ? (
            <>
              <BrutalistSticker
                text="SÓ NA CHINA"
                bg={C.black}
                color={C.yellow}
                borderColor={C.black}
                shadowColor={C.alert}
                rotate={-3}
                delay={6}
                fontSize={38}
              />

              {/* +50 gigante explodindo */}
              <div
                style={{
                  backgroundColor: C.yellow,
                  border: `8px solid ${C.black}`,
                  boxShadow: `16px 16px 0px ${C.black}`,
                  padding: "20px 44px",
                  transform: `rotate(-2deg) scale(${interpolate(numSpring, [0, 1], [0.25, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 900,
                    fontSize: 220,
                    lineHeight: 0.88,
                    color: C.black,
                    letterSpacing: -8,
                  }}
                >
                  +{count50}
                </div>
              </div>

              <BrutalistSticker
                text="INSTITUIÇÕES INVADIDAS"
                bg={C.alert}
                color={C.white}
                borderColor={C.black}
                shadowColor={C.black}
                rotate={3}
                delay={58}
                fontSize={44}
              />
            </>
          ) : (
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 28,
              }}
            >
              {cascade.map((item, idx) => {
                const local = frame - item.start;
                const active = local >= 0;
                const s = spring({
                  frame: Math.max(0, local),
                  fps,
                  config: SPRING_SLAM,
                });
                const tx = interpolate(s, [0, 1], [idx % 2 === 0 ? -900 : 900, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

                return (
                  <React.Fragment key={item.text}>
                    <div
                      style={{
                        width: "96%",
                        backgroundColor: item.bg,
                        color: item.color,
                        border: `7px solid ${C.black}`,
                        boxShadow: `14px 14px 0px ${idx === 2 ? C.yellow : C.black}`,
                        padding: "26px 24px",
                        textAlign: "center",
                        opacity: active ? 1 : 0,
                        transform: `translateX(${tx}px) rotate(${item.rot}deg)`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontWeight: 900,
                          fontSize: idx === 2 ? 78 : 74,
                          lineHeight: 0.95,
                          letterSpacing: -2,
                          textTransform: "uppercase",
                        }}
                      >
                        {item.text}
                      </div>
                    </div>
                    {idx < 2 && frame >= cascade[idx + 1].start - 6 && (
                      <BrutalArrowDown color={C.alert} stroke={C.black} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </SafeStage>
      </WhipPan>
    </AbsoluteFill>
  );
};

/**
 * CENA 3 (00:13.52–00:23.80 | 0–308 local) — O RISCO DE APAGÃO
 * "O maior perigo? Um apagão nos pagamentos. Mais de setenta por cento dos bancos centrais
 *  temem uma parada de vinte e quatro horas — e só oito por cento têm plano offline."
 */
export const RiscoApagaoBrutalCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fase 1 (0..102): Bloco gigante amarelo "APAGÃO 24H"
  // Fase 2 (102..308): Tela dividida brutalista — em cima "70%+" (RISCO CRÍTICO), embaixo "SÓ 8%" (riscado, TÊM PLANO OFFLINE)
  const isSplit = frame >= 102;

  const apagaoSpring = spring({ frame: Math.max(0, frame - 36), fps, config: SPRING_SLAM });
  const topSpring = spring({ frame: Math.max(0, frame - 104), fps, config: SPRING_SLAM });
  const botSpring = spring({ frame: Math.max(0, frame - 236), fps, config: SPRING_SLAM });
  const strike8 = interpolate(frame, [246, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shake1 = impactShake(frame, 36, 16, 12, 43);
  const shake2 = impactShake(frame, 104, 14, 10, 47);
  const shake3 = impactShake(frame, 236, 16, 12, 53);
  const sx = shake1.x + shake2.x + shake3.x;
  const sy = shake1.y + shake2.y + shake3.y;

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="dark" />
      <HazardBar position="top" label="RISCO SISTÊMICO // APAGÃO" accent={C.yellow} />

      <WhipPan direction="right">
        <SafeStage
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: 215,
            gap: 24,
            transform: `translate(${sx}px, ${sy}px)`,
          }}
        >
          {!isSplit ? (
            <>
              <BrutalistSticker
                text="O MAIOR PERIGO?"
                bg={C.white}
                color={C.black}
                borderColor={C.black}
                shadowColor={C.alert}
                rotate={-2}
                delay={4}
                fontSize={42}
              />

              {frame >= 36 && (
                <div
                  style={{
                    width: "100%",
                    backgroundColor: C.yellow,
                    border: `8px solid ${C.white}`,
                    boxShadow: `16px 16px 0px ${C.alert}`,
                    padding: "40px 24px",
                    textAlign: "center",
                    transform: `rotate(-1.5deg) scale(${interpolate(apagaoSpring, [0, 1], [0.45, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })})`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 900,
                      fontSize: 124,
                      lineHeight: 0.9,
                      color: C.black,
                      letterSpacing: -4,
                      textTransform: "uppercase",
                    }}
                  >
                    APAGÃO
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      display: "inline-block",
                      backgroundColor: C.black,
                      color: C.yellow,
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 900,
                      fontSize: 96,
                      lineHeight: 1,
                      padding: "10px 28px",
                    }}
                  >
                    24H
                  </div>
                </div>
              )}
            </>
          ) : (
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              {/* Metade Superior: 70%+ em vermelho + sticker RISCO CRÍTICO */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  backgroundColor: C.alert,
                  border: `7px solid ${C.white}`,
                  boxShadow: `14px 14px 0px ${C.yellow}`,
                  padding: "28px 26px",
                  transform: `rotate(-1.2deg) scale(${interpolate(topSpring, [0, 1], [0.6, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })})`,
                }}
              >
                <div style={{ position: "absolute", top: -26, right: 16 }}>
                  <BrutalistSticker
                    text="RISCO CRÍTICO"
                    bg={C.yellow}
                    color={C.black}
                    borderColor={C.black}
                    shadowColor={C.black}
                    rotate={5}
                    delay={112}
                    fontSize={30}
                  />
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 900,
                    fontSize: 158,
                    lineHeight: 0.88,
                    color: C.white,
                    letterSpacing: -5,
                  }}
                >
                  70%+
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: FONT_MONO,
                    fontWeight: 700,
                    fontSize: 25,
                    color: C.black,
                    backgroundColor: C.white,
                    display: "inline-block",
                    padding: "6px 14px",
                  }}
                >
                  BANCOS CENTRAIS TEMEM PARADA 24H
                </div>
              </div>

              {/* Divisória brutalista */}
              <div style={{ width: "100%", height: 6, backgroundColor: C.yellow }} />

              {/* Metade Inferior: SÓ 8% (branco riscado) + TÊM PLANO OFFLINE */}
              <div
                style={{
                  width: "100%",
                  backgroundColor: C.black,
                  border: `7px solid ${C.white}`,
                  boxShadow: `14px 14px 0px ${C.alert}`,
                  padding: "26px 26px",
                  opacity: frame >= 236 ? 1 : 0.16,
                  transform: `rotate(1.2deg) scale(${
                    frame >= 236
                      ? interpolate(botSpring, [0, 1], [0.55, 1], {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        })
                      : 0.94
                  })`,
                }}
              >
                <div style={{ position: "relative", display: "inline-block" }}>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 900,
                      fontSize: 132,
                      lineHeight: 0.9,
                      color: C.white,
                      letterSpacing: -4,
                    }}
                  >
                    SÓ 8%
                  </div>
                  {strike8 > 0 && (
                    <div
                      style={{
                        position: "absolute",
                        left: -14,
                        right: -14,
                        top: "48%",
                        height: 16,
                        backgroundColor: C.alert,
                        border: `3px solid ${C.white}`,
                        transform: `rotate(-5deg) scaleX(${strike8})`,
                        transformOrigin: "left center",
                      }}
                    />
                  )}
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 900,
                    fontSize: 38,
                    color: C.yellow,
                    textTransform: "uppercase",
                    letterSpacing: -0.5,
                  }}
                >
                  TÊM PLANO OFFLINE
                </div>
              </div>
            </div>
          )}
        </SafeStage>
      </WhipPan>
    </AbsoluteFill>
  );
};

/**
 * CENA 4 (00:23.80–00:31.96 | 0–245 local) — EFEITO DOMINÓ + DINHEIRO FÍSICO
 * "Um único fornecedor invadido pode derrubar vários bancos juntos.
 *  O Banco Central Europeu já recomenda ter dinheiro em espécie para emergências."
 */
export const EfeitoDominoBrutalCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fase 1 (0..124): 1 FORNECEDOR derrubando 4 BANCOS
  // Fase 2 (124..245): Corte para sticker amarelo gigante "BCE: TENHA DINHEIRO FÍSICO"
  const isBce = frame >= 124;

  const bceSpring = spring({ frame: Math.max(0, frame - 126), fps, config: SPRING_SLAM });
  const shakeDomino = impactShake(frame, 54, 14, 10, 61);
  const shakeBce = impactShake(frame, 126, 18, 12, 67);
  const sx = shakeDomino.x + shakeBce.x;
  const sy = shakeDomino.y + shakeBce.y;

  const banks = [
    { id: "BANCO 01", dropAt: 52 },
    { id: "BANCO 02", dropAt: 64 },
    { id: "BANCO 03", dropAt: 76 },
    { id: "BANCO 04", dropAt: 88 },
  ];

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="paper" />
      <HazardBar position="top" label="EFEITO DOMINÓ // CONTÁGIO BANCÁRIO" accent={C.yellow} />

      <WhipPan direction="left">
        <SafeStage
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: 215,
            gap: 22,
            transform: `translate(${sx}px, ${sy}px)`,
          }}
        >
          {!isBce ? (
            <>
              {/* Bloco vermelho: 1 FORNECEDOR */}
              <div
                style={{
                  width: "94%",
                  backgroundColor: C.alert,
                  color: C.white,
                  border: `7px solid ${C.black}`,
                  boxShadow: `14px 14px 0px ${C.black}`,
                  padding: "24px 24px",
                  textAlign: "center",
                  transform: "rotate(-1.5deg)",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 900,
                    fontSize: 66,
                    lineHeight: 0.95,
                    letterSpacing: -2,
                  }}
                >
                  1 FORNECEDOR
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: FONT_MONO,
                    fontWeight: 700,
                    fontSize: 24,
                    backgroundColor: C.black,
                    color: C.yellow,
                    display: "inline-block",
                    padding: "4px 14px",
                  }}
                >
                  INVADIDO // PONTO ÚNICO
                </div>
              </div>

              {/* Setas brutas apontando para os 4 bancos */}
              <div style={{ display: "flex", gap: 42, justifyContent: "center" }}>
                <BrutalArrowDown color={C.alert} stroke={C.black} />
                <BrutalArrowDown color={C.alert} stroke={C.black} />
                <BrutalArrowDown color={C.alert} stroke={C.black} />
              </div>

              {/* Grid 2x2 dos 4 blocos pretos (BANCOS) tombando em dominó */}
              <div
                style={{
                  width: "100%",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 20,
                }}
              >
                {banks.map((b, idx) => {
                  const fallen = frame >= b.dropAt;
                  const tilt = fallen ? (idx % 2 === 0 ? -7 : 7) : 0;
                  return (
                    <div
                      key={b.id}
                      style={{
                        backgroundColor: fallen ? C.black : C.white,
                        color: fallen ? C.white : C.black,
                        border: `6px solid ${C.black}`,
                        boxShadow: `10px 10px 0px ${fallen ? C.alert : C.black}`,
                        padding: "22px 18px",
                        textAlign: "center",
                        transform: `rotate(${tilt}deg) translateY(${fallen ? 8 : 0}px)`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontWeight: 900,
                          fontSize: 42,
                          lineHeight: 1,
                        }}
                      >
                        {b.id}
                      </div>
                      <div
                        style={{
                          marginTop: 10,
                          fontFamily: FONT_MONO,
                          fontWeight: 700,
                          fontSize: 22,
                          color: fallen ? C.alert : C.black,
                        }}
                      >
                        {fallen ? "DERRUBADO ✕" : "ONLINE"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <BrutalistSticker
                text="EMERGÊNCIA • EUROPA"
                bg={C.alert}
                color={C.white}
                borderColor={C.black}
                shadowColor={C.black}
                rotate={4}
                delay={130}
                fontSize={36}
              />

              {/* Sticker amarelo gigante BCE: TENHA DINHEIRO FÍSICO */}
              <div
                style={{
                  width: "100%",
                  backgroundColor: C.yellow,
                  border: `8px solid ${C.black}`,
                  boxShadow: `18px 18px 0px ${C.black}`,
                  padding: "36px 26px",
                  textAlign: "center",
                  transform: `rotate(-2deg) scale(${interpolate(bceSpring, [0, 1], [0.45, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontWeight: 900,
                    fontSize: 32,
                    backgroundColor: C.black,
                    color: C.yellow,
                    display: "inline-block",
                    padding: "8px 20px",
                    marginBottom: 18,
                  }}
                >
                  BANCO CENTRAL EUROPEU
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 900,
                    fontSize: 82,
                    lineHeight: 0.94,
                    color: C.black,
                    letterSpacing: -2.5,
                    textTransform: "uppercase",
                  }}
                >
                  BCE: TENHA
                  <br />
                  DINHEIRO
                  <br />
                  FÍSICO
                </div>
              </div>
            </>
          )}
        </SafeStage>
      </WhipPan>
    </AbsoluteFill>
  );
};

/**
 * CENA 5 (00:31.96–00:40.00 | 0–241 local) — CONTA BILIONÁRIA + FECHAMENTO
 * "A conta para blindar o sistema já chega a vinte e cinco bilhões de dólares.
 *  A IA acelerou o futuro… e o risco também."
 */
export const ContaFechamentoBrutalCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fase 1 (0..142): US$ 25 BI gigante + selo rosa PARA BLINDAR OS BANCOS
  // Fase 2 (142..241): IA ACELEROU O FUTURO. E O RISCO TAMBÉM.
  const isClose = frame >= 142;

  const num25 = Math.round(
    interpolate(frame, [20, 74], [12, 25], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const biSpring = spring({ frame: Math.max(0, frame - 68), fps, config: SPRING_SLAM });
  const f1Spring = spring({ frame: Math.max(0, frame - 144), fps, config: SPRING_SNAP });
  const f2Spring = spring({ frame: Math.max(0, frame - 196), fps, config: SPRING_SLAM });

  const shakeBi = impactShake(frame, 72, 18, 12, 79);
  const shakeEnd = impactShake(frame, 196, 20, 14, 83);
  const sx = shakeBi.x + shakeEnd.x;
  const sy = shakeBi.y + shakeEnd.y;

  const flash = interpolate(frame, [196, 197, 201], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <ZineBackdrop mode="dark" />
      <HazardBar position="top" label="CONTA BILIONÁRIA // DEFESA IA" accent={C.yellow} />
      <HazardBar position="bottom" label="IA NA PRÁTICA // ALERTA MÁXIMO" accent={C.alert} />

      <SafeStage
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 215,
          gap: 28,
          transform: `translate(${sx}px, ${sy}px)`,
        }}
      >
        {!isClose ? (
          <>
            <BrutalistSticker
              text="A CONTA DO SISTEMA"
              bg={C.white}
              color={C.black}
              borderColor={C.black}
              shadowColor={C.alert}
              rotate={-2}
              delay={6}
              fontSize={36}
            />

            {/* US$ 25 BI gigante em amarelo ocupando a tela */}
            <div
              style={{
                width: "100%",
                backgroundColor: C.yellow,
                border: `8px solid ${C.white}`,
                boxShadow: `16px 16px 0px ${C.alert}`,
                padding: "32px 20px",
                textAlign: "center",
                transform: `rotate(-1.5deg) scale(${
                  frame >= 68
                    ? interpolate(biSpring, [0, 1], [0.85, 1.04], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      })
                    : 1
                })`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 138,
                  lineHeight: 0.9,
                  color: C.black,
                  letterSpacing: -5,
                }}
              >
                US$ {num25} BI
              </div>
            </div>

            <BrutalistSticker
              text="PARA BLINDAR OS BANCOS"
              bg={C.alert}
              color={C.white}
              borderColor={C.white}
              shadowColor={C.yellow}
              rotate={3}
              delay={72}
              fontSize={42}
            />
          </>
        ) : (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 28,
            }}
          >
            {/* IA ACELEROU O FUTURO. */}
            <div
              style={{
                width: "100%",
                backgroundColor: C.white,
                color: C.black,
                border: `7px solid ${C.black}`,
                boxShadow: `14px 14px 0px ${C.yellow}`,
                padding: "28px 24px",
                textAlign: "center",
                transform: `rotate(-1.5deg) scale(${interpolate(f1Spring, [0, 1], [0.6, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 74,
                  lineHeight: 0.98,
                  letterSpacing: -2,
                  textTransform: "uppercase",
                }}
              >
                IA ACELEROU
                <br />
                O FUTURO.
              </div>
            </div>

            {/* E O RISCO TAMBÉM. */}
            {frame >= 196 && (
              <div
                style={{
                  width: "100%",
                  backgroundColor: C.alert,
                  color: C.white,
                  border: `7px solid ${C.white}`,
                  boxShadow: `16px 16px 0px ${C.yellow}`,
                  padding: "30px 24px",
                  textAlign: "center",
                  transform: `rotate(1.8deg) scale(${interpolate(f2Spring, [0, 1], [0.45, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 900,
                    fontSize: 82,
                    lineHeight: 0.95,
                    letterSpacing: -2,
                    textTransform: "uppercase",
                  }}
                >
                  E O RISCO
                  <br />
                  <span style={{ color: C.yellow }}>TAMBÉM.</span>
                </div>
              </div>
            )}
          </div>
        )}
      </SafeStage>

      {flash > 0 && <AbsoluteFill style={{ backgroundColor: C.white, opacity: flash }} />}
    </AbsoluteFill>
  );
};
