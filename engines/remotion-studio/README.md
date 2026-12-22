# Remotion Studio (`engines/remotion-studio`)

Motor recomendado para **vídeos explicativos, YouTube `16:9`, gráficos complexos e cenas longas**.

## Instalação (quando houver acesso à rede)
```bash
npm install
```

## Comandos
- **Preview local**: `npm run dev`
- **Checar tipos**: `npm run typecheck`
- **Render 16:9**: `npm run render:horizontal`
- **Render 9:16**: `npm run render:vertical`

> O `publicDir` está configurado para `../../assets`, permitindo carregar áudios (`staticFile("audio/<projeto>.mp3")`), legendas (`legendas/<projeto>.json`) e efeitos sonoros (`staticFile("sfx/whoosh.mp3")`) diretamente da raiz do estúdio.
