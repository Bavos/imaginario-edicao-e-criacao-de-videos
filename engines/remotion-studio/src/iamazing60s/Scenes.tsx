import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  C,
  CLIPS,
  FONT_BODY,
  FONT_DISPLAY,
  SAFE,
  SPRING_CTA,
  SPRING_PUNCH,
  impactShake,
} from "./tokens";
import { ImpactClip, KineticWordOverlay, TopBrandBadge } from "./ui";

/**
 * 00:00–00:08 (240 frames) — Gancho caótico e direto: `01-entrada.mp4`
 * Palavras: MENOS TEORIA. / MAIS PRÁTICA. / RESULTADOS REAIS.
 */
export const Cena01Entrada: React.FC = () => (
  <AbsoluteFill>
    {/* Corte dinâmico: take inicial + zoom punch seco no meio */}
    <Sequence from={0} durationInFrames={130}>
      <ImpactClip
        src={CLIPS.entrada}
        durationInFrames={130}
        transitionIn="punch"
        grade="cool"
        kenBurnsTo={1.1}
        shakeSeed={11}
        shakeAmplitude={12}
      />
    </Sequence>
    <Sequence from={130} durationInFrames={110}>
      <ImpactClip
        src={CLIPS.entrada}
        startFrom={40}
        durationInFrames={110}
        transitionIn="punch"
        grade="cool"
        kenBurnsTo={1.14}
        shakeSeed={19}
        shakeAmplitude={14}
        flashOnEnter
      />
    </Sequence>
    <TopBrandBadge />
    <KineticWordOverlay
      position="upper"
      words={[
        { text: "MENOS\nTEORIA.", accent: "white", startFrame: 8, endFrame: 78, size: 98 },
        { text: "MAIS\nPRÁTICA.", accent: "yellow", startFrame: 78, endFrame: 152, size: 102 },
        { text: "RESULTADOS\nREAIS.", accent: "blue", startFrame: 152, endFrame: 236, size: 92 },
      ]}
    />
  </AbsoluteFill>
);

/**
 * 00:08–00:15 (210 frames) — `02-estacoes.mp4`
 * Palavras: TURMAS PEQUENAS / MÃO NA MASSA / DESDE O DIA 1
 */
export const Cena02Estacoes: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={105}>
      <ImpactClip
        src={CLIPS.estacoes}
        durationInFrames={105}
        transitionIn="whip-left"
        grade="cool"
        kenBurnsTo={1.08}
        shakeSeed={23}
        flashOnEnter
      />
    </Sequence>
    <Sequence from={105} durationInFrames={105}>
      <ImpactClip
        src={CLIPS.estacoes}
        startFrom={36}
        durationInFrames={105}
        transitionIn="punch"
        grade="crisp"
        kenBurnsTo={1.12}
        shakeSeed={29}
        shakeAmplitude={9}
      />
    </Sequence>
    <TopBrandBadge label="PRESENCIAL • PRÁTICO" />
    <KineticWordOverlay
      position="upper"
      words={[
        { text: "TURMAS\nPEQUENAS", accent: "white", startFrame: 6, endFrame: 74, size: 90 },
        { text: "MÃO NA\nMASSA", accent: "yellow", startFrame: 74, endFrame: 142, size: 98 },
        { text: "DESDE O\nDIA 1", accent: "blue", startFrame: 142, endFrame: 206, size: 96 },
      ]}
    />
  </AbsoluteFill>
);

/**
 * 00:15–00:25 (300 frames) — `03-jovem1-pov.mp4` -> whip pan -> `04-jovem1-gemini.mp4`
 * Palavras: PARA A SUA NECESSIDADE / CHATGPT • GEMINI • CLAUDE / PROJETOS REAIS
 */
export const Cena03Jovem1: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={140}>
      <ImpactClip
        src={CLIPS.jovem1Pov}
        durationInFrames={140}
        transitionIn="whip-right"
        grade="crisp"
        kenBurnsTo={1.09}
        shakeSeed={31}
        flashOnEnter
      />
    </Sequence>
    <Sequence from={140} durationInFrames={160}>
      <ImpactClip
        src={CLIPS.jovem1Gemini}
        durationInFrames={160}
        transitionIn="whip-left"
        grade="crisp"
        kenBurnsTo={1.11}
        shakeSeed={37}
        shakeAmplitude={11}
      />
    </Sequence>
    <TopBrandBadge label="TRILHA PERSONALIZADA" />
    <KineticWordOverlay
      position="upper"
      words={[
        {
          eyebrow: "SOB MEDIDA",
          text: "PARA A SUA\nNECESSIDADE",
          accent: "white",
          startFrame: 6,
          endFrame: 96,
          size: 76,
        },
        {
          text: "CHATGPT\nGEMINI • CLAUDE",
          accent: "blue",
          startFrame: 96,
          endFrame: 202,
          size: 72,
        },
        {
          text: "PROJETOS\nREAIS",
          accent: "yellow",
          startFrame: 202,
          endFrame: 296,
          size: 98,
        },
      ]}
    />
  </AbsoluteFill>
);

