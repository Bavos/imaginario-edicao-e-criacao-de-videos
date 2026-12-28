# Catálogo Técnico de Estilos Visuais (34 Presets + Modo Híbrido) — `meu-estudio`

Referência completa de implementação em código (**Remotion 2D**, **Remotion 3D com `@remotion/three`** e **HyperFrames**) para os **34 presets visuais nativos** suportados pelo estúdio, além da seção dedicada ao **Modo Híbrido (Arte/Clipes IA + Câmera e Acabamento Remotion)** com **11 subestilos/skills**. Cada entrada especifica **Paleta (Hex)**, **Tipografia**, **Física/Movimento** (100% determinística via `frame`/`timeSec`, `spring`, `interpolate` com `clamp` e `noise2D` — zero `Math.random()`), **Técnica em Código (CSS/SVG/Canvas/Three.js)** e **Melhor uso**.

---

## Categoria A — Explicativo & Técnico (6 estilos)

### 1. Quadro Branco (Whiteboard)
- **Identificador (`estilo_base`)**: `quadro_branco`
- **Paleta (Hex)**:
  - Fundo: `#F5F5F0` (papel off-white fosco)
  - Primário (tinta): `#1A1A1A`
  - Secundário (grade/rascunho): `#D8D6CE`
  - Destaque: `#E63946` (marcador vermelho) e `#2563EB` (marcador azul / legenda ativa)
- **Tipografia**:
  - Título: `"Caveat"` (700) ou `"Plus Jakarta Sans"` (800)
  - Corpo: `"Inter"` (500)
- **Física/Movimento**:
  - Entradas com mola (`spring({ frame, fps, config: { damping: 12, stiffness: 120, mass: 1 } })`).
  - Câmera 2D contínua (`translate3d` + `scale`) passeando por canvas amplo, ou cortes em chicote rápido (`chicote_rapido`, 6–8 frames).
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Contornos SVG com `stroke: #1A1A1A`, `stroke-width: 3`–`4`, `stroke-linecap: "round"`, `fill: "none"`.
  - Desenho progressivo via `stroke-dasharray` e `stroke-dashoffset` interpolado com `clamp` de `length` até `0`.
  - Textura orgânica sutil com `<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" />` + `<feDisplacementMap scale="1.5" />`.
- **Melhor uso**: Vídeos educacionais, explicação de conceitos passo a passo, aulas e storytelling didático no YouTube (`16:9`).

---

### 2. Planta Técnica (Blueprint / CAD)
- **Identificador (`estilo_base`)**: `planta_tecnica`
- **Paleta (Hex)**:
  - Fundo: `#0A2463` (azul cobalto profundo)
  - Grade/Subgrade: `#1E3A8A` e `#1D4ED8`
  - Primário (linhas CAD): `#E0F2FE` (branco-azulado técnico)
  - Destaque (cotas/alertas): `#38BDF8` (ciano) e `#FACC15` (amarelo engenharia)
- **Tipografia**:
  - Título: `"Space Grotesk"` ou `"Rajdhani"` (700, caixa alta, tracking `0.06em`)
  - Corpo / cotas: `"JetBrains Mono"` (500, `font-variant-numeric: tabular-nums`)
- **Física/Movimento**:
  - Traçado técnico preciso com desaceleração linear/exponencial (`interpolate(..., { extrapolateRight: 'clamp' })`), sem quiques exagerados.
  - Varredura de régua/eixo XY e zoom-in cirúrgico em nós estruturais.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Grade milimetrada em CSS com `background-image: linear-gradient(rgba(224,242,254,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(224,242,254,0.08) 1px, transparent 1px)` em múltiplos de `20px` e `100px`.
  - Linhas de cota SVG com `stroke-dasharray: 6 4`, marcadores `<marker>` de seta técnica e desenho progressivo via `stroke-dashoffset`.
- **Melhor uso**: Arquitetura de sistemas, engenharia, diagramas de infraestrutura, tutoriais técnicos e análises de hardware/software.

---

### 3. Isométrico 2.5D
- **Identificador (`estilo_base`)**: `isometrico`
- **Paleta (Hex)**:
  - Fundo: `#EEF2F7` (claro técnico) ou `#0F172A` (dark mode arquitetônico)
  - Face topo: `#FFFFFF` / `#38BDF8`
  - Faces laterais (esquerda/direita): `#CBD5E1` / `#94A3B8` (luz a 45° superior esquerdo)
  - Destaque: `#6366F1` (índigo) e `#F59E0B` (âmbar)
- **Tipografia**:
  - Título: `"Space Grotesk"` ou `"Plus Jakarta Sans"` (700)
  - Corpo / métricas: `"Inter"` (500) e `"JetBrains Mono"` (500)
- **Física/Movimento**:
  - Construção modular em cascata (stagger determinístico de 3–5 frames): blocos descem no eixo Z (`translateY` de `-40px` a `0`) com `spring({ damping: 16, stiffness: 140 })`.
  - Flutuação senoidal determinística (`Math.sin(frame / 20) * 4px`) em nós elevados.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Projeção isométrica em CSS (`transform: rotateX(60deg) rotateZ(-45deg)`) ou vetores SVG em grade de `30°` (`cos(30°) = 0.866`, `sin(30°) = 0.5`).
  - Três tons fixos por bloco sólido + `filter: drop-shadow(0 18px 20px rgba(15, 23, 42, 0.14))`.
- **Melhor uso**: Fluxos de dados em nuvem, arquitetura de microsserviços, logística, cadeias produtivas e comparativos de infraestrutura.

---

### 4. Desmontado (Exploded View / Engenharia)
- **Identificador (`estilo_base`)**: `desmontado`
- **Paleta (Hex)**:
  - Fundo: `#F8FAFC` (estúdio limpo) ou `#111827` (cinza grafite)
  - Primário (peças): `#1E293B` / `#E2E8F0`
  - Secundário (eixos/linhas guia): `#94A3B8`
  - Destaque (componente ativo): `#F97316` (laranja industrial) e `#0EA5E9` (azul ciano)
- **Tipografia**:
  - Título: `"Plus Jakarta Sans"` (800)
  - Rótulos / callouts: `"JetBrains Mono"` (600, caixa alta)
- **Física/Movimento**:
  - Expansão axial sincronizada: camadas se afastam ao longo de vetores diagonais (`translate3d(dx * p, dy * p, 0)`) com `spring({ damping: 18, stiffness: 110 })`, seguida de destaque sequencial de cada peça.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Camadas empilhadas com `perspective(1200px)` + `transform-style: preserve-3d`.
  - Linhas tracejadas de alinhamento (`stroke-dasharray: 4 4`) conectando cada peça à sua posição de montagem + callouts numerados com `stroke-dashoffset`.
