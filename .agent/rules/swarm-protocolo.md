---
trigger: always_on
description: Protocolo global do Swarm de produção de vídeo (/video) no workspace meu-estudio (Imaginário Edição e Criação de Vídeos)
---

# Protocolo Global do Swarm de Produção de Vídeo (`/video`) — `meu-estudio`

Este documento estabelece a constituição operacional obrigatória da arquitetura multi-agente (**Swarm**) da ferramenta **Imaginário Edição e Criação de Vídeos**, executada no workspace `meu-estudio` no Google Antigravity.

---

## 1. Identidade, Escopo e Convivência

### 1.1 Composição do Swarm (5 Agentes Especializados)
O pipeline multi-agente divide a produção de vídeo programático em cinco papéis com fronteiras rígidas de responsabilidade, documentados em `.agent/agents/`:

| Agente | Definição | Papel no Swarm |
| :--- | :--- | :--- |
| **`@diretor`** | `.agent/agents/diretor.md` | Orquestrador, entrevista, descoberta de skills, única interface com o usuário e guardião dos pontos de aprovação e travas `PRECISO DE VOCÊ`. |
| **`@roteirista`** | `.agent/agents/roteirista.md` | Redação do texto limpo da narração e estruturação da tabela de storyboard a partir de `briefing.json` e da direção de arte. |
| **`@audio-sync`** | `.agent/agents/audio-sync.md` | Síntese de voz (`edge-tts`) ou validação de áudio próprio, transcrição palavra por palavra (`whisper`) e mapeamento temporal de SFX. |
| **`@dev-motion`** | `.agent/agents/dev-motion.md` | Implementação de cenas, animações, tipografia, áudio/SFX e legendas sincronizadas exclusivamente no motor selecionado (`Remotion` ou `HyperFrames`). |
| **`@qa-render`** | `.agent/agents/qa-render.md` | Auditoria técnica de QA (somente leitura em `engines/`), inicialização do preview local, render final no motor e pós-produção via `ffmpeg`. |

### 1.2 Acionamento Exclusivo e Convivência Pacífica
- **Gatilho exclusivo:** O modo Swarm é acionado **exclusivamente** pelo comando `/video`, implementado pelo workflow `.agent/workflows/video.md` e pela skill nativa `.agent/skills/video/SKILL.md`.
- **Convivência com `.agent/rules/diretor-video.md`:** Este protocolo convive pacificamente com `.agent/rules/diretor-video.md` (e com o workflow monolítico `/criar-video` em `.agent/workflows/criar-video.md`).
  - Fora do comando `/video`, `.agent/rules/diretor-video.md` continua regendo operações em agente único sem interferência.
  - Quando `/video` é acionado, **`.agent/rules/swarm-protocolo.md` prevalece** em modo multi-agente, preservando e reforçando os fundamentos do estúdio: entrevista antes do código, escolha explícita de motor, fidelidade à direção de arte e controle humano (HITL).

---

## 2. Comunicação por Artefatos (Artifact-Driven Handoff)

Os agentes do Swarm **NÃO passam texto solto entre si no chat** (é proibido colar roteiros extensos, listas manuais de timestamps, blocos de código ou briefings informais como substituto de arquivo). Toda transição de fase é orientada a arquivos gravados em disco:

1. Cada agente lê **exclusivamente** os artefatos produzidos em disco pelas fases anteriores e as referências somente leitura do estúdio.
2. Cada agente grava sua saída padronizada em disco antes de devolver o controle ou passar o bastão.
3. Mensagens internas de passagem de bastão devem ser curtas e objetivas, informando apenas o caminho do(s) artefato(s) gravado(s), o status de validação e eventuais alertas.
4. **Interface única:** Apenas o `@diretor` conversa diretamente com o usuário. Qualquer dúvida, bloqueio, pedido de aprovação ou trava de segurança de outro agente deve ser encaminhado ao `@diretor`.

