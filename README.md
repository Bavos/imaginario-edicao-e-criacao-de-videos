# 🎬 Imaginário — Estúdio de Vídeos Programáticos (Swarm)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node.js >= 20](https://img.shields.io/badge/Node.js-%3E%3D%2020-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Remotion 4](https://img.shields.io/badge/Remotion-4.x-0B84F3)](https://www.remotion.dev/)

Produtora audiovisual automatizada operando no **Google Antigravity** com arquitetura **Multi-Agente (Swarm)**, combinando código determinístico (**Remotion** e **HyperFrames**), produção híbrida (**Google Flow**), narração/legendas sincronizadas (**Edge TTS / Gemini TTS + Whisper**) e renderização em nuvem via **GitHub Actions**.

## ⚡ Início Rápido

### Pré-requisitos
- **Node.js `>= 20`**
- **Git**
- *(Opcional, para uso local)* **Python 3**, **FFmpeg**, **`edge-tts`** e **`whisper`** (para renderização em nuvem via GitHub Actions, não é necessário instalar FFmpeg/Whisper localmente)

### Como usar este repositório
1. Clique em **Use this template** (ou faça um clone/fork):
   ```bash
   git clone https://github.com/Bavos/imaginario-edicao-e-criacao-de-videos.git
   cd imaginario-edicao-e-criacao-de-videos
   ```
2. Instale as dependências **apenas** do motor que for utilizar:
   ```bash
   # Remotion (2D, 3D, explicativos e Modo Híbrido)
   cd engines/remotion-studio && npm install

   # ou HyperFrames (Reels/Shorts rápidos)
   cd engines/hyperframes-studio && npm install
   ```
3. Abra o projeto no **Google Antigravity** e digite `/video` (ou use um dos exemplos de **Modo Direto** abaixo).

---

## 🧠 Arquitetura Swarm (1 Orquestrador + 4 Especialistas)

Os agentes operam em linha de montagem comunicando-se exclusivamente por **artefatos em disco**, com escrita isolada por pasta e prioridade para skills já instaladas.

| Agente | Função Principal | Entradas | Saídas |
| :--- | :--- | :--- | :--- |
| **`@diretor`** *(Orquestrador)* | Única interface com o usuário. Conduz a entrevista, escolhe o motor (Código Puro vs. Modo Híbrido), valida *safe zones* e `gancho_3s`, e controla as travas de aprovação. | Prompt do usuário, `estilo.md`, skills instaladas | `briefing.json` |
| **`@roteirista`** *(Roteiro & Ritmo)* | Escreve narração em 145–165 ppm (pt-BR), arco em 5 atos, *pattern interrupts* (4–6s), planos de câmera e tags `[SFX]`. | `briefing.json`, `conhecimento/` | `roteiro.md` |
| **`@audio-sync`** *(Áudio & Legendas)* | Gera voz (Edge TTS ou fallback Gemini TTS `.wav`), extrai timestamps palavra por palavra (Whisper) e aplica *ducking* (-18 dB) e `-14 LUFS`. | `roteiro.md`, `assets/sfx/` | `assets/audio/`, `assets/legendas/`, mapa de SFX |
| **`@dev-motion`** *(Código de Vídeo)* | Programa cenas determinísticas no Remotion (2D/3D) ou HyperFrames usando os 33 estilos nativos, 6 subestilos do Modo Híbrido, paralaxe 2.5D, iluminação SVG/CSS e a biblioteca de assets. | `roteiro.md`, `estilo.md`, `catalogo-estilos.md`, `conhecimento/`, `assets/` | Componentes em `engines/remotion-studio/` ou `engines/hyperframes-studio/` |
| **`@qa-render`** *(Auditoria & Export)* | Audita código (zero `Math.random`, *safe zones*, sincronia), gera preview 720p ou sample de 15–20s, atualiza `render-target.json` e dispara o render final. | Código do `@dev-motion`, `estilo.md` | `render-target.json`, `exportacao/<projeto>.mp4` |

---

## 📁 Estrutura do Repositório