- **Melhor uso**: Demonstração de produtos, anatomia de hardware/software, decomposição de camadas (camadas de segurança, stack de IA).

---

### 5. Infográfico Editorial (Estilo Vox / Kurzgesagt)
- **Identificador (`estilo_base`)**: `infografico_editorial`
- **Paleta (Hex)**:
  - Fundo: `#FFFDF7` (creme editorial) ou `#0D1B2A` (azul noturno profundo)
  - Primário: `#1B263B` / `#F8FAFC`
  - Destaques harmônicos: `#FF595E` (coral), `#FFCA3A` (amarelo), `#8AC926` (verde), `#1982C4` (azul)
- **Tipografia**:
  - Título: `"Outfit"` ou `"Plus Jakarta Sans"` (800, tracking `-0.02em`)
  - Corpo / dados: `"Inter"` (500/600) e `"JetBrains Mono"` para eixos
- **Física/Movimento**:
  - Morphing suave de gráficos (barras, linhas, pizza), contadores numéricos interpolados com `clamp` e entradas com `spring({ damping: 14, stiffness: 130 })`.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Vetores flat geométricos com bordas arredondadas (`rx`, `ry`), sombras suaves por gradiente linear (`<linearGradient>`) e gráficos SVG animados via `stroke-dashoffset` e `scaleY` ancorado na base (`transform-origin: bottom`).
- **Melhor uso**: Vídeo-ensaios, jornalismo de dados, ciência, economia e storytelling explicativo de alta retenção.

---

### 6. Lousa Escolar (Chalkboard)
- **Identificador (`estilo_base`)**: `lousa_escolar`
- **Paleta (Hex)**:
  - Fundo: `#1B3022` (verde-musgo lousa) ou `#1C1F24` (ardósia escura)
  - Giz principal: `#F1F5F9`
  - Giz colorido: `#FDE047` (amarelo), `#FCA5A5` (rosa giz), `#7DD3FC` (azul giz)
- **Tipografia**:
  - Título: `"Fredericka the Great"` ou `"Caveat"` (700)
  - Corpo: `"Patrick Hand"` ou `"Inter"` (500)
- **Física/Movimento**:
  - Desenho à mão livre em ritmo didático (`stroke-dashoffset`), sublinhados duplos e apagamento por varredura horizontal (`clip-path: inset(...)`).
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Textura de pó de giz no fundo via `<feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />` com baixa opacidade (`0.08`).
  - Traços SVG com `<feTurbulence baseFrequency="0.08" />` + `<feDisplacementMap scale="2.2" />` para simular porosidade do giz na lousa.
- **Melhor uso**: Aulas rápidas, matemática, finanças pessoais, física e explicações estilo professor particular.

---

## Categoria B — Arte & Ilustração (6 estilos)

### 7. Papel Recortado (Papercut / Camadas com Sombra)
- **Identificador (`estilo_base`)**: `papel_recortado`
- **Paleta (Hex)**:
  - Fundo: `#FAF3E0` (papel creme)
  - Camadas de papel: `#E76F51` (terracota), `#2A9D8F` (verde-petróleo), `#E9C46A` (mostarda), `#264653` (azul profundo)
  - Texto primário: `#1F2933`
- **Tipografia**:
  - Título: `"Fraunces"` ou `"Outfit"` (800)
  - Corpo: `"DM Sans"` ou `"Inter"` (500)
- **Física/Movimento**:
  - Paralaxe determinística entre camadas (`translateX/Y` proporcional ao `z-index`).
  - Entrada tipo pop-up de livro infantil (`rotateX` / `scale` partindo da base com `spring({ damping: 14, stiffness: 110 })`).
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Sem contorno preto (`stroke: none`); profundidade exclusivamente por camadas e `filter: drop-shadow(0 4px 6px rgba(0,0,0,0.16)) drop-shadow(0 12px 24px rgba(0,0,0,0.12))`.
  - Fibra de papel via overlay SVG noise (`opacity: 0.06`, `mix-blend-mode: multiply`) + borda clara (`inset 0 1px 0 rgba(255,255,255,0.45)`).
- **Melhor uso**: Storytelling institucional, marcas sustentáveis, fábulas, cultura e narrativas humanizadas.

---

### 8. Nanquim (Sumi-e / Traço Orgânico)
- **Identificador (`estilo_base`)**: `nanquim`
- **Paleta (Hex)**:
  - Fundo: `#F4EFE6` (papel arroz)
  - Tinta principal: `#111111` e lavagens `#3A3A3A` / `#7A7A7A`
  - Destaque (selo hanko): `#C1121F` (vermelho vermelhão)
- **Tipografia**:
  - Título: `"Shippori Mincho"` ou `"Playfair Display"` (700/800)
  - Corpo: `"Noto Serif"` ou `"Inter"` (400/500)
- **Física/Movimento**:
  - Revelação fluida por máscara (`clip-path` / `<mask>` SVG) com desaceleração orgânica (`Easing.bezier(0.22, 1, 0.36, 1)`).
  - Pausas dramáticas de 8–12 frames seguidas de golpes rápidos de pincel.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Pinceladas caligráficas como `<path>` preenchidos com espessura variável.
  - Filtro SVG `<feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" />` + `<feDisplacementMap scale="4" />` + manchas de aguada com `radial-gradient` e `mix-blend-mode: multiply`.
- **Melhor uso**: Filosofia, história, artes marciais, documentários reflexivos e narrativas poéticas.

---

### 9. Vitral (Stained Glass)
- **Identificador (`estilo_base`)**: `vitral`
- **Paleta (Hex)**:
  - Chumbo estrutural: `#141418`
  - Vidros translúcidos: `#1D4ED8` (safira), `#DC2626` (rubi), `#D97706` (âmbar), `#059669` (esmeralda), `#7C3AED` (ametista)
  - Luz incidente: `#FEF3C7`
- **Tipografia**:
  - Título: `"Cinzel"` ou `"Playfair Display"` (700, tracking `0.06em`)
  - Corpo: `"Inter"` ou `"Lora"` (500, dentro de medalhões escuros com borda `#D97706`)
