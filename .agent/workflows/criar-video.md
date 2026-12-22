---
description: Pipeline completo em 6 fases para criação de vídeo programático no meu-estudio (entrevista, storyboard, Edge TTS + Whisper, implementação em Remotion/HyperFrames, preview e renderização final).
---

# Workflow `/criar-video` — Pipeline de Produção de Vídeo Programático

Este workflow executa o ciclo completo de criação de vídeo no workspace `meu-estudio`, obedecendo integralmente às regras de `.agent/rules/diretor-video.md` e aos pontos de parada obrigatórios (HITL).

---

## Fase 1 — Diagnóstico Silencioso de Dependências
1. Verifique silenciosamente no terminal a disponibilidade das ferramentas base do pipeline:
   - `node` (e `npm` / `npx`)
   - `ffmpeg`
   - `edge-tts`
   - `whisper` (CLI `whisper` ou módulo Python `whisper` / `faster-whisper`)
2. **Não instale nada automaticamente.**
3. Caso alguma ferramenta esteja ausente ou o motor selecionado ainda não tenha sido inicializado:
   - Acione a trava `PRECISO DE VOCÊ` informando que **nada foi alterado ainda**;
   - Liste exatamente o que falta e os comandos propostos;
   - Aguarde autorização explícita do usuário antes de instalar qualquer dependência ou seguir com alternativa combinada.

---

## Fase 2 — Entrevista Obrigatória e Leitura de Estilo
1. Leia obrigatoriamente `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md`.
2. Execute o **Protocolo de Entrevista Obrigatória** (todas as 5 perguntas objetivas):
   1. Tema, duração aproximada e formato (`16:9` ou `9:16`).
   2. Estilo visual (manter `estilo.md` atual ou escolher uma opção de `catalogo-estilos.md`).
   3. Narração: gerar via **Edge TTS** (especificando voz/tom) ou usar áudio gravado pelo usuário.
   4. Personalização: manter ou ajustar **Cores**, **Letras** e **Ritmo**.
   5. Confirmação de revisão da tabela de roteiro/storyboard antes de gerar áudio e código.
3. Com base nas respostas, recomende o motor ideal conforme a **Regra 2**:
   - **Remotion** (`engines/remotion-studio`) para explicativos, YouTube `16:9`, gráficos complexos e cenas longas;
   - **HyperFrames** (`engines/hyperframes-studio`) para Reels/Shorts `9:16`, cortes dinâmicos, tipografia cinética e lotes.
4. Peça confirmação explícita do motor escolhido e do slug `<projeto>` (nome curto sem espaços, ex.: `explicacao-ia`).
5. Caso o usuário peça alterações permanentes em `referencia-de-estilo/estilo.md`, acione `PRECISO DE VOCÊ` antes de sobrescrever o arquivo.

---

## Fase 3 — Roteiro e Storyboard *(PONTO DE PARADA OBRIGATÓRIO)*
1. Escreva o **texto completo da narração** calibrado para a duração solicitada (~130–160 palavras por minuto em português, respeitando o parâmetro `ritmo` de `estilo.md`).
2. Monte a **tabela de storyboard** detalhando cada bloco visual:

| Tempo | Cena / Narração | No quadro |
| :--- | :--- | :--- |
| `00:00 - 00:05` | Cena 1 — Trecho exato da fala... | Descrição clara dos elementos visuais, entrada/animação, cor de destaque, SFX e legenda |

3. **PONTO DE PARADA**: Interrompa a execução aqui e aguarde **aprovação explícita** do usuário sobre:
   - Texto da narração;
   - Divisão de cenas e elementos no quadro;
   - Motor confirmado (`Remotion` ou `HyperFrames`).
4. Não avance para a Fase 4 sem o "ok" do usuário.

---

## Fase 4 — Narração e Sincronização por Palavra (Edge TTS + Whisper)
1. **Áudio da narração**:
   - Se **Edge TTS**: gere o arquivo em `assets/audio/<projeto>.mp3` usando a voz configurada em `estilo.md` (padrão `pt-BR-AntonioNeural` ou `pt-BR-FranciscaNeural`) e a taxa ajustada ao ritmo aprovado.
   - Se **áudio do usuário**: importe/copie o arquivo para `assets/audio/<projeto>.<ext>` sem sobrescrever arquivos existentes sem autorização.
2. **Transcrição com timestamps por palavra (Whisper)**:
   - Execute o Whisper sobre o áudio em `assets/audio/<projeto>.*` com `word_timestamps` habilitado e idioma `pt`.
   - Salve (ou normalize) a saída estruturada com tempos de início/fim por palavra em `assets/legendas/<projeto>.json`.
3. Valide a duração total do áudio (`ffprobe`) e confirme se os timestamps cobrem integralmente o roteiro aprovado.

---

## Fase 5 — Construção das Cenas e Preview Local
1. Carregue `referencia-de-estilo/estilo.md` e a especificação técnica correspondente em `referencia-de-estilo/catalogo-estilos.md`.
2. No motor confirmado (`engines/remotion-studio` ou `engines/hyperframes-studio`), construa a composição/projeto `<projeto>` contendo:
   - Duração exata derivada do áudio e do JSON do Whisper;
   - Resolução e FPS adequados ao formato (`1920x1080` para `16:9` ou `1080x1920` para `9:16`, `30fps` ou `60fps`);
   - Cenas, transições, tipografia, paleta de cores e física de animação fiéis ao `estilo.md`;
   - Camada de legendas sincronizadas palavra a palavra a partir de `assets/legendas/<projeto>.json` com o destaque configurado;
   - Trilha de narração (`assets/audio/<projeto>.*`) e efeitos sonoros (`assets/sfx/`, como whoosh nas transições e clique baixo nos destaques, quando disponíveis).
3. Suba o servidor de **preview local** do motor escolhido.
4. Informe ao usuário como visualizar o preview e como solicitar ajustes finos (ex.: *"troque a cor de destaque da Cena 3"*, *"acelere a entrada do título em 20%"*, *"ajuste o corte em 00:14"*).

---

## Fase 6 — Aprovação e Renderização Final *(PONTO DE PARADA OBRIGATÓRIO)*
1. **PONTO DE PARADA (HITL)**: Antes de iniciar qualquer renderização em disco, pare e apresente o bloco `PRECISO DE VOCÊ` declarando que **nada foi renderizado ainda**, informando:
   - Motor, resolução, FPS e duração final;
   - Caminho de saída previsto: `exportacao/<projeto>.mp4`;
   - Eventual etapa de pós-produção com FFmpeg (ex.: normalização de áudio `-14 LUFS`, compressão `H.264 / yuv420p / +faststart`).
2. Somente após a aprovação explícita do usuário:
   - Execute a renderização no motor escolhido;
   - Aplique a pós-produção no FFmpeg, se necessário;
   - Salve o vídeo final em `exportacao/<projeto>.mp4` (nunca sobrescrevendo um arquivo existente sem nova confirmação `PRECISO DE VOCÊ`).
3. Ao concluir, entregue um resumo objetivo com o caminho do arquivo final, duração, resolução e tamanho em disco.