```text
.
├── .agent/
│   ├── rules/
│   │   └── swarm-protocolo.md         # Handoff, prioridade de skills e trava PRECISO DE VOCÊ
│   ├── agents/                        # diretor, roteirista, audio-sync, dev-motion, qa-render
│   ├── skills/
│   │   ├── video/SKILL.md                  # Padrões técnicos obrigatórios (determinismo, safe zones, FFmpeg)
│   │   ├── estilo-canvas-fluxograma/       # Canvas / Fluxograma Animado (Miro / n8n)
│   │   ├── estilo-editorial-consultoria/   # Editorial Consultoria / Diagrama Radial
│   │   ├── estilo-voxel-3d/                # Voxel / Diorama Isométrico 3D (@remotion/three)
│   │   ├── estilo-mosaico-editorial/       # Grade 2x2 ou 2x3 simultânea + manchete editorial
│   │   ├── estilo-comercial-blockbuster/   # Modo Híbrido: 3 atos, cortes 0,8s–1,8s, Teal & Orange
│   │   ├── estilo-luxo-editorial/          # Modo Híbrido: golden hour, créditos de cinema
│   │   ├── estilo-macro-sensorial/         # Modo Híbrido: macro slow-motion, match-cuts, packshot
│   │   ├── estilo-comercial-humor-twist/   # Modo Híbrido: humor, diálogo ácido ou visual mudo
│   │   ├── estilo-edit-comparacao-viral/   # Modo Híbrido/2D: meme top bar + beat-drop glitch
│   │   ├── previs-3d/SKILL.md              # Previs 3D & Animatics low-poly (@remotion/three, --gl=swangle)
│   │   ├── model-engine/SKILL.md           # Modo híbrido (Google Flow / Arte IA + edição em código)
│   │   ├── thumbnail/SKILL.md              # Geração de capas (<Still> ou prompt otimizado)
│   │   └── vendor/                         # Skills oficiais auditadas (Remotion & HyperFrames)
│   └── workflows/
│       └── video.md                   # Workflow principal acionado por /video
├── .github/workflows/
│   └── render-remotion.yml            # Renderização headless 1080p (--gl=swangle) + FFmpeg -14 LUFS na nuvem
├── referencia-de-estilo/
│   ├── estilo.md                      # Folha de estilo ativa (personalizações preservadas)
│   ├── catalogo-estilos.md            # 34 estilos nativos + 11 subestilos/skills do Modo Híbrido
│   └── conhecimento/                  # Base modular: cameras-e-movimento, ilustracao-e-composicao, principios-animacao
├── engines/
│   ├── remotion-studio/               # Motor React/TS (dados, explicativos, 16:9 e 9:16 complexos)
│   └── hyperframes-studio/            # Motor ágil (Reels/Shorts dinâmicos e motion rápido)
├── assets/
│   ├── audio/                         # Narrações (.mp3 / .wav)
│   ├── legendas/                      # JSONs word-level sincronizados
│   ├── sfx/                           # Efeitos sonoros e mapas de cues
│   └── biblioteca/                    # Personagens, cenários e props com Reference Locks
├── exportacao/                        # Vídeos finais renderizados (.mp4)
└── render-target.json                 # Alvo automático para o GitHub Actions
```

### 🧩 Skills Oficiais Integradas (`.agent/skills/vendor/`)

Carregadas **sob demanda** pelos agentes (`@diretor` e `@dev-motion`), sem sobrescrever as skills próprias do Imaginário. Em qualquer conflito, **as regras do Imaginário sempre vencem** (zero `Math.random()`, *safe zones* `9:16`/`16:9`, `-14 LUFS` e trava `PRECISO DE VOCÊ`).

- **Remotion (`remotion-dev/skills`):**
  - `remotion-best-practices` — roteador e boas práticas oficiais de composições, markup e render.
  - `remotion-elements` — descoberta e reutilização de componentes React (*Elements*).
  - `remotion-captions` — padrões oficiais de legendas dinâmicas sincronizadas.
  - `remotion-maps` — mapas estáticos, rotas animadas e flyovers 3D (Mapbox, MapLibre, MapTiler e CesiumJS).
- **HyperFrames (`heygen-com/hyperframes`):**
  - `hyperframes` — contrato determinístico core, referências de formato/motion e fluxo de site para vídeo comercial (`references/film.md` + `references/types/launch.md`, onde `website-to-hyperframes` foi consolidado).
  - `hyperframes-registry` — catálogo com ~450 blocos e componentes prontos de transições, títulos, overlays e gráficos.
  - `reverse-any-video` — engenharia reversa quadro a quadro de vídeos de referência.
  - `style-sampling` — extração e reaplicação de estilo/ritmo editorial a partir de referências.

---

## 🎨 Catálogo de Estilos Visuais

Catálogo técnico completo em `referencia-de-estilo/catalogo-estilos.md` (**34 presets nativos + 11 subestilos/skills do Modo Híbrido**), com determinismo 100%, *safe zones* `9:16` (`15%` topo / `22%` base / `12%` direita) e normalização `-14 LUFS` no CI.

