---
name: video
description: >-
  Executa o fluxo multi-agente (Swarm) /video de produção de vídeos programáticos com Remotion ou HyperFrames no workspace meu-estudio, orquestrando @diretor, @roteirista, @audio-sync, @dev-motion e @qa-render em 6 passos com comunicação por artefatos, prioridade de skills instaladas e 2 pontos de aprovação humana. Use esta skill sempre que o usuário acionar /video ou pedir a criação guiada de um vídeo completo no workspace meu-estudio.
---

# Skill `video` — Fluxo Swarm `/video` no Workspace `meu-estudio`

Esta skill é o espelho nativo moderno do comando `/video` no **Google Antigravity**. Ela orquestra os 5 agentes especializados do estúdio **Imaginário Edição e Criação de Vídeos (`meu-estudio`)** em 6 passos encadeados por artefatos em disco, com prioridade absoluta para skills instaladas e controle humano nos marcos críticos.

## Documentos Normativos e Agentes do Swarm

Consulte e obedeça integralmente:

- **Protocolo global do Swarm:** `.agent/rules/swarm-protocolo.md`
- **Workflow `/video`:** `.agent/workflows/video.md`
- **Definição dos 5 agentes:**
  - `.agent/agents/diretor.md` — `@diretor` (Orquestrador e única interface com o usuário)
  - `.agent/agents/roteirista.md` — `@roteirista` (Roteiro limpo e Storyboard)
  - `.agent/agents/audio-sync.md` — `@audio-sync` (Edge TTS / áudio próprio, timestamps Whisper e mapa de SFX)
  - `.agent/agents/dev-motion.md` — `@dev-motion` (Engenharia de cenas, animações, tipografia e legendas no motor)
  - `.agent/agents/qa-render.md` — `@qa-render` (Auditoria de QA, preview local e render final via FFmpeg)
- **Direção de arte (somente leitura):** `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md`

---

## Regras Invioláveis de Operação

### 1. Prioridade de Skills Instaladas (Regra Obrigatória)
- **Antes de executar qualquer passo**, o agente responsável **DEVE** verificar todas as skills já instaladas no Google Antigravity:
  - **Globais:** `~/.gemini/skills/`, `~/.gemini/config/skills/` e skills de plugins ativos;
  - **Locais do workspace:** `.agent/skills/` e `.agents/skills/`.
- Sempre que existir uma skill compatível com a fase atual (por exemplo: **Remotion**, **HyperFrames**, **Nano Banana 3 / `generate_image`** para ícones, ilustrações, sprites transparentes, capas e UI visuals com hex exatos e fontes nomeadas, **Edge TTS**, **Whisper**, **FFmpeg**, **YouTube/Explainer**, **Web/Motion**), o agente **DEVE** acioná-la e seguir suas instruções nativas em vez de criar scripts ou implementações do zero.
- **Obrigatoriedade no Passo 1:** antes de gerar `briefing.json`, o `@diretor` **DEVE listar brevemente ao usuário quais skills instaladas serão usadas naquele vídeo** e registrar a lista no campo `skills_selecionadas` do `briefing.json`.

### 2. Comunicação por Artefatos & Exclusividade de Escrita
- Os agentes **nunca** trocam especificações soltas apenas pelo chat; toda passagem de bastão acontece por arquivos gravados em disco.
- Cada caminho possui exatamente **um** agente dono de escrita:
  - `@diretor`: `briefing.json` (única interface com o usuário);
  - `@roteirista`: `roteiro.md`;
  - `@audio-sync`: `assets/audio/<projeto>.mp3`, `assets/legendas/<projeto>.json`, `assets/sfx/<projeto>-sfx.json`;
  - `@dev-motion`: apenas arquivos dedicados ao `<projeto>` no motor selecionado (`engines/remotion-studio/` ou `engines/hyperframes-studio/`);
  - `@qa-render`: preview local e `exportacao/<projeto>.mp4` (proibido editar código em `engines/` — defeitos retornam ao `@dev-motion` via `@diretor`).
- **Áreas protegidas:** é proibido sobrescrever `referencia-de-estilo/` ou personalizações/configurações existentes em `engines/` sem aprovação explícita.
- **Dependências:** é proibido rodar `npm install` ou instalar pacotes globais sem listar o que falta e obter autorização explícita.

### 3. Trava de Segurança (`## PRECISO DE VOCÊ`)
Qualquer agente **DEVE parar imediatamente** e acionar o `@diretor` usando exatamente o cabeçalho:

```markdown
## PRECISO DE VOCÊ
```

A trava é obrigatória antes de:
1. Sobrescrever arquivos existentes ou personalizações (especialmente em `referencia-de-estilo/`, `engines/`, `briefing.json`, `roteiro.md`, `assets/` ou `exportacao/`);
2. Rodar `npm install`, instalar dependências globais (`ffmpeg`, `edge-tts`, `whisper`) ou pacotes conflitantes (listando exatamente o que falta e os comandos propostos);
3. Iniciar qualquer renderização final em disco (`exportacao/<projeto>.mp4`).

Em toda trava, o aviso **DEVE declarar explicitamente que nada foi alterado ainda** (*"Nada foi alterado em disco até sua confirmação."*), explicar o impacto exato da ação e pedir a confirmação necessária.

---

## Padrões Técnicos Obrigatórios (Melhores Práticas)

Todos os agentes do Swarm (`/video`) devem aplicar rigorosamente os 4 padrões abaixo na concepção, engenharia, auditoria e entrega de qualquer vídeo:

### 1. Determinismo Obrigatório
- **Proibido nas cenas:** `Math.random()`, `Date.now()`, `performance.now()`, `setTimeout`, `setInterval` e `requestAnimationFrame` para conduzir estado visual.
- **Exigido no Remotion:** usar `random(seed)` (nativo do Remotion) para qualquer variação pseudoaleatória e animações puramente guiadas por `frame` via `interpolate(frame, inputRange, outputRange, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })` e `spring({ frame, fps, config })`.
- **Exigido no HyperFrames:** toda propriedade animada (transform, opacidade, `stroke-dashoffset`, legenda ativa) deve ser função pura de `timeSec` via `window.__timelines["main"].seek(timeSec)`.

### 2. Safe Zones (Zonas Seguras por Plataforma)
- **Formato `9:16` (`1080x1920` — Reels / TikTok / YouTube Shorts):**
  - **Topo livre:** mínimo **`15%`** (`>= 288px`) reservado para cabeçalho/status/câmera;
  - **Base livre:** mínimo **`22%`** (`>= 422px`) reservado para descrição, áudio e barra de navegação (legendas devem ficar acima dessa faixa ou na transição segura sem colidir com a UI);
  - **Lateral direita livre:** mínimo **`12%`** (`>= 130px`) na metade inferior/média para ícones de curtida, comentário, compartilhamento e perfil.
- **Formato `16:9` (`1920x1080` — YouTube / LinkedIn / Apresentações):**
  - **Title-safe:** margem mínima de **`5%`** em todos os lados (`>= 96px` horizontais e `>= 54px` verticais) para títulos, gráficos e legendas.

### 3. Padrão de Entrega FFmpeg
- **Vídeo:** codec `libx264`, pixel format `yuv420p`, qualidade `crf 18`, container MP4 com `-movflags +faststart`.
- **Áudio:** codec `aac`, bitrate `192k`, sample rate `48000` Hz (`48kHz`), estéreo.
- **Loudness:** normalização obrigatória via filtro `loudnorm=I=-14:TP=-1.5:LRA=11` (**`-14 LUFS`** integrados, True Peak **`-1.5 dB`**).

### 4. Legendas Dinâmicas
- **Agrupamento:** exibir **2 a 4 palavras por bloco** (sobrescrevendo com segurança o limite máximo quando necessário para leitura instantânea em mobile).
- **Sincronia por palavra:** destaque na palavra ativa sincronizado ao JSON do Whisper (`assets/legendas/<projeto>.json`) no intervalo exato `[word.start, word.end]`.
- **Legibilidade mobile:** alto contraste (pill escuro/claro ou contorno/sombra sólida), fonte sem serifa pesada (`700`–`800`), tamanho legível em telas de celular (`>= 48px` em `1080x1920`) e posicionamento estrito dentro das Safe Zones.

---

## Execução dos 6 Passos do `/video`

### Passo 1 — Entrevista, Levantamento de Skills e `briefing.json` (`@diretor`)
1. Verifique skills instaladas (globais + `.agent/skills/` / `.agents/skills/`) compatíveis com todas as fases do vídeo.
2. Leia `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md`.
3. Conduza a **entrevista obrigatória** cobrindo:
   - Tema, objetivo e público-alvo;
   - Duração aproximada;
   - Formato (`16:9` horizontal ou `9:16` vertical);
   - Estilo visual (manter `estilo.md` ou escolher do `catalogo-estilos.md`);
   - Narração (`edge-tts` — padrão `pt-BR-AntonioNeural` / `pt-BR-FranciscaNeural` — ou áudio próprio do usuário);
   - Personalização de **cores**, **letras (fontes)** e **ritmo**.