### 2.1 Contrato de Artefatos Canônicos

| Artefato / Caminho | Tipo | Contrato e Conteúdo Obrigatório |
| :--- | :--- | :--- |
| `briefing.json` *(raiz do projeto atual)* | Entrada / Saída (Passo 1) | Especificação estruturada do projeto contendo `projeto` (slug sem espaços), `tema`, `duracao_segundos`, `formato` (`16:9` ou `9:16`), `motor` (`remotion` ou `hyperframes`), `estilo_visual`, `narracao`, `personalizacao`, `skills_selecionadas` e `caminhos`. |
| `roteiro.md` *(raiz do projeto atual)* | Entrada / Saída (Passo 2) | Metadados do projeto + **(a) Texto limpo da narração** (pronto para `edge-tts`, sem rubricas técnicas, ~130–160 palavras/min) + **(b) Tabela de Storyboard** no formato exato `\| Tempo \| Cena / Narração \| No quadro (Visual) \|`. |
| `assets/audio/<projeto>.mp3` *(ou áudio próprio validado)* | Entrada / Saída (Passo 3) | Locução sintetizada via `edge-tts` ou arquivo de áudio fornecido pelo usuário validado com `ffprobe` (duração, integridade e taxa de amostragem), preservando o arquivo original sem sobrescrevê-lo. |
| `assets/legendas/<projeto>.json` | Entrada / Saída (Passo 3) | Timestamps exatos por palavra gerados via `whisper` em português (`word_timestamps`), no schema do estúdio: `project`, `audio`, `language`, `duration`, `text`, `segments: [{ id, start, end, text, words: [{ word, start, end }] }]` (podendo incluir lista plana `words`). |
| `assets/sfx/` (`assets/sfx/<projeto>-sfx.json`) | Biblioteca + Mapa (Passo 3) | Mapeamento de entradas temporais de efeitos sonoros (transições, destaques e impactos) referenciando os arquivos em `assets/sfx/` — como `whoosh-80s.wav`, `clique-neon.wav` e `impact-80s.wav` — e respeitando `volume_sfx_db` definido em `estilo.md` (ex.: `-16 dB`). |
| `engines/remotion-studio/` **ou** `engines/hyperframes-studio/` | Código do Motor (Passo 4) | Implementação isolada da composição/cenas do `<projeto>` somente no motor aprovado em `briefing.json`, consumindo áudio, timestamps de legenda e mapa de SFX. |
| `exportacao/<projeto>.mp4` | Entrega Final (Passo 6) | Vídeo final renderizado pelo motor e pós-processado com `ffmpeg` (ex.: normalização de loudness, muxing de SFX quando aplicável, H.264 / `yuv420p` / AAC / `+faststart`), validado via `ffprobe`. |
| `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md` | **Somente Leitura** | Folha de estilo ativa (tokens `cores`, `letras`, `ritmo`, `cortes`, `animacao`, `narracao`, `som`, `legenda`) e catálogo de presets visuais do estúdio. |

---

## 3. Exclusividade de Escrita (Write Ownership Matrix)

Para eliminar condições de corrida, conflitos de edição e perda de personalizações, **cada caminho do workspace possui exatamente um único agente autorizado a escrever nele**:

