---
name: estilo-macro-sensorial
description: >-
  Especificação técnica do estilo híbrido Macro Sensorial (Google Flow / Clipes + Remotion). Use para produtos físicos, gastronomia, café, hardware/tech e demonstrações de textura e acabamento com macro em slow-motion, match-cuts geométricos, ASMR/SFX orgânicos e packshot final de estúdio.
---

# Skill `estilo-macro-sensorial` — Macro Sensorial (Modo Híbrido)

Estilo do **Modo Híbrido** focado em apelo tátil, texturas em close extremo e *match-cuts* cirúrgicos, combinando clipes macro em câmera lenta do **Google Flow** (salvos em `public/assets/<projeto>/` e espelhados em `assets/<projeto>/`) com transições precisas, selos minimalistas e *packshot* de estúdio no **Remotion**.

---

## 1. Quando Acionar

- Produtos físicos, gastronomia, café, bebidas, hardware/tech, relógios, cosméticos e demonstrações de textura, qualidade e acabamento.
- Sempre que o usuário citar `estilo-macro-sensorial` ou `macro sensorial` no comando `/video`.

---

## 2. Regras Técnicas Globais & Fluxo HITL

- **Determinismo 100%:** zero `Math.random()`, `Date.now()` ou `setTimeout`. Usar apenas `useCurrentFrame()`, `spring()`, `interpolate()` com `clamp` e `noise2D()`.
- **Formato padrão:** `9:16` (`1080x1920`, `30fps`), Safe Zones rigorosas (`15%` topo, `22%` base, `12%` direita).
- **Áudio:** ênfase em **ASMR / SFX orgânicos** (vapor, clique, derramamento, textura) sobre trilha envolvente; normalização `-14 LUFS` no GitHub Actions.
- **Trava `PRECISO DE VOCÊ` obrigatória:** aguardar os `.mp4` do Google Flow em `public/assets/<projeto>/` após o `@roteirista` entregar os prompts de câmera.

---

## 3. Paleta & Guia de Câmeras (`@roteirista` para Google Flow)

- **Paleta:** tons quentes e ricos — Âmbar (`#D97706`), Dourado (`#F59E0B`), Marrom Café (`#291B12`), Preto Profundo (`#0C0A09`) — ou paleta fiel ao produto.
- **Guia de Câmeras:**
  - Macro extremo em câmera lenta (vapor, gotas, reflexo metálico, textura em movimento).
  - **Match-cuts** circulares/geométricos entre cenas (alinhando o eixo central do objeto de saída com o de entrada).
  - *Packshot* final iluminado em estúdio com fundo limpo e destaque de silhueta.

---

## 4. Componentes Remotion Obrigatórios (`@dev-motion`)

### 4.1 `SensoryMatchCut`
- Transição por **zoom radial** ou ***cross-dissolve* preciso de 6 a 10 frames** mantendo o eixo central perfeitamente alinhado (`transformOrigin: "50% 50%"`) entre o clipe anterior e o próximo.

### 4.2 `MinimalSpecBadge`
- Selos finos e elegantes (borda delicada, fonte sans-serif leve/monospace) para destacar **2 a 3 atributos** do produto (ex.: intensidade, material, diferencial) sem poluir a imagem.

### 4.3 `PackshotEndCard`
- Fechamento limpo sobre o *packshot* final com logo, linha de assinatura e CTA discreto, sempre respeitando as safe zones (`15%` topo, `22%` base).

---

## 5. Checklist de QA (`@qa-render`)

- [ ] Transições `SensoryMatchCut` entre 6 e 10 frames com eixo central alinhado.
- [ ] `MinimalSpecBadge` limitado a 2–3 atributos legíveis sem obstruir o produto.
- [ ] Safe zones 9:16 respeitadas, zero `Math.random()` e mixagem `-14 LUFS` no CI.
