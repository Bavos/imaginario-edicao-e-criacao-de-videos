---
name: estilo-comercial-blockbuster
description: >-
  Especificação técnica do estilo híbrido Comercial Blockbuster (Google Flow / Clipes + Remotion). Use para comerciais de 20s a 45s de alto impacto, lançamentos, anúncios da Iamazing e storytelling de alta retenção com estrutura em 3 atos, cortes de 0,8s a 1,8s, Teal & Orange e legendas amarelas de retenção.
---

# Skill `estilo-comercial-blockbuster` — Comercial Blockbuster (Modo Híbrido)

Estilo do **Modo Híbrido** combinando clipes gerados no **Google Flow** (ou gravados em `engines/remotion-studio/public/assets/<projeto>/` e espelhados em `assets/<projeto>/` conforme `publicDir`) com montagem, transições de impacto e legendas de retenção no **Remotion**.

---

## 1. Quando Acionar

- Comerciais de `20s` a `45s` de alto impacto, lançamentos de produtos/cursos, anúncios da **Iamazing** e storytelling de alta retenção.
- Sempre que o usuário citar `estilo-comercial-blockbuster` ou `comercial blockbuster` no comando `/video`.

---

## 2. Regras Técnicas Globais & Fluxo HITL

- **Determinismo 100%:** zero `Math.random()`, `Date.now()` ou `setTimeout`. Usar apenas `useCurrentFrame()`, `spring()`, `interpolate()` com `clamp` e `noise2D()`.
- **Formato padrão:** `9:16` (`1080x1920`, `30fps`), Safe Zones rigorosas (`15%` topo, `22%` base, `12%` direita).
- **Áudio:** mixado com normalização `-14 LUFS` no GitHub Actions.
- **Trava `PRECISO DE VOCÊ` obrigatória:** após o `@roteirista` entregar a tabela de planos/câmeras do Google Flow, o `@diretor` pausa e aguarda os arquivos `.mp4` em `public/assets/<projeto>/` antes de acionar o `@dev-motion`.

---

## 3. Estrutura Narrativa (3 Atos)

1. **Ato 1 — Gancho Caótico (`0s–5s`):** plano de quebra de padrão (zenital/*top-down* ou ação imediata) que prende atenção nos primeiros 3 segundos.
2. **Ato 2 — Escalada / Perseguição (`5s–22s`):** cortes secos de **`0,8s` a `1,8s`** (*handheld tracking*) + **1 corte de contraste** (`1s` de calma absoluta ou reação cômica antes de retomar a velocidade).
3. **Ato 3 — Clímax Épico + CTA (`22s–30s+`):** plano heroico em *speed ramp* (câmera lenta) + fechamento limpo com marca e CTA.

---

## 4. Guia de Câmeras (`@roteirista` para Google Flow)

- Alternar **Zenital (*top-down*)**, ***Handheld Tracking***, ***Close-up* de reação**, ***Low-angle* heroico** e ***Speed Ramp***.
- **Evolução cromática:** abrir em ambiente claro/frio e evoluir progressivamente para clímax noturno cinematográfico em **Teal & Orange**.
- Entregar tabela de prompts em inglês + resumo PT-BR com plano, lente, movimento e duração exata de cada clipe.

---

## 5. Componentes Remotion Obrigatórios (`@dev-motion`)

### 5.1 `FrameModeAdapter`
- Suporta dois modos configuráveis para os clipes `<OffthreadVideo>`:
  - `fullscreen-9x16`: preenchimento total vertical `1080x1920`.
  - `widescreen-blur`: vídeo `16:9` centralizado com cópia desfocada espelhada no topo e na base.

### 5.2 `ImpactTransitions`
- *Zoom punch* (`spring` seco de alta rigidez), *whip pan* (6–8 frames), *flash frame* branco de 2 frames na virada de ato e *micro-shake* determinístico via `noise2D()`.

### 5.3 `RetentionCaptions`
- Legendas curtas (**1 a 3 palavras** por bloco) em **Amarelo Vivo (`#FACC15`)** com contorno preto grosso (`#0A0A0A`) e sombra dura, sempre acima da safe zone inferior (`22%`).

---

## 6. Checklist de QA (`@qa-render`)

- [ ] Clipes `.mp4` carregados corretamente sob `publicDir` (`../../assets`).
- [ ] Cortes do Ato 2 entre `0,8s` e `1,8s` + 1 corte de contraste + *flash frame* de virada de ato.
- [ ] `RetentionCaptions` legíveis acima da safe zone de `22%`; zero `Math.random()`; áudio `-14 LUFS`.
