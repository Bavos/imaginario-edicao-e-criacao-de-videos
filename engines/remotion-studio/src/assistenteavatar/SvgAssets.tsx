import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_DISPLAY, PALETTE } from "./constants";

/* =========================================================================
 * CENA 1: Relógio acelerando + Cards de tarefas em caos + Mascote Robô IA
 * ========================================================================= */

export const ClockChaosSvg: React.FC<{ spinDeg: number; size?: number }> = ({
  spinDeg,
  size = 210,
}) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    {/* Sombra sólida Neo-Blockbuster */}
    <circle cx={106} cy={108} r={82} fill={PALETTE.ink} />
    <circle cx={100} cy={100} r={82} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={10} />
    {/* Arcos de movimento */}
    <path
      d="M 18 100 A 82 82 0 0 1 56 30"
      fill="none"
      stroke={PALETTE.coral}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d="M 182 100 A 82 82 0 0 1 144 170"
      fill="none"
      stroke={PALETTE.coral}
      strokeWidth={7}
      strokeLinecap="round"
    />
    {/* Marcações das horas */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((ang) => (
      <line
        key={ang}
        x1={100}
        y1={30}
        x2={100}
        y2={ang % 90 === 0 ? 44 : 38}
        stroke={PALETTE.ink}
        strokeWidth={ang % 90 === 0 ? 7 : 4}
        strokeLinecap="round"
        transform={`rotate(${ang} 100 100)`}
      />
    ))}
    {/* Ponteiro rápido dos minutos */}
    <g transform={`rotate(${spinDeg} 100 100)`}>
      <line x1={100} y1={100} x2={100} y2={42} stroke={PALETTE.coral} strokeWidth={10} strokeLinecap="round" />
    </g>
    {/* Ponteiro das horas */}
    <g transform={`rotate(${spinDeg / 6} 100 100)`}>
      <line x1={100} y1={100} x2={136} y2={100} stroke={PALETTE.ink} strokeWidth={10} strokeLinecap="round" />
    </g>
    <circle cx={100} cy={100} r={11} fill={PALETTE.sun} stroke={PALETTE.ink} strokeWidth={6} />
  </svg>
);

export const ChaosTaskCardSvg: React.FC<{
  title: string;
  tag: string;
  accent: string;
  width?: number;
}> = ({ title, tag, accent, width = 360 }) => (
  <svg width={width} height={96} viewBox={`0 0 ${width} 96`}>
    <rect x={8} y={10} width={width - 12} height={82} rx={18} fill={PALETTE.ink} />
    <rect
      x={2}
      y={2}
      width={width - 12}
      height={82}
      rx={18}
      fill={PALETTE.white}
      stroke={PALETTE.ink}
      strokeWidth={5}
    />
    <rect x={18} y={20} width={14} height={46} rx={7} fill={accent} />
    <text
      x={48}
      y={44}
      fill={PALETTE.ink}
      fontFamily={FONT_DISPLAY}
      fontSize={26}
      fontWeight={800}
    >
      {title}
    </text>
    <text
      x={48}
      y={70}
      fill={accent}
      fontFamily={FONT_BODY}
      fontSize={24}
      fontWeight={700}
    >
      {tag}
    </text>
  </svg>
);

