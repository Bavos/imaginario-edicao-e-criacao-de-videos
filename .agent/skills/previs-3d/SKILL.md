---
name: previs-3d
description: >-
  Habilita a produção de animatics e Previs 3D low-poly em Three.js no Remotion (@remotion/three) otimizados para fluxos de Video-to-Video (V2V) em Muse Video 2, Kling e Google Flow. Use esta skill sempre que precisar criar composições 3D determinísticas em 24fps (4s a 10s por plano) com <ThreeCanvas>, animações 100% guiadas por useCurrentFrame(), cores chapadas por objeto e movimentos de câmera cinematográficos (Dolly, Pan, Tracking).
---

# Skill `previs-3d` — Previs 3D & Animatics Low-Poly para V2V (`@remotion/three`)

Esta skill padroniza a criação de cenas de **pré-visualização 3D (Previs)** e **animatics low-poly** no motor **Remotion** (`engines/remotion-studio`) usando **Three.js**, **`@react-three/fiber`** e **`@remotion/three`**, com foco em gerar vídeos-guia limpos e determinísticos para **Video-to-Video (V2V)** em modelos como **Muse Video 2**, **Kling** e **Google Flow**.

---

## 1. Quando Acionar

- Ao criar planos de bloqueio 3D (*blocking* / animatic low-poly) para guiar geração **Video-to-Video (V2V)**.
- Ao construir composições 3D no Remotion com câmera cinematográfica, geometria simples e separação cromática clara de sujeito, cenário e objetos de cena (*props*).
- Ao configurar renders WebGL headless no GitHub Actions (Linux sem GPU) usando `--gl=swangle`.

---

## 2. Regra de Ouro — Determinismo 100% com `<ThreeCanvas>` e `useCurrentFrame()`

No Remotion, cada frame é renderizado de forma independente e paralela. Portanto, o render 3D precisa ser **estritamente determinístico**:

1. **Use obrigatoriamente `<ThreeCanvas>` do `@remotion/three`:**
   - **NUNCA** use `<Canvas>` diretamente do `@react-three/fiber` em composições Remotion.
   - Passe explicitamente `width` e `height` vindos de `useVideoConfig()` para `<ThreeCanvas>`.
2. **Animações 100% dirigidas por `useCurrentFrame()`:**
   - Toda posição, rotação, escala, intensidade de luz e trajetória de câmera deve ser calculada como função pura de `frame` usando `interpolate(frame, ..., { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`, `spring(...)` ou funções matemáticas puras (`Math.sin(t)`, etc.).
3. **PROIBIDO `useFrame()`:**
   - **NUNCA** utilize o hook `useFrame()` do `@react-three/fiber` para animar objetos ou câmera (ele depende de *delta-time* de relógio real e causa *jitter*, dessincronia e frames inconsistentes no render headless).
   - Também são proibidos `requestAnimationFrame`, `setInterval`, `Date.now()`, `performance.now()` e `Math.random()` (use `random(seed)` do `remotion` se precisar de variação determinística).

---

## 3. Padrão de Exportação para Video-to-Video (V2V)

Para obter máxima fidelidade de movimento, profundidade e preservação de identidade ao enviar o animatic para **Muse Video 2**, **Kling** ou **Google Flow**, siga rigorosamente os parâmetros abaixo:

| Parâmetro | Padrão Obrigatório | Motivo no Pipeline V2V |
| :--- | :--- | :--- |
| **Taxa de quadros (FPS)** | **`24 fps`** (`fps={24}`) | Cadência cinematográfica nativa esperada por modelos V2V e menor custo de render. |
| **Duração por plano** | **`4s` a `10s`** (`96` a `240` frames a `24 fps`) | Janela ideal de coerência temporal nos geradores V2V (evita cortes abruptos ou *drift* excessivo). |
| **Resolução** | `1920x1080` (`16:9`) ou `1080x1920` (`9:16`) | Compatível com exportação direta e redimensionamento limpo para o modelo alvo. |
| **Geometria** | **Low-poly limpo** (primitivas e silhuetas legíveis) | Facilita a leitura de perspectiva, oclusão e proporção corporal/espacial pelo modelo de vídeo. |
| **Iluminação** | **Clara e uniforme** (`ambientLight` + `hemisphereLight` + `directionalLight` suave) | Evita áreas esmagadas em preto absoluto, preservando contornos e profundidade em todos os frames. |
| **Cores por objeto** | **Cores chapadas e bem separadas por categoria** | Permite segmentação visual imediata entre **personagem**, **cenário** e **props** durante o V2V. |
| **Texto / HUD** | **Nenhum texto, legenda ou watermark** no plano V2V | Evita que o modelo V2V distorça letras em artefatos visuais no vídeo final. |

### 3.1 Separação Cromática por Categoria (Paleta de Blocagem)

Use materiais simples com **cores chapadas e alto contraste semântico** (`meshLambertMaterial`, `meshStandardMaterial` com `roughness={0.85}` / `metalness={0}` ou `meshToonMaterial`), garantindo que cada camada da cena seja inconfundível:

- **Personagem / Sujeito principal:** cor quente saturada e distinta (ex.: `#FF5A36` coral/laranja ou `#E63946` vermelho).
- **Props / Objetos interativos:** cor complementar vibrante (ex.: `#FFD166` amarelo ou `#06D6A0` verde-menta).
- **Cenário / Arquitetura / Paredes:** tons neutros frios e médios (ex.: `#4A5568`, `#718096`).
- **Chão / Plano de referência:** tom neutro mais claro ou grade sutil de perspectiva (ex.: `#CBD5E0` com `<gridHelper>` opcional se ajudar a leitura de chão).
- **Fundo / Céu (`<color attach="background" />`):** cor sólida limpa e contrastante (ex.: `#DCE6F2` para externas diurnas ou `#1E293B` para noturnas).

