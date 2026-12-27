import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_CHALK,
  FONT_MONO,
  SPRING_CHALK,
  SPRING_POP,
} from "./tokens";
import {
  ChalkCameraPan,
  DrawPath,
  HandUnderline,
  SafeStage,
} from "./ui";

/**
 * CENA 1 (00:00–00:05.3 | 0–160 local) — GANCHO
 * "Faltou luz na sua região? Existe um mapa oficial da Light para acompanhar as ocorrências em tempo real."
 */
export const GanchoLuzCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subSpring = spring({ frame: Math.max(0, frame - 48), fps, config: SPRING_CHALK });

  return (
    <ChalkCameraPan from="none">
      <SafeStage
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 28,
          paddingBottom: 225,
          gap: 24,
        }}
      >
        {/* Ícone de lâmpada apagada + raio riscado desenhado ao vivo em giz */}
        <svg width={270} height={240} viewBox="0 0 270 240">
          {/* Bulbo da lâmpada */}
          <DrawPath
            d="M135 28 C86 28 54 64 54 106 C54 136 74 156 92 174 L92 192 L178 192 L178 174 C196 156 216 136 216 106 C216 64 184 28 135 28 Z"
            length={560}
            startFrame={2}
            durationFrames={26}
            stroke={C.chalk}
            strokeWidth={6}
          />
          {/* Base da rosca */}
          <DrawPath d="M100 206 L170 206" length={80} startFrame={22} durationFrames={10} stroke={C.chalk} strokeWidth={6} />
          <DrawPath d="M108 220 L162 220" length={70} startFrame={26} durationFrames={10} stroke={C.chalk} strokeWidth={6} />
          {/* Raio elétrico interno em giz amarelo */}
          <DrawPath
            d="M144 68 L112 118 L138 118 L124 162 L162 108 L136 108 Z"
            length={260}
            startFrame={18}
            durationFrames={18}
            stroke={C.yellow}
            strokeWidth={5.5}
          />
          {/* Risco diagonal coral indicando falta de luz */}
          <DrawPath
            d="M44 198 L226 38"
            length={260}
            startFrame={32}
            durationFrames={14}
            stroke={C.coral}
            strokeWidth={8}
          />
        </svg>

        {/* Título escrito na hora na lousa */}
        <div
          style={{
            textAlign: "center",
            opacity: titleOp,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONT_CHALK,
              fontWeight: 700,
              fontSize: 108,
              lineHeight: 0.92,
              color: C.yellow,
              textShadow: "0 2px 10px rgba(253,224,71,0.18)",
            }}
          >
            FALTOU LUZ?
          </div>
          <HandUnderline width={470} color={C.coral} startFrame={24} durationFrames={16} />

          <div
            style={{
              marginTop: 18,
              fontFamily: FONT_CHALK,
              fontWeight: 700,
              fontSize: 96,
              lineHeight: 0.95,
              color: C.chalk,
              opacity: subSpring,
              transform: `translateY(${(1 - subSpring) * 18}px)`,
            }}
          >
            MAPA DA LIGHT
          </div>
          <HandUnderline width={440} color={C.blue} startFrame={56} durationFrames={18} />

          <div
            style={{
              marginTop: 14,
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 28,
              color: C.blue,
              letterSpacing: 1,
              textTransform: "uppercase",
              opacity: subSpring,
            }}
          >
            OCORRÊNCIAS EM TEMPO REAL
          </div>
        </div>

        {/* Seta curva desenhada em giz apontando para baixo */}
        <svg width={120} height={110} viewBox="0 0 120 110">
          <DrawPath
            d="M36 10 C82 20 88 58 64 94"
            length={140}
            startFrame={72}
            durationFrames={18}
            stroke={C.yellow}
            strokeWidth={6}
          />
          <DrawPath
            d="M46 78 L64 96 L82 76"
            length={70}
            startFrame={86}
            durationFrames={10}
            stroke={C.yellow}
            strokeWidth={6}
          />
        </svg>
      </SafeStage>
    </ChalkCameraPan>
  );
};

/**
 * CENA 2 (00:05.3–00:13.3 | 160–401 global -> 0–241 local) — O QUE É E BASE DA ANEEL
 * "É o Mapa de Ocorrências Emergenciais. Ele mostra o monitoramento das interrupções de energia
 *  na área da Light, seguindo a norma REN 1137 da ANEEL."
 */