### Remotion 2D (100% Código)

| Skill | Estética | Uso Ideal |
| :--- | :--- | :--- |
| `tipografia-cinetica-brutalista` | Letras gigantes, faixas diagonais, alto contraste | Alertas, notícias rápidas, ganchos fortes |
| `lousa-de-giz` | Quadro-negro texturizado, SVGs desenhados ao vivo | Aulas, explicativos, utilidade pública |
| `canvas-fluxograma` | Mapa estilo Miro/n8n com zoom nos nós e conexões | Automações, Swarm, arquiteturas de IA |
| `editorial-consultoria` | Diagrama radial preto/branco + tipografia serifada | B2B, estratégia, frameworks executivos |
| `estilo-mosaico-editorial` | Grade 2x2 ou 2x3 simultânea + manchete na base | Curadoria, "Top 6", portfólio e comparativos |

### Remotion 3D (`@remotion/three` + `--gl=swangle`)

| Skill | Estética | Uso Ideal |
| :--- | :--- | :--- |
| `previs-3d` | Animatics e bloqueio de câmera em 24fps | Planejamento cinematográfico |
| `voxel-3d` | Diorama isométrico em blocos + HUD opcional | Construção passo a passo, gamificação |

### Modo Híbrido (Arte/Clipes IA + Câmera e Acabamento Remotion)

| Skill | Estética | Uso Ideal |
| :--- | :--- | :--- |
| `hq-pop-art` | Páginas de quadrinhos + câmera passeando nos quadros | Motion comics, histórias, mitologia |
| `estilo-comercial-blockbuster` | 3 atos, cortes 0,8s–1,8s, Teal & Orange, legendas amarelas | Comerciais épicos de alta retenção |
| `estilo-luxo-editorial` | Golden hour, macro suave, créditos espaçados de cinema | Campanhas premium e alto padrão |
| `estilo-macro-sensorial` | Texturas em slow-motion, match-cuts e packshot final | Produtos físicos, gastronomia, hardware |
| `estilo-comercial-humor-twist` | Quebra de expectativa, diálogo ácido ou visual mudo | Anúncios virais e criativos com humor |
| `estilo-edit-comparacao-viral` | Barra branca de meme + beat-drop glitch + cortes na batida | Comparações rápidas ("Antes vs Depois", "A vs B") |

### Exemplos rápidos de chamada (`/video`)
- **Mosaico Editorial:** `/video MODO DIRETO | Estilo: estilo-mosaico-editorial | 30s | Top 6 automações com IA`
- **Comercial Blockbuster:** `/video MODO DIRETO | Estilo: estilo-comercial-blockbuster | 30s | Comercial Iamazing Consultoria`
- **Edit Comparação Viral:** `/video MODO DIRETO | Estilo: estilo-edit-comparacao-viral | 20s | Planilha manual vs Agente de IA`

---

## 🚀 Modo de Usar (Passo a Passo)

### 1. Criar um vídeo do zero (Modo Entrevista Guiada)
Ideal quando você tem apenas uma ideia e quer ser orientado pelo estúdio.

1. Abra o projeto **Imaginário** no Antigravity e digite apenas:
   ```text
   /video
   ```
2. O **`@diretor`** vai conduzir a entrevista perguntando:
   - Tema, duração e formato (`9:16` vertical ou `16:9` horizontal).
   - **Modo de produção:** Código Puro (Remotion 2D/3D ou HyperFrames) ou Modo Híbrido (Arte IA / Google Flow + Câmera Remotion/FFmpeg).
   - **Estilo visual** (escolhendo entre os 33 estilos nativos, os 6 subestilos híbridos ou mantendo o `estilo.md` atual).
   - **Narração** (Edge TTS, Gemini TTS ou áudio próprio) e personalizações de cores, fontes e ritmo.
3. **Ponto de Parada 1 (Roteiro):** O **`@roteirista`** entrega a tabela `Tempo | Cena | No quadro`. Revise o gancho dos primeiros 3 segundos e responda `"Aprovado"` (ou peça ajustes).
4. **Produção:** O **`@audio-sync`** gera voz/legendas e o **`@dev-motion`** programa as cenas (para vídeos > 45s, você pode validar primeiro um sample de 15–20s).
5. **Ponto de Parada 2 (Preview & Render):** O **`@qa-render`** audita o projeto. Após o seu `"ok"`, o vídeo é renderizado localmente ou enviado automaticamente para o GitHub Actions.

### 2. Criar um vídeo rápido (Modo Direto)
Ideal quando você já tem o roteiro, uma notícia ou todas as definições prontas. Basta mandar tudo junto com `/video`:

