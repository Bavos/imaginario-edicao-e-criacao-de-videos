---
description: Workflow Swarm /video em 6 passos para produção de vídeos programáticos com Remotion ou HyperFrames no workspace meu-estudio, orquestrando @diretor, @roteirista, @audio-sync, @dev-motion e @qa-render com comunicação por artefatos e 2 pontos de aprovação humana.
---

# Workflow `/video` — Produção de Vídeo Programático em Modo Swarm (6 Passos)

Este workflow executa o pipeline multi-agente (Swarm) de produção de vídeo programático no workspace `meu-estudio` (**Imaginário Edição e Criação de Vídeos**), coordenando 5 agentes especializados por meio de artefatos gravados em disco e pontos explícitos de aprovação humana (HITL).

## Documentos de Referência da Arquitetura Swarm

Antes de iniciar a execução, carregue o protocolo global e respeite a definição individual de cada agente:

- **Protocolo global:** `.agent/rules/swarm-protocolo.md`
- **Agentes especializados:**
  - `.agent/agents/diretor.md` — `@diretor` (Orquestrador e única interface com o usuário)
  - `.agent/agents/roteirista.md` — `@roteirista` (Roteiro limpo e Storyboard)
  - `.agent/agents/audio-sync.md` — `@audio-sync` (Locução Edge TTS / validação de áudio, timestamps Whisper e mapa de SFX)
  - `.agent/agents/dev-motion.md` — `@dev-motion` (Implementação de cenas, animações, tipografia e legendas no motor)
  - `.agent/agents/qa-render.md` — `@qa-render` (Auditoria de QA, preview local e renderização final com FFmpeg)
- **Direção de arte (somente leitura):** `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md`

---

## Regras Invioláveis

As 6 regras abaixo valem em **todos os passos** deste workflow e têm precedência sobre qualquer atalho:

1. **Comunicação por Artefatos (Artifact-Driven Handoff):**
   Os agentes **NÃO** passam instruções soltas, roteiros ou timings apenas em texto no chat. Cada agente lê exclusivamente os arquivos padronizados gravados em disco pela fase anterior (`briefing.json`, `roteiro.md`, `assets/audio/<projeto>.mp3`, `assets/legendas/<projeto>.json`, `assets/sfx/<projeto>-sfx.json`, composição em `engines/` e `exportacao/<projeto>.mp4`) e grava sua saída contratual em disco antes de passar o bastão.
2. **Exclusividade de Escrita (Write Ownership):**
   Cada diretório/arquivo tem exatamente **um** agente dono de escrita:
   - `@diretor`: `briefing.json` (e única interface de conversa com o usuário);
   - `@roteirista`: `roteiro.md`;
   - `@audio-sync`: `assets/audio/`, `assets/legendas/` e mapeamento em `assets/sfx/`;
   - `@dev-motion`: apenas arquivos dedicados ao `<projeto>` dentro do motor selecionado (`engines/remotion-studio/` ou `engines/hyperframes-studio/`);
   - `@qa-render`: preview local e `exportacao/<projeto>.mp4` (somente leitura em `engines/` — qualquer defeito volta ao `@dev-motion` via `@diretor`).
3. **Prioridade de Skills Instaladas (Globais + `.agent/skills/`):**
   Antes de executar qualquer passo, o agente responsável **DEVE** verificar as skills já instaladas no Google Antigravity — tanto **globais** (`~/.gemini/skills/`, `~/.gemini/config/skills/` e plugins ativos) quanto **locais do workspace** (`.agent/skills/` e `.agents/skills/`). Havendo skill compatível com a tarefa da fase (ex.: Remotion, HyperFrames, Edge TTS, Whisper, FFmpeg, YouTube/Explainer, Web/Motion), o agente **DEVE** acioná-la e seguir suas instruções nativas em vez de criar scripts ou soluções do zero.