- **Física/Movimento**:
  - Acendimento sequencial de painéis (`brightness(0.4)` → `brightness(1.15)`).
  - Varredura lenta de raios solares cruzando o quadro via `translateX` interpolado.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Células Voronoi/arcos góticos separadas por `stroke: #141418`, `stroke-width: 5`–`8`.
  - Gradientes translúcidos internos + feixes de luz em `mix-blend-mode: screen` (`opacity: 0.25`).
- **Melhor uso**: Mitologia, lore de jogos, arte sacra/medieval, lançamentos épicos e intros cinematográficas.

---

### 10. Tinta a Óleo / Pincelada Texturizada
- **Identificador (`estilo_base`)**: `tinta_oleo`
- **Paleta (Hex)**:
  - Fundo tela: `#231F20` ou `#EDE0D4`
  - Pigmentos ricos: `#9B2226` (carmim), `#CA6702` (ocre), `#005F73` (azul prússia), `#E9D8A6` (creme luz)
- **Tipografia**:
  - Título: `"Cormorant Garamond"` ou `"Playfair Display"` (700, itálico expressivo)
  - Corpo: `"Lora"` ou `"Inter"` (500)
- **Física/Movimento**:
  - Transições lentas e majestosas (cross-dissolve pictórico, `pan` suave de 2%–5% em imagens/camadas com `clamp`).
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Textura de tela de linho + relevo de impasto simulado com `<feTurbulence baseFrequency="0.04" numOctaves="3" />` + `<feSpecularLighting lighting-color="#FFF8E7" specularExponent="20">` e `contrast(1.12) saturate(1.18)`.
- **Melhor uso**: Biografias, história da arte, storytelling clássico, marca pessoal de luxo e ensaios culturais.

---

### 11. Anime Anos 80 / Retro Cel-Shading
- **Identificador (`estilo_base`)**: `anime_anos_80`
- **Paleta (Hex)**:
  - Fundo noturno: `#120D26` a `#2B194D`
  - Highlights cel: `#F8F4E3`
  - Destaques: `#FF3B7F` (magenta neon), `#00E5FF` (ciano elétrico), `#FFB703` (dourado retrô)
  - Sombras cel: `#1E1B3A`
- **Tipografia**:
  - Título: `"Chakra Petch"` ou `"Barlow Condensed"` (800, itálico, caixa alta, contorno escuro)
  - Corpo: `"Inter"` ou `"Plus Jakarta Sans"` (600)
- **Física/Movimento**:
  - Animação em "twos" (quantização determinística `Math.floor(frame / 2) * 2` a `12fps`/`15fps` para ilustrações) sobre câmera a `30fps`.
  - Impact frames curtos (1–2 frames de flash) e zoom-in dramático (`scale: 1 -> 1.12`).
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Lineart `#1A102B` (`stroke-width: 1.5`–`2`) + cel shading rígido em 2 níveis.
  - Bloom (`drop-shadow(0 0 12px rgba(255,59,127,0.55))`), aberração cromática (`text-shadow: -1.5px 0 #00E5FF, 1.5px 0 #FF3B7F`), speedlines radiais SVG e grão 35mm (`opacity: 0.08`).
- **Melhor uso**: Cultura pop, games, tecnologia nostálgica, músicas/trailers e ganchos virais de alta energia.

---

### 12. HQ / Quadrinhos Pop Art (Halftone)
- **Identificador (`estilo_base`)**: `hq_pop_art`
- **Paleta (Hex)**:
  - Fundo papel: `#FFFDF0`
  - Tinta nanquim: `#0F0F0F`
  - Cores primárias vibrantes: `#FF2A54` (vermelho pop), `#FFD60A` (amarelo), `#0077FF` (azul cobalto)
- **Tipografia**:
  - Título / onomatopeias: `"Bangers"` ou `"Anton"` (caixa alta, leve rotação `-3deg`, sombra dura `#0F0F0F`)
  - Balões / corpo: `"Comic Neue"` ou `"Plus Jakarta Sans"` (700)
- **Física/Movimento**:
  - Entrada em impacto seco (`spring({ damping: 10, stiffness: 220 })`) com leve overshoot de escala (`1.08 -> 1.0`) e painéis entrando como quadros de revista.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Padrão de retícula (halftone) com `radial-gradient(#0F0F0F 1.5px, transparent 1.5px)` e `background-size: 8px 8px`.
  - Bordas grossas (`border: 4px solid #0F0F0F`) e sombra dura deslocada (`box-shadow: 6px 6px 0px #0F0F0F`).
- **Melhor uso**: Entretenimento, reviews dinâmicos, listas rápidas, anúncios criativos e Shorts/Reels humorísticos.

---

## Categoria C — Tech, UI & Futurista (6 estilos)

### 13. UI Dark Mode / Simulação de App (Estilo Antigravity/Linear)
- **Identificador (`estilo_base`)**: `ui_dark_mode`
- **Paleta (Hex)**:
  - Fundo: `#09090B` (obsidian) e superfície `#18181B`
  - Borda sutil: `#27272A`
  - Primário (texto): `#FAFAFA` e secundário `#A1A1AA`
  - Destaque: `#6366F1` (índigo) e `#10B981` (esmeralda sucesso)
- **Tipografia**:
  - Título: `"Inter"` ou `"Plus Jakarta Sans"` (700, tracking `-0.03em`)
  - Corpo / código: `"Inter"` (500) e `"JetBrains Mono"` (500)
- **Física/Movimento**:
  - Micro-interações precisas (`spring({ damping: 20, stiffness: 180 })`), cursor simulado clicando em botões e transições limpas de janelas/modais.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Cards com `border: 1px solid rgba(255,255,255,0.08)`, `background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))` e brilho radial sutil atrás do componente ativo.
- **Melhor uso**: Demos de SaaS, tutoriais de IA, lançamentos de software, changelogs e vídeos de produto B2B.

---

### 14. Holograma / Wireframe Neon
- **Identificador (`estilo_base`)**: `holograma`
- **Paleta (Hex)**:
  - Fundo: `#030712` (preto espacial)
  - Projeção primária: `#00F0FF` (ciano holográfico) e `#38BDF8`
  - Grade/HUD: `#0EA5E9` a `20%` de opacidade
  - Alerta/foco: `#A855F7` (violeta) ou `#F43F5E` (magenta)
- **Tipografia**:
  - Título: `"Orbitron"` ou `"Space Grotesk"` (700, tracking `0.08em`, caixa alta)
  - Telemetria: `"JetBrains Mono"` (500)
