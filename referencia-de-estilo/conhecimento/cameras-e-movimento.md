# Câmeras Virtuais e Movimento — Base de Conhecimento (`meu-estudio`)

> **Uso sob demanda:** Consulte este módulo ao especificar planos e movimentos de câmera no `roteiro.md` (`@roteirista`) ou ao implementar cenas, paralaxe e transições ópticas em **Remotion** e **HyperFrames** (`@dev-motion`).
> **Regra de determinismo:** Toda simulação de câmera deve ser função pura de `frame` / `fps` (Remotion) ou `timeSec` (HyperFrames). **Proibido** usar `Math.random()`, `Date.now()`, `performance.now()`, `setTimeout`, `setInterval` ou `requestAnimationFrame`.

---

## 1. Lentes e Compressão Espacial (Simulação em Código)

A distância focal altera a percepção de profundidade, a deformação de bordas e a velocidade relativa entre primeiro plano e fundo. Em CSS/SVG/DOM, simulamos isso combinando `perspective`, `transform-style: preserve-3d`, `translateZ`, escala e desfoque óptico (`filter: blur()`).

| Lente Virtual | Distância Focal | `perspective` (CSS) | Característica Óptica & Uso Editorial | Comportamento das Camadas |
| :--- | :---: | :---: | :--- | :--- |
| **Ultra-Wide** | `10mm–20mm` | `400px–500px` | Perspectiva exagerada, dinamismo extremo, sensação de velocidade ou imersão arquitetônica. | Primeiro plano grande com deslocamento rápido; fundo distante com alta convergência. |
| **Grande Angular** | `14mm–24mm` | `500px–600px` | Ambiente amplo, contexto espacial claro, energia jovem/dinâmica (ótimo para ganchos e *Wide Shots*). | Separação evidente entre `fg`, `mid` e `bg`; leve distorção de profundidade nas bordas. |
| **Normal / Neutra** | `35mm–50mm` | `1000px–1200px` | Visão documental, natural e *flat lay*; **zero deformação de bordas**. Ideal para tutoriais, UI e leitura limpa. | Proporções fiéis ao olhar humano; paralaxe discreta e confortável. |
| **Teleobjetiva / Retrato** | `85mm–135mm` | `2000px+` (até `3000px`) | **Compressão espacial** (aproxima o fundo do sujeito), autoridade e isolamento dramático (*MCU* / *CU*). | Fundo isolado com *shallow depth of field* simulado (`filter: blur(8px–16px)`). |
| **Macro** | `100mm f/2.8` | `1200px–1800px` | Zoom extremo em texturas, ícones, micro-detalhes e interfaces; foco raso e micro-partículas em movimento lento. | Sujeito em `scale(1.6–2.4)` com nitidez total; bordas/fundo em `blur(12px–22px)`. |
| **Anamórfica** | `2.39:1` | `1000px–1600px` | Estética cinematográfica widescreen: *letterboxing* opcional, **streak flares** horizontais azuis e **bokeh ovalado**. | Barras pretas proporcionais + flare em `linear-gradient` horizontal + `scaleX(1.35)` em luzes desfocadas. |

### Padrão de Código — Simulação de Lente e Profundidade de Campo

#### Remotion (React / TypeScript)
```tsx
import React from 'react';
import {AbsoluteFill} from 'remotion';

type LensPreset = 'ultraWide' | 'wide' | 'normal' | 'telephoto' | 'macro' | 'anamorphic';

const LENS_CONFIG: Record<LensPreset, {perspective: number; bgBlur: number; letterbox?: boolean}> = {
  ultraWide: {perspective: 450, bgBlur: 1},
  wide: {perspective: 560, bgBlur: 2},
  normal: {perspective: 1100, bgBlur: 0},
  telephoto: {perspective: 2200, bgBlur: 12},
  macro: {perspective: 1500, bgBlur: 18},
  anamorphic: {perspective: 1200, bgBlur: 10, letterbox: true},
};

export const VirtualCameraStage: React.FC<{
  lens?: LensPreset;
  children: React.ReactNode;
}> = ({lens = 'normal', children}) => {
  const cfg = LENS_CONFIG[lens];

  return (
    <AbsoluteFill
      style={{
        perspective: `${cfg.perspective}px`,
        perspectiveOrigin: '50% 50%',
        transformStyle: 'preserve-3d',
        overflow: 'hidden',
      }}
    >
      {children}

      {cfg.letterbox && (
        <>
          <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: '12%', background: '#000'}} />
          <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: '12%', background: '#000'}} />
          {/* Streak flare anamórfico horizontal */}
          <div
            style={{
              position: 'absolute',
              top: '38%',
              left: 0,
              right: 0,
              height: '4px',
              background:
                'linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(56,189,248,0.55) 50%, rgba(56,189,248,0) 100%)',
              filter: 'blur(2px)',
              mixBlendMode: 'screen',
              pointerEvents: 'none',
            }}
          />
        </>
      )}
    </AbsoluteFill>
  );
};
```