export const MapaAneelCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sealStart = 152;
  const sealSpring = spring({ frame: Math.max(0, frame - sealStart), fps, config: SPRING_POP });

  // 3 pinos pulsando em coral no mapa estilizado
  const pins = [
    { x: 215, y: 150, label: "ZONA NORTE", start: 46 },
    { x: 395, y: 215, label: "CENTRO / SUL", start: 64 },
    { x: 560, y: 145, label: "BAIXADA", start: 82 },
  ];

  return (
    <ChalkCameraPan from="right">
      <SafeStage
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 18,
          paddingBottom: 225,
          gap: 20,
        }}
      >
        {/* Cabeçalho manuscrito */}
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              fontFamily: FONT_CHALK,
              fontWeight: 700,
              fontSize: 74,
              lineHeight: 0.96,
              color: C.chalk,
            }}
          >
            Mapa de Ocorrências
          </div>
          <div
            style={{
              fontFamily: FONT_CHALK,
              fontWeight: 700,
              fontSize: 66,
              lineHeight: 1,
              color: C.yellow,
            }}
          >
            Emergenciais
          </div>
          <HandUnderline width={420} color={C.yellow} startFrame={16} durationFrames={18} />
        </div>

        {/* Mapa estilizado desenhado em giz branco com 3 pinos pulsantes em coral */}
        <svg width="100%" viewBox="0 0 760 360" style={{ display: "block" }}>
          {/* Moldura desenhada à mão */}
          <DrawPath
            d="M24 22 L736 18 L732 338 L20 342 Z"
            length={2100}
            startFrame={8}
            durationFrames={28}
            stroke="rgba(244,244,240,0.45)"
            strokeWidth={4}
          />
          {/* Contorno estilizado da área de concessão / litoral */}
          <DrawPath
            d="M78 240 C130 165 210 110 315 118 C405 125 465 78 585 92 C660 100 695 162 670 232 C640 296 520 302 410 280 C305 258 190 305 110 278 Z"
            length={1600}
            startFrame={18}
            durationFrames={34}
            stroke={C.chalk}
            strokeWidth={5.5}
          />
          {/* Vias/linhas de rede em giz azul claro */}
          <DrawPath d="M160 220 Q300 175 445 205 T640 165" length={560} startFrame={32} durationFrames={24} stroke={C.blue} strokeWidth={3.5} />
          <DrawPath d="M265 132 Q345 200 395 268" length={240} startFrame={40} durationFrames={18} stroke={C.blue} strokeWidth={3.5} />

          {/* 3 Pinos pulsando em coral */}
          {pins.map((p) => {
            const active = frame >= p.start;
            const local = Math.max(0, frame - p.start);
            const ringCycle = (local % 26) / 26;
            const r = 12 + ringCycle * 34;
            const op = active ? (1 - ringCycle) * 0.85 : 0;
            const s = spring({ frame: local, fps, config: SPRING_POP });

            return (
              <g key={p.label} opacity={active ? 1 : 0}>
                <circle cx={p.x} cy={p.y} r={r} fill="none" stroke={C.coral} strokeWidth={3.5} opacity={op} />
                <g transform={`translate(${p.x}, ${p.y}) scale(${s})`}>
                  <path
                    d="M0 -34 C-14 -34 -22 -24 -22 -12 C-22 4 0 22 0 22 C0 22 22 4 22 -12 C22 -24 14 -34 0 -34 Z"
                    fill="rgba(252,165,165,0.22)"
                    stroke={C.coral}
                    strokeWidth={4.5}
                  />
                  <circle cx={0} cy={-13} r={6} fill={C.coral} />
                </g>
                <text
                  x={p.x}
                  y={p.y + 42}
                  textAnchor="middle"
                  fill={C.chalk}
                  fontFamily={FONT_MONO}
                  fontSize={16}
                  fontWeight={700}
                >
                  {p.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Selo circular desenhado à mão: REN 1137 • ANEEL */}
        <div
          style={{
            position: "relative",
            width: 470,
            height: 156,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: frame >= sealStart ? 1 : 0,
            transform: `scale(${0.8 + 0.2 * sealSpring}) rotate(-2deg)`,
          }}
        >
          <svg width={470} height={156} viewBox="0 0 470 156" style={{ position: "absolute", inset: 0 }}>
            <DrawPath
              d="M235 12 C355 10 454 38 454 78 C454 118 355 146 235 144 C115 146 16 118 16 78 C16 38 115 10 235 12 Z"
              length={1120}
              startFrame={sealStart}
              durationFrames={26}
              stroke={C.yellow}
              strokeWidth={5.5}
            />
          </svg>
          <div style={{ textAlign: "center", position: "relative" }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: C.blue, letterSpacing: 1.5 }}>
              NORMA OFICIAL
            </div>
            <div style={{ fontFamily: FONT_CHALK, fontWeight: 700, fontSize: 64, lineHeight: 0.95, color: C.yellow }}>
              REN 1137 • ANEEL
            </div>
          </div>
        </div>
      </SafeStage>
    </ChalkCameraPan>
  );
};

/**
 * CENA 3 (00:13.3–00:21.3 | 401–640 global -> 0–239 local) — COMO ACESSAR
 * "Para consultar, basta acessar mapa-ocorrencias.light.com.br ou entrar pelo site oficial da Light
 *  na aba de ocorrências emergenciais."
 */
export const ComoAcessarCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Seta/cursor se desloca até o botão CONSULTAR entre frames 44..74 e clica no frame 74
  const cursorProg = interpolate(frame, [42, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - cursorProg, 3);
  const cx = 690 - eased * 255;
  const cy = 345 - eased * 105;
  const clicked = frame >= 74;
  const clickPop = spring({ frame: Math.max(0, frame - 74), fps, config: SPRING_POP });

  const altSpring = spring({ frame: Math.max(0, frame - 118), fps, config: SPRING_CHALK });

  return (
    <ChalkCameraPan from="bottom">
      <SafeStage
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 20,
          paddingBottom: 225,
          gap: 24,
        }}
      >
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_CHALK, fontWeight: 700, fontSize: 82, lineHeight: 0.95, color: C.blue }}>
            Como Consultar
          </div>
          <HandUnderline width={380} color={C.blue} startFrame={10} durationFrames={16} />
        </div>

        {/* Navegador desenhado em giz azul com endereço em destaque amarelo + botão CONSULTAR */}
        <div style={{ position: "relative", width: "100%" }}>
          <svg width="100%" viewBox="0 0 820 390" style={{ display: "block" }}>
            {/* Moldura da janela do navegador */}
            <DrawPath
              d="M20 20 L800 20 L800 366 L20 366 Z"
              length={2300}
              startFrame={6}
              durationFrames={26}
              stroke={C.blue}
              strokeWidth={5.5}
            />
            {/* Barra superior do navegador */}
            <DrawPath d="M20 78 L800 78" length={790} startFrame={16} durationFrames={16} stroke={C.blue} strokeWidth={4} />
            <circle cx={56} cy={49} r={9} fill={C.coral} />
            <circle cx={88} cy={49} r={9} fill={C.yellow} />
            <circle cx={120} cy={49} r={9} fill={C.blue} />

            {/* Barra de URL */}
            <DrawPath
              d="M48 112 L772 112 L772 186 L48 186 Z"
              length={1620}
              startFrame={20}
              durationFrames={20}
              stroke={C.yellow}
              strokeWidth={4.5}
            />
            <text
              x={410}
              y={160}
              textAnchor="middle"
              fill={C.yellow}
              fontFamily={FONT_MONO}
              fontSize={31}
              fontWeight={700}
            >
              mapa-ocorrencias.light.com.br
            </text>

            {/* Botão CONSULTAR */}
            <g transform={`translate(410, 266) scale(${clicked ? 0.94 + 0.08 * clickPop : 1})`}>
              <rect
                x={-165}
                y={-40}
                width={330}
                height={80}
                rx={16}
                fill={clicked ? C.yellow : "rgba(253,224,71,0.15)"}
                stroke={C.yellow}
                strokeWidth={5}
              />
              <text
                x={0}
                y={12}
                textAnchor="middle"
                fill={clicked ? C.boardDeep : C.yellow}
                fontFamily={FONT_BODY}
                fontSize={34}
                fontWeight={800}
                letterSpacing={1.5}
              >
                CONSULTAR
              </text>
            </g>

            {/* Ondas de clique */}
            {clicked && (
              <circle
                cx={435}
                cy={240}
                r={12 + Math.min(48, (frame - 74) * 3)}
                fill="none"
                stroke={C.chalk}
                strokeWidth={3}
                opacity={Math.max(0, 1 - (frame - 74) / 18)}
              />
            )}

            {/* Seta/cursor desenhado clicando */}
            {frame >= 40 && (
              <g transform={`translate(${cx}, ${cy})`}>
                <path
                  d="M0 0 L0 56 L16 42 L30 66 L40 60 L26 36 L46 36 Z"
                  fill={C.chalk}
                  stroke={C.boardDeep}
                  strokeWidth={3.5}
                />
              </g>
            )}
          </svg>
        </div>

        {/* Caminho alternativo pelo site oficial */}
        <div
          style={{
            width: "100%",
            border: "3px dashed rgba(125,211,252,0.55)",
            borderRadius: 18,
            padding: "18px 24px",
            textAlign: "center",
            opacity: altSpring,
            transform: `translateY(${(1 - altSpring) * 16}px)`,
            backgroundColor: "rgba(18, 24, 21, 0.55)",
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: C.blue, fontWeight: 700 }}>
            OU PELO SITE OFICIAL:
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 32, color: C.chalk, fontWeight: 800, marginTop: 6 }}>
            light.com.br → <span style={{ color: C.yellow }}>Ocorrências Emergenciais</span>
          </div>
        </div>
      </SafeStage>
    </ChalkCameraPan>
  );
};

