# Roteiro & Storyboard — caixa-de-pandora

## Metadados do Projeto
- **projeto:** `caixa-de-pandora`
- **plataforma_destino:** `tiktok`
- **formato:** `9:16 (1080x1920, 30fps)`
- **motor:** `remotion` (`engines/remotion-studio/`, composição `CaixaDePandora`)
- **duracao_alvo:** `45s`
- **estilo_base:** `vitral` (`#9 Vitral / Stained Glass` — `referencia-de-estilo/catalogo-estilos.md`)
- **ritmo:** `1x (pattern interrupt a cada 4-6s; cortes a cada 4 batidas; corte principal: chicote_rapido)`
- **narracao_calibragem:** `109 palavras totais (~145 palavras/min; duração estimada ~43-45s com pausas dramáticas em pt-BR para voz feminina Aoede no Gemini TTS)`
- **estrutura_narrativa:** `Gancho (0-3s) → Problema/Contexto → Desenvolvimento → Clímax → CTA`
- **skills_aplicadas:** `nenhuma — procedimento padrão`

---

## (a) Texto Limpo da Narração

<!-- Pronto para síntese direta no Gemini TTS (voz Aoede, pt-BR): sem rubricas, sem tags [SFX: ...], sem marcas de cena, sem formatação Markdown no corpo falado. -->

E se um único instante de curiosidade libertasse todos os males do mundo?

No alto do Olimpo, Zeus criou Pandora e lhe entregou um presente proibido.

Um vaso sagrado com uma única ordem divina: jamais abra esta caixa.

Mas os deuses acenderam em Pandora uma chama impossível de calar: a curiosidade.

Certa noite, o mistério venceu. Seus dedos tocaram a fechadura dourada.

A tampa cedeu, e a dor, o ódio, a doença e o medo invadiram a Terra.

Pandora fechou o vaso às pressas. No fundo, restou apenas uma luz: a esperança.

Se você abriria ou deixaria a caixa fechada, comenta aqui e segue para o próximo mito grego!

---

## (b) Tabela de Storyboard

