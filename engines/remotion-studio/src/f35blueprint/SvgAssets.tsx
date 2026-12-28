import React from "react";
import { PALETTE } from "./constants";

interface DrawProps {
  progress?: number; // 0..1 for strokeDashoffset drawing
  accent?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Silhueta técnica superior do Lockheed Martin F-35 Lightning II (100% vetorial)
 */
export const F35TopBlueprint: React.FC<DrawProps> = ({
  progress = 1,
  accent = PALETTE.cyan,
  style,
}) => {
  const dash = 1400;
  const offset = dash * (1 - Math.max(0, Math.min(1, progress)));

  return (
    <svg
      viewBox="0 0 600 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", overflow: "visible", ...style }}
    >
      {/* Retícula central */}
      <line x1="300" y1="8" x2="300" y2="512" stroke={PALETTE.grid} strokeWidth="1.5" strokeDasharray="8 8" />
      <line x1="20" y1="275" x2="580" y2="275" stroke={PALETTE.grid} strokeWidth="1.5" strokeDasharray="8 8" />
      <circle cx="300" cy="275" r="205" stroke={PALETTE.grid} strokeWidth="1.2" strokeDasharray="6 10" />
      <circle cx="300" cy="275" r="140" stroke="rgba(56,189,248,0.18)" strokeWidth="1" />

      {/* Contorno principal furtivo do F-35 */}
      <path
        d="M300 22
           L318 68
           L332 132
           L356 150
           L364 198
           L538 308
           L538 342
           L382 332
           L368 368
           L464 432
           L456 462
           L354 432
           L340 462
           L324 446
           L322 480
           L278 480
           L276 446
           L260 462
           L246 432
           L144 462
           L136 432
           L232 368
           L218 332
           L62 342
           L62 308
           L236 198
           L244 150
           L268 132
           L282 68 Z"
        fill="rgba(56,189,248,0.08)"
        stroke={accent}
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeDasharray={dash}
        strokeDashoffset={offset}
      />

      {/* Linhas internas de painel furtivo (serrilhado RAM) */}
      <path
        d="M300 22 L300 480
           M282 128 L244 218 L120 318
           M318 128 L356 218 L480 318
           M244 265 L292 248 L308 248 L356 265
           M256 320 L292 334 L308 334 L344 320
           M246 392 L292 380 L308 380 L354 392"
        stroke={accent}
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeDasharray="6 6"
      />

      {/* Canopy em bolha */}
      <path
        d="M300 84 C316 84 324 114 324 152 C324 184 313 196 300 196 C287 196 276 184 276 152 C276 114 284 84 300 84 Z"
        fill="rgba(56,189,248,0.22)"
        stroke={PALETTE.text}
        strokeWidth="2.2"
      />
      <path
        d="M288 112 Q300 100 312 112"
        stroke={PALETTE.text}
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />

      {/* Derivadores verticais duplos inclinados */}
      <path d="M250 388 L216 446 L236 452 L264 398 Z" fill="rgba(56,189,248,0.16)" stroke={accent} strokeWidth="2" />
      <path d="M350 388 L384 446 L364 452 L336 398 Z" fill="rgba(56,189,248,0.16)" stroke={accent} strokeWidth="2" />

      {/* Bocal serrilhado F135 */}
      <path
        d="M278 468 L284 490 L292 482 L300 494 L308 482 L316 490 L322 468"
        fill="rgba(245,158,11,0.2)"
        stroke={PALETTE.amber}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Eixos de cota */}
      <line x1="62" y1="364" x2="538" y2="364" stroke={PALETTE.amber} strokeOpacity="0.6" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="62" cy="364" r="3.5" fill={PALETTE.amber} />
      <circle cx="538" cy="364" r="3.5" fill={PALETTE.amber} />
    </svg>
  );
};

/**
 * Ícone técnico lateral simplificado para as 3 variantes (A / B / C)
 */
export const F35VariantIcon: React.FC<{ variant: "A" | "B" | "C"; accent?: string }> = ({
  variant,
  accent = PALETTE.cyan,
}) => (
  <svg viewBox="0 0 180 96" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 156, height: 84 }}>
    {/* Corpo lateral */}
    <path
      d="M14 54 L64 46 L76 34 C86 30 100 32 108 42 L150 46 L166 28 L172 30 L166 56 L172 60 L158 64 L54 64 L14 58 Z"
      fill="rgba(56,189,248,0.14)"
      stroke={accent}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Canopy */}
    <path d="M74 44 C82 32 98 32 106 44 Z" fill="rgba(241,245,249,0.28)" stroke={PALETTE.text} strokeWidth="1.6" />

    {variant === "A" && (
      <>
        {/* Pista convencional */}
        <line x1="8" y1="78" x2="172" y2="78" stroke={PALETTE.textMuted} strokeWidth="2" strokeDasharray="10 6" />
        <path d="M126 56 L154 56" stroke={accent} strokeWidth="2.4" markerEnd="none" />
        <polygon points="158,56 148,51 148,61" fill={accent} />
      </>
    )}
    {variant === "B" && (
      <>
        {/* Empuxo vertical STOVL */}
        <path d="M98 66 L98 88" stroke={PALETTE.amber} strokeWidth="3" />
        <polygon points="98,92 92,82 104,82" fill={PALETTE.amber} />
        <path d="M150 66 L150 88" stroke={PALETTE.amber} strokeWidth="3" />
        <polygon points="150,92 144,82 156,82" fill={PALETTE.amber} />
        <line x1="68" y1="90" x2="170" y2="90" stroke={PALETTE.textMuted} strokeWidth="1.5" strokeDasharray="5 4" />
      </>
    )}
    {variant === "C" && (
      <>
        {/* Convés porta-aviões + gancho de parada */}
        <line x1="12" y1="78" x2="170" y2="78" stroke={PALETTE.cyan} strokeWidth="2.5" />
        <path d="M138 64 L126 78" stroke={PALETTE.amber} strokeWidth="2.6" />
        <circle cx="126" cy="78" r="4" fill={PALETTE.amber} />
        <line x1="28" y1="72" x2="160" y2="72" stroke={PALETTE.grid} strokeWidth="1.4" strokeDasharray="8 6" />
      </>
    )}
  </svg>
);