---

## 4. Movimentos de Câmera Cinematográficos Determinísticos

Implemente a câmera como um componente determinístico que atualiza `camera.position` e `camera.lookAt(...)` diretamente a partir de `frame` (via `useThree()` dentro do `<ThreeCanvas>`, **sem `useFrame()`**):

- **Dolly (In / Out):** avança ou recua a câmera no eixo de profundidade (`z`) mantendo o foco no sujeito (`lookAt`). Ideal para revelar tensão ou aproximar do personagem.
- **Pan (Horizontal / Vertical):** mantém a posição da câmera fixa e interpola o ponto de `lookAt` ao longo do eixo `x` (ou `y`) para varrer o cenário ou revelar um novo elemento.
- **Tracking (Acompanhamento):** desloca `camera.position` e `lookAt` em paralelo ao movimento do sujeito (lateral, frontal ou *over-the-shoulder*), mantendo enquadramento constante.

> **Dica de suavidade V2V:** prefira curvas suaves (`Easing.inOut(Easing.cubic)` ou linear constante para *tracking*) e evite movimentos de câmera bruscos demais (*whip pans* extremos) que geram *motion blur* excessivo ou distorção na reconstrução V2V.

---

## 5. Exemplo Canônico de Composição Previs 3D (24 fps)

```tsx
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';

const CameraRig: React.FC<{ frame: number; durationInFrames: number }> = ({
  frame,
  durationInFrames,
}) => {
  const { camera } = useThree();

  // Exemplo: Dolly-in + leve Tracking lateral determinístico (SEM useFrame)
  const camX = interpolate(frame, [0, durationInFrames - 1], [-2.5, 1.5], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(frame, [0, durationInFrames - 1], [9, 5.5], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  camera.position.set(camX, 2.2, camZ);
  camera.lookAt(0, 1.1, 0);
  camera.updateProjectionMatrix();

  return null;
};

export const PrevisPlano01: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  // Movimento determinístico do personagem (bloqueio low-poly)
  const heroX = interpolate(frame, [0, durationInFrames - 1], [-1.2, 1.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 35, near: 0.1, far: 100 }}>
      <color attach="background" args={['#DCE6F2']} />

      {/* Iluminação clara para leitura limpa em V2V */}
      <ambientLight intensity={0.9} />
      <hemisphereLight args={['#FFFFFF', '#94A3B8', 0.6]} />
      <directionalLight position={[6, 10, 8]} intensity={1.1} />

      <CameraRig frame={frame} durationInFrames={durationInFrames} />

      {/* Cenário: Chão */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshLambertMaterial color="#CBD5E0" />
      </mesh>

      {/* Cenário: Parede / Fundo arquitetônico */}
      <mesh position={[0, 2.5, -4]}>
        <boxGeometry args={[12, 5, 0.5]} />
        <meshLambertMaterial color="#64748B" />
      </mesh>

      {/* Personagem (cor chapada quente bem separada) */}
      <group position={[heroX, 0, 0]}>
        <mesh position={[0, 0.9, 0]}>
          <capsuleGeometry args={[0.35, 1.0, 4, 8]} />
          <meshLambertMaterial color="#FF5A36" />
        </mesh>
        <mesh position={[0, 1.9, 0]}>
          <sphereGeometry args={[0.28, 12, 12]} />
          <meshLambertMaterial color="#FF8C69" />
        </mesh>
      </group>

      {/* Prop de cena (cor chapada contrastante) */}
      <mesh position={[2.2, 0.5, 0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshLambertMaterial color="#FFD166" />
      </mesh>
    </ThreeCanvas>
  );
};
```

Registro na `src/Root.tsx` (exemplo de plano de 6 segundos a 24 fps = 144 frames):

```tsx
<Composition
  id="PrevisPlano01"
  component={PrevisPlano01}
  durationInFrames={144}
  fps={24}
  width={1920}
  height={1080}
/>
```

---

## 6. Renderização WebGL em CI Headless (`--gl=swangle`)

Em ambientes Linux headless sem GPU (como o runner `ubuntu-latest` do GitHub Actions), o Chromium precisa do backend **SwiftShader/ANGLE** para renderizar cenas WebGL/Three.js com estabilidade:

- Passe sempre `--gl=swangle` no comando de render:

```bash
npx remotion render src/index.ts "$COMPOSITION_ID" \
  "../../exportacao/${OUTPUT_NAME}-raw.mp4" \
  --codec=h264 --pixel-format=yuv420p --crf=18 --gl=swangle --overwrite
```

- O workflow `.github/workflows/render-remotion.yml` já está configurado com `--gl=swangle`.

---

## 7. Checklist Rápido de Validação Previs 3D

- [ ] A cena usa `<ThreeCanvas>` do `@remotion/three` com `width` e `height` de `useVideoConfig()`.
- [ ] Nenhuma chamada a `useFrame()`, `Math.random()` ou `Date.now()` existe no código 3D.
- [ ] A composição está em **`24 fps`** com duração entre **`4s` e `10s`** (`96`–`240` frames).
- [ ] Iluminação clara sem áreas escuras esmagadas; personagem, cenário e props usam cores chapadas distintas.
- [ ] Movimento de câmera (Dolly, Pan ou Tracking) está suave e 100% interpolado por `useCurrentFrame()`.
- [ ] Render em CI usa `--gl=swangle`.
