# Ilustração, Composição e Cor — Base de Conhecimento (`meu-estudio`)

> **Uso sob demanda:** Consulte este módulo ao especificar enquadramento, iluminação, atmosfera e estética (`Estúdio` vs. `UGC`) no `roteiro.md` (`@roteirista`) ou ao traduzir esses elementos para CSS, SVG e Canvas em **Remotion** e **HyperFrames** (`@dev-motion`).
> **Regra de ouro:** Os tokens de `referencia-de-estilo/estilo.md` e `catalogo-estilos.md` têm precedência absoluta. Este guia fornece padrões técnicos para executá-los com qualidade cinematográfica e determinismo total.

---

## 1. Composição e Hierarquia Visual

### 1.1 Regra dos Terços e Pontos de Ouro (Com Safe Zones Obrigatórias)
Posicione o elemento principal (sujeito, headline ou número-chave) sobre uma das **4 interseções dos terços** (`33.3%` / `66.6%`) ou **Pontos de Ouro** (`38.2%` / `61.8%`), **mas sempre dentro da Safe Zone da plataforma**:

| Formato | Resolução | Safe Zone Obrigatória | Área Útil Efetiva (Px) | Restrições de Interface |
| :--- | :---: | :--- | :---: | :--- |
| **`9:16` Vertical** *(Reels / Shorts / TikTok)* | `1080 × 1920` | **Topo: `15%`** (`288px`) · **Base: `22%`** (`422px`) · **Direita: `12%`** (`130px`) · *(Esquerda: `5%` / `54px`)* | `x: 54–950`, `y: 288–1498` | Topo (cabeçalho/status), direita (curtida/comentário/share), base (descrição, áudio e nav bar). |
| **`16:9` Horizontal** *(YouTube / LinkedIn)* | `1920 × 1080` | **Title-Safe: `5%` em todos os lados** (`96px` horizontais, `54px` verticais) | `x: 96–1824`, `y: 54–1026` | Evitar colagem nas bordas; legendas em `bottom >= 80px–96px`. |

> **Dica prática para `9:16`:** O centro visual útil **não** é `y = 960px` — ele fica deslocado levemente para cima, próximo de **`y = 890px`**, porque a base reservada (`22%`) é maior que o topo (`15%`).

### 1.2 Profundidade em 3 Camadas
Evite quadros "achatados" (tudo no mesmo plano focal). Estruture toda cena narrativa em:

1. **Foreground Framing (`fg` — Primeiro Plano Desfocado):** moldura sutil nas bordas (silhueta, folha, partícula, brilho de janela, elemento fora de foco) com `filter: blur(4px–10px)` e `opacity: 0.55–0.85` — guia o olhar sem competir com a mensagem.
2. **Midground (`mid` — Plano Principal Nítido):** sujeito, tipografia principal, diagrama ou UI com contraste máximo e nitidez total (`filter: none`).
3. **Background (`bg` — Fundo Atmosférico):** gradiente direcional, textura suave, grid de baixa opacidade ou cenário com `filter: blur(2px–14px)` e menor saturação.

---

## 2. Esquemas de Iluminação em Código (SVG / CSS)

### 2.1 Rembrandt / Chiaroscuro (Alto Contraste `1:4`)
Gradiente radial direcional a **45°** iluminando o sujeito a partir do canto superior esquerdo (ou direito), deixando o lado oposto em sombra profunda com sombras projetadas longas:

```css
.lighting-rembrandt {
  background:
    radial-gradient(
      circle at 22% 18%,
      rgba(255, 241, 214, 0.28) 0%,
      rgba(15, 23, 42, 0.15) 38%,
      rgba(2, 6, 23, 0.92) 82%
    ),
    #020617;
}

.subject-shadow-rembrandt {
  box-shadow:
    28px 36px 64px rgba(0, 0, 0, 0.78),
    inset 1px 1px 0 rgba(255, 244, 214, 0.18);
}
```

### 2.2 Rim Light (Luz de Recorte para Dark Mode)
Indispensável para separar personagens, avatares e cards escuros de um fundo também escuro. Combine `drop-shadow` direcional ou borda luminosa interna/externa:

```css
.rim-light-card {
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.35),   /* highlight superior */
    inset -2px 0 12px rgba(56, 189, 248, 0.22), /* recorte lateral */
    0 24px 48px rgba(0, 0, 0, 0.55);
}

.rim-light-svg {
  filter:
    drop-shadow(-3px -2px 6px rgba(56, 189, 248, 0.45))
    drop-shadow(0 18px 28px rgba(0, 0, 0, 0.65));
}
```

### 2.3 Temperatura de Cor: Golden Hour (`3200K`) vs. Blue Hour (`5600K–8000K`)
Aplique como camada overlay absoluta (`pointer-events: none`) usando `mix-blend-mode: soft-light` ou `screen`:

