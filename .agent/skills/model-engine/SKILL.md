---
name: model-engine
description: >-
  Habilita o Modo Híbrido de produção de vídeo no workspace meu-estudio (geração de clipes em modelos de vídeo como Google Flow + montagem, ritmo, SFX e legendas em código no Remotion/FFmpeg). Use esta skill sempre que o usuário escolher o Modo Híbrido (Google Flow) no /video ou precisar estruturar prompts ópticos auto-contidos, tratar clipes de IA como source footage e aplicar fallback de áudio .wav (Gemini TTS).
---

# Skill `model-engine` — Modo Híbrido (Google Flow + Remotion/FFmpeg)

Esta skill estende o pipeline `/video` do workspace **`meu-estudio`** (**Imaginário Edição e Criação de Vídeos**) com suporte modular à **produção híbrida**: clipes cinematográficos gerados em modelos de vídeo por IA (ex.: **Google Flow / Veo** e equivalentes) combinados com montagem, ritmo, trilha sonora, SFX e legendas determinísticas em código (**Remotion** ou **FFmpeg**).

> **Compatibilidade total com o Swarm:** esta skill **não** altera a arquitetura de 5 agentes (`@diretor`, `@roteirista`, `@audio-sync`, `@dev-motion`, `@qa-render`), **não** remove a trava `## PRECISO DE VOCÊ`, **não** flexibiliza o determinismo obrigatório nas composições e **preserva** integralmente a regra de prioridade de skills instaladas.

---

## 1. Quando Acionar

- No **Passo 1 (`/video`)**, quando o usuário escolher **`Modo Híbrido (Google Flow + Remotion/FFmpeg)`** na entrevista conduzida pelo `@diretor`.
- No **Passo 2 (`@roteirista`)**, para gerar prompts ópticos auto-contidos por cena em `roteiro.md`.
- No **Passo 3 (`@audio-sync`)**, quando houver fallback de áudio `.wav` do **Gemini TTS** por indisponibilidade de Edge TTS ou FFmpeg no sandbox.
- No **Passo 4 (`@dev-motion`)**, ao importar e editar clipes de IA dentro de composições determinísticas no Remotion (`<OffthreadVideo>` / `<Video>`) ou na linha de montagem FFmpeg.
- **Ativos de imagem estática / sprites / ícones / UI visuals (Nano Banana 3):** sempre que o projeto precisar de ilustrações, ícones customizados, sprites de avatar com fundo transparente, capas ou elementos de UI (sem necessidade de vídeo `.mp4` do Google Flow), acione a skill **`nano-banana-3`** (`.agent/skills/nano-banana-3/SKILL.md`) via subagente nativo `generate_image` — usando **fundos transparentes nativos, códigos hex exatos e fontes nomeadas** diretamente no Antigravity, sem exigir pausa de upload externo.

---

## 2. Regra de Material Bruto (*Source Footage*)

Todo clipe gerado por modelo de vídeo de IA (Google Flow ou similar) deve ser tratado **estritamente como material bruto (*source footage*)**, **nunca** como cena final pronta para entrega.

### Diretrizes obrigatórias
1. **Edição obrigatória em código:** nenhuma cena deve ser colada integralmente "do jeito que saiu do gerador". Aplique na composição final (**Remotion** ou **FFmpeg**):
   - **Cortes e *trimming*:** selecione apenas o trecho útil (ex.: descarte o primeiro/último frame instável ou acelere/corte no *beat* da locução);
   - **Ritmo e *pattern interrupts*:** intercale com overlays gráficos, zooms digitais sutis interpolados por `frame`, textos de apoio, cartelas ou recortes a cada **4–6 segundos**;
   - **Trilha sonora e SFX:** posicione efeitos sonoros (`assets/sfx/<projeto>-sfx.json`, `-16 dB` padrão) e normalize a mixagem final (`-14 LUFS`, True Peak `-1.5 dB`);
   - **Legendas dinâmicas sincronizadas:** exiba legendas de **2 a 4 palavras por bloco** guiadas por `assets/legendas/<projeto>.json` dentro das Safe Zones (`16:9` ou `9:16`).
2. **Isolamento de arquivos:** armazene clipes brutos em pasta dedicada do projeto (ex.: `assets/footage/<projeto>/cena-01.mp4`) sem sobrescrever clipes existentes nem arquivos de `assets/audio/`, `assets/legendas/` ou `assets/sfx/`.
3. **Determinismo no código:** qualquer câmera digital, fade, recorte, escala ou overlay aplicado sobre o *source footage* no Remotion deve usar exclusivamente `frame`, `interpolate(..., { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`, `spring(...)` e `random(seed)`. **Proibido** `Math.random()`, `Date.now()` ou CSS transitions baseadas em relógio real.

---

## 3. Prompts Auto-contidos por Cena (Instrução ao `@roteirista`)

Sempre que o usuário escolher o **Modo Híbrido (Google Flow)** no `/video`, o **`@roteirista`** deve incluir em `roteiro.md`, além do texto limpo de narração e da tabela de storyboard (`| Tempo | Cena / Narração | No quadro (Visual) |`), uma seção adicional de **Prompts Ópticos para Geração de Clipes**.

