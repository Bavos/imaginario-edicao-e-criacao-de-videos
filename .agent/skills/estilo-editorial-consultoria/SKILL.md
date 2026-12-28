---
name: estilo-editorial-consultoria
description: >-
  Especificação técnica do estilo nativo Editorial Consultoria / Diagrama Radial em Remotion. Use para vídeos B2B, estratégia empresarial, análises executivas, frameworks de IA para negócios e apresentações de autoridade com tipografia serifada clássica, muito white space e diagrama radial SVG animado com elegância.
---

# Skill `estilo-editorial-consultoria` — Editorial Consultoria / Diagrama Radial

Estilo nativo de código para **Remotion** (`engines/remotion-studio/`) inspirado em relatórios executivos e consultorias estratégicas (McKinsey, BCG, Bain, HBR), combinando alto respiro visual (*white space*), tipografia serifada de autoridade e diagramas radiais precisos.

---

## 1. Quando Acionar

- Vídeos B2B, estratégia empresarial, frameworks executivos, governança e IA aplicada a negócios.
- Conteúdos de posicionamento de autoridade para LinkedIn, YouTube (`16:9`) e Reels/Shorts executivos (`9:16`).
- Sempre que o usuário citar `editorial_consultoria`, `estilo-editorial-consultoria`, `diagrama radial` ou `consultoria` no comando `/video`.

---

## 2. Regras Obrigatórias de Determinismo e Safe Zones

- **100% Determinístico:** zero `Math.random()`, `Date.now()`, `performance.now()`, `setTimeout` ou `setInterval`.
- Movimentos elegantes, contidos e sem quiques exagerados: usar `spring({ frame, fps, config: { damping: 200 } })` e `interpolate(..., { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`.
- **Safe Zones 9:16 (`1080x1920`):**
  - Topo: `15%` (`288px`) | Base: `22%` (`422px`) | Direita: `12%` (`130px`) | Esquerda: `5%` (`54px`).

---

## 3. Paleta & Tipografia

### Paleta Editorial Minimalista

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `bg` | `#FAFAF9` | Fundo branco editorial quente (*white space* generoso) |
| `ink` | `#111111` | Texto principal (preto carvão) |
| `ringInner` | `#0A0A0A` | Anel interno / núcleo de pilares |
| `sliceMuted` | `#E5E7EB` | Fatias externas inativas (cinza-claro) |
| `sliceActive` | `#111111` *(ou cor da marca)* | Fatia externa em foco durante a narração |
| `divider` | `#FFFFFF` | Divisórias brancas nítidas entre fatias (`strokeWidth: 4–6`) |
| `muted` | `#57534E` | Subtítulos, notas e créditos discretos |

### Tipografia
- **Título principal (`EditorialHeader`):** serifada clássica — `"Playfair Display"` (peso `700`–`800`, carregada via `@remotion/google-fonts/PlayfairDisplay`) com fallback `"Georgia", serif`.
- **Subtítulo:** serifada em itálico fino ou sans-serif leve (`400`–`500`).
- **Rótulos do diagrama e `FocusCallout`:** `"Inter"` (peso `500`–`700`, `tabular-nums` para percentuais e métricas).
- **Legendas:** discretas, de alto contraste (`#111111` sobre `#FAFAF9` ou pill escura minimalista `#111111` com texto `#FAFAF9`), sempre acima da safe zone de `22%`.

---

## 4. Componentes Obrigatórios

### 4.1 `RadialFrameworkChart`
- Diagrama circular concêntrico construído em **SVG puro** com 3 camadas:
  1. **Núcleo central:** conceito-chave ou tese central do vídeo.
  2. **Anel intermediário (`#0A0A0A`):** pilares estratégicos (ex.: 3 a 6 macro-pilares).
  3. **Anel externo (`#E5E7EB`):** sub-itens ou entregáveis de cada pilar, separados por divisórias brancas nítidas (`#FFFFFF`).
- **Sincronia com a fala:** a cada timestamp da narração, a fatia correspondente acende (transição para `#111111` ou cor da marca), expande sutilmente (`scale: 1.0 -> 1.04`) ou realiza rotação suave e contínua trazendo o segmento ativo para o topo/foco.

### 4.2 `EditorialHeader`
- Cabeçalho limpo no topo da área segura (`SAFE.top`), com linha fina divisória (`1px`–`2px`), título em **serifada clássica** e subtítulo em itálico fino.
- Prioriza **alto respiro visual (*white space*)**: nunca poluir o fundo com gradientes chamativos ou neon.

### 4.3 `FocusCallout`
- Card minimalista (fundo `#FFFFFF`, borda fina `1.5px solid #E5E7EB`, barra lateral `4px solid #111111`) posicionado abaixo ou ao lado do diagrama radial para destacar o insight/número falado no momento sem sobrepor o gráfico.

---

## 5. Checklist de QA (`@qa-render`)

- [ ] Alto contraste tipográfico (`#111111` em `#FAFAF9`) e respiro visual (*white space*) preservado.
- [ ] `RadialFrameworkChart` com 3 camadas (núcleo, anel intermediário, anel externo) e divisórias brancas nítidas.
- [ ] Física suave (`spring({ damping: 200 })`), sem overshoots ou tremores excessivos.
- [ ] `EditorialHeader`, `FocusCallout` e legendas estritamente dentro das safe zones (`15%` topo, `22%` base, `12%` direita).
- [ ] Zero `Math.random()`, `Date.now()` ou `setTimeout`.
