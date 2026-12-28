---
name: estilo-canvas-fluxograma
description: >-
  Especificação técnica do estilo nativo Canvas / Fluxograma Animado (estilo Miro / n8n) em Remotion. Use ao explicar automações, arquiteturas de agentes de IA (incluindo o Swarm), fluxos de trabalho, funis e bastidores técnicos com câmera 2D panorâmica, cards de nó, conectores SVG animados e pílula de progresso fixa dentro das safe zones 9:16 e 16:9.
---

# Skill `estilo-canvas-fluxograma` — Canvas / Fluxograma Animado (Miro / n8n)

Estilo nativo de código para **Remotion** (`engines/remotion-studio/`) focado em visualização espacial de fluxos, automações, pipelines de agentes de IA e arquiteturas técnicas sobre um quadro infinito com câmera panorâmica suave.

---

## 1. Quando Acionar

- Explicar automações, workflows (n8n, Make, Zapier, GitHub Actions), pipelines de dados e arquiteturas multi-agente (como o próprio **Swarm** do Imaginário).
- Demonstrar funis de marketing/vendas, jornadas de usuário ou bastidores técnicos passo a passo.
- Sempre que o usuário citar `canvas_fluxograma`, `estilo-canvas-fluxograma`, `fluxograma animado`, `Miro` ou `n8n` no comando `/video`.

---

## 2. Regras Obrigatórias de Determinismo e Safe Zones

- **100% Determinístico:** zero `Math.random()`, `Date.now()`, `performance.now()`, `setTimeout` ou `setInterval`.
- Toda animação de câmera, progresso e pulso de dados deve ser função pura de `useCurrentFrame()`, usando `spring()`, `interpolate(..., { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })` e `noise2D` puro quando necessário.
- **Safe Zones 9:16 (`1080x1920`):**
  - Topo: `15%` (`288px`) — a `TopProgressPill` fica **abaixo** dessa linha.
  - Base: `22%` (`422px`) — legendas e rodapé ficam **acima** dessa linha.
  - Direita: `12%` (`130px`) | Esquerda: `5%` (`54px`).

---

## 3. Paleta & Tipografia

### Paleta (Light Mode Padrão & Dark Mode Opcional)

| Token | Light Mode (Miro) | Dark Mode (n8n Dark) | Uso |
| :--- | :--- | :--- | :--- |
| `bg` | `#F8FAFC` | `#0F172A` | Fundo do canvas infinito |
| `dotGrid` | `#CBD5E1` | `#1E293B` | Pontos do dot-grid (`radial-gradient`, passo `28px–36px`) |
| `cardBg` | `#FFFFFF` | `#1E293B` | Superfície dos nós (`WorkflowNodeCard`) |
| `cardBorder` | `#E2E8F0` | `#334155` | Borda suave (`2px`) dos cards |
| `text` | `#0F172A` | `#F8FAFC` | Títulos e rótulos principais |
| `muted` | `#64748B` | `#94A3B8` | Metadados e subtítulos |
| `accentBlue` | `#2563EB` | `#3B82F6` | Nó ativo / conexão principal |
| `accentPurple` | `#7C3AED` | `#8B5CF6` | Nós de IA / agentes / orquestração |
| `statusGreen` | `#10B981` | `#10B981` | Etapa concluída / status `OK` |
| `alertOrange` | `#F59E0B` | `#F59E0B` | Trava humana / alerta / decisão |

### Tipografia
- **Títulos e nós:** `"Plus Jakarta Sans"` ou `"Inter"` (peso `700`–`800`, `letterSpacing: -0.02em`).
- **Corpo e etapas:** `"Inter"` (peso `500`–`600`).
- **Contadores e badges:** `"JetBrains Mono"` / monospace (`tabular-nums`).
- **Legendas:** blocos curtos de 2 a 4 palavras com fundo limpo contrastante e destaque na palavra ativa, sempre acima da safe zone inferior (`22%`).

---

## 4. Componentes Obrigatórios

### 4.1 `CanvasCamera`
- Container panorâmico que mantém o mapa completo em um plano virtual (ex.: `2400x2400`) e move a viewport via `translate3d(tx, ty, 0) scale(s)`.
- **Coreografia padrão:**
  1. Abre na **visão geral** do fluxograma (`scale ~ 0.45–0.65`) por 1–2s para contextualizar a arquitetura.
  2. Faz **zoom-in cirúrgico** (`scale ~ 1.0–1.25`) em cada nó ativo sincronizado aos timestamps da narração usando `spring({ frame, fps, config: { damping: 24, stiffness: 120 } })`.
  3. Finaliza com **zoom-out suave** mostrando o fluxo completo conectado.

### 4.2 `WorkflowNodeCard`
- Card arredondado (`borderRadius: 20`, `border: 2px solid`, sombra suave) representando cada etapa/agente do fluxo.
- Deve conter:
  - **Cabeçalho:** ícone SVG inline + título bold + contador/badge de tarefas (ex.: `3/3`, `01/06`).
  - **Lista de etapas:** itens com check/status colorido (`#10B981`, `#2563EB`, `#7C3AED`, `#F59E0B`).
  - **Barras de progresso horizontais animadas** (`interpolate` com `clamp`) indicando execução daquele nó quando em foco.
  - Realce de borda e glow sutil quando o nó está ativo.

### 4.3 `AnimatedConnector`
- Linhas/setas curvas SVG (Bézier cúbica `C ...`) ligando a saída de um `WorkflowNodeCard` à entrada do próximo.
- **Desenho ao vivo:** `strokeDasharray` + `strokeDashoffset` interpolado com `clamp`.
- **Pulso de pacote de dados:** círculo/ponto luminoso percorrendo o comprimento da curva de forma determinística (amostragem paramétrica de Bézier `B(t)` em função de `frame`).

### 4.4 `TopProgressPill`
- Pílula fixa no topo, posicionada **abaixo da safe zone de 15%** (`top: SAFE.top + 8`), exibindo o passo atual em tempo real (ex.: `01 / 06 • Diretor`) com mini barra de progresso global.

---

## 5. Checklist de QA (`@qa-render`)

- [ ] Fundo `dot-grid` limpo e nítido sem imagens externas quebradas.
- [ ] `CanvasCamera` abre na visão geral e faz *zoom-in* suave (`damping: 24, stiffness: 120`) em cada nó ativo sem cortar texto nas bordas.
- [ ] `AnimatedConnector` desenha conexões via `strokeDashoffset` e anima pulso determinístico de pacote.
- [ ] `TopProgressPill` abaixo dos `15%` superiores e legendas acima dos `22%` inferiores.
- [ ] Zero `Math.random()`, `Date.now()` ou `setTimeout`.
