# Roteiro & Storyboard — swarm-antigravity-iamazing

## Metadados do Projeto
- **projeto:** `swarm-antigravity-iamazing`
- **plataforma_destino:** `reels` / `tiktok` / `shorts`
- **formato:** `9:16 (1080x1920)`, 30 fps, 1350 frames
- **motor:** `remotion`
- **duracao_alvo:** `45s`
- **estilo_base:** `Híbrido Dark Mode Bento Grid + Tipografia Cinética Brutalista` (só este projeto; fundo `#0D1117`, cards `#161B22`, borda `#30363D`, destaque `#3B82F6`, sucesso `#10B981`, legenda ativa `#FACC15`; Montserrat ExtraBold / Inter Black + Inter)
- **ritmo:** `pattern interrupt a cada 4-5s; transição principal: chicote_rapido (6-10 frames); entradas spring (damping 12, stiffness 120, mass 1)`
- **narracao_calibragem:** `101 palavras; ~135 ppm sobre 45s; Edge TTS pt-BR-AntonioNeural, rate +6%`
- **estrutura_narrativa:** `Gancho → Problema/Contexto → Desenvolvimento → Clímax → CTA`
- **safe_zones:** `topo 15% | base 22% | direita 12% | esquerda 5%`; legendas (2-4 palavras, palavra ativa amarelo/azul) acima da zona inferior
- **skills_aplicadas:** `nenhuma — procedimento padrão (convenções do workspace)`

---

## (a) Texto Limpo da Narração

Ainda perde horas editando ou pedindo tudo pra uma única IA?

Transformamos o Antigravity em uma produtora de vídeo usando Swarm: cinco agentes especialistas trabalhando em linha de montagem.

Você digita apenas barra vídeo. O Diretor entrevista você. O Roteirista cria o gancho. O Áudio-Sync gera a voz e legenda no Whisper. E o Dev-Motion programa as animações em Remotion.

São vinte e quatro estilos em código, do quadro branco ao cyberpunk, com zonas seguras e trava de aprovação antes de renderizar.

O QA-Render audita tudo e exporta em alta qualidade. Escala profissional em um comando. Iamazing School. IA de verdade.

---

## (b) Tabela de Storyboard

| Tempo | Cena / Narração | No quadro (Visual) |
| :--- | :--- | :--- |
| `00:00 - 00:04` (fr 0-120) | **Cena 01 — Gancho:** Ainda perde horas editando ou pedindo tudo pra uma única IA? | Fundo `#0D1117`. Tipografia cinética brutalista "HORAS EDITANDO?" (palavras com spring, "HORAS" em `#3B82F6`, piscando em alto contraste). Corte rápido para janela de chat travada e bagunçada com alerta vermelho piscando. `[SFX: whoosh]` na entrada e na saída (`chicote_rapido`); `[SFX: impact]` no alerta. |
| `00:04 - 00:08` (fr 120-240) | **Cena 02 — Solução:** Transformamos o Antigravity em uma produtora de vídeo usando Swarm: | **[PATTERN INTERRUPT]** Tela limpa revela a interface dark do Antigravity. Bento Grid entra com spring (cards `#161B22`, borda `#30363D`). Título "SWARM" em `#3B82F6`. `[SFX: pop]` por card. |
| `00:08 - 00:12` (fr 240-360) | **Cena 02 — Solução:** cinco agentes especialistas trabalhando em linha de montagem. | **[PATTERN INTERRUPT]** Pasta `meu-estudio` expande em 5 módulos conectados por linhas luminosas `#3B82F6` (linha de montagem). Número "5" em destaque. `[SFX: pop]` por módulo. Saída: `chicote_rapido` + `[SFX: whoosh]`. |
| `00:12 - 00:16` (fr 360-480) | **Cena 03 — 5 agentes:** Você digita apenas barra vídeo. O Diretor entrevista você. | **[PATTERN INTERRUPT]** Zoom na barra de comando digitando `/video` + Enter (som de digitação mecânica, cursor piscando). Card `@diretor` (Briefing + Safe Zones) acende com check verde `#10B981`. `[SFX: pop]`. |
| `00:16 - 00:19` (fr 480-570) | **Cena 03:** O Roteirista cria o gancho. | Card `@roteirista` (Ritmo + 5 Atos) com mini-timeline de 5 atos e check verde. `[SFX: pop]`. |
| `00:19 - 00:22` (fr 570-660) | **Cena 03:** O Áudio-Sync gera a voz e legenda no Whisper. | Card `@audio-sync` com onda sonora animada e JSON Whisper (`word_timestamps`) rolando; check verde. `[SFX: pop]`. |
| `00:22 - 00:25` (fr 660-750) | **Cena 03:** E o Dev-Motion programa as animações em Remotion. | Card `@dev-motion` com código React/Remotion rolando rápido (`spring`, `interpolate`); check verde; grid fecha. `[SFX: pop]`. Saída: `chicote_rapido` + `[SFX: whoosh]`. |
| `00:25 - 00:30` (fr 750-900) | **Cena 04 — 24 estilos:** São vinte e quatro estilos em código, do quadro branco ao cyberpunk, | **[PATTERN INTERRUPT]** Carrossel veloz de mini-previews animados (Quadro Branco, Isométrico, Papel Recortado, Holograma, Cyberpunk). Contador "24 ESTILOS" em `#FACC15` com spring. `[SFX: whoosh]` por deslize. |
| `00:30 - 00:35` (fr 900-1050) | **Cena 04 — Trava:** com zonas seguras e trava de aprovação antes de renderizar. | **[PATTERN INTERRUPT]** Guias tracejadas das safe zones; modal "PRECISO DE VOCÊ — Aprovar Preview?" com spring; cursor clica em `[ APROVAR ]` verde. `[SFX: pop]`. Saída: `chicote_rapido` + `[SFX: whoosh]`. |
| `00:35 - 00:40` (fr 1050-1200) | **Cena 05 — QA + CTA:** O QA-Render audita tudo e exporta em alta qualidade. | **[PATTERN INTERRUPT]** Card `@qa-render` com checklist `1080p ✓ \| -14 LUFS ✓ \| MP4 Pronto ✓` em cascata (checks `#10B981`). `[SFX: pop]` por item; card desliza para fora com `[SFX: whoosh]`. |
| `00:40 - 00:45` (fr 1200-1350) | **Cena 05:** Escala profissional em um comando. Iamazing School. IA de verdade. | **[PATTERN INTERRUPT]** Tela final de alto contraste: "IAMAZING SCHOOL" com spring em branco/`#3B82F6`; subtítulo "IA de verdade." com spring em `#FACC15`. `[SFX: impact]` no logo, `[SFX: pop]` na tagline. Safe zones respeitadas. |