- **Física/Movimento**:
  - Ligamento holográfico (`scaleX: 0 -> 1`, `scaleY: 0.05 -> 1`) com flicker determinístico baseado em `random(seed + frame)` nos primeiros 6 frames e micro-glitch em cortes.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Wireframes em `fill: rgba(0,240,255,0.08)`, `stroke: #00F0FF`, `stroke-width: 1.5`.
  - Scanlines (`repeating-linear-gradient(0deg, rgba(0,240,255,0.08) 0 1px, transparent 1px 4px)`), `mix-blend-mode: screen` e `drop-shadow(0 0 8px rgba(0,240,255,0.75))`.
- **Melhor uso**: Conceitos de IA avançada, cibersegurança, ficção científica, hardware futurista e dashboards espaciais.

---

### 15. Térmico (Thermal Vision / Mapa de Calor)
- **Identificador (`estilo_base`)**: `termico`
- **Paleta (Hex)**:
  - Frio extremo (fundo): `#08041C`
  - Frio: `#2D0A6E` → `#1E3A8A`
  - Morno: `#B5179E` → `#E63946`
  - Quente / Pico: `#FB8500` → `#FFD60A` → `#FFFFFF`
- **Tipografia**:
  - Título: `"JetBrains Mono"` ou `"Space Grotesk"` (700, caixa alta, `#FFFFFF`)
  - Leituras HUD: `"JetBrains Mono"` (500, `tabular-nums`)
- **Física/Movimento**:
  - Pulso térmico senoidal determinístico (`Math.sin(frame / 18)`) expandindo focos quentes e retículo IR travando no alvo com `spring({ damping: 18, stiffness: 200 })`.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Camadas `radial-gradient` com `filter: blur(...)` + `<feComponentTransfer>` SVG mapeando luminosidade para a paleta Ironbow, curvas isotérmicas tracejadas e barra lateral de escala `°C`.
- **Melhor uso**: Análise de performance/gargalos, mapas de calor de atenção, energia, ciência e ganchos visuais de alto impacto.

---

### 16. Terminal Hacker / CLI Retro (CRT Scanlines)
- **Identificador (`estilo_base`)**: `terminal_hacker`
- **Paleta (Hex)**:
  - Fundo CRT: `#050A06`
  - Fósforo primário: `#00FF66` (verde fósforo) ou `#FFB000` (âmbar clássico)
  - Secundário: `#064E3B`
  - Erro/Alerta: `#EF4444`
- **Tipografia**:
  - Título e corpo: `"JetBrains Mono"` ou `"Fira Code"` (500/700, monoespaçada estrita)
- **Física/Movimento**:
  - Digitação determinística caractere por caractere (`text.slice(0, Math.floor(interpolate(frame, ...)))`), cursor piscante por módulo de frame (`frame % 30 < 15`) e scroll discreto por linha.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - `text-shadow: 0 0 8px rgba(0,255,102,0.65)`, scanlines horizontais + vinheta escura nas bordas (`radial-gradient(circle, transparent 60%, rgba(0,0,0,0.75) 100%)`) simulando curvatura de tubo CRT.
- **Melhor uso**: Tutoriais de CLI/DevOps, automação, segurança ofensiva/defensiva, logs em tempo real e storytelling dev.

---

### 17. Glassmorphism / Clean Tech (Estilo Apple)
- **Identificador (`estilo_base`)**: `glassmorphism`
- **Paleta (Hex)**:
  - Fundo gradiente suave: `#F8FAFC` → `#E2E8F0` (claro) ou `#0F172A` → `#1E1B4B` (escuro)
  - Vidro fosco: `rgba(255, 255, 255, 0.65)` (claro) / `rgba(15, 23, 42, 0.55)` (escuro)
  - Primário (texto): `#0F172A` / `#F8FAFC`
  - Destaque (orbes de fundo): `#3B82F6` (azul), `#8B5CF6` (violeta), `#06B6D4` (ciano)
- **Tipografia**:
  - Título: `"Plus Jakarta Sans"` ou `"Inter"` (700/800, tracking `-0.025em`)
  - Corpo: `"Inter"` (400/500)
- **Física/Movimento**:
  - Movimentação fluida e sedosa (`spring({ damping: 24, stiffness: 90, mass: 1.2 })`), orbes de luz deslizando lentamente atrás de painéis translúcidos.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - `backdrop-filter: blur(20px) saturate(160%)`, borda especular `1px solid rgba(255,255,255,0.35)` e sombra difusa de elevação (`0 24px 48px -12px rgba(0,0,0,0.18)`).
- **Melhor uso**: Apresentações executivas, lançamentos de apps mobile, fintech, IA corporativa e produtos premium.

---

### 18. Polígonos (Low Poly Geométrico)
- **Identificador (`estilo_base`)**: `poligonos`
- **Paleta (Hex)**:
  - Fundo: `#0B132B` (escuro geométrico) ou `#F1F5F9` (claro editorial)
  - Facetas: `#1C2541`, `#3A506B`, `#5BC0BE`, `#6FFFE9`
  - Destaque: `#FF6B6B` (coral) ou `#FACC15` (amarelo vivo)
- **Tipografia**:
  - Título: `"Syne"` ou `"Montserrat"` (800)
  - Corpo: `"Inter"` (500)
- **Física/Movimento**:
  - Montagem por triangulação: facetas escalam e rotacionam do centro (`scale(0) rotate(18deg)` → `scale(1) rotate(0)`) com stagger rápido e `spring({ damping: 15, stiffness: 160 })`.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Malhas de `<polygon>` trianguladas com preenchimento plano (`flat shading`), `shape-rendering: "crispEdges"` e containers com `clip-path: polygon(...)` em cantos chanfrados a `45°`.
- **Melhor uso**: Jogos, blockchain/Web3, visualização abstrata de redes, arquitetura moderna e aberturas dinâmicas.

---

## Categoria D — Viral, Cinema & Editorial (6 estilos)

### 19. Tipografia Cinética Brutalista (Reels / Shorts)
- **Identificador (`estilo_base`)**: `tipografia_brutalista`
- **Paleta (Hex)**:
  - Fundo de alto contraste: `#000000` (preto puro) ou `#FFE600` (amarelo ácido)
  - Texto primário: `#FFFFFF` / `#000000`
  - Destaque choque: `#FF2E00` (laranja-vermelho) ou `#00FF85` (verde neon)
- **Tipografia**:
  - Título / foco: `"Anton"` ou `"Archivo Black"` (900, caixa alta, `line-height: 0.92`, tracking `-0.04em`)
  - Apoio: `"Inter"` (800)