/**
 * CENA 4 (00:21.3–00:31.5 | 640–945 global -> 0–305 local) — CANAIS PARA REGISTRAR CHAMADO
 * "Precisa registrar falta de energia? Use o WhatsApp da Lia no (21) 99981-6059,
 *  o aplicativo ou ligue grátis para 0800 021 0196."
 */
export const CanaisChamadoCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSpring = spring({ frame: Math.max(0, frame - 42), fps, config: SPRING_CHALK });
  const rightSpring = spring({ frame: Math.max(0, frame - 155), fps, config: SPRING_CHALK });

  return (
    <ChalkCameraPan from="left">
      <SafeStage
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 18,
          paddingBottom: 225,
          gap: 22,
        }}
      >
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_CHALK, fontWeight: 700, fontSize: 78, lineHeight: 0.96, color: C.coral }}>
            Registrar Falta de Luz
          </div>
          <HandUnderline width={480} color={C.coral} startFrame={8} durationFrames={16} />
        </div>

        {/* Lousa dividida em 2 blocos desenhados em giz */}
        <div
          style={{
            width: "100%",
            display: "flex",
            gap: 22,
            alignItems: "stretch",
            marginTop: 8,
          }}
        >
          {/* Bloco Esquerdo: WhatsApp da Lia */}
          <div
            style={{
              flex: 1,
              border: `4px dashed ${C.yellow}`,
              borderRadius: 22,
              padding: "24px 18px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              backgroundColor: "rgba(253,224,71,0.06)",
              opacity: leftSpring,
              transform: `translateY(${(1 - leftSpring) * 20}px)`,
            }}
          >
            {/* Balão de WhatsApp desenhado ao vivo */}
            <svg width={140} height={132} viewBox="0 0 140 132">
              <DrawPath
                d="M70 16 C36 16 14 38 14 66 C14 78 19 89 27 98 L18 120 L44 111 C52 114 61 116 70 116 C104 116 126 94 126 66 C126 38 104 16 70 16 Z"
                length={430}
                startFrame={44}
                durationFrames={24}
                stroke={C.yellow}
                strokeWidth={5.5}
              />
              {/* Fone interno do WhatsApp */}
              <DrawPath
                d="M50 48 C48 56 54 70 64 78 C74 86 86 88 92 82 L84 72 L76 76 C70 72 64 66 60 58 L64 52 Z"
                length={180}
                startFrame={60}
                durationFrames={18}
                stroke={C.chalk}
                strokeWidth={4.5}
              />
            </svg>

            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: FONT_CHALK, fontWeight: 700, fontSize: 52, color: C.yellow, lineHeight: 0.95 }}>
                WhatsApp da Lia
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: 32,
                  color: C.chalk,
                  lineHeight: 1.25,
                }}
              >
                (21) 99981-6059
              </div>
            </div>
          </div>

          {/* Bloco Direito: Telefone 0800 + Ícone de App */}
          <div
            style={{
              flex: 1,
              border: `4px dashed ${C.blue}`,
              borderRadius: 22,
              padding: "24px 18px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              backgroundColor: "rgba(125,211,252,0.06)",
              opacity: rightSpring,
              transform: `translateY(${(1 - rightSpring) * 20}px)`,
            }}
          >
            {/* Telefone + Celular App desenhados ao vivo */}
            <svg width={180} height={132} viewBox="0 0 180 132">
              {/* Celular (App) */}
              <DrawPath
                d="M22 18 L82 18 L82 114 L22 114 Z"
                length={320}
                startFrame={156}
                durationFrames={20}
                stroke={C.blue}
                strokeWidth={5}
              />
              <DrawPath d="M44 102 L60 102" length={30} startFrame={170} durationFrames={8} stroke={C.chalk} strokeWidth={4} />
              <text x={52} y={70} textAnchor="middle" fill={C.yellow} fontFamily={FONT_MONO} fontSize={18} fontWeight={700}>
                APP
              </text>
              {/* Telefone 0800 */}
              <DrawPath
                d="M108 32 C104 54 114 82 134 98 C144 106 156 108 164 100 L152 84 L142 90 C134 84 126 72 122 58 L130 50 L120 30 Z"
                length={260}
                startFrame={168}
                durationFrames={24}
                stroke={C.chalk}
                strokeWidth={5}
              />
            </svg>

            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: FONT_CHALK, fontWeight: 700, fontSize: 50, color: C.blue, lineHeight: 0.95 }}>
                App &amp; Ligação Grátis
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: 32,
                  color: C.chalk,
                  lineHeight: 1.25,
                }}
              >
                0800 021 0196
              </div>
            </div>
          </div>
        </div>
      </SafeStage>
    </ChalkCameraPan>
  );
};

