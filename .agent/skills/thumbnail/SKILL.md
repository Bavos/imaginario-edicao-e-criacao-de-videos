---
name: thumbnail
description: >-
  Gera capas/thumbnails de alto impacto alinhadas ao vídeo do workspace meu-estudio, tanto via componente Remotion <Still> (1280x720 para 16:9 ou 1080x1920 para 9:16) quanto nativamente via subagente generate_image com Nano Banana 3 (códigos hex exatos, fontes nomeadas e fundos transparentes). Use esta skill quando o usuário pedir uma thumbnail, capa de vídeo, frame de destaque ou arte de prévia para YouTube, Reels, TikTok ou LinkedIn.
---

# Skill `thumbnail` — Capa e Thumbnail Alinhada ao Vídeo

Esta skill padroniza a criação de **capas e thumbnails de alto impacto** para qualquer projeto produzido no workspace **`meu-estudio`** (**Imaginário Edição e Criação de Vídeos**), mantendo total consistência visual com o personagem, o cenário, a paleta e o estilo escolhido em `briefing.json`, `referencia-de-estilo/estilo.md` e `referencia-de-estilo/catalogo-estilos.md`.

> **Regras de segurança:** respeite a trava `## PRECISO DE VOCÊ` antes de sobrescrever arquivos existentes ou disparar renderização/exportação em disco. Não altere `referencia-de-estilo/estilo.md` nem execute `npm install`.

---

## 1. Princípios Obrigatórios de Composição

Toda thumbnail — seja em **código (Remotion `<Still>`)** ou via **prompt de imagem** — deve obedecer a estes 4 pilares:

1. **Alto contraste imediato:** separe claramente o sujeito em primeiro plano do fundo (luz de recorte / *rim light*, sombra suave, vinheta ou contraste complementar de cor entre texto e fundo) para leitura nítida mesmo em telas pequenas de celular.
2. **Máximo de 3–4 palavras grandes:** o título da capa deve complementar (nunca repetir literalmente) o título do vídeo, usando tipografia pesada (`700`–`900`), caixa alta ou ênfase de cor em uma única palavra-chave.
3. **Regra dos terços:** posicione o ponto focal (rosto, personagem, objeto principal ou expressão) em uma interseção de terços (ex.: terço direito) e o bloco de texto no terço oposto (ex.: terço esquerdo), mantendo respiro visual amplo e zero poluição.
4. **Consistência com o vídeo:** reutilize exatamente:
   - a **paleta Hex** e a **tipografia** do `estilo_base` selecionado em `briefing.json`;
   - os ***Reference Locks*** de personagem, cenário e props existentes em `assets/biblioteca/` (quando aplicável);
   - o **gancho emocional** (`gancho_3s`) aprovado no `roteiro.md`.

---

## 2. Formatos Padrão

| Destino | Resolução | Aspecto | Safe Margin Recomendada |
| :--- | :---: | :---: | :--- |
| **YouTube / LinkedIn (`16:9`)** | `1280x720` | `16:9` | `>= 64px` nas bordas; evite texto no canto inferior direito (carimbo de duração do YouTube) |
| **Reels / TikTok / Shorts (`9:16`)** | `1080x1920` | `9:16` | Concentre título e rosto na faixa central (`3:4` / `4:5` central) para evitar cortes na grade do perfil |

---

## 3. Fluxo A — Via Componente Remotion `<Still>`

Use quando quiser controle exato de tipografia, alinhamento, cores Hex e reaproveitamento direto de componentes React/SVG do projeto.

### Regras de isolamento
- Crie o componente dentro da pasta dedicada do projeto: `engines/remotion-studio/src/projects/<projeto>/Thumbnail.tsx`.
- **Registre** um `<Still>` aditivo em `engines/remotion-studio/src/Root.tsx` sem modificar composições existentes:
  - `id="<ProjetoId>-Thumbnail-16x9"` (`width={1280}`, `height={720}`) e/ou
  - `id="<ProjetoId>-Thumbnail-9x16"` (`width={1080}`, `height={1920}`).
- **Determinismo obrigatório:** mesmo sendo um frame estático, **não** use `Math.random()` nem `Date.now()`; qualquer textura procedural ou offset deve usar `random(seed)`.
- **Pré-carregamento de fontes:** use as mesmas fontes declaradas no `theme.ts` do projeto para evitar fallback de fonte na renderização.

### Estrutura base recomendada

```tsx
import React from "react";
import { AbsoluteFill } from "remotion";

export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0F19", // substituir pelo token cores.fundo do projeto
        fontFamily: "Inter, sans-serif", // substituir pelo token letras.titulo
        padding: 64,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Terço esquerdo: gancho textual (máx. 3–4 palavras grandes) */}
      <div style={{ width: "54%", zIndex: 2 }}>
        <h1
          style={{
            fontSize: 108,
            lineHeight: 0.94,
            fontWeight: 900,
            color: "#FFFFFF",
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            textShadow: "0 8px 32px rgba(0,0,0,0.55)",
          }}
        >
          ERRO <span style={{ color: "#F59E0B" }}>FATAL</span> NO VÍDEO
        </h1>
      </div>

      {/* Terço direito: personagem/prop de assets/biblioteca/ ou elemento visual do vídeo */}
      <div style={{ width: "42%", display: "flex", justifyContent: "center" }}>
        {/* Inserir SVG/componente reutilizado ou imagem com alto contraste e rim light */}
      </div>
    </AbsoluteFill>
  );
};
```