4. **Trava de Segurança (`## PRECISO DE VOCÊ`):**
   Qualquer agente que encontrar risco de sobrescrita, ausência de dependência ou chegada ao render final **DEVE parar imediatamente**, acionar o `@diretor` e apresentar ao usuário um bloco iniciado exatamente por `## PRECISO DE VOCÊ`, declarando explicitamente que **nada foi alterado ainda** (*"Nada foi alterado em disco até sua confirmação."*), detalhando a ação pretendida, os arquivos/pacotes envolvidos e a confirmação exata necessária para prosseguir.
5. **Proteção de `referencia-de-estilo/` e `engines/`:**
   É estritamente proibido sobrescrever `referencia-de-estilo/estilo.md`, `referencia-de-estilo/catalogo-estilos.md` ou personalizações, composições e configurações existentes em `engines/` sem disparar antes a trava `## PRECISO DE VOCÊ` e obter confirmação explícita do usuário.
6. **Proibição de Instalação Silenciosa de Dependências:**
   É estritamente proibido executar `npm install` ou instalar dependências globais (`ffmpeg`, `edge-tts`, `whisper`, etc.) por conta própria. Caso alguma ferramenta ou pacote esteja faltando, o agente deve acionar `## PRECISO DE VOCÊ`, informar que **nada foi alterado ainda**, listar exatamente o que falta e os comandos sugeridos, e aguardar autorização explícita do usuário.

---

## Fluxo de Passagem de Bastão — 6 Passos

### Passo 1 — Entrevista, Levantamento de Skills e Briefing (`@diretor`)

**Agente responsável:** `@diretor` (`.agent/agents/diretor.md`)

1. **Verificação de skills instaladas:** Inspecione as skills disponíveis no Google Antigravity (globais em `~/.gemini/skills/`, `~/.gemini/config/skills/`, plugins ativos e locais em `.agent/skills/` / `.agents/skills/`) compatíveis com todas as fases do pipeline (roteiro, Edge TTS, Whisper, FFmpeg, Remotion, HyperFrames, QA).
2. **Leitura da direção de arte:** Leia obrigatoriamente `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md`.
3. **Entrevista obrigatória com o usuário:** Conduza de forma direta e numerada as perguntas essenciais (omitindo apenas o que o usuário já informou na mensagem inicial):
   - **Tema, objetivo e público-alvo** do vídeo;
   - **Duração aproximada** desejada (em segundos/minutos);
   - **Formato:** `16:9` (horizontal) ou `9:16` (vertical);
   - **Estilo visual:** manter o padrão ativo em `referencia-de-estilo/estilo.md` (`quadro_branco`) ou escolher outro preset de `referencia-de-estilo/catalogo-estilos.md`;
   - **Narração:** gerar via **Edge TTS** (ex.: `pt-BR-AntonioNeural` ou `pt-BR-FranciscaNeural`, com tom/velocidade) ou usar **áudio próprio** fornecido pelo usuário;
   - **Personalização:** manter os tokens atuais ou ajustar **cores**, **letras (fontes)** e **ritmo**.
4. **Recomendação e confirmação do motor:** Recomende explicitamente o motor ideal, justificando a escolha e pedindo confirmação do motor e do slug `<projeto>` (sem espaços):
   - **Remotion** (`engines/remotion-studio/`): recomendado para `16:9`, vídeos explicativos complexos, gráficos/visualização de dados e cenas longas;
   - **HyperFrames** (`engines/hyperframes-studio/`): recomendado para `9:16`, Reels, Shorts e vídeos dinâmicos de alto ritmo e tipografia cinética.
5. **Declaração prévia das skills selecionadas:** Antes de gravar o briefing, **liste brevemente ao usuário quais skills instaladas serão usadas naquele vídeo** (por fase) e informe se alguma fase operará sem skill dedicada.
6. **Gravação do artefato:** Grave `briefing.json` na raiz do projeto atual contendo todas as decisões confirmadas (incluindo `projeto`, `tema`, `duracao_segundos`, `formato`, `motor`, `estilo_visual`, `narracao`, `personalizacao`, `skills_selecionadas` e `caminhos`). Se `briefing.json` já existir, acione `## PRECISO DE VOCÊ` antes de sobrescrever.
7. **Passagem de bastão:** Libere o Passo 2 para `@roteirista`.

