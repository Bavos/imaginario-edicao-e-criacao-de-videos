import React from "react";
import { useCurrentFrame } from "remotion";
import { C, PAPER_SHADOW, PAPER_SHADOW_SOFT } from "./tokens";

/** Cuca em estilo papel recortado (sem contorno preto, super fofa e acolhedora) */
export const CucaPaper: React.FC<{
  scale?: number;
  mood?: "feliz" | "rindo" | "surpresa";
  wave?: boolean;
  style?: React.CSSProperties;
}> = ({ scale = 1, mood = "feliz", wave = false, style }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 16) * 5;
  const laughShake = mood === "rindo" ? Math.sin(frame * 0.9) * 4 : 0;
  const armRot = wave ? Math.sin(frame / 8) * 18 - 25 : -10;

  return (
    <svg
      width={360 * scale}
      height={440 * scale}
      viewBox="0 0 360 440"
      style={{
        filter: PAPER_SHADOW,
        transform: `translateY(${bob + laughShake}px)`,
        overflow: "visible",
        ...style,
      }}
    >
      {/* Cabelo dourado de papel (camada traseira) */}
      <path
        d="M 80 120 C 40 160 35 250 75 295 C 95 270 105 220 110 180 Z"
        fill={C.mostardaDark}
      />
      <path
        d="M 280 120 C 320 160 325 250 285 295 C 265 270 255 220 250 180 Z"
        fill={C.mostardaDark}
      />
      <path
        d="M 72 130 C 78 58 282 58 288 130 C 308 175 296 240 264 260 L 96 260 C 64 240 52 175 72 130 Z"
        fill={C.mostarda}
      />
      {/* Cauda verde fofa atrás */}
      <path
        d="M 240 340 C 310 340 335 295 315 268 C 300 290 278 300 236 302 Z"
        fill={C.petroleoDark}
      />
      {/* Braço direito (aceno) */}
      <g transform={`translate(244, 260) rotate(${armRot})`}>
        <rect x={-10} y={-14} width={96} height={36} rx={18} fill={C.petroleo} />
        <circle cx={88} cy={4} r={20} fill={C.petroleoLight} />
      </g>
      {/* Braço esquerdo */}
      <g transform="translate(116, 262) rotate(18)">
        <rect x={-80} y={-14} width={92} height={36} rx={18} fill={C.petroleo} />
        <circle cx={-82} cy={4} r={19} fill={C.petroleoLight} />
      </g>
      {/* Corpo verde-petróleo */}
      <ellipse cx={180} cy={318} rx={96} ry={108} fill={C.petroleo} />
      {/* Avental de festa terracota */}
      <path
        d="M 118 258 L 242 258 L 260 404 C 210 426 150 426 100 404 Z"
        fill={C.terracota}
      />
      {/* Laço creme no avental */}
      <rect x={122} y={252} width={116} height={18} rx={9} fill={C.creme} />
      <circle cx={180} cy={262} r={14} fill={C.mostarda} />
      {/* Bolso com coração */}
      <path
        d="M 180 348 C 180 332 158 326 158 344 C 158 360 180 374 180 374 C 180 374 202 360 202 344 C 202 326 180 332 180 348 Z"
        fill={C.creme}
      />
      {/* Pescoço / Cabeça arredondada */}
      <ellipse cx={180} cy={176} rx={94} ry={78} fill={C.petroleo} />
      {/* Focinho creme/verde claro */}
      <ellipse cx={180} cy={202} rx={68} ry={40} fill={C.petroleoLight} />
      {/* Bochechas rosadas */}
      <ellipse cx={120} cy={196} rx={18} ry={10} fill={C.terracota} opacity={0.55} />
      <ellipse cx={240} cy={196} rx={18} ry={10} fill={C.terracota} opacity={0.55} />
      {/* Olhos */}
      {mood === "rindo" ? (
        <>
          <path d="M 134 156 Q 148 140 162 156" fill="none" stroke={C.texto} strokeWidth={6} strokeLinecap="round" />
          <path d="M 198 156 Q 212 140 226 156" fill="none" stroke={C.texto} strokeWidth={6} strokeLinecap="round" />
        </>
      ) : mood === "surpresa" ? (
        <>
          <circle cx={148} cy={154} r={15} fill={C.creme} />
          <circle cx={212} cy={154} r={15} fill={C.creme} />
          <circle cx={148} cy={154} r={7} fill={C.texto} />
          <circle cx={212} cy={154} r={7} fill={C.texto} />
        </>
      ) : (
        <>
          <circle cx={148} cy={156} r={13} fill={C.creme} />
          <circle cx={212} cy={156} r={13} fill={C.creme} />
          <circle cx={150} cy={155} r={7} fill={C.texto} />
          <circle cx={214} cy={155} r={7} fill={C.texto} />
          <circle cx={153} cy={152} r={2.5} fill={C.branco} />
          <circle cx={217} cy={152} r={2.5} fill={C.branco} />
        </>
      )}
      {/* Boca / Sorriso */}
      {mood === "rindo" ? (
        <path d="M 142 198 Q 180 238 218 198 Z" fill={C.terracotaDark} />
      ) : mood === "surpresa" ? (
        <ellipse cx={180} cy={208} rx={16} ry={18} fill={C.terracotaDark} />
      ) : (
        <path
          d="M 142 196 Q 180 228 218 196"
          fill="none"
          stroke={C.texto}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
      {/* Narinas fofas */}
      <circle cx={168} cy={184} r={4} fill={C.petroleoDark} />
      <circle cx={192} cy={184} r={4} fill={C.petroleoDark} />
      {/* Franja dourada recortada */}
      <path
        d="M 92 128 Q 130 92 162 122 Q 192 84 226 122 Q 254 96 270 128 C 260 90 220 74 180 74 C 140 74 102 90 92 128 Z"
        fill={C.mostardaLight}
      />
      {/* Chapéuzinho de festa */}
      <polygon points="180,18 144,96 216,96" fill={C.terracota} />
      <polygon points="164,54 196,54 202,70 158,70" fill={C.mostarda} />
      <circle cx={180} cy={16} r={12} fill={C.creme} />
    </svg>
  );
};

/** Curupira em papel recortado (cabelo de fogo, pés para trás, cesto e flauta) */
export const CurupiraPaper: React.FC<{
  scale?: number;
  withBasket?: boolean;
  style?: React.CSSProperties;
}> = ({ scale = 1, withBasket = true, style }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 14 + 1.2) * 5;
  return (
    <svg
      width={290 * scale}
      height={390 * scale}
      viewBox="0 0 290 390"
      style={{ filter: PAPER_SHADOW, transform: `translateY(${bob}px)`, overflow: "visible", ...style }}
    >
      {/* Pernas e pés virados para trás */}
      <rect x={108} y={288} width={28} height={64} rx={12} fill="#C68B59" />
      <rect x={154} y={288} width={28} height={64} rx={12} fill="#C68B59" />
      <ellipse cx={106} cy={356} rx={28} ry={13} fill="#B07444" />
      <ellipse cx={152} cy={356} rx={28} ry={13} fill="#B07444" />
      {/* Túnica de folhas */}
      <path d="M 92 204 L 198 204 L 214 300 L 182 288 L 160 308 L 145 290 L 122 308 L 100 288 L 76 300 Z" fill={C.petroleo} />
      {/* Braços */}
      <rect x={54} y={214} width={60} height={26} rx={13} fill="#D49A6A" transform="rotate(-12 80 227)" />
      <rect x={176} y={214} width={64} height={26} rx={13} fill="#D49A6A" transform="rotate(14 205 227)" />
      {/* Cabeça */}
      <circle cx={145} cy={146} r={58} fill="#D49A6A" />
      {/* Cabelo de fogo em camadas */}
      <path
        d="M 80 144 C 72 86 106 54 128 24 C 142 46 154 32 166 16 C 188 46 218 76 210 144 C 194 112 168 106 145 112 C 120 106 96 116 80 144 Z"
        fill={C.terracota}
      />
      <path
        d="M 102 126 C 102 88 128 66 145 44 C 164 68 184 86 186 122 C 168 106 122 106 102 126 Z"
        fill={C.mostarda}
      />
      {/* Olhos e sorriso */}
      <circle cx={126} cy={146} r={7} fill={C.texto} />
      <circle cx={164} cy={146} r={7} fill={C.texto} />
      <circle cx={128} cy={144} r={2} fill={C.branco} />
      <circle cx={166} cy={144} r={2} fill={C.branco} />
      <path d="M 125 168 Q 145 186 165 168" fill="none" stroke={C.texto} strokeWidth={5} strokeLinecap="round" />
      {/* Flauta */}
      <rect x={160} y={176} width={96} height={11} rx={5} fill={C.creme} transform="rotate(-18 160 180)" />
      {/* Cesto de frutas */}
      {withBasket && (
        <g transform="translate(22, 224)">
          <circle cx={28} cy={0} r={14} fill={C.terracota} />
          <circle cx={50} cy={-6} r={14} fill={C.mostarda} />
          <circle cx={68} cy={4} r={12} fill={C.petroleoLight} />
          <path d="M 8 6 L 88 6 L 76 52 L 20 52 Z" fill={C.mostardaDark} />
          <rect x={4} y={2} width={88} height={12} rx={6} fill={C.mostarda} />
        </g>
      )}
    </svg>
  );
};