> **Renderização:** **não** execute render em disco no sandbox sem autorização. Quando o usuário solicitar exportar o PNG (`exportacao/<projeto>-thumb.png`), acione **`## PRECISO DE VOCÊ`** antes de rodar `npx remotion still src/index.ts <ProjetoId>-Thumbnail-16x9 exportacao/<projeto>-thumb.png`.

---

## 4. Fluxo B — Via Nano Banana 3 (`generate_image` Nativo do Antigravity)

Use como fluxo padrão para gerar capas e thumbnails de nível de produção diretamente no Antigravity usando o subagente nativo **`generate_image`** (alimentado pelo **Nano Banana 3** em contas pessoais — consulte `.agent/skills/nano-banana-3/SKILL.md`).

### Diferenciais obrigatórios do Nano Banana 3 no prompt
1. **Códigos Hex exatos:** informe literalmente os tokens de cor do projeto (`#090E1A`, `#FACC15`, `#2563EB`, `#EF4444`, etc.) em vez de descrições vagas de cor.
2. **Fontes nomeadas:** quando o texto for renderizado diretamente na capa pelo Nano Banana 3, declare o nome exato da fonte e peso (ex.: `Montserrat ExtraBold`, `Space Grotesk Bold`, `Inter Black`, `Playfair Display Bold`).
3. **Fundos transparentes nativos:** quando quiser compor o personagem/ícone em camadas separadas sobre um `<Still>` do Remotion ou HTML do HyperFrames, gere o sujeito com `isolated on a true transparent background (alpha channel PNG), no solid backdrop`.
4. **Trava de consistência (`ImagePaths`):** passe até 3 imagens de referência (ex.: frame do vídeo, sprite do avatar ou *Reference Lock* de `assets/biblioteca/`) em `ImagePaths` para manter identidade visual idêntica.
5. **AspectRatio exato:** `16:9` (YouTube/LinkedIn) ou `9:16` (Reels/TikTok/Shorts).

### Estrutura obrigatória do prompt
1. **Entregue sempre (quando apresentar ao usuário ou documentar):**
   - **Prompt em inglês** (alta aderência visual, hex exatos e fonte nomeada);
   - **Tradução em PT-BR** (revisão rápida pelo usuário);
   - **Texto da capa** (máximo **3–4 palavras** com indicação do Hex da palavra de destaque).
2. **Elementos obrigatórios no prompt:**
   - Sujeito principal + expressão facial/ação clara + consistência via `ImagePaths` com o *Reference Lock* do vídeo;
   - Regra dos terços (`subject positioned on the right third, clean negative space on the left third for bold headline text`);
   - Estilo visual idêntico ao `estilo_base` do vídeo com **códigos Hex exatos**;
   - Tipografia em **fonte nomeada** (ou `NO text, NO letters` se a tipografia for aplicada depois via código);
   - Iluminação de alto contraste (`dramatic rim light, high contrast foreground-background separation, crisp focus`) e exclusão de ruído (`no watermarks, no small unreadable text, no cluttered background`).

### Template (`generate_image` — Nano Banana 3)

```markdown
- **Ferramenta:** `generate_image` (Nano Banana 3) | **AspectRatio:** `16:9` ou `9:16` | **ImagePaths:** `[<referência opcional>]`
- **Texto sugerido (máx. 3–4 palavras):** `"<FRASE CURTA>"` (fonte `<Nome da Fonte + Peso>`, destaque em `<#HEX>`)
- **Prompt (EN):** `<Estilo visual exato do vídeo>, <personagem/objeto consistente com a referência e expressão forte> positioned on the right third following the rule of thirds. Bold headline "<FRASE CURTA>" on the left third set in <Nome da Fonte + Peso> (#FFFFFF with key word in <#HEX_DESTAQUE>, crisp drop shadow <#HEX_SOMBRA>). Background <#HEX_FUNDO> with vibrant focal accent <#HEX_ACENTO>, dramatic rim light, high contrast foreground-background separation, ultra-sharp focal subject, clean uncluttered background. No watermarks, no blurry artifacts, no small unreadable micro-text.`
- **Tradução (PT-BR):** `<tradução fiel do prompt acima>`
```

---

## 5. Checklist de QA da Thumbnail

- [ ] Resolução correta (`1280x720` ou `1080x1920`) e respeito às zonas seguras (sem texto no canto inferior direito no YouTube).
- [ ] Texto com **no máximo 3–4 palavras**, legível em tamanho reduzido (simulação de miniatura ~`320px` de largura).
- [ ] Contraste forte entre fundo, personagem e texto.
- [ ] Regra dos terços aplicada (ponto focal e texto em terços opostos).
- [ ] Consistência visual total com o vídeo (`estilo_base`, paleta, tipografia e *Reference Locks* de `assets/biblioteca/`).
- [ ] Trava `## PRECISO DE VOCÊ` respeitada antes de sobrescrever ou gravar qualquer imagem em `exportacao/`.