| Tempo | Cena / Narração | No quadro (Visual) |
| :--- | :--- | :--- |
| `00:00 - 00:05` | **Cena 01 — Gancho (0–3s):** E se um único instante de curiosidade libertasse todos os males do mundo? | **Plano `CU` / Lente Grande Angular** em fundo `#141418`. Rosácea gótica em estilo `vitral` (`stroke: #141418`, `stroke-width: 6`) acende painel por painel (`brightness(0.4)` → `1.15`) em safira `#1D4ED8`, rubi `#DC2626` e âmbar `#D97706`, revelando a silhueta central da Caixa de Pandora rachada por um feixe de luz `#FEF3C7` (`mix-blend-mode: screen`). Título em `Cinzel` (700, tracking `0.06em`) "A CAIXA DE PANDORA" entra com `spring` dentro da safe zone TikTok (`x: 54–950`, `y: 288–1498`, centro visual em `y ≈ 890px`). Legendas sincronizadas em `Inter` 600 (máx. 4 palavras/bloco, ativa `#FDE68A`, inativa `#F8FAFC`) na faixa inferior segura. **Destaque:** brilho súbito na fenda dourada. `[SFX: impact]` (`impact-80s.wav`, `-16 dB`) no acendimento inicial. **Transição de saída:** `chicote_rapido` (5 frames com blur horizontal) + `[SFX: whoosh]` (`whoosh-80s.wav`). |
| `00:05 - 00:11` | **Cena 02 — Problema / Contexto (O Olimpo e Zeus):** No alto do Olimpo, Zeus criou Pandora e lhe entregou um presente proibido. | **[PATTERN INTERRUPT]** **Plano `Low Angle` monumental** com Parallax 2.5D em 3 camadas (`bg` colunas e nuvens em vitral safira `#1D4ED8` e ametista `#7C3AED`; `mid` trono e relâmpago de Zeus em vitral âmbar `#D97706` entregando o artefato à silhueta de Pandora em esmeralda `#059669`; `fg` moldura de arco gótico em chumbo `#141418` com leve desfoque). Varredura diagonal de raio solar `#FEF3C7` cruza os vidros translúcidos. **Destaque:** medalhão escuro com borda `#D97706` e selo `OLIMPO` em `Cinzel`. `[SFX: clique]` (`clique-neon.wav`) no acendimento do raio e do medalhão. Legenda na safe zone inferior. **Transição de saída:** `chicote_rapido` + `[SFX: whoosh]` (`whoosh-80s.wav`). |
| `00:11 - 00:16` | **Cena 03 — Desenvolvimento (O Vaso Selado):** Um vaso sagrado com uma única ordem divina: jamais abra esta caixa. | **[PATTERN INTERRUPT]** **Plano `MS` centralizado** com `Dolly In` suave em Parallax 2.5D. No centro útil (`y ≈ 890px`), grande ânfora/caixa mítica composta por células Voronoi de vidro âmbar `#D97706`, rubi `#DC2626` e safira `#1D4ED8` com chumbo espesso `#141418`. Correntes de luz dourada `#FEF3C7` se fecham ao redor do vaso com física `spring`, formando um selo circular com o aviso em `Cinzel` "JAMAIS ABRA". **Destaque:** pulso de borda rubi `#DC2626` no selo proibido. `[SFX: clique]` (`clique-neon.wav`) no travamento do selo. Legenda na safe zone inferior. **Transição de saída:** `chicote_rapido` + `[SFX: whoosh]` (`whoosh-80s.wav`). |
| `00:16 - 00:22` | **Cena 04 — Desenvolvimento (A Curiosidade):** Mas os deuses acenderam em Pandora uma chama impossível de calar: a curiosidade. | **[PATTERN INTERRUPT]** **Plano `MCU` / Teleobjetiva** com `Rack Focus` do vaso ao fundo para o perfil de Pandora em vitral (face em tons quentes `#FEF3C7` e `#D97706`, manto em ametista `#7C3AED` e safira `#1D4ED8`). Dentro do peito/olhar em vitral, uma chama estilizada em âmbar `#D97706` e rubi `#DC2626` pulsa ritmicamente com raios de luz `#FEF3C7` irradiando pelas células de vidro. **Destaque:** fragmentos de vidro ao redor dos olhos se iluminam em cascata (`brightness(0.4)` → `1.15`). `[SFX: clique]` (`clique-neon.wav`) no acendimento da chama. Legenda na safe zone inferior. **Transição de saída:** `chicote_rapido` + `[SFX: whoosh]` (`whoosh-80s.wav`). |
| `00:22 - 00:27` | **Cena 05 — Desenvolvimento (A Fechadura Dourada):** Certa noite, o mistério venceu. Seus dedos tocaram a fechadura dourada. | **[PATTERN INTERRUPT]** **Plano `ECU` (Extreme Close-Up) com leve `Dutch Angle` (`4°`, fundo `scale(1.1)`)** para tensão máxima. A paleta esfria para azul-noturno safira `#1D4ED8` e ametista `#7C3AED`, contrastando com a fechadura dourada `#D97706` no ponto de ouro central. Mão estilizada em vitral avança em `Dolly In` até encostar no fecho; micro-raios `#FEF3C7` escapam pelas frestas do chumbo `#141418`. **Destaque:** brilho especular travando no pino da fechadura. `[SFX: clique]` (`clique-neon.wav`) metálico seco no toque dos dedos. Legenda na safe zone inferior. **Transição de saída:** corte seco de impacto (`0 frames` de folga) no estalo da abertura. |
| `00:27 - 00:33` | **Cena 06 — Clímax (A Abertura Explosiva):** A tampa cedeu, e a dor, o ódio, a doença e o medo invadiram a Terra. | **[PATTERN INTERRUPT]** **Plano `Wide Shot` dramático com `Dolly Out` explosivo**. A tampa do vaso em vitral se abre em golpe de `spring`; um flash de luz `#FEF3C7` seguido de explosão de vidros rubi `#DC2626`, ametista `#7C3AED` e volutas de fumaça/sombras estilizadas em contornos de chumbo `#141418` sobem em espiral pela tela (respeitando safe zones laterais). Quatro painéis-relâmpago acendem em cascata no ritmo das palavras: `DOR`, `ÓDIO`, `DOENÇA`, `MEDO` em `Cinzel` dentro de medalhões escuros com borda `#DC2626`. **Destaque:** `shake` determinístico curto na explosão inicial. `[SFX: impact]` (`impact-80s.wav`) na abertura + `[SFX: whoosh]` (`whoosh-80s.wav`) na ascensão das sombras. Legenda na safe zone inferior. **Transição de saída:** `chicote_rapido` vertical para baixo + `[SFX: whoosh]` (`whoosh-80s.wav`). |
| `00:33 - 00:39` | **Cena 07 — Clímax (A Chama de Elpis / Esperança):** Pandora fechou o vaso às pressas. No fundo, restou apenas uma luz: a esperança. | **[PATTERN INTERRUPT]** **Plano `High Angle` → `CU` íntimo**. A tampa bate fechando o escuro (`brightness(0.45)`) sobre as sombras; em seguida, o vitral se abre em corte transversal revelando o interior profundo do vaso em chumbo `#141418` e safira escura `#1D4ED8`. No fundo, uma única chama dourada pulsante — **Elpis (Esperança)** — irradia anéis de vidro âmbar `#D97706`, esmeralda `#059669` e luz pura `#FEF3C7` (`mix-blend-mode: screen`), iluminando gradualmente todo o arco gótico. **Destaque:** palavra `ESPERANÇA` em `Cinzel` banhada em `#FEF3C7` com `rim light` dourado. `[SFX: impact]` (`impact-80s.wav`) suave no fechamento da tampa + `[SFX: clique]` (`clique-neon.wav`) cristalino quando a chama se acende. Legenda na safe zone inferior. **Transição de saída:** `chicote_rapido` + `[SFX: whoosh]` (`whoosh-80s.wav`). |
| `00:39 - 00:45` | **Cena 08 — CTA:** Se você abriria ou deixaria a caixa fechada, comenta aqui e segue para o próximo mito grego! | **[PATTERN INTERRUPT]** **Plano `Eye-Level` simétrico (Painel Duplo em Vitral)**. O quadro divide-se em dois arcos góticos lado a lado dentro da safe zone (`x: 54–950`, `y: 288–1498`): esquerda em rubi/âmbar (`ABRIRIA`) e direita em safira/esmeralda (`DEIXARIA FECHADA`), separados pela chama central de Elpis em `#FEF3C7`. Abaixo do centro, medalhão escuro com borda `#D97706` exibe em `Cinzel`: `COMENTA E SEGUE`. Feixe solar `#FEF3C7` faz varredura contínua sobre os painéis enquanto partículas douradas sobem suavemente. **Destaque:** alternância de brilho (`brightness(1.15)`) entre os dois arcos no tempo das opções. `[SFX: clique]` (`clique-neon.wav`) em cada opção + `[SFX: whoosh]` (`whoosh-80s.wav`) suave no encerramento. Legenda na safe zone inferior. |