#### Bokeh Ovalado (Anamórfico) em CSS
```css
.anamorphic-bokeh {
  width: 64px;
  height: 96px; /* proporção vertical ~1:1.5 para bokeh ovalado clássico */
  border-radius: 50%;
  background: radial-gradient(circle, rgba(186, 230, 253, 0.55) 0%, rgba(56, 189, 248, 0) 72%);
  filter: blur(8px);
  mix-blend-mode: screen;
}
```

---

## 2. Geometria de Enquadramento e Planos

Use esta tabela para traduzir a intenção narrativa do `@roteirista` diretamente em escala, origem de transformação e ângulo CSS/SVG:

| Sigla / Plano | Enquadramento Visual | Escala CSS (`scale`) | `transform-origin` / Rotação | Uso Narrativo Recomendado |
| :--- | :--- | :---: | :--- | :--- |
| **`ECU`** (*Extreme Close-Up*) | Detalhe extremo (olho, ícone, botão, número crítico) | `2.0 – 2.8` | Foco no ponto de interesse | Choque visual, revelação de detalhe, pico emocional. |
| **`CU`** (*Close-Up*) | Rosto, card principal ou métrica-chave dominando o quadro | `1.55 – 1.9` | `50% 42%` | Ênfase, prova social, frase de impacto. |
| **`MCU`** (*Medium Close-Up*) | Busto/ombros ou bloco principal + legenda lateral | `1.25 – 1.45` | `50% 45%` | Explicação direta, apresentação de personagem/apresentador. |
| **`MS`** (*Medium Shot*) | Metade superior do sujeito / composição em 2 colunas | `1.05 – 1.2` | `50% 50%` | Desenvolvimento equilibrado, comparações lado a lado. |
| **`Full Shot`** | Sujeito ou UI inteira visível da base ao topo | `0.95 – 1.05` | `50% 50%` | Demonstração completa de fluxo, diagrama ou produto. |
| **`Wide Shot`** | Cenário amplo com contexto espacial dominante | `0.78 – 0.92` | `50% 50%` | Estabelecer contexto, abertura de capítulo, escala do problema. |
| **`Eye-Level`** | Altura neutra dos olhos / câmera frontal | `1.0` | `rotateX(0deg)` | Objetividade, confiança, leitura documental. |
| **`Low Angle`** | Câmera de baixo para cima (heróico / monumental) | `1.08 – 1.2` | `rotateX(10deg–18deg)` | Autoridade, vitória, clímax, grandeza do produto. |
| **`High Angle`** | Câmera de cima para baixo | `0.92 – 1.0` | `rotateX(-12deg–-20deg)` | Vulnerabilidade, visão geral de cenário ou problema. |
| **`Bird's Eye`** | Zenital **90°** (olhando reto para baixo) | `0.9 – 1.05` | `rotateX(0deg)` + layout plano / sombras curtas | *Flat lay*, mesas de trabalho, mapas mentais, fluxogramas. |
| **`Dutch Angle`** | Horizonte inclinado para tensão/instabilidade | `1.08 – 1.16` | `rotate(4deg–8deg)` (aumente `scale` para cobrir bordas) | Tensão, urgência, conflito, quebra de expectativa. |

> **Atenção:** Em `Dutch Angle` (`rotate(4deg–8deg)`), sempre aplique `scale(1.08+)` na camada de fundo para impedir que triângulos vazios apareçam nos cantos do quadro.

---

## 3. Movimentos de Câmera Reais vs. Zoom Digital (Padrões em Código)

**Regra de ouro:** **nunca** simule um movimento de câmera aplicando apenas um `scale()` uniforme em um único contêiner plano — isso produz um zoom digital artificial. Separe a cena em camadas com profundidade real ou aplique física óptica correspondente.

### 3.1 Dolly In / Out (Parallax 2.5D em 3 Camadas)

Separe os elementos em **3 camadas independentes** (`bg`, `mid`, `fg`) com velocidades distintas no `interpolate(frame, ...)`:

- `bg` (Fundo / atmosfera): `0.35x` da velocidade de deslocamento e `scale` sutil (`1.00 → 1.04`).
- `mid` (Sujeito principal / UI / texto): `1.0x` (`scale: 1.00 → 1.10`, sempre nítido).
- `fg` (Moldura / partículas / silhuetas frontais): `1.65x` (`scale: 1.00 → 1.22`, opcionalmente com `blur(3px–6px)`).

