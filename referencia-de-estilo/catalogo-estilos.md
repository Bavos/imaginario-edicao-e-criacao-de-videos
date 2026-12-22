# Catálogo Técnico de Estilos Visuais — `meu-estudio`

Referência de implementação em código (Remotion e HyperFrames) para todos os presets visuais suportados pelo estúdio. Cada entrada especifica **paleta de cores**, **traço/SVG/CSS**, **tipografia** e **tipo de movimento**.

---

## 1. Quadro Branco (Whiteboard)
- **Identificador (`estilo_base`)**: `quadro_branco`
- **Paleta de cores**:
  - Fundo: `#F5F5F0` (papel off-white com granulação sutil)
  - Primário (tinta): `#1A1A1A`
  - Secundário (rascunho/grade): `#D8D6CE`
  - Destaque: `#E63946` (marcador vermelho) e `#2563EB` (marcador azul/legenda ativa)
- **Traço / SVG / CSS**:
  - Contornos SVG com `stroke: #1A1A1A`, `stroke-width: 3` a `4`, `stroke-linecap: "round"`, `stroke-linejoin: "round"`, `fill: "none"`.
  - Textura orgânica opcional via filtro SVG `<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" />` + `<feDisplacementMap scale="1.5" />` para aspecto de traço manual.
  - Desenho progressivo via `stroke-dasharray` e `stroke-dashoffset` interpolado de `length` até `0`.
- **Tipografia**:
  - Título: `"Caveat"` (700) ou sans-serif bold (`"Plus Jakarta Sans"` 800)
  - Corpo: `"Inter"` (500)
- **Movimento**:
  - Entradas com mola (`spring({ damping: 12, stiffness: 120 })`).
  - Câmera 2D contínua (`translate3d` + `scale`) passeando por um canvas amplo, ou cortes em chicote rápido (`whip-pan` de 6–8 frames com leve `filter: blur()`).

---

## 2. Isométrico
- **Identificador (`estilo_base`)**: `isometrico`
- **Paleta de cores**:
  - Fundo: `#EEF2F7` (claro técnico) ou `#0F172A` (dark mode arquitetônico)
  - Primário (face topo): `#FFFFFF` / `#38BDF8`
  - Secundário (face esquerda/direita): `#CBD5E1` / `#94A3B8` (luz vindo de 45° superior esquerdo)
  - Destaque: `#6366F1` (índigo) e `#F59E0B` (âmbar)
- **Traço / SVG / CSS**:
  - Projeção isométrica em CSS (`transform: rotateX(60deg) rotateZ(-45deg)`) ou vetores SVG em grade de `30°` (`cos(30°) = 0.866`, `sin(30°) = 0.5`).
  - Três tons fixos por bloco sólido (topo mais claro, lateral esquerda média, lateral direita sombreada) + `stroke-width: 1.5` nítido.
  - Sombra projetada suave no plano base (`filter: drop-shadow(0 18px 20px rgba(15, 23, 42, 0.14))`).
- **Tipografia**:
  - Título: `"Space Grotesk"` ou `"Plus Jakarta Sans"` (700)
  - Corpo / labels técnicos: `"Inter"` (500) e `"JetBrains Mono"` para métricas
- **Movimento**:
  - Construção modular em cascata (stagger de 3–5 frames): blocos descem no eixo Z (`translateY` de `-40px` a `0`) com `spring({ damping: 16, stiffness: 140 })`.
  - Flutuação sutil contínua (`Math.sin(frame / 20) * 4px`) em ícones ou nós destacados.

---

## 3. Papel Recortado (Papercut)
- **Identificador (`estilo_base`)**: `papel_recortado`
- **Paleta de cores**:
  - Fundo: `#FAF3E0` (papel creme)
  - Camadas de papel: `#E76F51` (terracota), `#2A9D8F` (verde-petróleo), `#E9C46A` (mostarda), `#264653` (azul profundo)
  - Primário (texto): `#1F2933`
- **Traço / SVG / CSS**:
  - Sem contorno preto (`stroke: none`); profundidade construída exclusivamente por sobreposição de camadas (`z-index`) e sombras múltiplas.
  - Sombra de espessura de papel: `filter: drop-shadow(0 4px 6px rgba(0,0,0,0.16)) drop-shadow(0 12px 24px rgba(0,0,0,0.12))`.
  - Textura de fibra de papel via overlay SVG noise (`opacity: 0.06`, `mix-blend-mode: multiply`) e borda interna clara (`inset 0 1px 0 rgba(255,255,255,0.45)`).
- **Tipografia**:
  - Título: `"Fraunces"` ou `"Outfit"` (800, formas arredondadas e expressivas)
  - Corpo: `"DM Sans"` ou `"Inter"` (500)