/**
 * CENA 5 (00:31.5–00:35.0 | 945–1050 global -> 0–105 local) — FECHAMENTO / UTILIDADE PÚBLICA
 * "Salve esse vídeo para ter o link e os contatos sempre à mão quando precisar."
 */
export const FechamentoSalveCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const btnSpring = spring({ frame: Math.max(0, frame - 22), fps, config: SPRING_POP });
  const pulse = frame >= 36 ? 1 + 0.03 * Math.sin(((frame - 36) / 10) * Math.PI * 2) : 1;

  const items = [
    { tag: "MAPA", val: "mapa-ocorrencias.light.com.br", color: C.blue },
    { tag: "WHATSAPP LIA", val: "(21) 99981-6059", color: C.yellow },
    { tag: "LIGAÇÃO GRÁTIS", val: "0800 021 0196", color: C.coral },
  ];

  return (
    <ChalkCameraPan from="zoomOut">
      <SafeStage
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 18,
          paddingBottom: 225,
          gap: 22,
        }}
      >
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_CHALK, fontWeight: 700, fontSize: 78, lineHeight: 0.95, color: C.chalk }}>
            Resumo na Lousa
          </div>
          <HandUnderline width={400} color={C.yellow} startFrame={6} durationFrames={14} />
        </div>

        {/* Cartão de pontos-chave organizados na lousa */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            border: "3.5px dashed rgba(244,244,240,0.45)",
            borderRadius: 20,
            padding: "22px 24px",
            backgroundColor: "rgba(18, 24, 21, 0.62)",
          }}
        >
          {items.map((it) => (
            <div
              key={it.tag}
              style={{
                display: "flex",
                flexDirection: "column",
                borderLeft: `6px solid ${it.color}`,
                paddingLeft: 18,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: it.color }}>
                {it.tag}
              </span>
              <span style={{ fontFamily: FONT_BODY, fontSize: 33, fontWeight: 800, color: C.chalk, marginTop: 2 }}>
                {it.val}
              </span>
            </div>
          ))}
        </div>

        {/* Botão desenhado em giz amarelo: SALVE E COMPARTILHE */}
        <div
          style={{
            marginTop: 8,
            position: "relative",
            width: "92%",
            padding: "22px 28px",
            textAlign: "center",
            border: `5px solid ${C.yellow}`,
            borderRadius: 20,
            backgroundColor: "rgba(253,224,71,0.16)",
            boxShadow: "0 12px 28px rgba(0,0,0,0.4)",
            opacity: btnSpring,
            transform: `scale(${(0.7 + 0.3 * btnSpring) * pulse})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_CHALK,
              fontWeight: 700,
              fontSize: 66,
              lineHeight: 0.95,
              color: C.yellow,
            }}
          >
            SALVE E COMPARTILHE ★
          </div>
        </div>
      </SafeStage>
    </ChalkCameraPan>
  );
};