4. Recomende o motor e peça confirmação explícita do motor e do slug `<projeto>`:
   - **Remotion** (`engines/remotion-studio/`): `16:9`, explicativos complexos, gráficos/dados e cenas longas;
   - **HyperFrames** (`engines/hyperframes-studio/`): `9:16`, Reels, Shorts e vídeos dinâmicos de alto ritmo.
5. **Liste brevemente ao usuário quais skills instaladas serão usadas naquele vídeo** antes de gravar `briefing.json`.
6. Grave `briefing.json` na raiz do projeto atual (incluindo `projeto`, `tema`, `duracao_segundos`, `formato`, `motor`, `estilo_visual`, `narracao`, `personalizacao`, `skills_selecionadas` e `caminhos`).

### Passo 2 — Roteiro e Storyboard (`@roteirista`)
1. Verifique skills instaladas compatíveis (globais + `.agent/skills/`) e siga suas instruções nativas.
2. Leia `briefing.json`, `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md`.
3. Grave `roteiro.md` na raiz do projeto atual contendo:
   - Metadados do projeto;
   - **(a) Texto limpo da narração:** sem rubricas técnicas, calibrado ao ritmo (~130–160 palavras/min) para síntese direta no Edge TTS;
   - **(b) Tabela de Storyboard** exatamente no formato `| Tempo | Cena / Narração | No quadro (Visual) |`.
4. Devolva ao `@diretor` (nunca acione `@audio-sync` diretamente).

**PONTO DE PARADA — Aprovação Humana 1:**
`@diretor` exibe o texto limpo e a tabela de cenas (`| Tempo | Cena / Narração | No quadro (Visual) |`) ao usuário e **aguarda aprovação explícita** antes de liberar o Passo 3. Pedidos de revisão voltam ao `@roteirista`.

### Passo 3 — Áudio, Timestamps Whisper e Mapa de SFX (`@audio-sync`)
1. Verifique skills instaladas compatíveis (Edge TTS, Whisper, FFmpeg) em globais + `.agent/skills/`.
2. Verifique silenciosamente a presença de `edge-tts`, `whisper` e `ffmpeg`/`ffprobe` sem instalar nada; se algo faltar, dispare `## PRECISO DE VOCÊ` declarando que nada foi alterado ainda e listando exatamente o que falta.
3. Leia `roteiro.md` e `briefing.json` (após confirmação da Aprovação Humana 1).
4. Gere o áudio via `edge-tts` em `assets/audio/<projeto>.mp3` — ou valide o áudio próprio do usuário via `ffprobe` sem sobrescrever o original.
5. Rode `whisper` com `word_timestamps` em português gerando `assets/legendas/<projeto>.json` no schema do estúdio (`project`, `audio`, `language`, `duration`, `text`, `segments: [{ id, start, end, text, words: [{ word, start, end }] }]`).
6. Mapeie os pontos exatos de entrada de SFX em `assets/sfx/` (ex.: `whoosh-80s.wav`, `clique-neon.wav`, `impact-80s.wav`, respeitando `volume_sfx_db` de `estilo.md`) e grave `assets/sfx/<projeto>-sfx.json`.

### Passo 4 — Implementação de Cenas, Motion e Legendas (`@dev-motion`)
1. Verifique skills instaladas compatíveis (Remotion, HyperFrames, web/motion/CSS) em globais + `.agent/skills/`.
2. Leia `briefing.json`, `roteiro.md`, `referencia-de-estilo/estilo.md`, `referencia-de-estilo/catalogo-estilos.md`, `assets/audio/<projeto>.mp3`, `assets/legendas/<projeto>.json` e `assets/sfx/<projeto>-sfx.json`.
3. Implemente cenas, animações (`spring` / curvas elásticas), transições, tipografia, paleta, SFX e legendas sincronizadas palavra por palavra exclusivamente no motor definido (`engines/remotion-studio/` ou `engines/hyperframes-studio/`), isolando a composição de `<projeto>` sem sobrescrever personalizações nem rodar `npm install` sem `## PRECISO DE VOCÊ`.
4. Rode verificações estáticas já instaladas no motor (`npm run typecheck` no Remotion ou `npm run lint` / `npm run check` no HyperFrames).