### Regras de escrita
1. **Idioma:** cada prompt deve ser escrito em **inglês** (para máxima aderência do modelo de vídeo), acompanhado imediatamente de uma **tradução fiel em PT-BR** para revisão humana no Ponto de Parada 1.
2. **Auto-contido:** cada prompt deve repetir explicitamente personagem, figurino, cenário, paleta e estilo visual (sem depender de "na cena anterior" ou pronomes soltos), mantendo consistência com `referencia-de-estilo/estilo.md`, `catalogo-estilos.md` e eventuais *Reference Locks* em `assets/biblioteca/`.
3. **Estrutura óptica obrigatória:**
   - **Lente & abertura:** ex. `35mm lens`, `50mm prime`, `85mm shallow depth of field (f/1.8)`, `24mm wide-angle`;
   - **Enquadramento / plano:** ex. `extreme close-up`, `medium shot`, `wide establishing shot`, `over-the-shoulder`, `low angle`;
   - **Movimento de câmera:** ex. `slow dolly-in`, `handheld tracking shot`, `static locked-off camera`, `smooth orbital pan`, `whip pan transition`;
   - **Iluminação & atmosfera:** ex. `warm amber key light, deep shadows, rim light, golden hour volumetric haze, CRT blue glow`;
   - **Continuidade (*End-Frame Linking*):** descrever claramente o **estado visual do último segundo** da cena atual para que ele possa ser reutilizado como *first frame* / referência de entrada da cena seguinte, garantindo corte contínuo entre clipes.
4. **Limpeza de artefatos indesejados:** adicionar restrição curta ao final (ex.: `no on-screen text, no subtitles, no watermarks, no UI overlays`) para manter o clipe limpo e pronto para receber títulos e legendas programáticas em código.

### Template obrigatório por cena em `roteiro.md`

```markdown
#### Cena <NN> (`00:XX - 00:YY`) — <Título curto>
- **Prompt (EN):** `[Style & Subject] <personagem/objeto, roupa, expressão, ação principal>, [Setting & Palette] <cenário detalhado e paleta hex/descritiva>. Shot on <lente>, <enquadramento>, <movimento de câmera>. Lighting: <iluminação e atmosfera>. End-frame state (for linking to Cena <NN+1>): <posição exata, direção do olhar, luz e enquadramento no último frame>. No on-screen text, no subtitles, no watermark.`
- **Tradução (PT-BR):** `<tradução fiel do prompt acima para aprovação do usuário>`
- **Uso previsto na montagem:** `<ex.: cortar entre 0.5s e 4.2s, zoom digital 1.0→1.06, overlay de título e legenda ativa>`
```

---

## 4. Fallback de Áudio — Preservação de `.wav` (Gemini TTS)

Em ambientes sandbox onde **`edge-tts`** ou **`ffmpeg`** estejam indisponíveis (sem instalação silenciosa — respeitando a trava `## PRECISO DE VOCÊ`):

1. **Preserve arquivos `.wav` do Gemini TTS:** quando a locução for gerada ou fornecida em formato `.wav` via **Gemini TTS** (ex.: `assets/audio/<projeto>.wav`), mantenha o arquivo original **intacto** sem tentar reencodar, sobrescrever ou convertê-lo para `.mp3` sem FFmpeg disponível.
2. **Referência direta no contrato:** registre o caminho exato (`assets/audio/<projeto>.wav`) em `briefing.json` (`caminhos.audio`) e referencie-o diretamente em `assets/legendas/<projeto>.json` (`audio`) e na composição Remotion/HyperFrames.
3. **Sem instalação silenciosa:** se `edge-tts`, `whisper` ou `ffmpeg`/`ffprobe` estiverem ausentes, o `@audio-sync` deve acionar **`## PRECISO DE VOCÊ`** via `@diretor`, informando que **nada foi alterado ainda**, listando o que falta e oferecendo explicitamente o uso do `.wav` preservado do Gemini TTS como fallback.
4. **Pós-produção posterior:** quando o projeto for renderizado em um ambiente com FFmpeg disponível (local ou CI), a normalização `-14 LUFS`, `aac 192k 48kHz` e `+faststart` poderá ser aplicada normalmente sobre o `.wav` original sem perda prévia de qualidade.

---

## 5. Checklist Rápido de Integração com `/video`

- [ ] `@diretor` registrou o modo (`codigo_puro` ou `hibrido_google_flow`) em `briefing.json`.
- [ ] Em modo híbrido, `@roteirista` incluiu prompts EN + tradução PT-BR com lente, enquadramento, movimento, luz e *End-Frame Linking*.
- [ ] Clipes gerados são tratados como *source footage* (com cortes, ritmo, SFX e legendas aplicados no Remotion/FFmpeg).
- [ ] Arquivos `.wav` do Gemini TTS são preservados sem sobrescrita caso Edge TTS ou FFmpeg não estejam disponíveis.
- [ ] Nenhuma regra de determinismo, *Safe Zone*, exclusividade de escrita ou trava `## PRECISO DE VOCÊ` foi violada.
