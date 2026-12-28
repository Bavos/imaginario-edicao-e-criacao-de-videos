---
name: estilo-voxel-3d
description: >-
  Especificação técnica do estilo nativo Voxel / Diorama Isométrico 3D em Remotion (@remotion/three + three). Use para construção passo a passo de conceitos, gamificação, métricas em blocos, arquitetura de sistemas e storytelling visual 3D compatível com render headless --gl=swangle no GitHub Actions.
---

# Skill `estilo-voxel-3d` — Voxel / Diorama Isométrico 3D (`@remotion/three`)

Estilo nativo 3D para **Remotion** (`engines/remotion-studio/`) construído com **`@remotion/three`** e **`three`**, inspirado em dioramas isométricos e estética voxel/Minecraft polido, totalmente compatível com renderização headless via `--gl=swangle` no GitHub Actions (`ubuntu-latest`).

---

## 1. Quando Acionar

- Construção passo a passo de conceitos, produtos, stacks técnicos ou arquiteturas em blocos 3D.
- Gamificação, métricas tangíveis em blocos, storytelling visual diferenciado e comparativos espaciais.
- Sempre que o usuário citar `voxel_3d`, `estilo-voxel-3d`, `diorama 3D`, `voxel` ou `isométrico 3D` no comando `/video`.

---

## 2. Regras Obrigatórias de Determinismo e Render 3D

- **Use obrigatoriamente `<ThreeCanvas>` do `@remotion/three`** passando `width` e `height` de `useVideoConfig()` (nunca use `<Canvas>` direto do `@react-three/fiber`).
- **PROIBIDO `useFrame()`:** toda transformação de blocos, câmeras e luzes deve ser calculada exclusivamente a partir de `useCurrentFrame()` com `spring()`, `interpolate(..., { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })` e `noise2D` determinístico.
- **Zero `Math.random()`, `Date.now()` ou `setTimeout`.**
- **Safe Zones 9:16 (`1080x1920`):** enquadre o diorama centralizado na área útil vertical e posicione o `PixelHudOverlay` abaixo dos `15%` superiores e legendas acima dos `22%` inferiores.

---

## 3. Paleta, Iluminação & Estética

- **Paleta:** tons vibrantes e aconchegantes (ex.: céu suave `#DBEAFE` ou noturno `#0F172A`, grama/base `#22C55E` / `#15803D`, madeira `#D97706`, pedra `#94A3B8`, acentos `#38BDF8`, `#FACC15`, `#F43F5E`), usando `meshStandardMaterial` com `roughness: 0.75–0.85` e `metalness: 0.05`.
- **Iluminação limpa de diorama:**
  - `<ambientLight intensity={0.65} />`
  - `<hemisphereLight args={['#F8FAFC', '#334155', 0.55]} />`
  - `<directionalLight position={[12, 18, 10]} intensity={1.15} />` (direcional suave garantindo leitura nítida das 3 faces isométricas sem esmagar sombras).

---

## 4. Componentes Obrigatórios

### 4.1 `VoxelGridBuilder`
- Constrói o diorama a partir de uma **matriz 3D determinística** (`Array<{ x: number; y: number; z: number; color: string; layer: number }>`).
- Anima a montagem **bloco a bloco** com queda elástica no eixo Y (`spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 12, stiffness: 180 } })`) com *stagger* ordenado por camada/altura (`y`).
- **Otimização obrigatória de performance no CI (`--gl=swangle`):**
  - Quando a cena ultrapassar **~80–100 blocos**, use **`THREE.InstancedMesh`** compartilhando uma única `BoxGeometry(1, 1, 1)` e atualizando matrizes/cores de forma determinística por frame em vez de montar centenas de `<mesh>` individuais no React.
  - Evite sombras de alta resolução (`shadow-mapSize` > 1024) ou pós-processamento pesado em CPU/SwiftShader.

### 4.2 `IsometricCameraRig`
- Câmera ortográfica (`orthographic`) ou perspectiva suave (`fov: 32–38`) posicionada em ângulo isométrico clássico (`~35.264°` de elevação, `45°` de azimute).
- Executa **órbita lenta e determinística** em torno do centro do diorama (`angle = baseAngle + interpolate(frame, [0, durationInFrames], [0, Math.PI * 0.35], { extrapolateRight: 'clamp' })`) atualizando `camera.position` e `camera.lookAt(0, centerY, 0)` diretamente via `useThree()`, sem `useFrame()`.

### 4.3 `PixelHudOverlay`
- Camada HTML/CSS opcional posicionada sobre o `<ThreeCanvas>` (respeitando rigorosamente as safe zones):
  - Contador animado de blocos montados (ex.: `739 BLOCOS`).
  - Barra de `ENERGIA` / progresso ou indicador de etapa (`FASE 1 / 2`) em fonte pixelada/monospace (`"Press Start 2P"`, `"Silkscreen"` ou `"DejaVu Sans Mono"`).

---

## 5. Compatibilidade com GitHub Actions (`--gl=swangle`)

- O workflow `.github/workflows/render-remotion.yml` já renderiza com `--gl=swangle`, suportando WebGL headless sem GPU dedicada.
- Mantenha a contagem de draw calls baixa (`InstancedMesh`) e materiais leves (`meshStandardMaterial` / `meshLambertMaterial`) para manter o render dentro de 2–4 minutos no runner `ubuntu-latest`.

---

## 6. Checklist de QA (`@qa-render`)

- [ ] `<ThreeCanvas>` utilizado corretamente com `width` e `height` explícitos e **zero `useFrame()`**.
- [ ] `VoxelGridBuilder` usa `InstancedMesh` quando há muitos blocos e anima entrada por camadas de forma determinística.
- [ ] `IsometricCameraRig` mantém o diorama centralizado e legível durante toda a órbita.
- [ ] `PixelHudOverlay` e legendas dentro das safe zones (`15%` topo, `22%` base, `12%` direita).
- [ ] Zero `Math.random()`, `Date.now()` ou `setTimeout`.