/**
 * 00:25–00:35 (300 frames) — whip pan -> `05-jovem2-pov-gemini.mp4`
 * Palavras: VIBE CODING / AUDIOVISUAL COM IA / AUTONOMIA REAL
 */
export const Cena04Jovem2: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={100}>
      <ImpactClip
        src={CLIPS.jovem2PovGemini}
        durationInFrames={100}
        transitionIn="whip-right"
        grade="crisp"
        kenBurnsTo={1.08}
        shakeSeed={43}
        flashOnEnter
      />
    </Sequence>
    <Sequence from={100} durationInFrames={95}>
      <ImpactClip
        src={CLIPS.jovem2PovGemini}
        startFrom={45}
        durationInFrames={95}
        transitionIn="punch"
        grade="tealOrange"
        kenBurnsTo={1.13}
        shakeSeed={47}
        shakeAmplitude={10}
      />
    </Sequence>
    <Sequence from={195} durationInFrames={105}>
      <ImpactClip
        src={CLIPS.jovem2PovGemini}
        startFrom={80}
        durationInFrames={105}
        transitionIn="cut"
        grade="tealOrange"
        kenBurnsTo={1.1}
        shakeSeed={53}
      />
    </Sequence>
    <TopBrandBadge label="CRIAÇÃO & CÓDIGO" />
    <KineticWordOverlay
      position="upper"
      words={[
        { text: "VIBE\nCODING", accent: "yellow", startFrame: 6, endFrame: 102, size: 104 },
        { text: "AUDIOVISUAL\nCOM IA", accent: "blue", startFrame: 102, endFrame: 200, size: 78 },
        { text: "AUTONOMIA\nREAL", accent: "white", startFrame: 200, endFrame: 296, size: 92 },
      ]}
    />
  </AbsoluteFill>
);

/**
 * 00:35–00:45 (300 frames) — whip pan -> `06-jovem3-pov-gemini.mp4`
 * Palavras: AUTOMAÇÃO / AGENTES DE IA / NA PRÁTICA
 */
export const Cena05Jovem3: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={105}>
      <ImpactClip
        src={CLIPS.jovem3PovGemini}
        durationInFrames={105}
        transitionIn="whip-left"
        grade="tealOrange"
        kenBurnsTo={1.09}
        shakeSeed={59}
        flashOnEnter
      />
    </Sequence>
    <Sequence from={105} durationInFrames={95}>
      <ImpactClip
        src={CLIPS.jovem3PovGemini}
        startFrom={42}
        durationInFrames={95}
        transitionIn="punch"
        grade="tealOrange"
        kenBurnsTo={1.14}
        shakeSeed={61}
        shakeAmplitude={12}
      />
    </Sequence>
    <Sequence from={200} durationInFrames={100}>
      <ImpactClip
        src={CLIPS.jovem3PovGemini}
        startFrom={75}
        durationInFrames={100}
        transitionIn="cut"
        grade="tealOrange"
        kenBurnsTo={1.08}
        shakeSeed={67}
      />
    </Sequence>
    <TopBrandBadge label="AGENTES & AUTOMAÇÃO" />
    <KineticWordOverlay
      position="upper"
      words={[
        { text: "AUTOMAÇÃO", accent: "blue", startFrame: 6, endFrame: 98, size: 92 },
        { text: "AGENTES\nDE IA", accent: "yellow", startFrame: 98, endFrame: 200, size: 102 },
        {
          eyebrow: "PROMPT • SKILLS • APIS",
          text: "NA PRÁTICA",
          accent: "white",
          startFrame: 200,
          endFrame: 296,
          size: 94,
        },
      ]}
    />
  </AbsoluteFill>
);

/**
 * 00:45–00:52 (210 frames) — `07-professor-apoio.mp4` + corte rápido `08-comunidade.mp4`
 * Palavras: ACOMPANHAMENTO PRÓXIMO / COMUNIDADE ATIVA
 */
