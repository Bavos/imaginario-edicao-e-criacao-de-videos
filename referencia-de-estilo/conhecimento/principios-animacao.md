# Princípios de Animação e Continuidade — Base de Conhecimento (`meu-estudio`)

> **Uso sob demanda:** Consulte este módulo ao especificar timing, física de movimento, continuidade entre cenas e cues de foley/SFX no `roteiro.md` (`@roteirista`), ao codificar animações em **Remotion** / **HyperFrames** (`@dev-motion`) e ao sincronizar picos de impacto com áudio (`@audio-sync`).
> **Determinismo obrigatório:** Todas as curvas, atrasos (*stagger*) e expressões devem ser função pura de `frame` / `fps` ou `timeSec`. **Proibido** `Math.random()`, `Date.now()`, `setTimeout`, `setInterval`, `requestAnimationFrame` ou CSS `@keyframes`/`transition` guiadas por relógio real.

---

## 1. Física e Cinética Determinística

### 1.1 Anticipation (Antecipação)
Todo movimento forte precisa de um **micro-recuo oposto** antes de disparar — isso comunica peso e prepara o olho do espectador. Exemplo clássico: **3 frames recuando `-8px`** (ou encolhendo para `scale: 0.94`) antes de acelerar para a frente.

```tsx
// Remotion: antecipação de 3 frames antes de deslizar para a direita
const x = interpolate(frame, [0, 3, 14], [0, -8, 180], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.out(Easing.cubic),
});
```

### 1.2 Overshoot & Follow-Through (Mola + Stagger)
Use `spring` calibrado com o padrão do estúdio (`damping: 12, stiffness: 120`) para gerar um leve *overshoot* orgânico. Para **Follow-Through**, elementos secundários (ícone, subtítulo, badge, linha de apoio) chegam com **atraso determinístico de 2 a 4 frames** (*stagger*).

```tsx
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

const frame = useCurrentFrame();
const {fps} = useVideoConfig();

const SPRING_CONFIG = {damping: 12, stiffness: 120, mass: 1};

const mainEnter = spring({frame, fps, config: SPRING_CONFIG});
const secondaryEnter = spring({frame: Math.max(0, frame - 3), fps, config: SPRING_CONFIG});
const badgeEnter = spring({frame: Math.max(0, frame - 6), fps, config: SPRING_CONFIG});
```

#### Equivalente Determinístico em HyperFrames
```js
// Aproximação determinística de mola amortecida em função pura de timeSec
function springAt(timeSec, delaySec = 0, damping = 12, stiffness = 120) {
  const t = Math.max(0, timeSec - delaySec);
  if (t === 0) return 0;
  const omega0 = Math.sqrt(stiffness);
  const zeta = damping / (2 * omega0);
  if (zeta < 1) {
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * omega0 * t) * (Math.cos(omegaD * t) + ((zeta * omega0) / omegaD) * Math.sin(omegaD * t));
  }
  return 1 - Math.exp(-omega0 * t) * (1 + omega0 * t);
}
```

### 1.3 Squash & Stretch (Preservação de Volume / Área)
Em impactos, saltos, *pops* de ícones ou cards caindo no quadro, deforme `scaleX` e `scaleY` de forma **inversa** para preservar a área visual aproximada (`scaleX * scaleY ≈ 1`):

```tsx
// Impacto rápido ao aterrissar (ex.: frames 10 a 18)
const impactProgress = interpolate(frame, [10, 13, 18], [0, 1, 0], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});

const scaleX = 1 + impactProgress * 0.14; // alarga até 1.14
const scaleY = 1 / scaleX;                // comprime proporcionalmente (~0.877)
```

> **Regra de elegância:** Em interfaces e tipografia, mantenha a deformação sutil (`0.06` a `0.15`). Reserve deformações maiores (`0.20+`) para ilustrações cartoon, mascotes ou *pops* cômicos.

### 1.4 Easing Intencional (Evite `linear` em Movimentos Orgânicos)
Use `linear` **apenas** para barras de progresso contínuas, contadores de tempo, rotações constantes ou *scroll* mecânico. Para qualquer entrada, saída ou transição de câmera, use curvas `Easing.bezier(...)`:

| Intenção do Movimento | Curva Recomendada (`Easing.bezier`) | Uso Ideal |
| :--- | :--- | :--- |
| **Entrada Decisiva (Ease-Out Expressivo)** | `Easing.bezier(0.22, 1, 0.36, 1)` | Cards, títulos, surgimento de gráficos e modais. |
| **Saída Ágil (Ease-In)** | `Easing.bezier(0.55, 0, 1, 0.45)` | Elementos saindo de cena antes de um corte. |
| **Deslocamento de Câmera (Ease-In-Out)** | `Easing.bezier(0.65, 0, 0.35, 1)` | *Dolly*, *Truck*, *Rack Focus* e *End-Frame Linking*. |
| **Ação Rápida / Chicote** | `Easing.bezier(0.87, 0, 0.13, 1)` | *Whip Pan* (4–6 frames) e cortes de energia alta. |

---

## 2. Continuidade e Ritmo Narrativo

### 2.1 End-Frame Linking (Continuidade entre Cenas)
Evite *jump cuts* secos que quebram a imersão visual. Alinhe **o vetor de movimento ou um elemento âncora** do último frame da Cena A com o primeiro frame da Cena B:

- **Match de Vetor:** Se a Cena A termina com a câmera ou sujeito deslocando-se para a esquerda (`translateX` decrescente), a Cena B **deve começar** entrando pela direita com a mesma direção e desacelerando suavemente.
- **Match de Elemento Âncora:** Um círculo, linha, ícone ou cor de destaque que cresce no último frame da Cena A transforma-se no fundo ou no ponto de partida da Cena B.
- **Escala Contínua:** Quando houver `Dolly In` no final da Cena A, inicie a Cena B já com uma leve continuidade de avanço (`1.04 → 1.00` ou `0.94 → 1.00`).

### 2.2 Foley e Sincronia Visual (Frame Exato do Pico)
Toda ação física perceptível no quadro precisa de resposta sonora correspondente — o áudio confirma o peso da animação:

| Ação Visual | Marcador no `roteiro.md` (Coluna Visual) | Frame de Sincronia (Pico de Movimento) |
| :--- | :--- | :--- |
| Impacto, queda de card, selo ou número crítico | `[SFX: impact]` | No frame exato da colisão / pico do *Squash & Stretch*. |
| *Whip Pan*, transição lateral ou entrada em alta velocidade | `[SFX: whoosh]` | No frame central (maior velocidade / pico do `motionBlurX`). |
| *Pop* de ícone, aparição de badge ou destaque rápido | `[SFX: pop]` | No início do *overshoot* da mola (`frame + 2` a `frame + 4`). |
| Clique em botão, alternância de toggle, foley tátil de UI | `[SFX: clique]` | No frame exato do pressionamento (`scale: 0.94`). |

> **Separação limpa:** No `roteiro.md`, mantenha os marcadores `[SFX: ...]` **exclusivamente** na coluna `No quadro (Visual)`. Nunca insira tags de áudio no `Texto Limpo da Narração`.

### 2.3 Princípio da Emoção Prévia (Antecipação Facial 2D/SVG)
Em personagens 2D/SVG com fala ou narração expressiva, o cérebro humano lê a intenção facial **antes** do som ser articulado. Sempre **antecipe a expressão facial (sobrancelha, abertura dos olhos ou formato de boca) em 2 a 3 frames** antes do timestamp da palavra ou fonema de ênfase vindo de `assets/legendas/<projeto>.json`:

```ts
const emphasisWordStartSec = word.start; // ex.: 4.20s
const anticipationLeadFrames = 3;        // 3 frames antes (~0.10s a 30fps)
const expressionStartFrame = Math.max(
  0,
  Math.round(emphasisWordStartSec * fps) - anticipationLeadFrames,
);
```

- **Regra rápida:** `sobrancelha / olhar` reage primeiro (`-3 frames`), `boca / mandíbula` acompanha o início do fonema (`0 frame`), e `mãos / torso` chegam no *follow-through* (`+2 frames`).