---

### Passo 2 — Roteiro e Storyboard (`@roteirista`)

**Agente responsável:** `@roteirista` (`.agent/agents/roteirista.md`)

1. **Verificação de skills instaladas:** Verifique skills compatíveis instaladas (globais e `.agent/skills/`, ex.: copywriting, roteiro, YouTube/Explainer) e siga suas instruções nativas antes de redigir do zero.
2. **Leitura de entradas:** Leia `briefing.json`, `referencia-de-estilo/estilo.md` e (quando relevante para referências visuais) `referencia-de-estilo/catalogo-estilos.md`. Se `briefing.json` estiver ausente ou incompleto, pare e acione `## PRECISO DE VOCÊ` via `@diretor`.
3. **Geração do artefato (`roteiro.md`):** Se `roteiro.md` já existir com edições manuais, acione `## PRECISO DE VOCÊ` antes de sobrescrever. Caso contrário, grave `roteiro.md` na raiz do projeto atual contendo:
   - **Metadados do projeto** (`projeto`, `formato`, `motor`, `duracao_alvo`, `estilo_base`, `ritmo`);
   - **(a) Texto limpo da narração:** texto contínuo e natural, sem rubricas técnicas ou marcações visuais, calibrado para a duração alvo (~130–160 palavras/min ajustadas ao `ritmo`), pronto para síntese direta no Edge TTS;
   - **(b) Tabela de Storyboard:** exatamente no formato abaixo, detalhando entrada de elementos, animações, cores de destaque, legendas e sugestões de SFX na coluna visual:

```markdown
| Tempo | Cena / Narração | No quadro (Visual) |
| :--- | :--- | :--- |
| `00:00 - 00:05` | Cena 1 — Trecho exato da fala... | Descrição clara de elementos visuais, transição, cor de destaque, SFX e legenda |
```

4. **Devolução ao Orquestrador:** Entregue `roteiro.md` ao `@diretor`. `@roteirista` **nunca** aciona `@audio-sync` diretamente.

> ### PONTO DE PARADA — Aprovação Humana 1 (Roteiro & Storyboard)
> - `@diretor` exibe ao usuário o texto limpo da narração e a **tabela de cenas** (`| Tempo | Cena / Narração | No quadro (Visual) |`) de `roteiro.md`.
> - A execução **interrompe obrigatoriamente aqui** até o usuário aprovar explicitamente o roteiro e o storyboard.
> - Se o usuário solicitar alterações, `@diretor` devolve o feedback ao `@roteirista` para atualizar `roteiro.md` e reapresenta a tabela.
> - Somente após a aprovação explícita do usuário o `@diretor` libera o Passo 3 para `@audio-sync`.

---

### Passo 3 — Áudio, Timestamps por Palavra e Mapa de SFX (`@audio-sync`)

**Agente responsável:** `@audio-sync` (`.agent/agents/audio-sync.md`)

1. **Verificação de skills instaladas:** Verifique skills compatíveis instaladas (globais e `.agent/skills/`) para **Edge TTS**, **Whisper** e **FFmpeg**, utilizando suas instruções nativas em vez de criar scripts do zero.
2. **Checagem silenciosa de dependências:** Verifique se `edge-tts`, `whisper` e `ffmpeg`/`ffprobe` estão disponíveis no ambiente **sem instalar nada**. Se alguma ferramenta faltar, dispare imediatamente `## PRECISO DE VOCÊ` via `@diretor`, informando que **nada foi alterado ainda** e listando exatamente o que falta.
3. **Leitura de entradas:** Leia `briefing.json` e `roteiro.md` (somente após confirmação da Aprovação Humana 1 pelo `@diretor`).
4. **Geração ou validação da narração:**
   - **Modo Edge TTS:** sintetize o texto limpo de `roteiro.md` via `edge-tts` (usando voz, taxa e tom definidos em `briefing.json` / `estilo.md`) e salve em `assets/audio/<projeto>.mp3`;
   - **Modo áudio próprio:** valide integridade, formato, sample rate e duração via `ffprobe`, preservando o arquivo original sem sobrescrevê-lo.
   - Se o arquivo de destino em `assets/audio/` já existir, acione `## PRECISO DE VOCÊ` antes de sobrescrever.
