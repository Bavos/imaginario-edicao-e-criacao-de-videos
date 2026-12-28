---
name: estilo-mosaico-editorial
description: >-
  Especificação técnica do estilo nativo Mosaico Editorial (Remotion 2D — 100% Código). Use para curadoria de notícias, "Top 6 ferramentas/vídeos de IA", portfólio da Iamazing Consultoria/School e comparativos visuais com grade 2x2 ou 2x3 simultânea, manchete editorial na base e marcador numérico lateral dentro das safe zones 9:16.
---

# Skill `estilo-mosaico-editorial` — Mosaico Editorial (Remotion 2D — 100% Código)

Estilo nativo 2D para **Remotion** (`engines/remotion-studio/`) focado em curadoria visual de alta densidade e clareza editorial, exibindo múltiplos cards ou vídeos simultaneamente em grade com destaque dinâmico sincronizado à narração.

---

## 1. Quando Acionar

- Curadoria de notícias, listas rápidas ("Top 4 / Top 6 ferramentas ou vídeos de IA"), portfólio da **Iamazing Consultoria / School** e comparativos visuais lado a lado.
- Sempre que o usuário citar `estilo-mosaico-editorial`, `mosaico editorial` ou `grade 2x2`/`2x3` no comando `/video`.

---

## 2. Regras Técnicas Globais Obrigatórias

- **Determinismo 100%:** zero `Math.random()`, `Date.now()` ou `setTimeout`. Usar apenas `useCurrentFrame()`, `spring()`, `interpolate()` com `clamp` e `noise2D()`.
- **Formato padrão:** `9:16` (`1080x1920`, `30fps`), respeitando rigorosamente as **Safe Zones** (`15%` topo = `288px`, `22%` base = `422px`, `12%` direita = `130px`, `5%` esquerda = `54px`).
- **Áudio:** mixado com normalização `-14 LUFS` no GitHub Actions.

---

## 3. Layout & Paleta

- **Layout:** grade **2x2** ou **2x3** de cards/vídeos rodando simultaneamente (`<OffthreadVideo>` ou previews vetoriais SVG/React) com divisórias finas nítidas, coluna/badge lateral de contexto e manchete editorial forte na parte inferior (acima da safe zone de `22%`).
- **Paleta:**
  - Fundo escuro neutro: `#0F1115` (ou off-white editorial `#F8F8F6`)
  - Molduras / divisórias limpas: `#27272A` (dark) ou `#E4E4E7` (light)
  - Texto principal: `#FAFAFA` (dark) ou `#111111` (light)
  - Destaque ativo: cor da marca ou amarelo editorial `#FACC15`

---

## 4. Componentes Remotion Obrigatórios (`@dev-motion`)

### 4.1 `MosaicGridStage`
- Grade `2x2` ou `2x3` responsiva posicionada dentro da área segura (`SAFE.top` até acima do `EditorialBottomHeadline`).
- **Destaque dinâmico sincronizado à narração:** o item citado no timestamp atual ganha borda acesa (`#FACC15` ou cor da marca) e leve `scale: 1.03` via `spring()`, enquanto os demais itens recebem *dim* sutil (`opacity: 0.45–0.55`, `filter: brightness(0.65)`).

### 4.2 `EditorialBottomHeadline`
- Manchete editorial forte em sans-serif bold de alto contraste (`Inter` / `Montserrat` 800–900) + subtexto curto de contexto.
- Posicionada **acima da safe zone de 22%** (`bottom >= 422px`), sem colidir com legendas.

### 4.3 `SideIndexBadge`
- Selo vertical ou marcador numérico (`01` a `06`) acompanhando a ordem exata da narração em fonte monospace (`tabular-nums`), respeitando a margem direita de `12%` (`130px`).

---

## 5. Checklist de QA (`@qa-render`)

- [ ] Grade `2x2` ou `2x3` nítida com destaque dinâmico sincronizado aos timestamps da fala.
- [ ] `EditorialBottomHeadline` e `SideIndexBadge` estritamente dentro das safe zones (`15%` topo, `22%` base, `12%` direita).
- [ ] Zero `Math.random()`, `Date.now()` ou `setTimeout`; áudio normalizado em `-14 LUFS` no CI.
