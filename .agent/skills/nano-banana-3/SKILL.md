---
name: nano-banana-3
description: >-
  Gera visuais de nível de produção diretamente no Google Antigravity usando o subagente nativo generate_image com Nano Banana 3 (fundos transparentes nativos, códigos hex exatos, fontes nomeadas, ícones customizados, ilustrações, sprites de avatar, thumbnails e elementos de UI prontos para uso no projeto). Use esta skill sempre que precisar gerar ou editar imagens para vídeos Remotion/HyperFrames, capas, ícones, ilustrações ou interfaces.
---

# Skill `nano-banana-3` — Geração de Visuais de Produção (Nano Banana 3)

O subagente nativo de geração de imagens do Google Antigravity (**ferramenta `generate_image`**) agora opera com **Nano Banana 3** em contas pessoais. Esta skill define o padrão oficial para gerar ativos prontos para produção e inserção direta em projetos de vídeo (**Remotion** e **HyperFrames**), capas/thumbnails e interfaces web.

---

## 1. Capacidades Nativas do Nano Banana 3

Explore explicitamente estes 4 diferenciais nos prompts enviados a `generate_image`:

1. **Fundos transparentes nativos (`transparent background`):**
   - Peça diretamente `isolated on a true transparent background (alpha channel PNG), no solid backdrop, no rectangular frame, no floor shadow` para gerar **ícones customizados, sprites de avatar, adesivos, mascotes, props e elementos de UI** prontos para sobreposição imediata via `<Img src={staticFile(...)} />` ou `<img>` sem precisar de recorte manual.
   - *Validação rápida recomendada:* confirme o canal alfa (`RGBA` e pixel de canto com `alpha == 0`) antes de incorporar em composições críticas.
2. **Códigos Hex exatos (`#RRGGBB`):**
   - Informe diretamente os tokens exatos da marca ou do `estilo.md` / `briefing.json` no prompt (ex.: `primary background #090E1A, crisp outline #0F172A, highlight accent #FACC15, CTA button #2563EB, approval green #10B981`).
3. **Fontes nomeadas (`named fonts`):**
   - Quando a imagem precisar de tipografia embutida (capas, thumbnails, selos, badges, cards de UI), especifique o nome exato da fonte e peso (ex.: `bold headline set in Montserrat ExtraBold`, `clean UI labels in Inter SemiBold`, `editorial serif in Playfair Display Bold`, `technical HUD labels in Space Grotesk Bold`).
   - Quando o texto for animado por código (Remotion/HyperFrames), mantenha `NO text, NO letters, NO watermarks` no prompt da cena.
4. **Consistência visual por referência (`ImagePaths`):**
   - Passe até **3 imagens de referência** em `ImagePaths` (ex.: primeira cena, sprite-base do avatar ou *Reference Lock* de `assets/biblioteca/`) para travar rosto, figurino, paleta, traço e proporções ao longo de todas as cenas ou poses.

---

## 2. Parâmetros da Ferramenta `generate_image`

- **`Prompt`:** escreva em **inglês** (máxima aderência de estilo, hex, fontes e transparência), estruturado em blocos claros: `[Asset Type & Style]`, `[Subject & Action]`, `[Exact Hex Palette]`, `[Typography / Named Font ou No Text]`, `[Composition & Safe Zone]`, `[Background: Transparent ou Full-bleed]`.
- **`ImageName`:** `snake_case`, minúsculas, máx. 3 palavras (ex.: `avatar_01_hook`, `icone_escudo_mint`, `capa_camaleao`).
- **`AspectRatio`:** escolha o formato exato do destino:
  - `16:9` — YouTube, capas horizontais, cenas `1920x1080`;
  - `9:16` — Reels, TikTok, Shorts `1080x1920`;
  - `3:4` ou `1:1` — sprites de avatar (cintura para cima), ícones customizados, badges e props isolados;
  - `4:3` / `3:2` / `2:3` — cards editoriais e ilustrações de apoio.
- **`ImagePaths`:** lista opcional de caminhos absolutos (máx. 3) para edição, combinação ou trava de consistência visual.

---

## 3. Templates Prontos por Caso de Uso

### A. Ícones Customizados, Props e Sprites de Avatar (Fundo Transparente)
```text
Flat modern 2D vector illustration of <sujeito/ícone/pose>, crisp outlines in #0F172A, smooth cel-shaded fills using exact hex palette (#2563EB, #FACC15, #10B981). Clean silhouette isolated on a true transparent background (alpha channel PNG), no solid backdrop, no border, no drop shadow box, no text.
```

### B. Ilustrações de Cena para Vídeo (`16:9` ou `9:16`)
```text
<Estilo visual exato (ex.: vibrant 2.5D papercraft diorama / isometric blueprint / editorial flat)>, <sujeito e ação> positioned in the upper two-thirds of the frame, leaving clean uncluttered negative space in the bottom third for subtitles. Exact brand palette: background #FFFDF7, accents #7C3AED and #FACC15, dark ink #0F172A. Full-bleed artwork, clean top-left corner, NO text, NO letters, NO UI cards, NO watermarks.
```

### C. Capas, Thumbnails e Visuais de UI com Tipografia (Fontes Nomeadas + Hex)
```text
High-contrast YouTube thumbnail / UI visual in <estilo visual>. Subject on the right third, bold headline "<3-4 PALAVRAS>" on the left third set in Montserrat ExtraBold (#FFFFFF with key word in #FACC15, subtle dark drop shadow #0F172A). Background #090E1A with subtle accent glow #38BDF8. Clean margins, legible at small mobile size, no watermarks, no extra unreadable micro-text.
```

---

## 4. Integração Direta no Workspace `meu-estudio`

1. **Prioridade nativa:** prefira `generate_image` (Nano Banana 3) como gerador padrão para ícones, ilustrações, sprites, capas e elementos de UI — sem depender de APIs externas pagas ou trava de upload manual do Google Flow (que permanece dedicada a clipes de vídeo `.mp4`).
2. **Onde copiar os ativos gerados:**
   - **Remotion:** salve/copie em `engines/remotion-studio/public/assets/<projeto>/` **e** espelhe em `assets/<projeto>/` (e mantenha o passo de espelhamento no `.github/workflows/render-remotion.yml`, já que `remotion.config.ts` usa `publicDir: "../../assets"`).
   - **HyperFrames:** salve/copie em `engines/hyperframes-studio/<projeto>/img/`.
   - **Capas/Thumbnails finais:** salve em `exportacao/capa-<projeto>.png`.
   - **Biblioteca reutilizável:** salve *Reference Locks* aprovados em `assets/biblioteca/`.
3. **Boas práticas em lote (múltiplas cenas/poses):**
   - Gere **1 ativo por vez** quando precisar encadear referência (`ImagePaths`) e mantenha pausa curta em lotes longos para evitar `HTTP 429`.
   - Inspecione o resultado visualmente (`view_file` ou preview retornado) antes de renderizar.
   - Nunca substitua ativos ausentes por placeholders `.svg` genéricos sem autorização explícita.