#### Remotion
```tsx
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const DollyParallax25D: React.FC<{
  bg: React.ReactNode;
  mid: React.ReactNode;
  fg?: React.ReactNode;
}> = ({bg, mid, fg}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bgScale = interpolate(progress, [0, 1], [1.0, 1.04]);
  const midScale = interpolate(progress, [0, 1], [1.0, 1.1]);
  const fgScale = interpolate(progress, [0, 1], [1.0, 1.22]);

  const bgY = interpolate(progress, [0, 1], [0, -14]);
  const midY = interpolate(progress, [0, 1], [0, -28]);
  const fgY = interpolate(progress, [0, 1], [0, -52]);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateY(${bgY}px) scale(${bgScale})`}}>{bg}</AbsoluteFill>
      <AbsoluteFill style={{transform: `translateY(${midY}px) scale(${midScale})`}}>{mid}</AbsoluteFill>
      {fg && (
        <AbsoluteFill style={{transform: `translateY(${fgY}px) scale(${fgScale})`, pointerEvents: 'none'}}>
          {fg}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
```

#### HyperFrames (em função pura de `timeSec`)
```js
function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function applyDollyParallax(timeSec, durationSec, layers) {
  const p = clamp01(timeSec / Math.max(0.001, durationSec));
  layers.bg.style.transform = `translateY(${(-14 * p).toFixed(2)}px) scale(${(1 + 0.04 * p).toFixed(4)})`;
  layers.mid.style.transform = `translateY(${(-28 * p).toFixed(2)}px) scale(${(1 + 0.10 * p).toFixed(4)})`;
  if (layers.fg) {
    layers.fg.style.transform = `translateY(${(-52 * p).toFixed(2)}px) scale(${(1 + 0.22 * p).toFixed(4)})`;
  }
}
```

### 3.2 Tracking / Truck (Translação Lateral Contínua)
Deslocamento horizontal acompanhando o vetor de movimento do sujeito. Use velocidades de paralaxe no eixo X (`bg: 0.3x`, `mid: 1.0x`, `fg: 1.6x`).

```ts
const truckX = interpolate(frame, [0, 90], [-120, 120], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
// bg: translateX(truckX * 0.3), mid: translateX(truckX), fg: translateX(truckX * 1.6)
```

### 3.3 Rack Focus (Foco Alternado entre Planos)
Transição animada de `blur()` inverso entre primeiro plano e fundo usando `interpolate` com `clamp`:

```ts
const fgBlur = interpolate(frame, [20, 40], [0, 12], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const bgBlur = interpolate(frame, [20, 40], [12, 0], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

### 3.4 Dolly Zoom (Efeito Vertigo)
Combinação oposta entre sujeito e fundo: `scale` crescente no sujeito enquanto o fundo encolhe (ou a `perspective` varia), gerando tensão psicológica instantânea.

```ts
const subjectScale = interpolate(frame, [0, 60], [1.0, 1.24], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const bgScale = interpolate(frame, [0, 60], [1.28, 1.0], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const dynamicPerspective = interpolate(frame, [0, 60], [1400, 520], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

### 3.5 Handheld / Câmera na Mão (Exclusivamente com `noise2D`)
Micro-oscilação orgânica para estilo documental ou UGC. **Nunca use `Math.random()`.** Use `noise2D(seed, frame / 30)` (via `@remotion/noise` ou função determinística equivalente em HyperFrames):

```tsx
import {noise2D} from '@remotion/noise';

const t = frame / fps; // ex.: frame / 30
const shakeX = noise2D('cam-x', t * 0.85, 0) * 6; // ±6px sutil
const shakeY = noise2D('cam-y', 0, t * 0.72) * 4; // ±4px sutil
const shakeRot = noise2D('cam-r', t * 0.5, t * 0.3) * 0.45; // ±0.45°

const handheldTransform = `translate3d(${shakeX.toFixed(2)}px, ${shakeY.toFixed(2)}px, 0) rotate(${shakeRot.toFixed(3)}deg) scale(1.03)`;
```

> Em **HyperFrames**, caso `@remotion/noise` não esteja presente, implemente um ruído de valor/Perlin determinístico puro baseado em `seed` e `timeSec` (interpolando hashes numéricos em `Math.floor(t)` e `Math.floor(t) + 1`). **Proibido** `Math.random()`.

### 3.6 Whip Pan (Chicote Ultrarrápido)
Transição de **4 a 6 frames** (a `30 fps`, ~`0.13s–0.20s`) com `translateX` acelerado e `blur` direcional. Em SVG/CSS, combine um `<feGaussianBlur stdDeviation="${blurX} 0" />` para borrão **estritamente horizontal** (sem borrar o eixo Y).

```tsx
const whipProgress = interpolate(frame, [start, start + 5], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.inOut(Easing.cubic),
});

const translateX = interpolate(whipProgress, [0, 1], [0, -1080]); // 9:16; use -1920 em 16:9
const motionBlurX = Math.sin(whipProgress * Math.PI) * 28; // pico no meio do chicote (frame 2–3)
```

> **Dica de sincronia:** Toda transição `Whip Pan` deve ser acompanhada por um marcador `[SFX: whoosh]` no roteiro, com o pico de volume alinhado ao frame central do chicote.