/** Iara em papel recortado (sereia com cauda escamada em camadas) */
export const IaraPaper: React.FC<{
  scale?: number;
  style?: React.CSSProperties;
}> = ({ scale = 1, style }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 18 + 2.4) * 6;
  return (
    <svg
      width={300 * scale}
      height={390 * scale}
      viewBox="0 0 300 390"
      style={{ filter: PAPER_SHADOW, transform: `translateY(${sway}px)`, overflow: "visible", ...style }}
    >
      {/* Cabelos escuros fluidos */}
      <path
        d="M 102 88 C 52 140 50 230 92 278 C 122 260 128 210 126 168 L 194 168 C 194 218 206 258 232 278 C 266 226 260 130 202 88 Z"
        fill={C.texto}
      />
      {/* Cauda de sereia */}
      <path
        d="M 116 244 C 110 300 132 340 166 364 C 210 342 230 302 196 244 Z"
        fill={C.petroleo}
      />
      <path
        d="M 166 352 C 138 380 100 374 88 350 C 120 348 148 340 166 352 Z"
        fill={C.azul}
      />
      <path
        d="M 166 352 C 194 380 232 374 244 350 C 212 348 184 340 166 352 Z"
        fill={C.azul}
      />
      {/* Faixa dourada na cintura */}
      <rect x={112} y={236} width={86} height={18} rx={9} fill={C.mostarda} />
      {/* Tronco */}
      <path d="M 122 178 L 188 178 L 196 244 L 114 244 Z" fill="#DDA678" />
      <path d="M 120 204 Q 155 224 190 204 L 192 222 Q 155 240 118 222 Z" fill={C.terracota} />
      {/* Braços */}
      <rect x={76} y={184} width={54} height={22} rx={11} fill="#DDA678" transform="rotate(-18 100 195)" />
      <rect x={180} y={184} width={54} height={22} rx={11} fill="#DDA678" transform="rotate(18 205 195)" />
      {/* Cabeça */}
      <circle cx={155} cy={128} r={54} fill="#DDA678" />
      {/* Flor terracota no cabelo */}
      <circle cx={196} cy={92} r={18} fill={C.terracota} />
      <circle cx={196} cy={92} r={7} fill={C.mostarda} />
      {/* Olhos fechadinhos cantando ou sorriso */}
      <circle cx={136} cy={128} r={6.5} fill={C.texto} />
      <circle cx={174} cy={128} r={6.5} fill={C.texto} />
      <path d="M 140 150 Q 155 166 170 150" fill="none" stroke={C.texto} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

/** Boitatá em papel recortado (serpente luminosa dourada) */
export const BoitataPaper: React.FC<{
  scale?: number;
  style?: React.CSSProperties;
}> = ({ scale = 1, style }) => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame / 12) * 14;
  const segs = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg
      width={520 * scale}
      height={220 * scale}
      viewBox="0 0 520 220"
      style={{
        filter: `drop-shadow(0 0 28px rgba(233,196,106,0.75)) ${PAPER_SHADOW_SOFT}`,
        overflow: "visible",
        ...style,
      }}
    >
      {segs.map((i) => {
        const cx = 70 + i * 62;
        const cy = 110 + Math.sin(frame / 11 + i * 0.85) * 26;
        const r = 38 - i * 3;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r + 6} fill={C.terracota} opacity={0.45} />
            <circle cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? C.mostarda : C.terracota} />
            <circle cx={cx - 4} cy={cy - 6} r={r * 0.35} fill={C.mostardaLight} />
          </g>
        );
      })}
      {/* Cabeça iluminada */}
      <g transform={`translate(450, ${102 + wave})`}>
        <ellipse cx={0} cy={0} rx={42} ry={34} fill={C.mostarda} />
        <polygon points="-18,-30 0,-60 14,-28" fill={C.terracota} />
        <polygon points="-34,-18 -20,-46 -6,-24" fill={C.mostardaLight} />
        <circle cx={12} cy={-6} r={9} fill={C.creme} />
        <circle cx={14} cy={-6} r={4.5} fill={C.texto} />
        <path d="M 4 14 Q 20 24 32 10" fill="none" stroke={C.texto} strokeWidth={4} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Saci em papel recortado (gorro terracota, sorriso travesso, saco de confetes) */