/**
 * Vista explodida 2.5D simplificada para Scene4 (fuselagem, asas, aviônica, motor)
 */
export const F35ExplodedSvg: React.FC<{ explode: number; accent?: string }> = ({
  explode,
  accent = PALETTE.cyan,
}) => {
  const spread = Math.max(0, Math.min(1, explode));
  const dy = spread * 34;

  return (
    <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      {/* Eixo isométrico de montagem */}
      <line x1="70" y1="210" x2="570" y2="120" stroke={PALETTE.amber} strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="8 8" />

      {/* Módulo traseiro / Motor */}
      <g transform={`translate(${spread * 52}, ${-spread * 16})`}>
        <ellipse cx="470" cy="145" rx="34" ry="26" fill="rgba(239,68,68,0.18)" stroke={PALETTE.coral} strokeWidth="2.6" />
        <rect x="415" y="120" width="56" height="50" fill="rgba(239,68,68,0.14)" stroke={PALETTE.coral} strokeWidth="2.4" />
        <line x1="430" y1="120" x2="430" y2="170" stroke={PALETTE.amber} strokeWidth="1.6" />
        <line x1="450" y1="120" x2="450" y2="170" stroke={PALETTE.amber} strokeWidth="1.6" />
      </g>

      {/* Asas centrais */}
      <g transform={`translate(0, ${-dy * 0.4})`}>
        <path
          d="M210 175 L350 92 L410 105 L292 225 Z"
          fill="rgba(56,189,248,0.10)"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M245 200 L420 265 L446 238 L330 165 Z"
          fill="rgba(56,189,248,0.12)"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Fuselagem principal */}
      <g transform={`translate(${-spread * 18}, ${dy * 0.2})`}>
        <path
          d="M115 210 L238 148 L398 138 L422 156 L402 186 L256 216 Z"
          fill="rgba(7,26,47,0.88)"
          stroke={accent}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Radar/Cone frontal destacado */}
        <path
          d="M115 210 L176 178 L184 206 Z"
          fill="rgba(245,158,11,0.22)"
          stroke={PALETTE.amber}
          strokeWidth="2.2"
        />
      </g>

      {/* Canopy separado acima */}
      <g transform={`translate(${-spread * 28}, ${-dy * 1.1})`}>
        <path
          d="M212 135 C235 104 282 100 308 122 L288 136 Z"
          fill="rgba(56,189,248,0.28)"
          stroke={PALETTE.text}
          strokeWidth="2"
        />
        <line x1="258" y1="132" x2="258" y2={155 + dy} stroke={PALETTE.textMuted} strokeWidth="1.2" strokeDasharray="4 4" />
      </g>
    </svg>
  );
};

/**
 * Corte esquemático do motor Pratt & Whitney F135 (Scene5)
 */
export const F135EngineSvg: React.FC<{ pulse?: number }> = ({ pulse = 0 }) => {
  const glow = 0.25 + 0.18 * Math.sin(pulse * 0.25);

  return (
    <svg viewBox="0 0 560 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      {/* Contorno da turbina */}
      <path
        d="M36 52 L175 40 L335 46 L468 60 L504 48 L516 95 L504 142 L468 130 L335 144 L175 150 L36 138 Z"
        fill="rgba(9,32,58,0.85)"
        stroke={PALETTE.cyan}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Fan frontal */}
      {[56, 74, 92, 110].map((x) => (
        <line key={x} x1={x} y1="54" x2={x} y2="136" stroke={PALETTE.cyan} strokeWidth="3" strokeOpacity="0.85" />
      ))}
      {/* Compressor */}
      {[155, 178, 200, 222, 244].map((x, idx) => (
        <line
          key={x}
          x1={x}
          y1={46 + idx * 3}
          x2={x}
          y2={144 - idx * 3}
          stroke={PALETTE.text}
          strokeWidth="2.2"
          strokeOpacity="0.7"
        />
      ))}
      {/* Câmara de combustão */}
      <rect
        x="274"
        y="62"
        width="96"
        height="66"
        rx="8"
        fill={`rgba(245,158,11,${glow})`}
        stroke={PALETTE.amber}
        strokeWidth="2.6"
      />
      {/* Eixo central */}
      <rect x="44" y="88" width="415" height="14" fill="rgba(56,189,248,0.22)" stroke={PALETTE.cyan} strokeWidth="1.4" />
      {/* Pós-combustão / Bocal vetorial */}
      <path
        d="M468 66 L546 78 L546 112 L468 124 Z"
        fill={`rgba(239,68,68,${glow})`}
        stroke={PALETTE.coral}
        strokeWidth="2.2"
      />
      {/* Linha de cota */}
      <line x1="36" y1="170" x2="516" y2="170" stroke={PALETTE.amber} strokeWidth="1.4" strokeDasharray="6 4" />
      <circle cx="36" cy="170" r="3.5" fill={PALETTE.amber} />
      <circle cx="516" cy="170" r="3.5" fill={PALETTE.amber} />
    </svg>
  );
};