export const Cena06Comunidade: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={112}>
      <ImpactClip
        src={CLIPS.professorApoio}
        durationInFrames={112}
        transitionIn="punch"
        grade="tealOrange"
        kenBurnsTo={1.08}
        shakeSeed={71}
        flashOnEnter
      />
    </Sequence>
    <Sequence from={112} durationInFrames={98}>
      <ImpactClip
        src={CLIPS.comunidade}
        durationInFrames={98}
        transitionIn="whip-right"
        grade="tealOrange"
        kenBurnsTo={1.1}
        shakeSeed={73}
      />
    </Sequence>
    <TopBrandBadge label="ACOLHEDOR • CONECTADO" />
    <KineticWordOverlay
      position="upper"
      words={[
        {
          text: "ACOMPANHAMENTO\nPRÓXIMO",
          accent: "white",
          startFrame: 6,
          endFrame: 112,
          size: 66,
        },
        {
          text: "COMUNIDADE\nATIVA",
          accent: "yellow",
          startFrame: 112,
          endFrame: 206,
          size: 88,
        },
      ]}
    />
  </AbsoluteFill>
);

/**
 * 00:52–01:00 (240 frames) — Tela Final Cinética de Alto Impacto sobre `08-comunidade.mp4`
 */
export const Cena07EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSp = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_PUNCH });
  const subSp = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_CTA });
  const urlSp = spring({ frame: Math.max(0, frame - 28), fps, config: SPRING_CTA });
  const btnSp = spring({ frame: Math.max(0, frame - 42), fps, config: SPRING_PUNCH });
  const ctaSp = spring({ frame: Math.max(0, frame - 58), fps, config: SPRING_CTA });

  const shake = impactShake(frame, 2, 10, 8, 99);
  const pulse = 1 + 0.045 * Math.sin(frame / 6.5);
  const glow = 0.55 + 0.45 * Math.sin(frame / 6.5);

  return (
    <AbsoluteFill>
      <ImpactClip
        src={CLIPS.comunidade}
        startFrom={20}
        durationInFrames={240}
        transitionIn="cut"
        grade="endCard"
        kenBurnsTo={1.08}
        flashOnEnter
      />

      {/* Feixe sutil Teal & Orange atrás do título */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 30% 35%, rgba(56,189,248,0.22) 0%, transparent 45%), radial-gradient(circle at 72% 62%, rgba(250,204,21,0.18) 0%, transparent 48%)",
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: SAFE.top,
          paddingBottom: SAFE.bottom,
          paddingLeft: SAFE.left,
          paddingRight: SAFE.right,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            width: "100%",
            transform: `translate3d(${shake.x}px, ${shake.y}px, 0)`,
          }}
        >
          {/* Título gigante */}
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 94,
              lineHeight: 0.94,
              letterSpacing: -2.5,
              textTransform: "uppercase",
              color: C.white,
              textShadow:
                "0 10px 0 rgba(7,9,15,0.85), 0 0 42px rgba(56,189,248,0.45)",
              opacity: titleSp,
              transform: `scale(${interpolate(titleSp, [0, 1], [1.28, 1])})`,
            }}
          >
            IAMAZING
            <br />
            <span style={{ color: C.yellow }}>SCHOOL</span>
          </div>

          {/* Subtítulo */}
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 700,
              fontSize: 40,
              letterSpacing: 1,
              color: C.white,
              opacity: subSp,
              transform: `translateY(${interpolate(subSp, [0, 1], [18, 0])}px)`,
            }}
          >
            IA para a vida real
          </div>

          {/* Destaque URL */}
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 800,
              fontSize: 34,
              letterSpacing: 0.5,
              color: C.electricBlue,
              backgroundColor: "rgba(7, 9, 15, 0.72)",
              border: `2px solid rgba(56, 189, 248, 0.55)`,
              borderRadius: 14,
              padding: "10px 26px",
              opacity: urlSp,
              transform: `translateY(${interpolate(urlSp, [0, 1], [16, 0])}px)`,
            }}
          >
            iamazingschool.com.br
          </div>

          {/* Botão pulsante */}
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 36,
              letterSpacing: 1.4,
              textTransform: "uppercase",
              color: C.ink,
              backgroundColor: C.yellow,
              borderRadius: 999,
              padding: "20px 40px",
              boxShadow: `0 12px 32px rgba(250,204,21,${0.32 + 0.25 * glow}), 0 0 0 4px rgba(255,255,255,0.22)`,
              opacity: btnSp,
              transform: `scale(${interpolate(btnSp, [0, 1], [0.82, 1]) * pulse})`,
            }}
          >
            NOVAS TURMAS ABERTAS
          </div>

          {/* Chamada final clara */}
          <div
            style={{
              marginTop: 8,
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 32,
              color: C.white,
              opacity: ctaSp,
              transform: `translateY(${interpolate(ctaSp, [0, 1], [14, 0])}px)`,
              textShadow: "0 4px 16px rgba(0,0,0,0.8)",
            }}
          >
            Envie um <span style={{ color: C.yellow }}>Direct</span> para mais informações
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