export const SaciPaper: React.FC<{
  scale?: number;
  withSack?: boolean;
  whirlwind?: boolean;
  sneeze?: boolean;
  style?: React.CSSProperties;
}> = ({ scale = 1, withSack = true, whirlwind = false, sneeze = false, style }) => {
  const frame = useCurrentFrame();
  const hop = Math.abs(Math.sin(frame / 10)) * (whirlwind ? 18 : 8);
  const spin = whirlwind ? Math.sin(frame / 6) * 8 : 0;

  return (
    <svg
      width={300 * scale}
      height={410 * scale}
      viewBox="0 0 300 410"
      style={{
        filter: PAPER_SHADOW,
        transform: `translateY(${-hop}px) rotate(${spin}deg)`,
        overflow: "visible",
        ...style,
      }}
    >
      {/* Redemoinho opcional */}
      {whirlwind && (
        <g transform="translate(150, 326)">
          {[0, 1, 2, 3].map((i) => {
            const rx = 110 - i * 22;
            const dx = Math.sin(frame / 4 + i * 1.4) * 14;
            return (
              <ellipse
                key={i}
                cx={dx}
                cy={i * 22 - 10}
                rx={rx}
                ry={18}
                fill={i % 2 === 0 ? C.creme : C.petroleoLight}
                opacity={0.78 - i * 0.1}
              />
            );
          })}
        </g>
      )}
      {/* Uma perna só */}
      <rect x={134} y={280} width={32} height={82} rx={14} fill="#6F452B" />
      <ellipse cx={154} cy={366} rx={28} ry={13} fill="#593520" />
      {/* Short azul profundo */}
      <path d="M 102 252 L 198 252 L 204 300 L 96 300 Z" fill={C.azul} />
      {/* Tronco / camiseta */}
      <rect x={100} y={188} width={100} height={74} rx={24} fill={C.azulLight} />
      {/* Saco de confetes */}
      {withSack && (
        <g transform="translate(186, 174) rotate(12)">
          <ellipse cx={42} cy={46} rx={46} ry={52} fill={C.mostarda} />
          <path d="M 24 -4 L 60 -4 L 48 16 L 34 16 Z" fill={C.mostardaDark} />
          <rect x={28} y={6} width={28} height={8} rx={4} fill={C.terracota} />
          <circle cx={28} cy={40} r={6} fill={C.terracota} />
          <circle cx={52} cy={52} r={7} fill={C.petroleo} />
          <circle cx={42} cy={28} r={5} fill={C.creme} />
        </g>
      )}
      {/* Braços */}
      <rect x={60} y={200} width={54} height={24} rx={12} fill="#6F452B" transform="rotate(-24 88 212)" />
      <rect x={182} y={200} width={56} height={24} rx={12} fill="#6F452B" transform="rotate(14 205 212)" />
      {/* Cabeça */}
      <circle cx={150} cy={136} r={56} fill="#6F452B" />
      {/* Gorro vermelho/terracota icônico */}
      <path
        d="M 88 124 C 92 64 134 16 196 18 C 176 48 192 84 212 124 Z"
        fill={C.terracota}
      />
      <rect x={86} y={114} width={128} height={18} rx={9} fill={C.terracotaDark} />
      {/* Olhos */}
      {sneeze ? (
        <>
          <path d="M 120 134 L 142 142 L 120 150" fill="none" stroke={C.creme} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 180 134 L 158 142 L 180 150" fill="none" stroke={C.creme} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <circle cx={132} cy={140} r={10} fill={C.creme} />
          <circle cx={168} cy={140} r={10} fill={C.creme} />
          <circle cx={134} cy={140} r={5} fill={C.texto} />
          <circle cx={170} cy={140} r={5} fill={C.texto} />
        </>
      )}
      {/* Sorriso */}
      {sneeze ? (
        <ellipse cx={150} cy={168} rx={16} ry={12} fill={C.terracotaDark} />
      ) : (
        <path d="M 126 164 Q 150 184 174 164" fill="none" stroke={C.creme} strokeWidth={5} strokeLinecap="round" />
      )}
    </svg>
  );
};