export const RobotAssistantMascotSvg: React.FC<{
  bobY?: number;
  waveDeg?: number;
  size?: number;
}> = ({ bobY = 0, waveDeg = 0, size = 340 }) => (
  <svg width={size} height={size} viewBox="0 0 320 320" style={{ transform: `translateY(${bobY}px)` }}>
    {/* Halo alegre */}
    <circle cx={160} cy={160} r={138} fill="rgba(255,255,255,0.22)" />
    <circle cx={160} cy={160} r={116} fill="rgba(250,204,21,0.32)" />
    {/* Antena com brilho */}
    <line x1={160} y1={78} x2={160} y2={42} stroke={PALETTE.ink} strokeWidth={10} strokeLinecap="round" />
    <circle cx={160} cy={34} r={18} fill={PALETTE.sun} stroke={PALETTE.ink} strokeWidth={7} />
    {/* Braço acenando */}
    <g transform={`rotate(${waveDeg} 74 205)`}>
      <rect x={28} y={182} width={52} height={28} rx={14} fill={PALETTE.purple} stroke={PALETTE.ink} strokeWidth={7} />
      <circle cx={30} cy={196} r={16} fill={PALETTE.mint} stroke={PALETTE.ink} strokeWidth={6} />
    </g>
    {/* Braço direito */}
    <rect x={240} y={188} width={48} height={26} rx={13} fill={PALETTE.purple} stroke={PALETTE.ink} strokeWidth={7} />
    <circle cx={288} cy={201} r={15} fill={PALETTE.sky} stroke={PALETTE.ink} strokeWidth={6} />
    {/* Sombra do corpo */}
    <rect x={76} y={90} width={180} height={152} rx={44} fill={PALETTE.ink} />
    {/* Cabeça principal */}
    <rect x={68} y={80} width={180} height={152} rx={44} fill={PALETTE.purple} stroke={PALETTE.ink} strokeWidth={10} />
    {/* Orelhas laterais */}
    <rect x={44} y={132} width={28} height={54} rx={12} fill={PALETTE.sky} stroke={PALETTE.ink} strokeWidth={7} />
    <rect x={244} y={132} width={28} height={54} rx={12} fill={PALETTE.sky} stroke={PALETTE.ink} strokeWidth={7} />
    {/* Visor escuro amigável */}
    <rect x={92} y={108} width={132} height={84} rx={24} fill={PALETTE.ink} />
    {/* Olhos felizes */}
    <circle cx={130} cy={145} r={14} fill={PALETTE.sky} />
    <circle cx={134} cy={140} r={5} fill={PALETTE.white} />
    <circle cx={186} cy={145} r={14} fill={PALETTE.sky} />
    <circle cx={190} cy={140} r={5} fill={PALETTE.white} />
    {/* Sorriso */}
    <path
      d="M 134 166 Q 158 186 182 166"
      fill="none"
      stroke={PALETTE.mint}
      strokeWidth={7}
      strokeLinecap="round"
    />
    {/* Base / peito */}
    <rect x={106} y={242} width={104} height={48} rx={22} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={8} />
    <circle cx={136} cy={266} r={9} fill={PALETTE.coral} />
    <circle cx={158} cy={266} r={9} fill={PALETTE.sun} />
    <circle cx={180} cy={266} r={9} fill={PALETTE.mint} />
  </svg>
);

/* =========================================================================
 * CENA 2: Etiquetas de preço subindo ($$$) + Cadeado de Cota Travada
 * ========================================================================= */