| Caminho / Artefato | Único Dono de Escrita | Agentes com Leitura | Regra de Proteção e Isolamento |
| :--- | :--- | :--- | :--- |
| `briefing.json` | **`@diretor`** | `@roteirista`, `@audio-sync`, `@dev-motion`, `@qa-render` | Fonte única de verdade do escopo, motor e `skills_selecionadas`. Nenhum outro agente altera este arquivo. |
| `roteiro.md` | **`@roteirista`** | `@diretor`, `@audio-sync`, `@dev-motion`, `@qa-render` | Revisões solicitadas no Passo 2 ou Passo 5 voltam ao `@roteirista`. Se já houver edições manuais do usuário, exigir `PRECISO DE VOCÊ`. |
| `assets/audio/` (`<projeto>.mp3`) | **`@audio-sync`** | `@diretor`, `@dev-motion`, `@qa-render` | Nunca sobrescrever áudio existente ou gravado pelo usuário sem confirmação `PRECISO DE VOCÊ`. |
| `assets/legendas/` (`<projeto>.json`) | **`@audio-sync`** | `@diretor`, `@dev-motion`, `@qa-render` | Fonte única dos timestamps por palavra consumidos nas legendas e cortes. |
| `assets/sfx/` (`<projeto>-sfx.json`) | **`@audio-sync`** | `@diretor`, `@dev-motion`, `@qa-render` | Grava apenas o mapeamento `<projeto>-sfx.json` referenciando os arquivos `.wav` disponíveis; proibido sobrescrever arquivos `.wav` da biblioteca sem aprovação. |
| `engines/remotion-studio/` **ou** `engines/hyperframes-studio/` | **`@dev-motion`** *(somente o motor escolhido)* | `@diretor`, `@qa-render` | Criar/editar apenas os arquivos da composição dedicada ao `<projeto>`, preservando composições antigas, scripts e configurações base do motor. |
| Preview local e `exportacao/` (`<projeto>.mp4`) | **`@qa-render`** | `@diretor` | `@qa-render` tem **somente leitura em `engines/`**: defeitos encontrados na auditoria voltam em lista objetiva ao `@dev-motion` via `@diretor`. Render em disco exige aprovação prévia. |
| `referencia-de-estilo/` (`estilo.md`, `catalogo-estilos.md`) | **PROTEGIDO (Nenhum agente por padrão)** | Todos os 5 agentes | **Somente leitura.** Qualquer modificação permanente exige aprovação explícita do usuário via `## PRECISO DE VOCÊ`. |
| Personalizações e configurações existentes em `engines/` | **PROTEGIDO (Nenhum agente por padrão)** | `@dev-motion`, `@qa-render`, `@diretor` | Proibido sobrescrever `package.json`, `tsconfig.json`, `remotion.config.ts`, `render_local.py`, `index.html` ou composições existentes sem `## PRECISO DE VOCÊ`. |
| `.agent/rules/`, `.agent/workflows/`, `.agent/agents/`, `.agent/skills/` | **PROTEGIDO (Fora do escopo de `/video`)** | Todos os 5 agentes | Arquivos de governança do estúdio nunca são alterados durante a produção de um vídeo. |

---

## 4. Trava de Segurança (`PRECISO DE VOCÊ`)

A trava de segurança **HITL (Human-in-the-Loop)** é inviolável em todas as fases do Swarm.

### 4.1 Quando Acionar Obrigatoriamente
Qualquer agente **DEVE parar imediatamente** e acionar o `@diretor` antes de executar qualquer uma das ações abaixo:
1. **Sobrescrever arquivos existentes ou personalizações:** qualquer alteração em `referencia-de-estilo/` (`estilo.md`, `catalogo-estilos.md`), sobrescrita de personalizações ou composições existentes em `engines/`, substituição de `roteiro.md` editado manualmente, sobrescrita de arquivos em `assets/audio/`, `assets/legendas/` ou `assets/sfx/`, ou substituição de um `exportacao/<projeto>.mp4` já existente.
2. **Instalar dependências ou alterar pacotes:** rodar `npm install`, instalar dependências globais (`ffmpeg`, `edge-tts`, `whisper`, etc.) ou instalar pacotes novos/conflitantes. É proibido instalar qualquer ferramenta silenciosamente; o agente deve diagnosticar e listar exatamente o que falta.
3. **Iniciar qualquer render final em disco (`exportacao/<projeto>.mp4`):** nenhum render definitivo ou pós-produção destrutiva via `ffmpeg` pode ser iniciado antes do "ok" explícito do usuário após o preview.
4. **Artefato obrigatório ausente ou inconsistente:** quando faltar `briefing.json`, áudio próprio prometido pelo usuário ou outro insumo essencial que impeça seguir com segurança.