```css
/* Golden Hour (3200K) — calor, nostalgia, acolhimento, encerramento inspirador */
.overlay-golden-hour {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(251, 146, 60, 0.34) 0%, rgba(253, 224, 71, 0.16) 55%, rgba(124, 45, 18, 0.28) 100%);
  mix-blend-mode: soft-light;
  pointer-events: none;
}

/* Blue Hour (5600K–8000K) — foco, tecnologia, mistério, tensão controlada */
.overlay-blue-hour {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.24) 0%, rgba(30, 58, 138, 0.32) 60%, rgba(15, 23, 42, 0.4) 100%);
  mix-blend-mode: soft-light;
  pointer-events: none;
}
```

---

## 3. Tratamento de Cor e Película (Presets CSS / SVG)

| Preset Cinematográfico | Perfil Visual | `filter` / Camada Recomendada |
| :--- | :--- | :--- |
| **Teal & Orange** | Sombras frias (ciano/azulado) e realces quentes (pele/âmbar); visual de blockbuster e tech moderno. | Sombras `rgba(14,116,144,0.26)` + highlights `rgba(251,146,60,0.22)` em `soft-light` + `contrast(1.08) saturate(1.12)`. |
| **Bleach Bypass** | Alto contraste, pretos densos e baixa saturação (visual cru, dramático, editorial). | `contrast(1.32) saturate(0.55) brightness(0.96)` + vinheta radial discreta. |
| **Kodak Portra 400** | Tons quentes suaves, contraste cremoso, peles naturais e altas luzes gentis. | `contrast(0.96) saturate(1.08) sepia(0.10) brightness(1.03)` + overlay quente sutil `rgba(254,243,199,0.12)`. |
| **CineStill 800T** | Noturno cinematográfico com **halation/glow avermelhado** em pontos de luz intensos. | Base fria (`hue-rotate(-6deg) contrast(1.12)`) + `drop-shadow(0 0 18px rgba(239,68,68,0.48))` em fontes de luz/neons. |
| **Ilford HP5** | Preto e branco clássico com médio-alto contraste e grão orgânico visível. | `grayscale(1) contrast(1.22) brightness(1.02)` + camada de grão `<feTurbulence>` mais aparente (`opacity: 0.12–0.18`). |

### Grão de Filme Determinístico via `<feTurbulence>` (Seed Vinculada ao `frame`)
Nunca use GIFs ou ruído aleatório com `Math.random()`. Vincule o atributo `seed` ao `frame` atual (em **Remotion**) ou a `Math.floor(timeSec * fps)` (em **HyperFrames**):

```tsx
// Remotion: grão cinematográfico 100% determinístico
export const DeterministicFilmGrain: React.FC<{frame: number; opacity?: number}> = ({
  frame,
  opacity = 0.08,
}) => {
  const grainSeed = Math.floor(frame / 2) % 1000; // troca a cada 2 frames para simular 15fps/película orgânica

  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        mixBlendMode: 'overlay',
        pointerEvents: 'none',
      }}
    >
      <filter id="film-grain-filter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.72"
          numOctaves="2"
          stitchTiles="stitch"
          seed={grainSeed}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#film-grain-filter)" />
    </svg>
  );
};
```

> Em **HyperFrames**, atualize o atributo `seed` do elemento `<feTurbulence>` diretamente dentro da função `seek(timeSec)`: `turbulenceEl.setAttribute('seed', String(Math.floor((timeSec * fps) / 2) % 1000))`.

---

## 4. Estética de Estúdio vs. Paradoxo UGC Autêntico

Quando o briefing (`briefing.json`) pedir **conteúdo orgânico / UGC** (TikTok, Reels de criador, depoimento nativo), **excesso de polimento corporativo derruba retenção** porque ativa a rejeição imediata a "anúncio". Aplique imperfeição controlada:

| Dimensão | Estética de Estúdio (Institucional / Explicativo) | Paradoxo UGC Autêntico (Orgânico / Social) |
| :--- | :--- | :--- |
| **Câmera** | Parallax 2.5D limpo, *Dolly* estabilizado, curvas suaves. | *Handheld* sutil via `noise2D(seed, frame / 30)` (`±4–6px`, `±0.4°`). |
| **Iluminação** | Rembrandt, Rim Light, Golden/Blue Hour calibradas. | *Soft window light* (gradiente lateral difuso) ou *direct flash* (centro claro + vinheta rápida). |
| **Tipografia** | Títulos arquitetônicos, grids rígidos, hierarquia editorial. | Estilo nativo da plataforma (pílula branca/preta arredondada, destaque direto sem excesso de ornamento). |
| **Ritmo e Cortes** | `camera_continua`, transições coreografadas. | Cortes secos de 2–4s, *pattern interrupts* rápidos e *zoom pops* sutis (`1.0 → 1.08`). |
| **Textura** | Gradientes limpos, micro-grão sutil (`0.04–0.06`). | Grão leve (`0.08–0.12`), temperatura levemente imperfeita e menor simetria geométrica. |