- **Física/Movimento**:
  - Cortes secos no beat, escalas agressivas (`scale: 1.4 -> 1.0` em 4 frames com `clamp`), inversão instantânea de cores (preto↔amarelo) em palavras de impacto.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Palavras ocupando `70%–85%` da largura útil dentro das safe zones `9:16`, máscaras `overflow: hidden` revelando texto de baixo para cima (`translateY(105%) -> 0%`) e stretch tipográfico controlado.
- **Melhor uso**: Reels, TikTok e YouTube Shorts de retenção extrema, ganchos de 3s, opiniões fortes e cortes rápidos.

---

### 20. Documentário Noir / Arquivo Histórico
- **Identificador (`estilo_base`)**: `documentario_noir`
- **Paleta (Hex)**:
  - Fundo película: `#141210` (preto quente)
  - Papel arquivo / sépia claro: `#D6C7B2`
  - Meios-tons: `#78716C` e `#44403C`
  - Destaque editorial (grifo/carimbo): `#B91C1C` (vermelho arquivo)
- **Tipografia**:
  - Título: `"Playfair Display"` ou `"Cormorant Garamond"` (700)
  - Corpo / legendas de arquivo: `"IBM Plex Mono"` ou `"Lora"` (500)
- **Física/Movimento**:
  - Efeito Ken Burns lento (`scale: 1.0 -> 1.08` + `translateX` suave), marca-texto vermelho revelando trechos de documentos com `clip-path` horizontal.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - `filter: grayscale(100%) sepia(22%) contrast(1.18)` + vinheta escura, granulação de filme determinística (`random(seed + frame)`) e linhas de risco vertical sutis.
- **Melhor uso**: True crime, documentários históricos, mistérios, investigações e storytelling jornalístico no YouTube.

---

### 21. Colagem Punk / Zine
- **Identificador (`estilo_base`)**: `colagem_punk`
- **Paleta (Hex)**:
  - Fundo papel jornal: `#EAE6DF` ou `#18181B`
  - Recortes: `#F43F5E` (rosa choque), `#FACC15` (amarelo xerox), `#FFFFFF`, `#09090B`
- **Tipografia**:
  - Título: mistura de `"Bebas Neue"`, `"Permanent Marker"` e `"Courier Prime"` (letras estilo recorte de revista)
  - Corpo: `"IBM Plex Mono"` (700)
- **Física/Movimento**:
  - Cadência **stop-motion 12fps** (quantização `Math.floor(frame / (fps / 12))`) com micro-rotações aleatórias determinísticas (`random(seed) * 6 - 3deg`) em cada batida.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Bordas serrilhadas via `clip-path: polygon(...)`, faixas de fita adesiva translúcida (`rgba(255,248,220,0.65)`) nos cantos e contraste xerox (`contrast(1.4) grayscale(100%)`).
- **Melhor uso**: Cultura urbana, música, moda, críticas ácidas, conteúdo alternativo e Reels criativos.

---

### 22. Minimalismo Suíço (International Typographic Style)
- **Identificador (`estilo_base`)**: `minimalismo_suico`
- **Paleta (Hex)**:
  - Fundo: `#F4F4F0` (branco suíço)
  - Primário: `#111111` (preto tipográfico)
  - Cores primárias de acento: `#E11D48` (vermelho suíço), `#2563EB` (azul), `#EAB308` (amarelo)
- **Tipografia**:
  - Título e corpo: `"Inter"` ou `"Helvetica Neue"` / `"Plus Jakarta Sans"` (700/900 para títulos, 400/500 para corpo, alinhamento estrito à esquerda)
- **Física/Movimento**:
  - Deslizamento geométrico preciso ao longo de trilhos de grid (`Easing.bezier(0.16, 1, 0.3, 1)`), sem efeitos de brilho ou sombras difusas.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Grid assimétrico visível (`1px solid rgba(17,17,17,0.12)`), blocos sólidos de cor geométrica (círculos, retângulos) e hierarquia tipográfica extrema entre título gigante e micro-texto técnico.
- **Melhor uso**: Design, arquitetura, apresentações de marca, manifestos, LinkedIn e vídeos corporativos modernos.

---

### 23. Cyberpunk / Synthwave
- **Identificador (`estilo_base`)**: `cyberpunk_synthwave`
- **Paleta (Hex)**:
  - Fundo céu/asfalto: `#090218` → `#1E0B36`
  - Neon primário: `#FF007F` (magenta) e `#00F5D4` (ciano)
  - Sol retrô gradiente: `#FFBE0B` → `#FB5607` → `#FF006E`
- **Tipografia**:
  - Título: `"Orbitron"` ou `"Chakra Petch"` (800, itálico, brilho neon)
  - Corpo: `"Space Grotesk"` ou `"JetBrains Mono"` (500)
- **Física/Movimento**:
  - Avanço contínuo sobre grid em perspectiva 3D (`translateY` cíclico determinístico via `frame % loopFrames`), pulsos de luz sincronizados a batidas e cortes em glitch RGB.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Plano inferior com `transform: perspective(400px) rotateX(65deg)` + linhas neon em `linear-gradient`, sol fatiado por linhas horizontais crescentes e `box-shadow` / `drop-shadow` em camadas magenta/ciano.
- **Melhor uso**: Games, música eletrônica, Web3/IA futurista, aberturas de canal e trailers de alta energia.

---

### 24. Cartão 3D / Bento Grid Animado
- **Identificador (`estilo_base`)**: `bento_grid_3d`
- **Paleta (Hex)**:
  - Fundo: `#0B0F19` (escuro SaaS) ou `#F8FAFC` (claro SaaS)
  - Cartões: `#111827` (borda `#1F2937`) / `#FFFFFF` (borda `#E2E8F0`)
  - Destaques: `#6366F1` (índigo), `#10B981` (verde métrica), `#F59E0B` (âmbar)
- **Tipografia**:
  - Título: `"Plus Jakarta Sans"` (800, tracking `-0.03em`)
  - Métricas / labels: `"Inter"` (500) e `"JetBrains Mono"` (600, `tabular-nums`)
- **Física/Movimento**:
  - Entrada em cascata dos módulos do grid (`spring({ damping: 16, stiffness: 140 })`), inclinação 3D suave (`rotateX`/`rotateY` de `±6deg`) e zoom focado no cartão ativo enquanto os demais recuam em opacidade (`0.45`).
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - CSS Grid responsivo (`display: grid`, `gap: 16px`, `border-radius: 20px`) dentro de container `perspective(1200px)`, bordas com gradiente sutil e gráficos/KPIs internos animados por `frame`/`timeSec`.
- **Melhor uso**: Apresentações comerciais, pitch decks em vídeo, lançamentos de SaaS, comparativos de features e vídeos de produto no LinkedIn/YouTube.

