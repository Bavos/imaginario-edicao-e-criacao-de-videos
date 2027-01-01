import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { H, PALETTE, SCENES, W } from "./constants";
import { Puppet } from "./Puppet";
import energyData from "../../../../assets/legendas/light-copacabana-lowpoly-30s-energy.json";

const MORADOR_ENERGY: number[] = (energyData as { morador: number[] }).morador;
const ANALISTA_ENERGY: number[] = (energyData as { analista: number[] }).analista;

function getSceneIndex(frame: number): 1 | 2 | 3 | 4 | 5 {
  if (frame < SCENES.scene2.from) return 1;
  if (frame < SCENES.scene3.from) return 2;
  if (frame < SCENES.scene4.from) return 3;
  if (frame < SCENES.scene5.from) return 4;
  return 5;
}

const CameraRig: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const scene = getSceneIndex(frame);

  let posX = 0;
  let posY = 2.65;
  let posZ = 6.9;
  let lookX = 0;
  let lookY = 2.35;
  let lookZ = 0;

  if (scene === 1) {
    // Plano Médio (2 bonecos)
    posX = Math.sin(frame * 0.025) * 0.12;
    posY = 2.62;
    posZ = 6.95;
    lookY = 2.35;
  } else if (scene === 2) {
    // Close-up Analista (esquerda)
    const lf = frame - SCENES.scene2.from;
    const zoom = interpolate(lf, [0, 28], [6.9, 5.2], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    posX = interpolate(lf, [0, 28], [0, -0.85], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    posY = 2.55;
    posZ = zoom;
    lookX = interpolate(lf, [0, 28], [0, -0.65], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    lookY = 2.35;
  } else if (scene === 3) {
    // Corte Morador (direita) -> Analista (esquerda)
    const lf = frame - SCENES.scene3.from;
    if (lf < 56) {
      posX = 0.82;
      posY = 2.55;
      posZ = 5.65;
      lookX = 0.65;
      lookY = 2.38;
    } else {
      const t = interpolate(lf, [56, 76], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      posX = 0.82 + (-0.82 - 0.82) * t;
      posY = 2.55;
      posZ = 5.65 + (5.85 - 5.65) * t;
      lookX = 0.65 + (-0.55 - 0.65) * t;
      lookY = 2.38;
    }
  } else if (scene === 4) {
    // Plano Médio (2 bonecos)
    posX = Math.sin(frame * 0.03) * 0.14;
    posY = 2.62;
    posZ = 6.95;
    lookY = 2.35;
  } else {
    // Cena 5: Plano Médio com zoom suave para fora / centro
    const lf = frame - SCENES.scene5.from;
    posX = 0;
    posY = 2.62;
    posZ = interpolate(lf, [0, 220], [6.85, 6.25], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    lookY = 2.32;
  }

  camera.position.set(posX, posY, posZ);
  camera.lookAt(lookX, lookY, lookZ);
  return null;
};

const StudioProps: React.FC<{ scene: 1 | 2 | 3 | 4 | 5 }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const rimColor =
    scene === 2 || scene === 3 || scene === 4 ? PALETTE.amber : PALETTE.cyan;
  const rimIntensity =
    scene === 4 ? 1.15 + Math.sin(frame * 0.25) * 0.25 : 0.95;

  return (
    <>
      <color attach="background" args={[PALETTE.studioBg]} />

      {/* Iluminação solicitada: ambient + directional principal + recorte quente/ciano */}
      <ambientLight intensity={0.55} color={PALETTE.ambient} />
      <directionalLight
        castShadow
        position={[3.2, 6.5, 5.2]}
        intensity={1.25}
        color={PALETTE.white}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-4.5, 3.8, -2.5]}
        intensity={rimIntensity}
        color={rimColor}
      />
      <pointLight position={[0, 3.6, -1.6]} intensity={0.8} color={rimColor} distance={9} />

      {/* Piso facetado */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[18, 16, 8, 8]} />
        <meshStandardMaterial color={PALETTE.studioBg} flatShading roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Parede traseira com painéis geométricos low-poly */}
      <mesh receiveShadow position={[0, 4.2, -3.2]}>
        <boxGeometry args={[16, 9, 0.4]} />
        <meshStandardMaterial color={PALETTE.studioWall} flatShading roughness={0.8} metalness={0.1} />
      </mesh>

      {/* Painéis decorativos facetados */}
      {[-3.4, -1.8, 1.8, 3.4].map((x, idx) => (
        <mesh key={x} position={[x, 2.2 + (idx % 2) * 0.4, -2.9]}>
          <boxGeometry args={[1.1, 4.2, 0.18]} />
          <meshStandardMaterial
            color={PALETTE.studioPanel}
            flatShading
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      ))}

      {/* Moldura suspensa do telão ao fundo */}
      <group position={[0, 4.75, -2.65]}>
        <mesh>
          <boxGeometry args={[5.4, 2.6, 0.14]} />
          <meshStandardMaterial color={PALETTE.frameDark} flatShading roughness={0.8} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.08]}>
          <boxGeometry args={[5.15, 2.35, 0.04]} />
          <meshStandardMaterial
            color="#0A1628"
            emissive={rimColor}
            emissiveIntensity={0.16}
            flatShading
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* Bancada facetada no primeiro plano */}
      <group position={[0, 0.55, 1.35]}>
        <mesh castShadow receiveShadow position={[0, 0.56, 0]}>
          <boxGeometry args={[4.8, 0.14, 1.25]} />
          <meshStandardMaterial color={PALETTE.deskTop} flatShading roughness={0.8} metalness={0.1} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, 0, 0.18]}>
          <boxGeometry args={[4.45, 1.0, 0.85]} />
          <meshStandardMaterial color={PALETTE.deskFront} flatShading roughness={0.8} metalness={0.1} />
        </mesh>
        {/* Faixa de acento luminosa na frente da bancada */}
        <mesh position={[0, 0.34, 0.62]}>
          <boxGeometry args={[4.2, 0.07, 0.04]} />
          <meshStandardMaterial
            color={rimColor}
            emissive={rimColor}
            emissiveIntensity={0.75}
            flatShading
            roughness={0.6}
            metalness={0.1}
          />
        </mesh>
      </group>
    </>
  );
};