5. **Transcrição palavra por palavra (`whisper`):** Execute `whisper` com `word_timestamps` em português sobre o áudio validado e grave `assets/legendas/<projeto>.json` no schema do estúdio (`project`, `audio`, `language`, `duration`, `text`, `segments: [{ id, start, end, text, words: [{ word, start, end }] }]`), validando a cobertura integral do roteiro.
6. **Mapeamento de SFX (`assets/sfx/`):** Mapeie os timestamps exatos de entrada dos efeitos sonoros disponíveis em `assets/sfx/` (ex.: `whoosh-80s.wav`, `clique-neon.wav`, `impact-80s.wav`), alinhando-os às transições e destaques de `roteiro.md` e respeitando `volume_sfx_db` de `estilo.md`, salvando o mapa em `assets/sfx/<projeto>-sfx.json`.
7. **Passagem de bastão:** Reporte a conclusão dos artefatos ao `@diretor`, que libera o Passo 4 para `@dev-motion`.

---

### Passo 4 — Implementação de Cenas, Motion e Legendas (`@dev-motion`)

**Agente responsável:** `@dev-motion` (`.agent/agents/dev-motion.md`)

1. **Verificação de skills instaladas:** Verifique skills compatíveis instaladas (globais e `.agent/skills/`) para **Remotion**, **HyperFrames** e boas práticas de web/motion/CSS, seguindo suas instruções nativas antes de escrever código do zero.
2. **Leitura de entradas:** Leia obrigatoriamente:
   - `briefing.json` e `roteiro.md`;
   - `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md`;
   - `assets/audio/<projeto>.mp3` (ou áudio próprio validado), `assets/legendas/<projeto>.json` e `assets/sfx/<projeto>-sfx.json`.
3. **Verificação de proteção antes de editar:**
   - Escreva **exclusivamente** no motor definido em `briefing.json` (`engines/remotion-studio/` ou `engines/hyperframes-studio/`), isolando os arquivos/composições do `<projeto>` sem alterar composições anteriores nem configurações base do motor;
   - Se houver necessidade de sobrescrever arquivos existentes, alterar `referencia-de-estilo/` ou rodar `npm install` / instalar pacotes, **pare imediatamente** e acione `## PRECISO DE VOCÊ` via `@diretor` (declarando que nada foi alterado ainda).
4. **Implementação técnica:**
   - Construa as cenas, tipografia, paleta de cores, física de animação (`spring` / curvas elásticas) e transições (`chicote_rapido` / `camera_continua`) fiéis a `estilo.md`, `catalogo-estilos.md` e personalizações do `briefing.json`;
   - Consuma diretamente `assets/legendas/<projeto>.json` para renderizar legendas sincronizadas palavra por palavra com destaque da palavra ativa e respeito às safe areas (`1920x1080` para `16:9` e `1080x1920` para `9:16`);
   - Integre a trilha de narração e os pontos de SFX conforme `assets/sfx/<projeto>-sfx.json`.
5. **Checagem estática leve (sem instalar pacotes):** Quando as dependências do motor já estiverem instaladas, valide o código com os scripts existentes (`npm run typecheck` no Remotion ou `npm run lint` / `npm run check` no HyperFrames).
6. **Amostra curta (vídeos > 45s):** Quando `duracao_segundos > 45`, ofereça ao usuário (via `@diretor`) a opção de implementar e validar primeiro uma **amostra curta de 15 a 20 segundos** (trecho inicial com gancho + primeira transição + legenda sincronizada) antes de codificar o vídeo completo.
7. **Passagem de bastão:** Entregue o código implementado ao `@diretor`, que libera o Passo 5 para `@qa-render`.

