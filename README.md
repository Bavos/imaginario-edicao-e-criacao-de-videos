# Imaginário Edição e Criação de Vídeos (`meu-estudio`)

Workspace oficial da ferramenta **Imaginário Edição e Criação de Vídeos** para produção de vídeo programático no **Google Antigravity**, integrando **Remotion**, **HyperFrames**, **Edge TTS**, **Whisper** e **FFmpeg**.

## Estrutura do Workspace

```text
meu-estudio/
├── .agent/
│   ├── rules/
│   │   └── diretor-video.md          # Persona, regras 1–4 (HITL) e Protocolo de Entrevista
│   └── workflows/
│       └── criar-video.md            # Workflow /criar-video em 6 fases
├── referencia-de-estilo/
│   ├── estilo.md                     # Folha de estilo padrão editável (Quadro Branco)
│   └── catalogo-estilos.md           # Catálogo técnico de 9 estilos visuais
├── engines/
│   ├── remotion-studio/              # Vídeos explicativos, YouTube 16:9, gráficos complexos
│   └── hyperframes-studio/           # Reels/Shorts 9:16, tipografia cinética e lotes
├── assets/
│   ├── audio/                        # Narrações (Edge TTS ou gravadas)
│   ├── legendas/                     # JSONs de timestamps por palavra (Whisper)
│   └── sfx/                          # Efeitos sonoros (whoosh, cliques)
└── exportacao/                       # Renderizações finais (.mp4)
```

## Setup Local Rápido

### 1. Pré-requisitos de sistema e áudio
- **Node.js 22+**
- **FFmpeg**, **Edge TTS** e **Whisper**:

```bash
# Ubuntu / Debian
sudo apt-get update && sudo apt-get install -y ffmpeg
pipx install edge-tts
pipx install openai-whisper

# macOS (Homebrew)
# brew install ffmpeg pipx
# pipx install edge-tts && pipx install openai-whisper
```

### 2. Instalar os motores de vídeo

```bash
# Remotion Studio
npm --prefix engines/remotion-studio install

# HyperFrames Studio
npm --prefix engines/hyperframes-studio install
npm --prefix engines/hyperframes-studio run doctor
```

### 3. Como usar
1. Abra a pasta `meu-estudio` no **Google Antigravity**.
2. Dispare o workflow `/criar-video` para iniciar o pipeline guiado em 6 fases com aprovação de roteiro e preview antes de renderizar.
