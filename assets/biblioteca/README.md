# Biblioteca de Assets em Camadas & *Reference Locks* (`assets/biblioteca/`)

Esta pasta armazena **assets visuais reutilizáveis** para séries, episódios e vídeos narrativos do workspace **`meu-estudio`**, permitindo consistência visual absoluta entre vários vídeos sem redesenhar personagens, cenários ou objetos do zero.

---

## Estrutura de Pastas

```text
assets/biblioteca/
├── personagens/   # Personagens/avatares em camadas (SVG mestre, poses, expressões e JSON de lock)
├── cenarios/      # Cenários separados em camadas bg / mid / fg (SVG/PNG/JSON de lock)
├── props/         # Objetos recorrentes, ícones de marca, molduras, placas e elementos de cena
└── README.md      # Este guia de padronização e Reference Locks
```

---

## O Padrão *Reference Lock*

Um **Reference Lock** é a ficha técnica mestre (um arquivo `<slug>.lock.json` acompanhado do SVG/arte base `<slug>.svg`) que **trava** as características imutáveis de um personagem, cenário ou prop para reaproveitamento fiel tanto em **código puro (Remotion/HyperFrames)** quanto em **prompts do Modo Híbrido (Google Flow)** e **thumbnails**.

### O que deve ser travado em um *Reference Lock*
1. **Paleta Hex exata:** cores de pele/material, roupa principal, contorno, sombra, destaque e fundo compatível.
2. **Proporções e silhueta:** relação cabeça/corpo, altura relativa no quadro, espessura de traço (`stroke-width`), raio de borda e ancoragem (`pivot` / `viewBox`).
3. **Traço e acabamento:** estilo (`quadro_branco`, `rubber_hose`, `pixel_theater`, `paper_stop_motion`, etc.), `stroke-linecap`, `stroke-linejoin`, sombras/cel shading e textura.
4. **Expressões e poses disponíveis:** lista nomeada de estados/camadas reutilizáveis (`neutro`, `falando`, `surpreso`, `apontando`, `pensativo`) para animação determinística e troca rápida em cena.
5. **Regras de uso e prompt base (opcional para Modo Híbrido):** resumo em inglês imutável para colar em prompts do Google Flow garantindo continuidade visual.

---

## Exemplo de `<slug>.lock.json` (Personagem)

```json
{
  "id": "narrador-principal",
  "tipo": "personagem",
  "versao": "1.0.0",
  "arquivo_mestre": "assets/biblioteca/personagens/narrador-principal.svg",
  "viewBox": "0 0 512 768",
  "estilo_compativel": ["avatar_explainer", "quadro_branco", "infografico_editorial"],
  "paleta": {
    "contorno": "#1A1A1A",
    "pele": "#F2C6A0",
    "cabelo": "#2B2118",
    "roupa_primaria": "#2563EB",
    "roupa_destaque": "#F59E0B",
    "sombra": "rgba(15, 23, 42, 0.18)"
  },
  "traco": {
    "stroke_width": 4,
    "stroke_linecap": "round",
    "stroke_linejoin": "round",
    "proporcao_cabeca_corpo": "1:3.5"
  },
  "camadas": ["corpo", "braco_esq", "braco_dir", "cabeca", "olhos", "boca", "acessorios"],
  "expressoes": ["neutro", "falando_a", "falando_o", "sorriso", "surpreso", "pensativo"],
  "poses": ["frontal_idle", "apontando_direita", "apontando_esquerda", "segurando_prop"],
  "prompt_lock_en": "stylized 2D explainer presenter, warm light skin, short dark brown hair, cobalt blue jacket with amber pin, clean rounded 4px dark ink outline, flat soft shading"
}
```

### Convenção para Cenários em Camadas (`cenarios/`)
Separe cada cenário em camadas independentes para habilitar paralaxe 2.5D determinística (`cameras-e-movimento.md`):
- `bg` (fundo distante: céu, parede, horizonte);
- `mid` (plano médio: arquitetura, mesa, estúdio, árvores);
- `fg` (primeiro plano opcional: moldura, partículas, vinheta, objetos próximos).

---

## Como o Swarm Reaproveita a Biblioteca

- **`@roteirista` (Passo 2):** pode referenciar IDs existentes em `assets/biblioteca/` na tabela de storyboard e reaproveitar `prompt_lock_en` nos prompts do Modo Híbrido.
- **`@dev-motion` (Passo 4):** **DEVE verificar `assets/biblioteca/` antes de criar personagens, cenários ou props do zero**, reaproveitando arquivos SVG e `.lock.json` compatíveis com o `estilo_base` do projeto (sem sobrescrever os arquivos mestres da biblioteca).
- **Skill `thumbnail`:** reutiliza o personagem/prop mestre e a mesma paleta do `.lock.json` para garantir consistência entre vídeo e capa.

---

## Regras de Proteção

- **Não sobrescreva** arquivos mestres (`.svg`, `.lock.json`, `.png`) já existentes em `assets/biblioteca/` sem disparar a trava **`## PRECISO DE VOCÊ`**.
- Para evoluir um asset já usado em vídeos anteriores, crie uma nova versão (ex.: `v2`) ou variante explícita preservando o original.
- Mantenha nomes de arquivo em `kebab-case` (ex.: `estudio-retro-tv.lock.json`, `apresentador-principal.svg`).