- **Movimento**:
  - Efeito paralaxe entre camadas (`translateX/Y` em velocidades proporcionais à profundidade).
  - Entrada tipo pop-up de livro infantil (`rotateX` / `scale` partindo da base com `spring({ damping: 14, stiffness: 110 })`).

---

## 4. Nanquim
- **Identificador (`estilo_base`)**: `nanquim`
- **Paleta de cores**:
  - Fundo: `#F4EFE6` (papel arroz / pergaminho claro)
  - Primário (tinta sumi-e): `#111111` e lavagens em `#3A3A3A` / `#7A7A7A`
  - Destaque (selo hanko): `#C1121F` (vermelho vermelhão)
- **Traço / SVG / CSS**:
  - Traços SVG de espessura variável (pinceladas caligráficas como `<path>` preenchidos, em vez de stroke uniforme).
  - Filtros SVG combinando `<feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" />` + `<feDisplacementMap scale="4" />` para bordas borradas/secas de pincel.
  - Manchas de aguada com `radial-gradient` irregular e `mix-blend-mode: multiply`.
- **Tipografia**:
  - Título: `"Shippori Mincho"` ou `"Playfair Display"` (700/800, serifada de alto contraste)
  - Corpo: `"Noto Serif"` ou `"Inter"` (400/500)
- **Movimento**:
  - Revelação fluida por máscara (`clip-path` / `<mask>` SVG imitando pincelada contínua) usando easing desacelerado (`cubic-bezier(0.22, 1, 0.36, 1)`).
  - Sem quiques abruptos; pausas dramáticas (respiro de 8–12 frames) seguidas de golpes rápidos de tinta.

---

## 5. Anime Anos 80
- **Identificador (`estilo_base`)**: `anime_anos_80`
- **Paleta de cores**:
  - Fundo (céu noturno/neoclássico): `#120D26` a `#2B194D`
  - Primário (highlights/cel): `#F8F4E3`
  - Destaques: `#FF3B7F` (magenta neon), `#00E5FF` (ciano elétrico), `#FFB703` (dourado retrô)
  - Sombras cel: `#1E1B3A` (nunca preto puro)
- **Traço / SVG / CSS**:
  - Lineart fino escuro (`#1A102B`, `stroke-width: 1.5`–`2`) com **cel shading** rígido (2 níveis de sombra sem gradiente suave).
  - Pós-processamento retrô em CSS/SVG: leve bloom (`drop-shadow(0 0 12px rgba(255,59,127,0.55))`), aberração cromática sutil (`text-shadow: -1.5px 0 #00E5FF, 1.5px 0 #FF3B7F`), linhas de velocidade radiais (speedlines) e granulação de película 35mm (`opacity: 0.08`).
- **Tipografia**:
  - Título: `"Chakra Petch"` ou `"Barlow Condensed"` (800, itálico, caixa alta, com contorno escuro e sombra dura deslocada)
  - Corpo: `"Inter"` ou `"Plus Jakarta Sans"` (600, caixa limpa com borda fina)
- **Movimento**:
  - Animação em "twos" (quantização opcional a `12fps`/`15fps` em ilustrações para cadência clássica de cel animation), contrastada com câmera suave a `30fps`.
  - Impact frames curtos (1–2 frames de alto contraste/flash branco) e zoom-in dramático (`scale: 1 -> 1.12`) em momentos de clímax.

---

## 6. Vitral
- **Identificador (`estilo_base`)**: `vitral`
- **Paleta de cores**:
  - Fundo / chumbo estrutural: `#141418`
  - Vidros translúcidos (joias): `#1D4ED8` (safira), `#DC2626` (rubi), `#D97706` (âmbar), `#059669` (esmeralda), `#7C3AED` (ametista)
  - Luz incidente: `#FEF3C7` (dourado suave)
- **Traço / SVG / CSS**:
  - Divisão da cena em células geométricas/orgânicas (Voronoi ou arcos góticos) separadas por linhas espessas de chumbo (`stroke: #141418`, `stroke-width: 5`–`8`).
  - Cada peça usa `linear-gradient`/`radial-gradient` translúcido interno + textura sutil de vidro martelado (`feTurbulence` + `feSpecularLighting` ou overlay suave).
  - Feixes de luz atravessando o quadro via `mix-blend-mode: screen` e `opacity: 0.25`.
- **Tipografia**:
  - Título: `"Cinzel"` ou `"Playfair Display"` (700, tracking `0.06em`)
  - Corpo: `"Inter"` ou `"Lora"` (500, sempre dentro de medalhões/placas escuras com borda dourada `#D97706` para legibilidade)
- **Movimento**:
  - Acendimento progressivo de painéis (iluminação traseira subindo `brightness(0.4)` -> `brightness(1.15)` em sequência).
  - Varredura lenta de raios solares cruzando o vitral (`translateX` lento em easing linear/senoidal).

---