/** Caldeirão de papel com brigadeiro dourado e estrelinhas opcionais */
export const CauldronPaper: React.FC<{
  scale?: number;
  withStars?: boolean;
  withAroma?: boolean;
  style?: React.CSSProperties;
}> = ({ scale = 1, withStars = false, withAroma = true, style }) => {
  const frame = useCurrentFrame();
  return (
    <svg
      width={360 * scale}
      height={320 * scale}
      viewBox="0 0 360 320"
      style={{ filter: PAPER_SHADOW, overflow: "visible", ...style }}
    >
      {/* Ondas de aroma doce */}
      {withAroma && [0, 1, 2].map((i) => {
        const yOff = ((frame * 1.4 + i * 32) % 96);
        const op = Math.max(0, 1 - yOff / 96) * 0.55;
        return (
          <path
            key={i}
            d={`M ${120 + i * 60} ${105 - yOff} Q ${135 + i * 60} ${88 - yOff} ${120 + i * 60} ${70 - yOff}`}
            fill="none"
            stroke={C.creme}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={op}
          />
        );
      })}
      {/* Pés */}
      <rect x={92} y={266} width={28} height={38} rx={10} fill={C.azulDeep} />
      <rect x={240} y={266} width={28} height={38} rx={10} fill={C.azulDeep} />
      {/* Alças */}
      <circle cx={58} cy={170} r={24} fill="none" stroke={C.azul} strokeWidth={12} />
      <circle cx={302} cy={170} r={24} fill="none" stroke={C.azul} strokeWidth={12} />
      {/* Corpo do caldeirão */}
      <ellipse cx={180} cy={205} rx={126} ry={88} fill={C.azul} />
      {/* Brilho lateral de papel */}
      <path
        d="M 88 182 C 92 230 120 258 156 268 C 122 246 108 214 106 180 Z"
        fill={C.azulLight}
        opacity={0.7}
      />
      {/* Borda superior */}
      <ellipse cx={180} cy={128} rx={118} ry={34} fill={C.azulDeep} />
      {/* Brigadeiro dourado */}
      <ellipse cx={180} cy={128} rx={104} ry={26} fill={C.mostarda} />
      {/* Bolhas determinísticas */}
      {[0, 1, 2].map((i) => {
        const s = 0.7 + 0.35 * Math.sin(frame / 9 + i * 2.1);
        return (
          <circle
            key={i}
            cx={135 + i * 45}
            cy={124 - (i % 2) * 8}
            r={12 * s}
            fill={C.mostardaLight}
          />
        );
      })}
      {/* Estrelinhas coloridas no brigadeiro */}
      {withStars && [
        [120, 126, C.terracota],
        [152, 134, C.petroleo],
        [184, 120, C.creme],
        [216, 132, C.terracota],
        [240, 122, C.petroleoLight],
        [168, 122, C.terracota],
        [202, 138, C.creme],
      ].map(([sx, sy, col], idx) => (
        <circle key={idx} cx={sx as number} cy={sy as number} r={7} fill={col as string} />
      ))}
    </svg>
  );
};