export const LowPolyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const scene = getSceneIndex(frame);

  const clampedIdx = Math.max(0, Math.min(MORADOR_ENERGY.length - 1, frame));
  const mEnergy = MORADOR_ENERGY[clampedIdx] ?? 0;
  const aEnergy = ANALISTA_ENERGY[clampedIdx] ?? 0;

  // Animação sutil e determinística de respiração/gestos por cena
  const breathe = Math.sin(frame * 0.09) * 0.03;

  // Analista (Esquerda: x = -1.18)
  let aHeadYaw = 0.22;
  let aHeadPitch = 0;
  let aLeftArmX = -0.35;
  let aLeftArmZ = 0.32;
  let aRightArmX = -0.15;
  let aRightArmZ = -0.22;

  // Morador (Direita: x = 1.18)
  let mHeadYaw = -0.24;
  let mHeadPitch = 0;
  let mHeadRoll = 0;
  let mLeftArmX = -0.1;
  let mLeftArmZ = 0.22;
  let mRightArmX = -0.2;
  let mRightArmZ = -0.2;
  let showTablet = false;

  if (scene === 1) {
    // Morador levanta tablet com SEM LUZ; Analista aponta para o telão
    showTablet = true;
    mRightArmX = -1.05 + Math.sin(frame * 0.14) * 0.06;
    mRightArmZ = -0.35;
    aLeftArmX = -1.35 + Math.sin(frame * 0.12) * 0.08;
    aLeftArmZ = 0.52;
  } else if (scene === 2) {
    // Analista gesticula firme para o gráfico
    aLeftArmX = -1.25 + Math.sin(frame * 0.18) * 0.16;
    aLeftArmZ = 0.48;
    aRightArmX = -0.55 + Math.cos(frame * 0.16) * 0.12;
    aHeadYaw = 0.12 + Math.sin(frame * 0.08) * 0.08;
  } else if (scene === 3) {
    // Morador inclina cabeça e ergue os braços em dúvida
    const lf = frame - SCENES.scene3.from;
    if (lf < 60) {
      mHeadRoll = 0.18;
      mLeftArmX = -0.95;
      mLeftArmZ = 0.55;
      mRightArmX = -0.95;
      mRightArmZ = -0.55;
    } else {
      aLeftArmX = -1.2 + Math.sin(frame * 0.16) * 0.1;
      aHeadPitch = -0.04;
    }
  } else if (scene === 4) {
    // Morador balança cabeça negativamente
    mHeadYaw = -0.2 + Math.sin(frame * 0.28) * 0.24;
    mHeadPitch = 0.06;
    aRightArmX = -0.65 + Math.sin(frame * 0.15) * 0.1;
    aLeftArmX = -0.95;
  } else {
    // Cena 5: ambos olham para câmera e apontam para o telão/CTA
    aHeadYaw = 0.04;
    mHeadYaw = -0.04;
    aLeftArmX = -1.45 + Math.sin(frame * 0.12) * 0.06;
    aLeftArmZ = 0.35;
    mRightArmX = -1.45 + Math.cos(frame * 0.12) * 0.06;
    mRightArmZ = -0.35;
  }

  return (
    <ThreeCanvas
      width={width || W}
      height={height || H}
      shadows
      camera={{ fov: 42, near: 0.1, far: 100, position: [0, 2.65, 6.95] }}
      style={{ position: "absolute", inset: 0 }}
    >
      <CameraRig frame={frame} />
      <StudioProps scene={scene} />

      {/* Boneco 1 — Analista (Esquerda, blazer azul-petróleo #0D9488 + óculos) */}
      <Puppet
        role="analista"
        position={[-1.18, 0.25, 0.3]}
        rotationY={0.28}
        headYaw={aHeadYaw}
        headPitch={aHeadPitch + breathe}
        torsoLean={breathe * 0.4}
        leftArmX={aLeftArmX}
        leftArmZ={aLeftArmZ}
        rightArmX={aRightArmX}
        rightArmZ={aRightArmZ}
        mouthOpen={aEnergy}
      />

      {/* Boneco 2 — Morador (Direita, camisa laranja #F97316 + tablet na Cena 1) */}
      <Puppet
        role="morador"
        position={[1.18, 0.25, 0.3]}
        rotationY={-0.28}
        headYaw={mHeadYaw}
        headPitch={mHeadPitch + breathe}
        headRoll={mHeadRoll}
        torsoLean={breathe * 0.4}
        leftArmX={mLeftArmX}
        leftArmZ={mLeftArmZ}
        rightArmX={mRightArmX}
        rightArmZ={mRightArmZ}
        mouthOpen={mEnergy}
        showTablet={showTablet}
        tabletAlert
      />
    </ThreeCanvas>
  );
};