### 4.2 Formato Obrigatório da Trava
Todo acionamento deve ser apresentado ao usuário pelo `@diretor` iniciando exatamente com o cabeçalho `## PRECISO DE VOCÊ` e contendo a declaração explícita de que **nada foi alterado ainda**:

```markdown
## PRECISO DE VOCÊ

**Nada foi alterado em disco até sua confirmação.** Nenhum arquivo foi sobrescrito, nenhum pacote foi instalado e nenhum render foi iniciado.

- **Agente solicitante:** `@<nome-do-agente>` (Passo `<N>`)
- **Motivo da trava:** `<sobrescrita | dependência ausente | render final>`
- **O que está faltando / O que pretende executar:** `<lista exata de arquivos afetados, pacotes ausentes ou parâmetros do render (motor, resolução, FPS, duração, FFmpeg e caminho de saída)>`
- **Ação solicitada:** `<confirmação exata necessária do usuário para prosseguir ou alternativa disponível>`
```

Sem resposta afirmativa explícita do usuário, o fluxo permanece pausado e nenhuma operação protegida é executada.

---

## 5. Prioridade de Skills Instaladas (Regra Obrigatória)

O Swarm deve aproveitar ao máximo as capacidades já instaladas no ambiente do Google Antigravity antes de escrever scripts personalizados:

1. **Verificação obrigatória pré-tarefa:** Antes de executar qualquer fase ou comando, **cada agente DEVE verificar as skills já instaladas** no Google Antigravity, consultando ambos os escopos:
   - **Escopo global e plugins ativos:** `~/.gemini/skills/`, `~/.gemini/config/skills/` e plugins/skills carregados no ambiente;
   - **Escopo local do workspace:** `.agent/skills/` e `.agents/skills/`.
2. **Precedência sobre código do zero:** Se existir uma skill instalada compatível com a tarefa da fase atual — como skills de **Remotion**, **HyperFrames**, **Edge TTS**, **Whisper**, **FFmpeg**, **YouTube/Explainer**, roteiro/copywriting, web/motion/CSS ou inspeção de preview/QA — o agente **DEVE acioná-la e seguir suas instruções nativas** em vez de criar scripts ou pipelines artesanais do zero.
3. **Transparência obrigatória no Passo 1 (`/video`):**
   - Antes de gerar `briefing.json`, o `@diretor` **DEVE listar brevemente ao usuário quais skills instaladas serão usadas naquele vídeo** (mapeadas por fase/agente);
   - Essa lista deve ser gravada no campo `skills_selecionadas` dentro de `briefing.json` para orientar todos os agentes subsequentes.
4. **Revalidação por fase e fallback seguro:** Cada agente lê `skills_selecionadas` em `briefing.json` e confirma suas skills compatíveis antes de agir. Se não houver skill instalada para uma etapa específica, o agente utiliza os comandos e convenções já existentes no workspace `meu-estudio` (respeitando a trava `## PRECISO DE VOCÊ` caso alguma ferramenta de sistema esteja ausente).

---

## 6. Resumo do Fluxo `/video` e Pontos de Parada Humana

O comando `/video` executa exatamente **6 passos sequenciais** com **2 pontos de parada humana obrigatórios** (após o Passo 2 e após o Passo 5).

### 6.1 Passos de Execução e Passagem de Bastão