## 7. Polígonos (Low Poly)
- **Identificador (`estilo_base`)**: `poligonos`
- **Paleta de cores**:
  - Fundo: `#0B132B` (escuro geométrico) ou `#F1F5F9` (claro editorial)
  - Facetas primárias: escala monocromática ou análoga com 5–6 degraus de luminosidade (`#3A506B`, `#5BC0BE`, `#6FFFE9`)
  - Destaque: `#FF6B6B` (coral geométrico) ou `#FACC15` (amarelo vivo)
- **Traço / SVG / CSS**:
  - Malhas de `<polygon>` triangulares trianguladas (Delaunay) com preenchimento plano (`flat shading`) e `shape-rendering: "crispEdges"` (ou `stroke` da mesma cor com `0.5px` para evitar frestas subpixel).
  - Cartões e containers com `clip-path: polygon(...)` em cantos chanfrados (ângulos de `45°`).
- **Tipografia**:
  - Título: `"Syne"` ou `"Montserrat"` (800, geométrica)
  - Corpo: `"Inter"` (500)
- **Movimento**:
  - Montagem por triangulação: facetas entram rotacionando/escalando do centro (`scale(0) rotate(18deg)` -> `scale(1) rotate(0)`) com stagger rápido e `spring({ damping: 15, stiffness: 160 })`.
  - Cintilação angular sutil de luz trocando levemente a luminosidade de facetas vizinhas.

---

## 8. Holograma
- **Identificador (`estilo_base`)**: `holograma`
- **Paleta de cores**:
  - Fundo: `#030712` (preto espacial profundo)
  - Primário (projeção): `#00F0FF` (ciano holográfico) e `#38BDF8`
  - Secundário (grade/HUD): `#0EA5E9` a `20%` de opacidade
  - Destaque (alerta/foco): `#A855F7` (violeta) ou `#F43F5E` (magenta alerta)
- **Traço / SVG / CSS**:
  - Wireframes e diagramas em `fill: rgba(0, 240, 255, 0.08)`, `stroke: #00F0FF`, `stroke-width: 1.5`.
  - Scanlines horizontais (`repeating-linear-gradient(0deg, rgba(0,240,255,0.08) 0px, rgba(0,240,255,0.08) 1px, transparent 1px, transparent 4px)`).
  - Brilho aditivo (`mix-blend-mode: screen`, `filter: drop-shadow(0 0 8px rgba(0,240,255,0.75))`), bordas de mira HUD (`corner brackets`) e gradiente de desvanecimento na base da projeção.
- **Tipografia**:
  - Título: `"Orbitron"` ou `"Space Grotesk"` (700, tracking `0.08em`, caixa alta)
  - Corpo / telemetria: `"JetBrains Mono"` ou `"Inter"` (500)
- **Movimento**:
  - Ligamento holográfico: expansão horizontal rápida (`scaleX: 0 -> 1`, `scaleY: 0.05 -> 1`) com flicker de opacidade nos primeiros 6 frames.
  - Micro-glitch controlado em transições (`clip-path: inset(...)` com deslocamento RGB de `2px`–`4px` por 2–3 frames) e órbita suave de elementos 3D/HUD.

---

## 9. Térmico (Thermal Vision)
- **Identificador (`estilo_base`)**: `termico`
- **Paleta de cores (mapa de calor Ironbow / FLIR)**:
  - Frio extremo (fundo): `#08041C` (preto-violeta)
  - Frio: `#2D0A6E` (roxo profundo) -> `#1E3A8A` (azul térmico)
  - Morno: `#B5179E` (magenta) -> `#E63946` (vermelho quente)
  - Quente (foco): `#FB8500` (laranja intenso) -> `#FFD60A` (amarelo)
  - Pico de calor (destaque máximo): `#FFFFFF` (branco incandescente)
- **Traço / SVG / CSS**:
  - Mapeamento de luminosidade para gradiente térmico usando `radial-gradient` em camadas com `filter: blur(...)` + `<feColorMatrix>` ou `<feComponentTransfer>` (tabela discreta RGB de mapa de calor) em SVG.
  - Curvas de nível isotérmicas (`stroke: rgba(255,255,255,0.28)`, `stroke-dasharray: 4 4`) e overlay técnico de câmera térmica (retículo central `+`, barra lateral de escala `°C` com gradiente Ironbow e código de tempo).
- **Tipografia**:
  - Título: `"JetBrains Mono"` ou `"Space Grotesk"` (700, caixa alta, branco `#FFFFFF` com sombra escura `#08041C`)
  - Corpo / leituras HUD: `"JetBrains Mono"` (500, números tabulares `font-variant-numeric: tabular-nums`)
- **Movimento**:
  - Pulso térmico orgânico (expansão suave de focos quentes com `scale` e deslocamento de stops de gradiente em ondas senoidais).
  - Travamento de alvo tipo câmera IR (retículo faz snap rápido com `spring({ damping: 18, stiffness: 200 })` e exibe leitura numérica incremental até o valor final).