---

## Categoria E — Narrativo & Séries (6 estilos)

### 25. Rubber Hose Animation
- **Identificador (`estilo_base`)**: `rubber_hose`
- **Paleta (Hex)**:
  - Fundo película vintage: `#F4EAD5` (creme envelhecido) ou `#1B1917` (sépia escuro)
  - Tinta principal: `#161412` (preto carvão)
  - Meios-tons sépia: `#8C7A6B` e `#C7B8A1`
  - Destaque retrô opcional: `#B91C1C` (vermelho cereja desbotado)
- **Tipografia**:
  - Título: `"Luckiest Guy"` ou `"Playfair Display"` (800, contorno fino `#161412`, leve arco)
  - Corpo / legendas: `"IBM Plex Mono"` ou `"Inter"` (700)
- **Física/Movimento**:
  - Membros elásticos em curvas Bézier contínuas com *Squash & Stretch* pronunciado, quique rítmico no *beat* (`spring({ damping: 8, stiffness: 150 })`) e *boil* de traço determinístico a `12fps` (`Math.floor(frame / (fps / 12))`).
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Personagens SVG com braços/pernas em `<path>` `stroke-width: 8`–`12`, `stroke-linecap: "round"`, olhos em fatia de torta (*pie-cut eyes*), luvas brancas, vinheta circular e grão de filme 16mm determinístico (`<feTurbulence>` com `seed` ligada ao `frame`).
- **Melhor uso**: Séries de humor ácido, fábulas modernas, storytelling nostálgico anos 30 e vídeos explicativos com mascote carismático.

---

### 26. Retro TV 3 AM
- **Identificador (`estilo_base`)**: `retro_tv_3am`
- **Paleta (Hex)**:
  - Fundo tubo CRT: `#070B14` (azul-preto noturno)
  - Glow de tela: `#38BDF8` (azul tubo frio) e `#1E3A5F`
  - Texto/OSD: `#E2E8F0` (branco fosco)
  - Destaque VHS/REC: `#EF4444` (vermelho REC) e `#FACC15` (timestamp amarelo)
- **Tipografia**:
  - Título / OSD: `"VT323"` ou `"JetBrains Mono"` (700, caixa alta, leve aberração cromática)
  - Corpo / legendas: `"IBM Plex Mono"` (600, `tabular-nums`)
- **Física/Movimento**:
  - Interferência VHS determinística baseada em `random(seed + frame)`, *flicker* sutil de brilho, deslocamento horizontal esporádico (*tracking glitch*) de 2–4 frames e zoom lento atmosférico.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Scanlines CRT (`repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0 2px, transparent 2px 4px)`), moldura com cantos arredondados e vinheta escura, aberração RGB (`text-shadow: -1.5px 0 #00E5FF, 1.5px 0 #EF4444`) e carimbo `PLAY ▶` / `03:14 AM` fixo dentro da *safe zone*.
- **Melhor uso**: Mistérios, curiosidades da madrugada, histórias reais bizarras, *icebergs*, lendas urbanas e Shorts/Reels de alta retenção.

---

### 27. Pixel Theater
- **Identificador (`estilo_base`)**: `pixel_theater`
- **Paleta (Hex)**:
  - Fundo palco noturno: `#120E24` (índigo 16-bit)
  - Cortinas / madeira: `#6D1A36` (vinho teatral) e `#3B2418`
  - Iluminação palco: `#FDE68A` (holofote quente)
  - Destaques RPG: `#38BDF8` (ciano), `#4ADE80` (verde), `#FB7185` (coral)
- **Tipografia**:
  - Título / diálogos: `"Press Start 2P"` ou `"Silkscreen"` (pixel art nítida, `font-smooth: never`)
  - Apoio / legendas: `"VT323"` ou `"JetBrains Mono"` (700, dentro de caixa de diálogo com borda pixelada)
- **Física/Movimento**:
  - Movimentação em grade discreta (`Math.round(pos / 4) * 4`), abertura de cortinas laterais em paralelo, ciclo de caminhada em 4 frames quantizados (`12fps`) e texto surgindo caractere por caractere determinístico.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Sprites SVG/PNG renderizados com `image-rendering: pixelated` e `shape-rendering: crispEdges`, camadas de palco (`bg` cenário, `mid` atores, `fg` cortinas e holofote cônico translúcido) e caixas de diálogo com `box-shadow` em degrau.
- **Melhor uso**: Storytelling episódico, lore de games, parábolas tech, explicações narrativas criativas e séries com personagens recorrentes.

---

### 28. Amber Noir
- **Identificador (`estilo_base`)**: `amber_noir`
- **Paleta (Hex)**:
  - Sombras profundas (cidade noturna): `#09090B` e `#141210`
  - Luz âmbar/laranja quente: `#F59E0B` e `#D97706`
  - Brilho quente máximo: `#FEF3C7`
  - Contraste frio secundário (neblina/chuva): `#1E293B`
- **Tipografia**:
  - Título: `"Playfair Display"` ou `"Barlow Condensed"` (800, tracking `0.02em`)
  - Corpo / legendas: `"Inter"` (600, alto contraste `#FEF3C7` sobre fundo translúcido escuro)
- **Física/Movimento**:
  - Câmera *dolly-in* lenta e dramática (`scale: 1.0 -> 1.07`), chuva diagonal determinística guiada por `frame` e `random(seed)` e varreduras suaves de luz de poste/persiana.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Iluminação *Rembrandt* e *Rim Light* âmbar com `radial-gradient` em `mix-blend-mode: screen`, silhuetas em camadas com névoa volumétrica e `filter: contrast(1.22) saturate(1.1)` com vinheta densa.
- **Melhor uso**: Thrillers, narrativas urbanas, finanças/investigações dramáticas, documentários de negócios e clipes híbridos no Google Flow.

---

### 29. Paper Stop Motion
- **Identificador (`estilo_base`)**: `paper_stop_motion`
- **Paleta (Hex)**:
  - Fundo cartolina: `#F2E9DC` (kraft claro) ou `#1F2937` (cartolina azul-ardósia)
  - Recortes físicos: `#D9480F` (laranja queimado), `#0B7285` (azul petróleo), `#E67700` (mostarda), `#2B8A3E` (verde folha)
  - Texto primário: `#1A1A1A` / `#F8FAFC`