| Passo | Agente | Artefatos de Entrada | Saída Padronizada (Escrita Exclusiva) | Trava / Ponto de Parada Humana |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **`@diretor`** | Skills instaladas (globais + `.agent/skills/` / `.agents/skills/`), `referencia-de-estilo/estilo.md`, `catalogo-estilos.md`, respostas do usuário | `briefing.json` | Entrevista obrigatória + recomendação do motor (`Remotion` para `16:9`/explicativos/gráficos complexos; `HyperFrames` para `9:16`/Reels/Shorts dinâmicos) + **listagem breve das skills instaladas selecionadas** antes de gravar `briefing.json`. |
| **2** | **`@roteirista`** | `briefing.json`, `referencia-de-estilo/estilo.md`, `catalogo-estilos.md` | `roteiro.md` *(texto limpo + tabela `\| Tempo \| Cena / Narração \| No quadro (Visual) \|`)* | **⛔ PONTO DE PARADA HUMANA 1:** `@diretor` exibe a tabela de storyboard e o texto de narração ao usuário e só libera o Passo 3 após aprovação explícita. `@roteirista` nunca aciona `@audio-sync` diretamente. |
| **3** | **`@audio-sync`** | `briefing.json`, `roteiro.md`, `estilo.md` *(somente após aprovação do Passo 2)* | `assets/audio/<projeto>.mp3` *(ou validação de áudio próprio)*, `assets/legendas/<projeto>.json` (Whisper), `assets/sfx/<projeto>-sfx.json` | Checa `edge-tts`, `whisper` e `ffmpeg` sem instalar nada; se faltar ferramenta ou houver risco de sobrescrita, dispara `## PRECISO DE VOCÊ` via `@diretor`. |
| **4** | **`@dev-motion`** | `briefing.json`, `roteiro.md`, `estilo.md`, `catalogo-estilos.md`, `assets/audio/<projeto>.*`, `assets/legendas/<projeto>.json`, `assets/sfx/<projeto>-sfx.json` | Composição isolada em `engines/remotion-studio/` **ou** `engines/hyperframes-studio/` | Escreve somente no motor escolhido, sem alterar composições antigas ou configs base; checagens leves (`typecheck` / `lint` / `check`) apenas se já instaladas; `## PRECISO DE VOCÊ` antes de `npm install` ou sobrescrita. |
| **5** | **`@qa-render`** | `briefing.json`, `roteiro.md`, `estilo.md`, `assets/audio/`, `assets/legendas/`, `assets/sfx/`, código em `engines/<motor>/` *(somente leitura)* | Relatório de auditoria + servidor de **preview local** (`remotion studio` ou `hyperframes preview`) | Audita 4 eixos: sincronia legenda/áudio, contraste/legibilidade, overflow/safe areas (`16:9` e `9:16`) e conformidade com `estilo.md`. Defeitos voltam ao `@dev-motion`. **⛔ PONTO DE PARADA HUMANA 2:** `@diretor` apresenta o preview ao usuário e aguarda "ok" final ou pedidos de ajuste. |
| **6** | **`@qa-render`** | Aprovação explícita do Passo 5 + composição validada em `engines/<motor>/` + assets do projeto | `exportacao/<projeto>.mp4` + resumo validado com `ffprobe` ao `@diretor` | **Trava obrigatória `## PRECISO DE VOCÊ`** antes de iniciar qualquer render em disco (declarando que nada foi alterado ainda e detalhando motor, resolução, FPS, duração, pós-produção `ffmpeg` e caminho de saída). |

### 6.2 Regra de Retorno em Caso de Ajustes
- **Ajustes após o Passo 2 (Storyboard):** `@diretor` devolve o feedback ao `@roteirista`, que atualiza `roteiro.md` e submete novamente para aprovação humana antes do Passo 3.
- **Defeitos encontrados na Auditoria do Passo 5 ou ajustes pedidos no Preview:** `@qa-render` **nunca** edita arquivos em `engines/`. O `@diretor` roteia o ajuste ao dono da fase correspondente (`@roteirista` para texto, `@audio-sync` para voz/timestamps/SFX, `@dev-motion` para visual/animação/legendas), atualizando os artefatos em cascata e repetindo a auditoria + preview antes de liberar o Passo 6.