export const PriceTagStackSvg: React.FC<{ progress: number }> = ({ progress }) => {
  const tags = [
    { label: "$", val: "R$ 99", y: 120, color: PALETTE.sun, showAt: 0.05 },
    { label: "$$", val: "R$ 249", y: 68, color: "#F97316", showAt: 0.35 },
    { label: "$$$", val: "R$ 590+", y: 14, color: PALETTE.coral, showAt: 0.65 },
  ];
  return (
    <svg width={320} height={210} viewBox="0 0 320 210">
      {tags.map((t, i) => {
        const p = interpolate(progress, [t.showAt, t.showAt + 0.28], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const yPos = t.y + (1 - p) * 28;
        return (
          <g key={t.label} opacity={p} transform={`translate(${i * 18} ${yPos}) rotate(${(i - 1) * 3} 140 36)`}>
            <rect x={6} y={8} width={250} height={64} rx={16} fill={PALETTE.ink} />
            <rect x={0} y={0} width={250} height={64} rx={16} fill={t.color} stroke={PALETTE.ink} strokeWidth={6} />
            <circle cx={28} cy={32} r={9} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={4} />
            <text
              x={52}
              y={42}
              fill={i === 2 ? PALETTE.white : PALETTE.ink}
              fontFamily={FONT_DISPLAY}
              fontSize={32}
              fontWeight={900}
            >
              {t.label}  {t.val}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const PadlockAlertSvg: React.FC<{ locked: boolean; size?: number }> = ({
  locked,
  size = 128,
}) => {
  const color = locked ? PALETTE.coral : PALETTE.mint;
  const shackleY = locked ? 0 : -14;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <g transform={`translate(0 ${shackleY})`}>
        <path
          d="M 36 54 V 36 A 24 24 0 0 1 84 36 V 54"
          fill="none"
          stroke={PALETTE.ink}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M 36 54 V 36 A 24 24 0 0 1 84 36 V 54"
          fill="none"
          stroke={PALETTE.white}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>
      <rect x={24} y={54} width={78} height={58} rx={14} fill={PALETTE.ink} />
      <rect x={18} y={48} width={78} height={58} rx={14} fill={color} stroke={PALETTE.ink} strokeWidth={7} />
      <circle cx={57} cy={73} r={10} fill={PALETTE.white} />
      <rect x={53} y={76} width={8} height={16} rx={4} fill={PALETTE.white} />
    </svg>
  );
};

/* =========================================================================
 * CENA 3: Navegador estilizado + Agente IA + Cursor animado
 * ========================================================================= */

export const AnimatedCursorSvg: React.FC<{
  x: number;
  y: number;
  clickRipple?: number;
}> = ({ x, y, clickRipple = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {clickRipple > 0 && clickRipple < 1 && (
      <circle
        cx={4}
        cy={4}
        r={10 + clickRipple * 44}
        fill="none"
        stroke={PALETTE.sun}
        strokeWidth={6 * (1 - clickRipple)}
        opacity={1 - clickRipple}
      />
    )}
    <path
      d="M 0 0 L 0 46 L 13 35 L 24 54 L 34 48 L 23 30 L 38 28 Z"
      fill={PALETTE.white}
      stroke={PALETTE.ink}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  </g>
);

export const BrowserMockupSvg: React.FC<{
  cursorX: number;
  cursorY: number;
  ripple1: number;
  ripple2: number;
  btn1Active: boolean;
  btn2Active: boolean;
}> = ({ cursorX, cursorY, ripple1, ripple2, btn1Active, btn2Active }) => (
  <svg width={840} height={470} viewBox="0 0 840 470" style={{ overflow: "visible" }}>
    {/* Sombra sólida */}
    <rect x={12} y={14} width={820} height={446} rx={28} fill={PALETTE.ink} />
    {/* Corpo do navegador */}
    <rect x={0} y={0} width={820} height={446} rx={28} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={8} />
    {/* Barra superior */}
    <rect x={4} y={4} width={812} height={68} rx={24} fill="#E2E8F0" />
    <rect x={4} y={44} width={812} height={28} fill="#E2E8F0" />
    <line x1={0} y1={72} x2={820} y2={72} stroke={PALETTE.ink} strokeWidth={6} />
    {/* Bolinhas janela */}
    <circle cx={38} cy={38} r={11} fill={PALETTE.coral} stroke={PALETTE.ink} strokeWidth={4} />
    <circle cx={72} cy={38} r={11} fill={PALETTE.sun} stroke={PALETTE.ink} strokeWidth={4} />
    <circle cx={106} cy={38} r={11} fill={PALETTE.mint} stroke={PALETTE.ink} strokeWidth={4} />
    {/* Barra de endereço */}
    <rect x={144} y={18} width={450} height={40} rx={20} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={4} />
    <text x={172} y={46} fill={PALETTE.ink} fontFamily={FONT_BODY} fontSize={24} fontWeight={700}>
      studio.youtube.com/channel
    </text>
    {/* Selo verde SESSÃO LOGADA */}
    <rect x={608} y={16} width={196} height={44} rx={22} fill={PALETTE.mint} stroke={PALETTE.ink} strokeWidth={4} />
    <circle cx={630} cy={38} r={7} fill={PALETTE.white} />
    <text x={645} y={46} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={24} fontWeight={800}>
      LOGADO
    </text>

    {/* Conteúdo interno simulado */}
    <rect x={32} y={102} width={220} height={310} rx={20} fill="#F1F5F9" stroke={PALETTE.ink} strokeWidth={4} />
    <rect x={56} y={128} width={172} height={44} rx={12} fill={PALETTE.royal} />
    <text x={74} y={158} fill={PALETTE.white} fontFamily={FONT_DISPLAY} fontSize={24} fontWeight={700}>
      Painel
    </text>
    <rect x={56} y={190} width={172} height={44} rx={12} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={3} />
    <text x={74} y={220} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={24} fontWeight={700}>
      Vídeos
    </text>
    <rect x={56} y={252} width={172} height={44} rx={12} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={3} />
    <text x={74} y={282} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={24} fontWeight={700}>
      Analytics
    </text>

    {/* Painel principal à direita */}
    <rect x={278} y={102} width={510} height={138} rx={20} fill="#EFF6FF" stroke={PALETTE.ink} strokeWidth={4} />
    <text x={306} y={146} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={28} fontWeight={800}>
      Pronto para enviar vídeo
    </text>
    <rect
      x={306}
      y={166}
      width={240}
      height={54}
      rx={14}
      fill={btn1Active ? PALETTE.mint : PALETTE.coral}
      stroke={PALETTE.ink}
      strokeWidth={5}
    />
    <text
      x={338}
      y={202}
      fill={PALETTE.white}
      fontFamily={FONT_DISPLAY}
      fontSize={25}
      fontWeight={800}
    >
      {btn1Active ? "✓ ABRINDO..." : "CRIAR UPLOAD"}
    </text>

    {/* Segundo botão / cartão */}
    <rect x={278} y={266} width={510} height={146} rx={20} fill="#F8FAFC" stroke={PALETTE.ink} strokeWidth={4} />
    <text x={306} y={310} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={26} fontWeight={800}>
      Perfil ativo no navegador
    </text>
    <rect x={306} y={332} width={220} height={54} rx={14} fill={btn2Active ? PALETTE.sun : PALETTE.sky} stroke={PALETTE.ink} strokeWidth={5} />
    <text x={332} y={368} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={24} fontWeight={800}>
      {btn2Active ? "✓ PRÓXIMO" : "VERIFICAR"}
    </text>
    <rect x={552} y={332} width={206} height={54} rx={14} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={4} />
    <text x={580} y={368} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={24} fontWeight={700}>
      0 API Keys
    </text>

    {/* Cursor humano animado */}
    <AnimatedCursorSvg x={cursorX} y={cursorY} clickRipple={ripple1 > 0 && ripple1 < 1 ? ripple1 : ripple2} />
  </svg>
);

/* =========================================================================
 * CENA 4: Pesquisa — Busca, Mini-gráficos de referência, Heatmap de Horário
 * ========================================================================= */

export const SearchBarMiniSvg: React.FC<{ typedText: string; showCaret: boolean }> = ({
  typedText,
  showCaret,
}) => (
  <svg width={780} height={74} viewBox="0 0 780 74">
    <rect x={0} y={4} width={776} height={66} rx={33} fill="#F1F5F9" stroke={PALETTE.ink} strokeWidth={5} />
    {/* Lupa */}
    <circle cx={44} cy={35} r={14} fill="none" stroke={PALETTE.purple} strokeWidth={6} />
    <line x1={54} y1={45} x2={66} y2={57} stroke={PALETTE.purple} strokeWidth={6} strokeLinecap="round" />
    <text x={88} y={46} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={28} fontWeight={700}>
      {typedText}
      {showCaret ? "|" : ""}
    </text>
  </svg>
);

export const ReferenceChartMiniSvg: React.FC<{ grow: number }> = ({ grow }) => {
  const cards = [
    { label: "Canal A", heights: [24, 42, 68, 86], color: PALETTE.sky },
    { label: "Canal B", heights: [32, 54, 60, 92], color: PALETTE.purple },
    { label: "Canal C", heights: [20, 48, 76, 98], color: PALETTE.coral },
  ];
  return (
    <svg width={780} height={138} viewBox="0 0 780 138">
      {cards.map((c, idx) => (
        <g key={c.label} transform={`translate(${idx * 268} 0)`}>
          <rect x={0} y={0} width={244} height={134} rx={18} fill="#F8FAFC" stroke={PALETTE.ink} strokeWidth={4} />
          <text x={18} y={36} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={25} fontWeight={800}>
            {c.label}
          </text>
          {c.heights.map((h, bi) => {
            const hh = Math.max(8, h * 0.72 * grow);
            return (
              <rect
                key={bi}
                x={26 + bi * 48}
                y={116 - hh}
                width={32}
                height={hh}
                rx={6}
                fill={bi === 3 ? PALETTE.mint : c.color}
                stroke={PALETTE.ink}
                strokeWidth={3}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
};

export const HeatmapClockMiniSvg: React.FC<{ highlight: number }> = ({ highlight }) => {
  const slots = [
    { hr: "09h", lvl: 0.3 },
    { hr: "12h", lvl: 0.55 },
    { hr: "15h", lvl: 0.45 },
    { hr: "18h", lvl: 0.78 },
    { hr: "20h", lvl: 1.0 },
    { hr: "22h", lvl: 0.6 },
  ];
  return (
    <svg width={780} height={126} viewBox="0 0 780 126">
      {slots.map((s, idx) => {
        const isPeak = s.lvl === 1.0;
        const fill = isPeak
          ? highlight > 0.3
            ? PALETTE.mint
            : PALETTE.sun
          : s.lvl > 0.65
          ? PALETTE.sun
          : "#E2E8F0";
        const scaleY = isPeak ? 1 + 0.08 * highlight : 1;
        return (
          <g key={s.hr} transform={`translate(${idx * 130} 0)`}>
            <rect
              x={4}
              y={isPeak ? 14 - (scaleY - 1) * 40 : 28}
              width={116}
              height={isPeak ? 74 * scaleY : 58}
              rx={16}
              fill={fill}
              stroke={PALETTE.ink}
              strokeWidth={isPeak ? 6 : 4}
            />
            <text
              x={62}
              y={isPeak ? 62 : 66}
              textAnchor="middle"
              fill={PALETTE.ink}
              fontFamily={FONT_DISPLAY}
              fontSize={28}
              fontWeight={900}
            >
              {s.hr}
            </text>
            {isPeak && (
              <text
                x={62}
                y={114}
                textAnchor="middle"
                fill={PALETTE.mint}
                fontFamily={FONT_DISPLAY}
                fontSize={24}
                fontWeight={900}
              >
                ★ PICO
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/* =========================================================================
 * CENA 5: Upload Studio Mockup + Escudo Verde de Revisão Humana
 * ========================================================================= */

export const ShieldCheckSvg: React.FC<{ size?: number; checkProg?: number }> = ({
  size = 112,
  checkProg = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 120 120">
    <path
      d="M 60 12 L 104 28 V 62 C 104 88 84 106 60 116 C 36 106 16 88 16 62 V 28 Z"
      fill={PALETTE.ink}
      transform="translate(4 5)"
    />
    <path
      d="M 60 10 L 104 26 V 60 C 104 86 84 104 60 114 C 36 104 16 86 16 60 V 26 Z"
      fill={PALETTE.mint}
      stroke={PALETTE.ink}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    <path
      d="M 38 62 L 54 78 L 84 46"
      fill="none"
      stroke={PALETTE.white}
      strokeWidth={11}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={80}
      strokeDashoffset={80 * (1 - checkProg)}
    />
  </svg>
);

export const UploadStudioMockupSvg: React.FC<{
  uploadPct: number;
  titleText: string;
  descText: string;
  selectedOption: "publico" | "nao_listado" | "privado";
  cursorX: number;
  cursorY: number;
  clickRipple: number;
}> = ({ uploadPct, titleText, descText, selectedOption, cursorX, cursorY, clickRipple }) => {
  const pctClamped = Math.round(Math.max(0, Math.min(100, uploadPct)));
  const options: Array<{ key: "publico" | "nao_listado" | "privado"; label: string; x: number }> = [
    { key: "publico", label: "Público", x: 34 },
    { key: "nao_listado", label: "Não listado", x: 288 },
    { key: "privado", label: "Privado", x: 586 },
  ];

  return (
    <svg width={840} height={630} viewBox="0 0 840 630" style={{ overflow: "visible" }}>
      <rect x={12} y={14} width={820} height={600} rx={30} fill={PALETTE.ink} />
      <rect x={0} y={0} width={820} height={600} rx={30} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={8} />

      {/* Cabeçalho do modal */}
      <text x={36} y={56} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={32} fontWeight={900}>
        Envio do Vídeo
      </text>
      <text x={782} y={56} textAnchor="end" fill={PALETTE.mint} fontFamily={FONT_DISPLAY} fontSize={32} fontWeight={900}>
        {pctClamped}%
      </text>

      {/* Barra de progresso 0% -> 100% */}
      <rect x={36} y={76} width={748} height={32} rx={16} fill="#E2E8F0" stroke={PALETTE.ink} strokeWidth={4} />
      <rect
        x={40}
        y={80}
        width={Math.max(12, 740 * (pctClamped / 100))}
        height={24}
        rx={12}
        fill={pctClamped >= 100 ? PALETTE.mint : PALETTE.royal}
      />

      {/* Campo Título */}
      <text x={36} y={152} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={26} fontWeight={800}>
        Título
      </text>
      <rect x={36} y={168} width={748} height={74} rx={16} fill="#F8FAFC" stroke={PALETTE.ink} strokeWidth={5} />
      <text x={58} y={216} fill={PALETTE.ink} fontFamily={FONT_BODY} fontSize={28} fontWeight={700}>
        {titleText}
      </text>

      {/* Campo Descrição */}
      <text x={36} y={288} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={26} fontWeight={800}>
        Descrição
      </text>
      <rect x={36} y={304} width={748} height={116} rx={16} fill="#F8FAFC" stroke={PALETTE.ink} strokeWidth={5} />
      <text x={58} y={352} fill={PALETTE.ink} fontFamily={FONT_BODY} fontSize={25} fontWeight={600}>
        {descText}
      </text>
      <rect x={58} y={376} width={340} height={18} rx={9} fill="#CBD5E1" />

      {/* Seletor de Visibilidade */}
      <text x={36} y={468} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={26} fontWeight={800}>
        Visibilidade
      </text>
      {options.map((opt) => {
        const w = opt.key === "nao_listado" ? 276 : 230;
        const active = selectedOption === opt.key;
        const isSafe = opt.key === "nao_listado";
        return (
          <g key={opt.key}>
            <rect
              x={opt.x}
              y={488}
              width={w}
              height={76}
              rx={18}
              fill={active ? (isSafe ? PALETTE.mint : PALETTE.sun) : "#F1F5F9"}
              stroke={PALETTE.ink}
              strokeWidth={active ? 7 : 4}
            />
            <text
              x={opt.x + w / 2}
              y={536}
              textAnchor="middle"
              fill={PALETTE.ink}
              fontFamily={FONT_DISPLAY}
              fontSize={28}
              fontWeight={900}
            >
              {active && isSafe ? "✓ " : ""}
              {opt.label}
            </text>
          </g>
        );
      })}

      {/* Cursor deslizando para Não listado */}
      <AnimatedCursorSvg x={cursorX} y={cursorY} clickRipple={clickRipple} />
    </svg>
  );
};

/* =========================================================================
 * CENA 6: Barra de comando ("1 comando") + onda circular -> Check verde
 * ========================================================================= */

export const CommandBarSvg: React.FC<{ typed: string; waveProgress: number; checkProgress: number }> = ({
  typed,
  waveProgress,
  checkProgress,
}) => (
  <svg width={820} height={138} viewBox="0 0 820 138" style={{ overflow: "visible" }}>
    {/* Onda circular expandindo */}
    {waveProgress > 0 && waveProgress < 1 && (
      <circle
        cx={736}
        cy={64}
        r={32 + waveProgress * 220}
        fill="none"
        stroke={PALETTE.sun}
        strokeWidth={12 * (1 - waveProgress)}
        opacity={1 - waveProgress}
      />
    )}
    <rect x={10} y={14} width={800} height={106} rx={53} fill={PALETTE.ink} />
    <rect x={0} y={4} width={800} height={106} rx={53} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={8} />
    {/* Prompt glyph */}
    <text x={44} y={70} fill={PALETTE.purple} fontFamily={FONT_DISPLAY} fontSize={40} fontWeight={900}>
      &gt;_
    </text>
    <text x={112} y={70} fill={PALETTE.ink} fontFamily={FONT_DISPLAY} fontSize={36} fontWeight={800}>
      {typed}
    </text>
    {/* Botão que se transforma em Check Verde */}
    <circle
      cx={736}
      cy={57}
      r={38}
      fill={checkProgress > 0.2 ? PALETTE.mint : PALETTE.coral}
      stroke={PALETTE.ink}
      strokeWidth={6}
    />
    {checkProgress > 0.2 ? (
      <path
        d="M 718 57 L 731 71 L 756 44"
        fill="none"
        stroke={PALETTE.white}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={64}
        strokeDashoffset={64 * (1 - checkProgress)}
      />
    ) : (
      <path d="M 726 41 L 752 57 L 726 73 Z" fill={PALETTE.white} />
    )}
  </svg>
);
