---
name: estilo-comercial-humor-twist
description: >-
  Especificação técnica do estilo híbrido Comercial Humor & Twist (Google Flow / Clipes + Remotion). Use para anúncios virais, campanhas criativas com mascotes CGI, sátiras cotidianas e vídeos de marca altamente compartilháveis com 3 modos narrativos (Quebra de Expectativa, Diálogo Ácido ou Visual Mudo).
---

# Skill `estilo-comercial-humor-twist` — Comercial Humor & Twist (Modo Híbrido)

Estilo do **Modo Híbrido** voltado a campanhas criativas com timing cômico preciso, combinando clipes do **Google Flow** (salvos em `public/assets/<projeto>/` e espelhados em `assets/<projeto>/`) com ritmo de *punchline*, legendas de diálogo e fechamento limpo de marca no **Remotion**.

---

## 1. Quando Acionar

- Anúncios virais, campanhas criativas com mascotes CGI, sátiras cotidianas e vídeos de marca altamente compartilháveis.
- Sempre que o usuário citar `estilo-comercial-humor-twist`, `humor twist` ou `comercial com humor` no comando `/video`.

---

## 2. Regras Técnicas Globais & Fluxo HITL

- **Determinismo 100%:** zero `Math.random()`, `Date.now()` ou `setTimeout`. Usar apenas `useCurrentFrame()`, `spring()`, `interpolate()` com `clamp` e `noise2D()`.
- **Formato padrão:** `9:16` (`1080x1920`, `30fps`), Safe Zones rigorosas (`15%` topo, `22%` base, `12%` direita).
- **Áudio:** mixado com normalização `-14 LUFS` no GitHub Actions.
- **Trava `PRECISO DE VOCÊ` obrigatória:** aguardar os `.mp4` do Google Flow em `public/assets/<projeto>/` após o `@roteirista` entregar a tabela de planos/câmeras.

---

## 3. Estrutura Narrativa (3 Modos Configuráveis)

O `@diretor` e o `@roteirista` definem qual modo será usado no `briefing.json`:

1. **Quebra de Expectativa (Mascote / Situação):** cenário sério e cinematográfico que vira absurdo cômico no meio e fecha com slogan inteligente.
2. **Diálogo Ácido (2 Personagens / Objetos):** troca rápida de falas estilo humor brasileiro com cortes secos em **campo / contracampo**.
3. **Visual Mudo (*Show, Don't Tell*):** zero narração; apenas trilha acústica/leve, planos fechados de ação e uma virada visual surpresa nos últimos 5 segundos.

---

## 4. Componentes Remotion Obrigatórios (`@dev-motion`)

### 4.1 `PunchlineReveal`
- Controla uma **pausa dramática de `0,4s` a `0,6s`** (`12` a `18` frames a `30fps`) imediatamente antes da revelação final, seguida da entrada limpa da *tagline* da marca via `spring()`.

### 4.2 `ComicDialogueCaptions`
- Legendas diferenciadas por cor quando houver **2 personagens falando** (ex.: Personagem A em `#FFFFFF` com badge azul, Personagem B em `#FACC15` com badge coral), posicionadas acima da safe zone de `22%`.
- Automaticamente desativadas no modo **Visual Mudo (*Show, Don't Tell*)**.

### 4.3 `CleanBrandEndSlate`
- Tela final minimalista com logo centralizado e frase de efeito curta, garantindo leitura imediata e alto contraste dentro das safe zones.

---

## 5. Checklist de QA (`@qa-render`)

- [ ] Modo narrativo (`quebra_expectativa` | `dialogo_acido` | `visual_mudo`) respeitado do início ao fim.
- [ ] `PunchlineReveal` com pausa de `0,4s–0,6s` preservando o timing cômico.
- [ ] `ComicDialogueCaptions` com distinção clara de personagens (ou oculto no modo mudo), acima da safe zone de `22%`.
- [ ] Zero `Math.random()`; áudio normalizado em `-14 LUFS` no CI.
