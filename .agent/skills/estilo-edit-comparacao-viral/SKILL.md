---
name: estilo-edit-comparacao-viral
description: >-
  Especificação técnica do estilo Edit Comparação Viral (Modo Híbrido ou Remotion 2D). Use para vídeos curtos (15s–25s) de comparação/batalha ("A vs B", "Antes vs Depois da IA", "Jeito antigo vs Com Agentes"), memes e ganchos virais de TikTok/Reels com barra branca no topo, beat-drop glitch RGB e cortes frenéticos na batida.
---

# Skill `estilo-edit-comparacao-viral` — Edit Comparação Viral (Modo Híbrido ou Remotion 2D)

Estilo ultra-dinâmico para vídeos curtos de **`15s` a `25s`** no **Remotion** (operando em **Modo Híbrido** com clipes do Google Flow/gravados ou em **Remotion 2D** puro), estruturado em setup clássico de meme + *beat-drop* com cortes sincronizados à batida.

---

## 1. Quando Acionar

- Vídeos curtos (`15s–25s`) de comparação ou batalha (*"A vs B"*, *"Antes vs Depois da IA"*, *"Jeito antigo vs Com Agentes"*), memes e ganchos virais de TikTok/Reels.
- Sempre que o usuário citar `estilo-edit-comparacao-viral`, `comparação viral`, `edit viral` ou `beat-drop` no comando `/video`.

---

## 2. Regras Técnicas Globais & Fluxo HITL

- **Determinismo 100%:** zero `Math.random()`, `Date.now()` ou `setTimeout`. Usar apenas `useCurrentFrame()`, `spring()`, `interpolate()` com `clamp` e `noise2D()`.
- **Formato padrão:** `9:16` (`1080x1920`, `30fps`), Safe Zones rigorosas (`15%` topo = `288px`, `22%` base = `422px`, `12%` direita = `130px`).
- **Áudio:** mixado com normalização `-14 LUFS` no GitHub Actions.
- **Trava `PRECISO DE VOCÊ` (quando Híbrido):** se o vídeo usar clipes externos/Google Flow, aguardar os `.mp4` em `public/assets/<projeto>/` antes de acionar o `@dev-motion`.

---

## 3. Estrutura em 2 Tempos

1. **Setup (`0s–6s`):** barra branca clássica de meme/comparação no topo (*"Quem faz melhor?"* / *"Antes vs Depois"*) sobre clipe inicial calmo, previsível ou demonstrando o "jeito antigo".
2. **Beat-Drop / Virada (`6s–fim`):** corte seco com ***glitch* cromático RGB + *bass drop*** + sequência frenética de cortes curtos (**`0,3s` a `0,6s`**, ou `9` a `18` frames a `30fps`) sincronizados exatamente à batida da trilha.

---

## 4. Componentes Remotion Obrigatórios (`@dev-motion`)

### 4.1 `ViralTopCaptionBar`
- Faixa branca limpa (`#FFFFFF`) no topo, posicionada **abaixo da safe zone de 15%** (`top >= 288px`), com texto preto bold centralizado (`#0A0A0A`, `Inter` / `Montserrat` 800–900).

### 4.2 `BeatDropGlitch`
- Efeito 100% determinístico no frame exato da virada:
  - Distorção RGB (canais deslocados via `noise2D()` / `text-shadow` ou camadas sobrepostas com `mix-blend-mode: screen`);
  - *Flash* branco de 2 frames;
  - *Zoom shake* seco com decaimento rápido.

### 4.3 `BeatSyncedCuts`
- Consome um array determinístico de timestamps/frames da batida (`beatFrames: number[]`) que controla automaticamente:
  - A troca de clipe/cena a cada batida (`0,3s–0,6s`);
  - O *zoom punch* (`scale: 1.10 -> 1.0`) sincronizado a cada golpe de batida.

---

## 5. Checklist de QA (`@qa-render`)

- [ ] `ViralTopCaptionBar` abaixo da safe zone de `15%` sem cortar texto.
- [ ] `BeatDropGlitch` determinístico (sem `Math.random()`) exatamente no frame da virada.
- [ ] `BeatSyncedCuts` alinhado às batidas (`0,3s–0,6s`) e mixagem `-14 LUFS` no CI.
