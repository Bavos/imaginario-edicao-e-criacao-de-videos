---
name: estilo-luxo-editorial
description: >-
  Especificação técnica do estilo híbrido Luxo Editorial (Google Flow / Clipes + Remotion). Use para campanhas premium, posicionamento de alto padrão, marcas sofisticadas, imóveis, arquitetura e trailers conceituais com golden hour, planos longos, tipografia serifada espaçada e áudio calmo.
---

# Skill `estilo-luxo-editorial` — Luxo Editorial (Modo Híbrido)

Estilo do **Modo Híbrido** voltado a estética cinematográfica de alto padrão, combinando planos longos e contemplativos do **Google Flow** (salvos em `public/assets/<projeto>/` e espelhados em `assets/<projeto>/`) com tipografia de cinema e acabamento minimalista no **Remotion**.

---

## 1. Quando Acionar

- Campanhas premium, posicionamento de alto padrão, marcas sofisticadas, imóveis de luxo, arquitetura e trailers conceituais.
- Sempre que o usuário citar `estilo-luxo-editorial` ou `luxo editorial` no comando `/video`.

---

## 2. Regras Técnicas Globais & Fluxo HITL

- **Determinismo 100%:** zero `Math.random()`, `Date.now()` ou `setTimeout`. Usar apenas `useCurrentFrame()`, `spring()`, `interpolate()` com `clamp` e `noise2D()`.
- **Formato padrão:** `9:16` (`1080x1920`, `30fps`), Safe Zones rigorosas (`15%` topo, `22%` base, `12%` direita).
- **Áudio:** narração calma e pausada (ou trilha orquestral/ambiente dominante), sem SFX exagerados; normalização `-14 LUFS` no GitHub Actions.
- **Trava `PRECISO DE VOCÊ` obrigatória:** aguardar os `.mp4` do Google Flow em `public/assets/<projeto>/` após a entrega dos prompts pelo `@roteirista`.

---

## 3. Paleta, Luz & Guia de Câmeras (`@roteirista` para Google Flow)

- **Paleta & Luz:** *Golden hour*, luz natural suave ou arquitetura monumental com contraste elegante.
  - Tipografia: Branco Marfim (`#FAF8F5`) ou Dourado Champagne (`#D4AF37`) sobre vinheta sutil.
- **Guia de Câmeras:**
  - Planos longos e estáveis (`3s` a `6s` por plano): *dolly-in* lento, *rack focus* saindo do objeto para o rosto, macro elegante, enquadramento arquitetônico simétrico e transições em moldura/silhueta.

---

## 4. Componentes Remotion Obrigatórios (`@dev-motion`)

### 4.1 `CinemaTitleCard`
- Créditos espaçados estilo cinema (`letter-spacing` aberto, fonte serifada clássica como `Playfair Display` ou `Cormorant`, ex.: *"APRESENTA"*, *"UM FILME DE"*).
- Entradas e saídas suaves com `spring({ frame, fps, config: { damping: 200 } })` e *fade-in/out* elegante.

### 4.2 `LetterboxFraming`
- Barras cinematográficas sutis opcionais e vinheta radial suave preservando leitura e luxo visual sem cortar elementos importantes.

### 4.3 `PoeticSubtitle`
- Legendas minimalistas, **sem caixa de fundo**, em caixa baixa ou versalete discreta (`#FAF8F5` com leve `text-shadow` editorial), sempre acima da safe zone inferior (`22%`).

---

## 5. Checklist de QA (`@qa-render`)

- [ ] Ritmo contemplativo (sem cortes frenéticos nem SFX agressivos).
- [ ] `CinemaTitleCard` com serifada clássica e `damping: 200`; `PoeticSubtitle` legível acima de `22%`.
- [ ] Zero `Math.random()`; áudio normalizado em `-14 LUFS` no CI.
