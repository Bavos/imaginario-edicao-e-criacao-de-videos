# HyperFrames Studio (`engines/hyperframes-studio`)

Motor recomendado para **Reels/Shorts `9:16`, cortes dinâmicos, tipografia cinética e produção em lote**.

## Instalação (quando houver acesso à rede)
```bash
npm install
npx hyperframes doctor
```

## Comandos
- **Preview local**: `npm run dev`
- **Lint da composição**: `npm run lint`
- **Validação visual/layout (`check`)**: `npm run check`
- **Render 9:16**: `npm run render`

## Estrutura
- `index.html`: composição principal `1080x1920` com timeline determinística em `window.__timelines["main"]` e legenda sincronizada palavra por palavra.
- `compositions/`: subcomposições modulares em `<template>` montáveis via `data-composition-src`.