---

### Passo 5 — Auditoria de QA e Preview Local (`@qa-render`)

**Agente responsável:** `@qa-render` (`.agent/agents/qa-render.md`)

1. **Verificação de skills instaladas:** Verifique skills compatíveis instaladas (globais e `.agent/skills/`) para **FFmpeg**, **Remotion**, **HyperFrames** e inspeção/QA de preview, aplicando suas instruções nativas.
2. **Auditoria somente leitura do código gerado:** Inspecione `briefing.json`, `roteiro.md`, `referencia-de-estilo/estilo.md`, `assets/legendas/<projeto>.json`, `assets/sfx/<projeto>-sfx.json` e o código no motor escolhido em 4 eixos obrigatórios:
   - **Sincronia legenda/áudio:** aderência aos timestamps palavra por palavra de `assets/legendas/<projeto>.json` e duração total do áudio;
   - **Contraste e legibilidade:** legibilidade de títulos, corpo e destaque da palavra ativa sobre o fundo configurado;
   - **Vazamento de texto e safe areas:** ausência de cortes, sobreposições ou overflow em `16:9` (`1920x1080`) ou `9:16` (`1080x1920`);
   - **Conformidade com `estilo.md` e `briefing.json`:** respeito fiel a paleta, fontes, ritmo, transições e SFX.
3. **Tratamento de defeitos:** `@qa-render` **NUNCA** edita código dentro de `engines/` ou `referencia-de-estilo/`. Caso encontre defeitos, devolve uma lista objetiva de correções ao `@dev-motion` via `@diretor` e reaudita após a correção.
4. **Inicialização do preview local:** Aprovado na auditoria, suba o servidor de preview local do motor (`remotion studio` em `engines/remotion-studio/` ou `hyperframes preview` em `engines/hyperframes-studio/`), sem instalar dependências silenciosamente.
   - **Trava opcional de amostra curta (15–20s para vídeos > 45s):** se o vídeo tiver duração **acima de 45 segundos**, apresente a opção explícita de validar primeiro uma **amostra curta de 15 a 20 segundos** (gancho inicial + primeira transição + legenda) para aprovação de estilo e ritmo antes de concluir/renderizar o vídeo completo.
5. **Entrega ao Orquestrador:** Informe a URL/instruções do preview e o resumo da auditoria ao `@diretor`.

> ### PONTO DE PARADA — Aprovação Humana 2 (Preview Local & Autorização de Render)
> - `@diretor` apresenta ao usuário o preview local e o resultado da auditoria de QA, solicitando confirmação final ou pedidos de ajustes finos.
> - Para vídeos **acima de 45 segundos**, destaque claramente a opção de aprovar primeiro a **amostra curta (15–20s)** antes de avançar para o vídeo completo.
> - Caso o usuário peça ajustes, `@diretor` roteia exclusivamente ao agente dono da fase impactada:
>   - Mudança de texto/estrutura de cenas -> `@roteirista` (Passo 2, reexecutando passos subsequentes necessários);
>   - Mudança de voz, ritmo de fala, timestamps ou SFX -> `@audio-sync` (Passo 3);
>   - Mudança de animação, cores, layout, tipografia ou legendas -> `@dev-motion` (Passo 4), seguido de nova auditoria pelo `@qa-render` (Passo 5).
> - Nenhum render em disco pode começar sem o **"ok" explícito** do usuário neste ponto.

---

### Passo 6 — Renderização Final e Pós-Produção (`@qa-render`)

**Agente responsável:** `@qa-render` (`.agent/agents/qa-render.md`)