### Passo 5 — Auditoria de QA e Preview Local (`@qa-render`)
1. Verifique skills instaladas compatíveis (FFmpeg, Remotion, HyperFrames, QA/inspeção de preview) em globais + `.agent/skills/`.
2. Audite (somente leitura em `engines/`) o código gerado nos 4 eixos obrigatórios:
   - Sincronia entre legendas (`assets/legendas/<projeto>.json`) e áudio;
   - Contraste e legibilidade (títulos, corpo e palavra ativa);
   - Vazamento/overflow de texto e respeito às safe areas (`16:9` / `9:16`);
   - Conformidade rigorosa com `referencia-de-estilo/estilo.md` e `briefing.json`.
3. Caso encontre defeitos, devolva lista objetiva ao `@dev-motion` via `@diretor` (sem editar `engines/` diretamente).
4. Com a auditoria aprovada, suba o preview local (`remotion studio` ou `hyperframes preview`) e entregue o acesso ao `@diretor`.

**PONTO DE PARADA — Aprovação Humana 2:**
`@diretor` apresenta o preview local ao usuário e solicita confirmação final ou ajustes finos. Caso haja ajustes, roteia ao agente dono da fase (`@roteirista`, `@audio-sync` ou `@dev-motion`) e reexecuta a auditoria no Passo 5 antes de liberar o Passo 6.

### Passo 6 — Render Final e Pós-Produção (`@qa-render`)
1. **Trava `## PRECISO DE VOCÊ` obrigatória:** antes de iniciar o render em disco (e sempre que `exportacao/<projeto>.mp4` já existir ou faltar dependência), acione `## PRECISO DE VOCÊ` via `@diretor`, declarando explicitamente que **nada foi alterado ainda** e informando motor, resolução, FPS, duração, pós-produção `ffmpeg` e caminho de saída.
2. Somente após o **"ok" explícito** do usuário, execute o render final no motor e a pós-produção via `ffmpeg`, salvando o arquivo em `exportacao/<projeto>.mp4`.
3. Valide o vídeo exportado via `ffprobe` (duração, resolução, FPS, codecs e áudio) e reporte a conclusão ao `@diretor`.

---

## Resumo de Passagem de Bastão

| Passo | Agente | Entrada | Saída | Trava/Aprovação |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `@diretor` | Briefing do usuário, skills instaladas, `estilo.md`, `catalogo-estilos.md` | Lista de skills selecionadas + `briefing.json` | Entrevista + confirmação de motor e `<projeto>` |
| **2** | `@roteirista` | `briefing.json`, `estilo.md`, `catalogo-estilos.md`, skills instaladas | `roteiro.md` (narração limpa + tabela storyboard) | **Aprovação Humana 1** (tabela de cenas) |
| **3** | `@audio-sync` | `briefing.json`, `roteiro.md`, skills instaladas | `assets/audio/<projeto>.mp3`, `assets/legendas/<projeto>.json`, `assets/sfx/<projeto>-sfx.json` | `## PRECISO DE VOCÊ` (deps ausentes / sobrescrita) |
| **4** | `@dev-motion` | `briefing.json`, `roteiro.md`, `estilo.md`, `catalogo-estilos.md`, áudio, legendas, SFX, skills instaladas | Cenas e legendas em `engines/remotion-studio/` ou `engines/hyperframes-studio/` | `## PRECISO DE VOCÊ` (sobrescrita / `npm install`) |
| **5** | `@qa-render` | `briefing.json`, `roteiro.md`, `estilo.md`, legendas, SFX, código do motor, skills instaladas | Auditoria (4 eixos) + preview local | **Aprovação Humana 2** (preview antes do render) |
| **6** | `@qa-render` | "Ok" do usuário, código auditado, áudio, SFX, skills instaladas | `exportacao/<projeto>.mp4` validado via `ffprobe` | **Trava `## PRECISO DE VOCÊ`** antes do render em disco |

---

## Verificação de Conclusão da Execução

Antes de encerrar um vídeo produzido via `/video`, o `@diretor` confirma:
- [ ] Skills instaladas foram checadas em todos os passos e listadas ao usuário no Passo 1 (registradas em `briefing.json`);
- [ ] Todos os artefatos intermediários existem em disco e respeitam a exclusividade de escrita;
- [ ] As 2 aprovações humanas (após Passo 2 e após Passo 5) e todas as travas `## PRECISO DE VOCÊ` foram respeitadas sem alterações prévias em disco;
- [ ] `exportacao/<projeto>.mp4` foi validado via `ffprobe` e entregue ao usuário com resumo de duração, resolução, FPS e tamanho.