```text
/video
MODO DIRETO — Tema: Como funciona o Swarm de 5 agentes
Duração: 35s | Formato: 9:16 | Motor: Remotion
Estilo: estilo-canvas-fluxograma (Light Mode Miro com zoom nos nós 01/05 a 05/05)
```

```text
/video
MODO DIRETO — Tema: 4 pilares de governança de IA para empresas
Duração: 40s | Formato: 9:16 | Motor: Remotion
Estilo: estilo-editorial-consultoria (Diagrama Radial com Playfair Display)
```

```text
/video
MODO DIRETO — Tema: Construindo uma arquitetura de IA em blocos
Duração: 30s | Formato: 9:16 | Motor: Remotion 3D (@remotion/three)
Estilo: estilo-voxel-3d (Diorama Isométrico com PixelHudOverlay e InstancedMesh)
```

O Swarm reconhece automaticamente a skill do estilo citado, pula as perguntas já respondidas e avança direto para áudio, legendas, código e render (`--gl=swangle` no CI quando 3D).

### 3. Usar o Modo Híbrido (Google Flow + Remotion/FFmpeg)
- Ao rodar `/video`, informe que deseja o **Modo Híbrido (Model Engine)**.
- O **`@roteirista`** gera o roteiro e os **prompts auto-contidos por cena** (em inglês + tradução PT-BR, com lente, iluminação e continuidade de *End-Frame Linking*).
- Gere os clipes brutos no Google Flow e salve-os no projeto.
- O **`@dev-motion`** e o **`@qa-render`** tratam os clipes como *material bruto*, aplicando cortes no ritmo certo, narração, SFX e legendas dinâmicas dentro das *safe zones*.

### 4. Pedir ajustes pontuais sem reiniciar o projeto
Você pode chamar qualquer agente pelo nome diretamente no chat:
- **Roteiro/Ritmo:** `@roteirista, deixe o gancho mais agressivo e reduza o vídeo para 30s.`
- **Visual/Estilo:** `@dev-motion, troque o estilo para Amber Noir e aumente a fonte da legenda.`
- **Áudio/Voz:** `@audio-sync, acelere a narração em +6% e reextraia o JSON de legendas.`
- **Capa/Thumbnail:** `@diretor, gere a thumbnail 9:16 deste vídeo usando a skill thumbnail.`

### 5. Baixar o `.mp4` pronto (Render na Nuvem via GitHub Actions)
Quando o sandbox do Antigravity estiver sem internet, o Swarm atualiza o `render-target.json` e faz o `git push` automaticamente:

1. Aguarde ~2 a 4 minutos após a confirmação do push.
2. Abra o repositório `Bavos/imaginario-edicao-e-criacao-de-videos` no celular ou PC.
3. Acesse a aba **Actions** e toque na execução verde mais recente de **Render Remotion**.
4. Role até **Artifacts** e clique no arquivo para baixar o `.mp4` final (`1080p`, `-14 LUFS`).

> **Disparo manual (opcional):** Se quiser re-renderizar um vídeo antigo, vá em **Actions → Render Remotion → Run workflow**, selecione a branch `setup/workspace-inicial` e informe `composition_id` e `output_name`.

### 6. Personalizar seu padrão visual
- Edite `referencia-de-estilo/estilo.md` para mudar suas cores, fontes, ritmo e voz padrão (a trava `PRECISO DE VOCÊ` impede qualquer agente de sobrescrever esse arquivo sem sua autorização).
- Salve personagens, cenários e objetos recorrentes em `assets/biblioteca/` para manter consistência visual em séries e canais *faceless*.

---

## 🤝 Como Contribuir

Contribuições são muito bem-vindas! Leia [`CONTRIBUTING.md`](./CONTRIBUTING.md) para o fluxo de PRs e regras técnicas (determinismo 100%, Safe Zones e `-14 LUFS`), e o [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md).

## 🔐 Segurança

Para reportar vulnerabilidades com responsabilidade, consulte [`SECURITY.md`](./SECURITY.md).

## 📄 Licença

Este projeto é distribuído sob a licença **[MIT](./LICENSE)** — Copyright (c) 2026 **Imaginário Estúdio de Vídeos**.

> **Nota sobre terceiros:** o código, workflows e skills autorais do Imaginário são MIT, mas dependências externas como o **Remotion** possuem licença própria. Consulte [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) para os detalhes sobre Remotion, HyperFrames, `agy-fast` e `.agent/skills/vendor/`.