1. **Trava obrigatória `## PRECISO DE VOCÊ` antes de gravar em disco:**
   Antes de iniciar qualquer renderização final em `exportacao/<projeto>.mp4` (e obrigatoriamente também se o arquivo de saída já existir ou se faltar alguma ferramenta como `ffmpeg`), `@qa-render` dispara `## PRECISO DE VOCÊ` via `@diretor`, declarando explicitamente que **nada foi alterado ainda** e informando:
   - Motor utilizado, resolução, FPS e duração final;
   - Etapa de pós-produção via `ffmpeg` (ex.: normalização de loudness, muxing de SFX quando aplicável, H.264 / `yuv420p` / AAC / `+faststart`);
   - Caminho exato de saída: `exportacao/<projeto>.mp4`.
2. **Execução somente após "ok" explícito:** Confirmada a autorização pelo usuário, execute o render final no motor escolhido e aplique a pós-produção via `ffmpeg`, gravando o vídeo final em `exportacao/<projeto>.mp4`.
3. **Validação pós-render e encerramento:** Valide o arquivo gerado com `ffprobe` (duração, resolução, FPS, codecs de vídeo/áudio e tamanho em disco) e reporte a conclusão ao `@diretor`, que entrega o resumo final ao usuário.

---

## Tabela Resumida de Passagem de Bastão

| Passo | Agente | Entrada | Saída | Trava/Aprovação |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `@diretor` | Pedido do usuário, skills instaladas (globais + `.agent/skills/`), `referencia-de-estilo/estilo.md`, `referencia-de-estilo/catalogo-estilos.md` | Lista breve de skills selecionadas no chat + `briefing.json` | Entrevista obrigatória + confirmação do motor e `<projeto>` (`## PRECISO DE VOCÊ` se sobrescrever arquivos) |
| **2** | `@roteirista` | `briefing.json`, `referencia-de-estilo/estilo.md`, `referencia-de-estilo/catalogo-estilos.md`, skills instaladas | `roteiro.md` (texto limpo da narração + tabela `\| Tempo \| Cena / Narração \| No quadro (Visual) \|`) | **PONTO DE PARADA 1:** `@diretor` exibe a tabela de cenas e aguarda aprovação explícita do usuário |
| **3** | `@audio-sync` | `briefing.json`, `roteiro.md` (aprovado), skills instaladas (Edge TTS, Whisper, FFmpeg) | `assets/audio/<projeto>.mp3` (ou áudio validado), `assets/legendas/<projeto>.json`, `assets/sfx/<projeto>-sfx.json` | `## PRECISO DE VOCÊ` se faltarem dependências ou antes de sobrescrever assets existentes |
| **4** | `@dev-motion` | `briefing.json`, `roteiro.md`, `referencia-de-estilo/estilo.md`, `referencia-de-estilo/catalogo-estilos.md`, `assets/audio/<projeto>.mp3`, `assets/legendas/<projeto>.json`, `assets/sfx/<projeto>-sfx.json`, skills instaladas (Remotion/HyperFrames) | Composição/cenas sincronizadas no motor escolhido (`engines/remotion-studio/` ou `engines/hyperframes-studio/`) | `## PRECISO DE VOCÊ` antes de sobrescrever personalizações em `engines/`, editar `referencia-de-estilo/` ou rodar `npm install` |
| **5** | `@qa-render` | `briefing.json`, `roteiro.md`, `referencia-de-estilo/estilo.md`, `assets/legendas/<projeto>.json`, `assets/sfx/<projeto>-sfx.json`, código em `engines/<motor>/`, skills instaladas | Auditoria de QA (4 eixos) + preview local ativo (`remotion studio` ou `hyperframes preview`) | **PONTO DE PARADA 2:** `@diretor` apresenta o preview local e aguarda confirmação final ou pedidos de ajustes |
| **6** | `@qa-render` | Aprovação explícita do Passo 5, composição auditada em `engines/<motor>/`, `assets/audio/`, `assets/sfx/`, skills instaladas (FFmpeg/motor) | `exportacao/<projeto>.mp4` validado via `ffprobe` + relatório de conclusão ao `@diretor` | **Trava `## PRECISO DE VOCÊ`:** obrigatório "ok" explícito declarando que nada foi alterado ainda antes de renderizar em disco |
