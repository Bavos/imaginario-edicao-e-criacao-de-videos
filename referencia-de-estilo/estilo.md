# Folha de Estilo Padrão — `meu-estudio`

Este arquivo define a direção de arte ativa do estúdio. O agente lê estas configurações antes de gerar qualquer cena, animação, tipografia, áudio ou legenda.

> Para trocar o visual completo por outro preset pronto, consulte `referencia-de-estilo/catalogo-estilos.md` e altere `estilo_base` (ou peça ajustes durante a Entrevista).

---

## Configuração Editável (Tokens Ativos)

```yaml
estilo_base: quadro_branco

cores:
  fundo: "#F5F5F0"
  primario: "#1A1A1A"
  destaque: "#E63946"
  legenda_ativa: "#2563EB"
  legenda_inativa: "#1A1A1A"

letras:
  titulo: "Caveat" # Alternativa: "Plus Jakarta Sans" / sans-serif bold (peso 700-800)
  corpo: "Inter"
  peso_titulo: 700
  peso_corpo: 500

ritmo:
  velocidade: "1x"
  troca_de_ideia_seg: "4-8s"
  cortes_batidas: 4 # cortes a cada 4 batidas

cortes:
  tipo_principal: "chicote_rapido" # whip-pan rápido (6-10 frames)
  alternativa: "camera_continua" # câmera passeando sobre um canvas amplo de quadro branco

animacao:
  tipo: "spring"
  damping: 12
  stiffness: 120
  mass: 1
  entrada_traco: "stroke-dashoffset" # desenho progressivo em SVG para elementos de quadro branco

narracao:
  motor: "edge-tts"
  voz_padrao: "pt-BR-AntonioNeural" # Alternativa feminina: "pt-BR-FranciscaNeural"
  taxa: "+0%"
  tom: "+0Hz"

som:
  transicoes: "whoosh" # arquivo em assets/sfx/
  destaques: "clique_baixo" # clique sutil (-14dB a -18dB em relação à voz)
  volume_sfx_db: -16

legenda:
  fonte_timestamps: "whisper" # assets/legendas/<projeto>.json (word_timestamps)
  destaque_palavra_ativa: "azul" # #2563EB (pill ou cor de texto + leve scale 1.06)
  max_palavras_por_bloco: 5
  posicao: "inferior_segura" # respeitar safe zones em 16:9 e 9:16
```

---

## Guia Rápido de Aplicação nos Motores

- **Cores**:
  - **Fundo (`#F5F5F0`)**: papel fosco / off-white quente para reduzir fadiga visual e dar contraste orgânico ao traço.
  - **Primário (`#1A1A1A`)**: tinta grafite/marcador preto para textos, contornos e ilustrações.
  - **Destaque (`#E63946`)**: sublinhados à mão, círculos de ênfase, setas e números-chave.
- **Letras**:
  - **Título (`"Caveat"` ou sans-serif bold)**: títulos expressivos em estilo manuscrito; se o tema exigir aparência corporativa/técnica, usar sans-serif bold (`Inter` ExtraBold ou `Montserrat` Bold).
  - **Corpo (`"Inter"`)**: máxima legibilidade em listas, rótulos de gráficos e legendas.
- **Ritmo e Cortes**:
  - Manter o ritmo em `1x`: introduzir um novo conceito ou transformação visual a cada **4 a 8 segundos**, alinhando mudanças de cena a **cada 4 batidas** (ou pausas naturais da narração no JSON do Whisper).
  - Alternar entre **chicote rápido** (motion blur direcional curto) e **câmera contínua** deslizando por um quadro infinito.
- **Animação**:
  - Entradas elásticas usando mola (`spring` com `damping: 12`, `stiffness: 120`) em Remotion ou equivalentes com curva elástica controlada em HyperFrames.
- **Narração e Som**:
  - Gerar voz com **Edge TTS** (`pt-BR-AntonioNeural` ou `pt-BR-FranciscaNeural`) salvo quando o usuário fornecer áudio próprio.
  - Reforçar transições com **whoosh** suave e aparições de destaque com **clique baixo** a partir de `assets/sfx/`.
- **Legendas**:
  - Sincronizar palavra por palavra usando o JSON do **Whisper**, destacando a **palavra ativa em azul** (`#2563EB`) com fundo limpo ou realce de alto contraste.