- **Tipografia**:
  - Título: `"Fraunces"` ou `"Fredoka"` (700/800)
  - Corpo / legendas: `"DM Sans"` ou `"Inter"` (600, em tiras de papel com borda rasgada)
- **Física/Movimento**:
  - Animação estritamente quantizada em **12fps** (`const stepFrame = Math.floor(frame / (fps / 12))`) com micro-variação determinística de posição e ângulo (`±1.5deg`, `±2px`) via `random(seed + stepFrame)` simulando manipulação quadro a quadro.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Recortes com `clip-path: polygon(...)` irregular, textura de fibra física (`<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" />`, `opacity: 0.08`) e sombras realistas em camadas (`drop-shadow(0 3px 2px rgba(0,0,0,0.22)) drop-shadow(0 10px 14px rgba(0,0,0,0.14))`).
- **Melhor uso**: Storytelling artesanal, vídeos educativos envolventes, explicação de processos criativos, campanhas humanizadas e séries infantis/culturais.

---

### 30. Avatar Explainer
- **Identificador (`estilo_base`)**: `avatar_explainer`
- **Paleta (Hex)**:
  - Fundo estúdio limpo: `#F8FAFC` (claro) ou `#0F172A` (dark mode moderno)
  - Painéis/cards dinâmicos: `#FFFFFF` / `#1E293B` (borda sutil)
  - Primário (texto): `#0F172A` / `#F8FAFC`
  - Destaque: `#2563EB` (azul cobalto) e `#F59E0B` (âmbar)
- **Tipografia**:
  - Título: `"Plus Jakarta Sans"` (800, tracking `-0.02em`)
  - Corpo / métricas: `"Inter"` (500/600) e `"JetBrains Mono"` (600) para números
- **Física/Movimento**:
  - Apresentador estilizado no terço esquerdo/direito com respiração senoidal determinística (`Math.sin(frame / 24)`), troca de expressões sincronizada 2–3 frames antes dos fonemas de ênfase e cartões/gráficos surgindo ao lado com `spring({ damping: 14, stiffness: 140 })`.
- **Técnica em Código (CSS/SVG/Canvas/Filter)**:
  - Layout dividido equilibrado (`40%` avatar reutilizado de `assets/biblioteca/personagens/` com *Reference Lock* + `60%` palco dinâmico de gráficos, ícones e bullets dentro das *safe zones*), profundidade por `drop-shadow` suave e destaque claro da palavra ativa na legenda.
- **Melhor uso**: Canais educativos recorrentes, tutoriais de tecnologia/IA, resumos semanais, LinkedIn, YouTube (`16:9`) e séries com identidade visual fixa.

---

## Categoria F — Arquitetura, Consultoria & 3D Nativo (3 novos estilos com Skills dedicadas)

### 31. Canvas / Fluxograma Animado (Estilo Miro / n8n)
- **Identificador (`estilo_base`)**: `canvas_fluxograma`
- **Skill dedicada**: `.agent/skills/estilo-canvas-fluxograma/SKILL.md`
- **Paleta (Hex)**:
  - Fundo Light Mode: `#F8FAFC` com dot-grid `#CBD5E1` (ou Dark Mode `#0F172A` com pontos `#1E293B`)
  - Cards: `#FFFFFF` / `#1E293B` com borda suave `#E2E8F0` / `#334155`
  - Destaques: `#2563EB` (azul ativo), `#7C3AED` (roxo IA/agentes), `#10B981` (verde status OK) e `#F59E0B` (laranja alerta)
- **Tipografia**:
  - Título / nós: `"Plus Jakarta Sans"` ou `"Inter"` (700/800)
  - Contadores / pílula de progresso: `"JetBrains Mono"` (`tabular-nums`)
- **Física/Movimento**:
  - `CanvasCamera` abre na visão geral do fluxograma e realiza *zoom-in* cirúrgico em cada nó ativo com `spring({ damping: 24, stiffness: 120 })`.
  - `AnimatedConnector` desenha setas curvas Bézier com `strokeDashoffset` + pulso determinístico de pacote de dados viajando pelo fio.
- **Componentes obrigatórios**: `CanvasCamera`, `WorkflowNodeCard`, `AnimatedConnector` e `TopProgressPill` (abaixo da safe zone de 15%).
- **Melhor uso**: Explicar automações, arquiteturas de agentes de IA (incluindo o próprio Swarm), fluxos de trabalho, funis e bastidores técnicos.

---

### 32. Editorial Consultoria / Diagrama Radial
- **Identificador (`estilo_base`)**: `editorial_consultoria`
- **Skill dedicada**: `.agent/skills/estilo-editorial-consultoria/SKILL.md`
- **Paleta (Hex)**:
  - Fundo: `#FAFAF9` (branco editorial quente com alto *white space*)
  - Texto principal: `#111111` (preto carvão)
  - Anel interno: `#0A0A0A`
  - Fatias externas: `#E5E7EB` (inativas) e `#111111` ou cor da marca (fatia ativa), separadas por divisórias brancas `#FFFFFF`
- **Tipografia**:
  - `EditorialHeader`: serifada clássica (`"Playfair Display"` / `"Georgia"`) + subtítulo em itálico fino
  - Rótulos e `FocusCallout`: `"Inter"` (500–700)
- **Física/Movimento**:
  - Elegante e contido: `spring({ damping: 200 })` para entradas suaves, acendimento de fatias com leve expansão (`scale: 1.04`) ou rotação contínua sincronizada aos timestamps da narração.
- **Componentes obrigatórios**: `RadialFrameworkChart` (núcleo + anel intermediário + anel externo), `EditorialHeader` e `FocusCallout`.
- **Melhor uso**: Vídeos B2B, estratégia empresarial, análises executivas, frameworks de IA para negócios e apresentações de autoridade.

---

### 33. Voxel / Diorama Isométrico 3D (`@remotion/three`)
- **Identificador (`estilo_base`)**: `voxel_3d`
- **Skill dedicada**: `.agent/skills/estilo-voxel-3d/SKILL.md`
- **Motor**: Remotion 3D (`@remotion/three` + `three`, compatível com `--gl=swangle` no GitHub Actions)
- **Paleta & Iluminação**:
  - Tons vibrantes e aconchegantes (estética diorama/Minecraft polido) com `ambientLight`, `hemisphereLight` e `directionalLight` suave para sombras limpas e leitura isométrica nítida.
- **Física/Movimento**:
  - `<ThreeCanvas>` 100% guiado por `useCurrentFrame()` (proibido `useFrame()`): `VoxelGridBuilder` constrói blocos (`BoxGeometry` / `InstancedMesh`) a partir de matriz 3D determinística com queda elástica (`spring` com *stagger* por camada), enquanto `IsometricCameraRig` realiza órbita lenta e determinística.
- **Componentes obrigatórios**: `VoxelGridBuilder` (com `InstancedMesh` para performance no CI), `IsometricCameraRig` e `PixelHudOverlay` opcional (contador de blocos, barra de `ENERGIA`, `FASE 1 / 2`).
- **Melhor uso**: Construção passo a passo de conceitos, gamificação, métricas em blocos, arquitetura de sistemas e storytelling visual 3D diferenciado.

### 34. Mosaico Editorial (Grade 2x2 / 2x3 Simultânea)
- **Identificador (`estilo_base`)**: `mosaico_editorial`
- **Skill dedicada**: `.agent/skills/estilo-mosaico-editorial/SKILL.md`
- **Paleta (Hex)**:
  - Fundo escuro neutro (`#0F1115`) ou off-white editorial (`#F8F8F6`), molduras limpas (`#27272A` / `#E4E4E7`), destaque em cor da marca ou amarelo editorial (`#FACC15`).
- **Componentes obrigatórios**: `MosaicGridStage` (grade 2×2 ou 2×3 com `<OffthreadVideo>` ou previews vetoriais e destaque `scale: 1.03` no item ativo), `EditorialBottomHeadline` (acima da safe zone de `22%`) e `SideIndexBadge` (`01`–`06`).
- **Melhor uso**: Curadoria de notícias, "Top 6 ferramentas/vídeos de IA", portfólio da Iamazing Consultoria/School e comparativos visuais.

---

## Modo Híbrido — Arte/Clipes IA + Câmera e Acabamento Remotion (11 Subestilos / Skills)

No **Modo Híbrido**, ilustrações ou clipes `.mp4` são gerados externamente (Google Flow / IA ou gravados) e salvos em `engines/remotion-studio/public/assets/<projeto>/` (espelhados em `assets/<projeto>/` conforme `publicDir` no `remotion.config.ts`). O **Remotion** faz a montagem, câmera cinematográfica determinística (`<Img>` / `<OffthreadVideo>`, *Ken Burns*, *pan/zoom*, *impact transitions*, *match-cuts*, *beat-synced cuts*), SFX e legendas dentro das safe zones (`15%` topo, `22%` base, `12%` direita).

| Subestilo / Skill Híbrida | Identificador / Skill | Características Visuais & Câmera | Uso Ideal |
| :--- | :--- | :--- | :--- |
| **HQ / Pop Art (Motion Comic)** *(já validado)* | `hibrido_hq_motion_comic` | Páginas ilustradas de gibi com *zoom-in* dramático na capa e passeio de câmera 2×2 (`scale ~1.85`) sincronizado quadrinho a quadrinho. | Mitologia, narrativas épicas, biografias rápidas e storytelling em capítulos. |
| **Comercial Blockbuster** *(nova skill)* | `estilo-comercial-blockbuster` | 3 atos, cortes secos `0,8s–1,8s`, 1 corte de contraste, evolução para Teal & Orange, `FrameModeAdapter`, `ImpactTransitions` e `RetentionCaptions` amarelas. | Comerciais de 20s–45s de alto impacto, lançamentos e anúncios Iamazing. |
| **Luxo Editorial** *(nova skill)* | `estilo-luxo-editorial` | *Golden hour*, planos longos (*dolly-in*, *rack focus*), `CinemaTitleCard` serifado espaçado (`damping: 200`), `LetterboxFraming` e `PoeticSubtitle`. | Campanhas premium, alto padrão, imóveis, arquitetura e trailers conceituais. |
| **Macro Sensorial** *(nova skill)* | `estilo-macro-sensorial` | Macro extremo em slow-motion, `SensoryMatchCut` (6–10 frames), `MinimalSpecBadge`, `PackshotEndCard` e ASMR/SFX orgânicos. | Produtos físicos, gastronomia, café, hardware/tech e acabamento. |
| **Comercial Humor & Twist** *(nova skill)* | `estilo-comercial-humor-twist` | 3 modos (Quebra de Expectativa, Diálogo Ácido ou Visual Mudo), `PunchlineReveal` (pausa `0,4s–0,6s`), `ComicDialogueCaptions` e `CleanBrandEndSlate`. | Anúncios virais, mascotes CGI, sátiras cotidianas e campanhas compartilháveis. |
| **Edit Comparação Viral** *(nova skill, Híbrido ou 2D)* | `estilo-edit-comparacao-viral` | Setup com `ViralTopCaptionBar` branca (abaixo de `15%`) + `BeatDropGlitch` RGB + `BeatSyncedCuts` (`0,3s–0,6s` na batida). | Comparações rápidas (`15s–25s`, "Antes vs Depois", "A vs B") e memes virais. |
| **3D Clay / Boneco Estilizado** | `hibrido_3d_clay` | Personagens em massinha/argila 3D com iluminação de estúdio, *push-in* suave nas expressões e cortes rítmicos de humor. | Personagens carismáticos, humor, explicações leves e bastidores criativos. |
| **Anime / Ilustração Urbana Dramática** | `hibrido_anime_urbano` | Quadros em alto contraste com iluminação cinematográfica, *pan* diagonal rápido, flash de impacto e micro-shake determinístico. | Ação, mitologia moderna, cultura pop e ganchos virais de alta energia. |
| **Lápis de Cor / Livro Infantil** | `hibrido_livro_infantil` | Ilustrações artesanais em textura de papel e lápis de cor com *Ken Burns* lento, transições suaves e legendas acolhedoras. | Fábulas, histórias afetivas, conteúdo infantil e storytelling educativo. |
| **Risografia / Textura Retrô Granulada** | `hibrido_risografia` | Camadas de cor chapada com leve desalinhamento de impressão, grão retrô e cortes editoriais secos. | Design gráfico moderno, cultura, tendências e ensaios visuais. |
| **Flat 2D Cozy / Lo-Fi** | `hibrido_flat_cozy_lofi` | Pode operar em modo híbrido (cenários ilustrados) ou SVG puro; paleta quente aconchegante, *pan* contemplativo e ritmo calmo. | Vídeos calmos, reflexivos, produtividade, hábitos e narrações intimistas. |

