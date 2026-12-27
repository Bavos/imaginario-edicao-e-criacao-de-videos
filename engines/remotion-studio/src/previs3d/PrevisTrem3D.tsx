import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const PREVIS_TREM_FPS = 24;
export const PREVIS_TREM_DURATION_IN_FRAMES = 192; // 8 segundos a 24fps
export const PREVIS_TREM_WIDTH = 1280;
export const PREVIS_TREM_HEIGHT = 720;

// Paleta chapada de alto contraste para Video-to-Video (Muse Video 2 / Kling)
const COLORS = {
  sky: "#DCE6F2",
  road: "#334155",
  roadStripe: "#FACC15",
  sidewalk: "#475569",
  ballast: "#1E293B",
  sleeper: "#57534E",
  rail: "#94A3B8",
  buildingA: "#475569",
  buildingB: "#64748B",
  buildingRoof: "#334155",
  gateYellow: "#FACC15",
  gateBlack: "#0F172A",
  warningRed: "#EF4444",
  warningOff: "#450A0A",
  jacket: "#F97316",
  pants: "#1E293B",
  shoes: "#0F172A",
  skin: "#FDBA74",
  hair: "#1E293B",
  trainBody: "#F8FAFC",
  trainStripe: "#10B981",
  trainWindow: "#1E293B",
  trainRoof: "#CBD5E1",
  trainBogie: "#0F172A",
  headlight: "#FEF08A",
} as const;

type BuildingSpec = {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  color: string;
};

// Blocos low-poly determinísticos ao fundo (zero Math.random)
const BUILDINGS: readonly BuildingSpec[] = [
  { x: -16.5, z: -12.0, w: 5.0, h: 11.5, d: 5.5, color: COLORS.buildingA },
  { x: -11.0, z: -10.5, w: 4.2, h: 8.5, d: 4.5, color: COLORS.buildingB },
  { x: -6.2, z: -13.0, w: 4.8, h: 13.0, d: 5.0, color: COLORS.buildingA },
  { x: -1.5, z: -11.5, w: 3.8, h: 7.2, d: 4.2, color: COLORS.buildingB },
  { x: 3.0, z: -14.0, w: 5.2, h: 12.2, d: 5.5, color: COLORS.buildingA },
  { x: 8.2, z: -10.8, w: 4.4, h: 9.0, d: 4.6, color: COLORS.buildingB },
  { x: 13.5, z: -12.5, w: 5.0, h: 11.0, d: 5.2, color: COLORS.buildingA },
  { x: 18.8, z: -11.0, w: 4.6, h: 8.0, d: 4.5, color: COLORS.buildingB },
  // Segunda fileira ao fundo para profundidade
  { x: -13.5, z: -19.5, w: 6.5, h: 15.5, d: 6.0, color: COLORS.buildingB },
  { x: -3.5, z: -20.0, w: 7.0, h: 16.5, d: 6.5, color: COLORS.buildingA },
  { x: 6.5, z: -19.0, w: 6.0, h: 14.5, d: 5.8, color: COLORS.buildingB },
  { x: 15.5, z: -20.5, w: 6.8, h: 15.0, d: 6.0, color: COLORS.buildingA },
];

const ROAD_DASHES = [-10, -7.2, -4.4, 1.2, 4.0, 6.8, 9.6, 12.4];
const SLEEPER_POSITIONS = Array.from({ length: 45 }, (_, i) => -33 + i * 1.5);
const GATE_STRIPE_SEGMENTS = [0, 1, 2, 3, 4, 5, 6, 7];

const CameraRig: React.FC<{ frame: number; durationInFrames: number }> = ({
  frame,
  durationInFrames,
}) => {
  const { camera } = useThree();

  // Dolly-In lento e contínuo de z = 11 até z = 7.5
  const camZ = interpolate(frame, [0, durationInFrames - 1], [11.0, 7.5], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const camY = interpolate(frame, [0, durationInFrames - 1], [2.45, 2.1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const camX = interpolate(frame, [0, durationInFrames - 1], [0.25, -0.15], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Leve Pan acompanhando o trem da direita para a esquerda (frames 40..165)
  const lookAtX = interpolate(
    frame,
    [0, 38, 102, 165, durationInFrames - 1],
    [0.1, 0.75, -0.35, -1.25, -0.75],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const lookAtY = interpolate(frame, [0, durationInFrames - 1], [1.55, 1.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookAtX, lookAtY, -2.2);

  if (camera instanceof THREE.PerspectiveCamera) {
    camera.fov = 38;
    camera.updateProjectionMatrix();
  }

  return null;
};

const StreetAndTracks: React.FC = () => {
  return (
    <group>
      {/* Plano base do solo */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.04, -5]}
        receiveShadow
      >
        <planeGeometry args={[120, 90]} />
        <meshStandardMaterial
          color={COLORS.sidewalk}
          roughness={0.95}
          metalness={0}
        />
      </mesh>

      {/* Rua principal (cinza escuro #334155) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[7.6, 36]} />
        <meshStandardMaterial
          color={COLORS.road}
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* Faixa amarela central (#FACC15) */}
      {ROAD_DASHES.map((zPos) => (
        <mesh
          key={`dash-${zPos}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.01, zPos]}
          receiveShadow
        >
          <planeGeometry args={[0.24, 1.55]} />
          <meshStandardMaterial
            color={COLORS.roadStripe}
            roughness={0.8}
            metalness={0}
          />
        </mesh>
      ))}

      {/* Lastro da ferrovia (eixo X em z = -2.2) */}
      <mesh position={[0, 0.02, -2.2]} receiveShadow>
        <boxGeometry args={[90, 0.08, 2.8]} />
        <meshStandardMaterial
          color={COLORS.ballast}
          roughness={0.95}
          metalness={0}
        />
      </mesh>

      {/* Dormentes */}
      {SLEEPER_POSITIONS.map((xPos) => (
        <mesh
          key={`sleeper-${xPos}`}
          position={[xPos, 0.07, -2.2]}
          receiveShadow
        >
          <boxGeometry args={[0.32, 0.08, 2.2]} />
          <meshStandardMaterial
            color={COLORS.sleeper}
            roughness={0.9}
            metalness={0}
          />
        </mesh>
      ))}

      {/* Trilhos metálicos */}
      <mesh position={[0, 0.14, -1.65]} castShadow receiveShadow>
        <boxGeometry args={[90, 0.1, 0.12]} />
        <meshStandardMaterial
          color={COLORS.rail}
          roughness={0.4}
          metalness={0.4}
        />
      </mesh>
      <mesh position={[0, 0.14, -2.75]} castShadow receiveShadow>
        <boxGeometry args={[90, 0.1, 0.12]} />
        <meshStandardMaterial
          color={COLORS.rail}
          roughness={0.4}
          metalness={0.4}
        />
      </mesh>
    </group>
  );
};

const CrossingGate: React.FC<{
  position: [number, number, number];
  direction: 1 | -1;
  frame: number;
}> = ({ position, direction, frame }) => {
  // Luzes de alerta alternando deterministicamente a cada 8 frames
  const blinkA = Math.floor(frame / 8) % 2 === 0;
  const blinkB = !blinkA;

  return (
    <group position={position}>
      {/* Base do poste */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 0.5, 0.45]} />
        <meshStandardMaterial color={COLORS.gateBlack} roughness={0.85} />
      </mesh>

      {/* Poste vertical listrado amarelo e preto */}
      {[0, 1, 2, 3, 4, 5].map((idx) => (
        <mesh
          key={`post-${idx}`}
          position={[0, 0.72 + idx * 0.44, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.24, 0.44, 0.24]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? COLORS.gateYellow : COLORS.gateBlack}
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* Barra horizontal da cancela listrada amarelo e preto */}
      <group position={[0, 1.15, 0.14]}>
        {GATE_STRIPE_SEGMENTS.map((seg) => (
          <mesh
            key={`arm-${seg}`}
            position={[direction * (0.35 + seg * 0.45), 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.45, 0.14, 0.08]} />
            <meshStandardMaterial
              color={seg % 2 === 0 ? COLORS.gateYellow : COLORS.gateBlack}
              roughness={0.75}
            />
          </mesh>
        ))}
      </group>

      {/* Suporte das luzes de passagem de nível */}
      <mesh position={[0, 2.65, 0.12]} castShadow>
        <boxGeometry args={[0.95, 0.14, 0.14]} />
        <meshStandardMaterial color={COLORS.gateBlack} roughness={0.8} />
      </mesh>
      <mesh position={[-0.32, 2.65, 0.22]}>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshStandardMaterial
          color={blinkA ? COLORS.warningRed : COLORS.warningOff}
          emissive={blinkA ? COLORS.warningRed : "#000000"}
          emissiveIntensity={blinkA ? 0.9 : 0}
        />
      </mesh>
      <mesh position={[0.32, 2.65, 0.22]}>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshStandardMaterial
          color={blinkB ? COLORS.warningRed : COLORS.warningOff}
          emissive={blinkB ? COLORS.warningRed : "#000000"}
          emissiveIntensity={blinkB ? 0.9 : 0}
        />
      </mesh>
    </group>
  );
};

const BackgroundCity: React.FC = () => {
  return (
    <group>
      {BUILDINGS.map((b, i) => (
        <group key={`bldg-${i}`} position={[b.x, b.h / 2, b.z]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial
              color={b.color}
              roughness={0.9}
              metalness={0}
            />
          </mesh>
          {/* Topo sutil para leitura de silhueta */}
          <mesh position={[0, b.h / 2 + 0.15, 0]}>
            <boxGeometry args={[b.w * 0.72, 0.3, b.d * 0.72]} />
            <meshStandardMaterial
              color={COLORS.buildingRoof}
              roughness={0.95}
              metalness={0}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const LowPolyCharacter: React.FC<{ frame: number }> = ({ frame }) => {
  // Respiração sutil determinística (ciclo de ~2.4s)
  const breath = Math.sin((frame / PREVIS_TREM_FPS) * Math.PI * 0.85) * 0.022;

  // Rotação da cabeça acompanhando o trem da direita (-0.42 rad) para a esquerda (+0.45 rad)
  const headYaw = interpolate(
    frame,
    [0, 35, 55, 102, 155, 191],
    [0.05, -0.42, -0.35, 0.05, 0.45, 0.18],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Leve inclinação do tronco junto com a respiração
  const torsoTilt = interpolate(frame, [40, 102, 165], [-0.03, 0.01, 0.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    // Posicionado de costas / 3/4 olhando para os trilhos (-Z)
    <group position={[-1.15, 0, 2.55]} rotation={[0, -0.22, 0]}>
      {/* Perna esquerda */}
      <mesh position={[-0.14, 0.46, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.19, 0.82, 0.22]} />
        <meshStandardMaterial color={COLORS.pants} roughness={0.85} />
      </mesh>
      <mesh position={[-0.14, 0.06, -0.05]} castShadow>
        <boxGeometry args={[0.21, 0.12, 0.32]} />
        <meshStandardMaterial color={COLORS.shoes} roughness={0.9} />
      </mesh>

      {/* Perna direita */}
      <mesh position={[0.14, 0.46, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.19, 0.82, 0.22]} />
        <meshStandardMaterial color={COLORS.pants} roughness={0.85} />
      </mesh>
      <mesh position={[0.14, 0.06, -0.05]} castShadow>
        <boxGeometry args={[0.21, 0.12, 0.32]} />
        <meshStandardMaterial color={COLORS.shoes} roughness={0.9} />
      </mesh>

      {/* Parte superior articulada (respiração + leve giro acompanhando trem) */}
      <group position={[0, 0.88 + breath, 0]} rotation={[0, torsoTilt, 0]}>
        {/* Torso — Jaqueta laranja vibrante (#F97316) */}
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.68, 0.3]} />
          <meshStandardMaterial color={COLORS.jacket} roughness={0.78} />
        </mesh>

        {/* Gola da jaqueta */}
        <mesh position={[0, 0.71, 0.02]} castShadow>
          <boxGeometry args={[0.3, 0.1, 0.24]} />
          <meshStandardMaterial color={COLORS.jacket} roughness={0.78} />
        </mesh>

        {/* Braço esquerdo */}
        <group position={[-0.36, 0.58, 0]} rotation={[0.06, 0, 0.08]}>
          <mesh position={[0, -0.26, 0]} castShadow>
            <boxGeometry args={[0.16, 0.56, 0.18]} />
            <meshStandardMaterial color={COLORS.jacket} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.57, 0]} castShadow>
            <boxGeometry args={[0.13, 0.12, 0.14]} />
            <meshStandardMaterial color={COLORS.skin} roughness={0.8} />
          </mesh>
        </group>

        {/* Braço direito */}
        <group position={[0.36, 0.58, 0]} rotation={[-0.04, 0, -0.08]}>
          <mesh position={[0, -0.26, 0]} castShadow>
            <boxGeometry args={[0.16, 0.56, 0.18]} />
            <meshStandardMaterial color={COLORS.jacket} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.57, 0]} castShadow>
            <boxGeometry args={[0.13, 0.12, 0.14]} />
            <meshStandardMaterial color={COLORS.skin} roughness={0.8} />
          </mesh>
        </group>

        {/* Cabeça com rotação determinística acompanhando o trem */}
        <group position={[0, 0.88, 0]} rotation={[0, headYaw, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.32, 0.34, 0.32]} />
            <meshStandardMaterial color={COLORS.skin} roughness={0.82} />
          </mesh>
          {/* Cabelo (parte traseira e topo para leitura clara de costas) */}
          <mesh position={[0, 0.09, 0.03]} castShadow>
            <boxGeometry args={[0.34, 0.2, 0.34]} />
            <meshStandardMaterial color={COLORS.hair} roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.02, 0.14]} castShadow>
            <boxGeometry args={[0.33, 0.22, 0.08]} />
            <meshStandardMaterial color={COLORS.hair} roughness={0.9} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

const TrainWagon: React.FC<{
  offsetX: number;
  isLead?: boolean;
}> = ({ offsetX, isLead = false }) => {
  const length = 8.4;
  return (
    <group position={[offsetX, 0, 0]}>
      {/* Chassi / Truques */}
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[length - 0.4, 0.34, 2.05]} />
        <meshStandardMaterial color={COLORS.trainBogie} roughness={0.85} />
      </mesh>

      {/* Carroceria branca (#F8FAFC) */}
      <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, 2.05, 2.35]} />
        <meshStandardMaterial color={COLORS.trainBody} roughness={0.65} />
      </mesh>

      {/* Faixa verde esmeralda (#10B981) nas laterais */}
      <mesh position={[0, 1.15, 1.19]}>
        <boxGeometry args={[length + 0.02, 0.36, 0.04]} />
        <meshStandardMaterial color={COLORS.trainStripe} roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.15, -1.19]}>
        <boxGeometry args={[length + 0.02, 0.36, 0.04]} />
        <meshStandardMaterial color={COLORS.trainStripe} roughness={0.6} />
      </mesh>

      {/* Faixa de janelas escuras */}
      <mesh position={[0, 1.82, 1.19]}>
        <boxGeometry args={[length - 0.7, 0.62, 0.04]} />
        <meshStandardMaterial color={COLORS.trainWindow} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.82, -1.19]}>
        <boxGeometry args={[length - 0.7, 0.62, 0.04]} />
        <meshStandardMaterial color={COLORS.trainWindow} roughness={0.35} />
      </mesh>

      {/* Teto / Ar-condicionado */}
      <mesh position={[0, 2.68, 0]} castShadow>
        <boxGeometry args={[length - 0.8, 0.24, 1.7]} />
        <meshStandardMaterial color={COLORS.trainRoof} roughness={0.75} />
      </mesh>

      {/* Frente aerodinâmica do vagão líder (apontando para -X) */}
      {isLead && (
        <group position={[-length / 2, 0, 0]}>
          <mesh position={[-0.35, 1.45, 0]} castShadow>
            <boxGeometry args={[0.7, 1.85, 2.25]} />
            <meshStandardMaterial color={COLORS.trainBody} roughness={0.65} />
          </mesh>
          {/* Faixa verde frontal */}
          <mesh position={[-0.71, 1.15, 0]}>
            <boxGeometry args={[0.04, 0.36, 2.26]} />
            <meshStandardMaterial color={COLORS.trainStripe} roughness={0.6} />
          </mesh>
          {/* Para-brisa frontal */}
          <mesh position={[-0.71, 1.86, 0]}>
            <boxGeometry args={[0.04, 0.65, 1.9]} />
            <meshStandardMaterial color={COLORS.trainWindow} roughness={0.3} />
          </mesh>
          {/* Faróis frontais */}
          <mesh position={[-0.72, 0.82, 0.68]}>
            <boxGeometry args={[0.05, 0.2, 0.28]} />
            <meshStandardMaterial
              color={COLORS.headlight}
              emissive={COLORS.headlight}
              emissiveIntensity={0.85}
            />
          </mesh>
          <mesh position={[-0.72, 0.82, -0.68]}>
            <boxGeometry args={[0.05, 0.2, 0.28]} />
            <meshStandardMaterial
              color={COLORS.headlight}
              emissive={COLORS.headlight}
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};

const LowPolyTrain: React.FC<{ frame: number }> = ({ frame }) => {
  // Cruza a tela da direita (+X) para a esquerda (-X) em alta velocidade entre frames 40 e 165
  const trainLeadX = interpolate(frame, [40, 165], [14.5, -39.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Vibração sutil determinística sobre os trilhos enquanto está em movimento
  const isMoving = frame >= 40 && frame <= 165;
  const railBounce = isMoving ? Math.sin(frame * 1.65) * 0.015 : 0;

  return (
    <group position={[trainLeadX, 0.16 + railBounce, -2.2]}>
      <TrainWagon offsetX={4.2} isLead />
      <TrainWagon offsetX={13.0} />
      <TrainWagon offsetX={21.8} />
    </group>
  );
};

export const PrevisTrem3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{ fov: 38, near: 0.1, far: 150, position: [0.25, 2.45, 11.0] }}
    >
      <color attach="background" args={[COLORS.sky]} />

      {/* Iluminação clara + luz direcional lateral com sombras suaves */}
      <ambientLight intensity={0.72} />
      <hemisphereLight args={["#F8FAFC", "#475569", 0.45]} />
      <directionalLight
        position={[14, 18, 12]}
        intensity={1.35}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={18}
        shadow-camera-bottom={-14}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-bias={-0.0005}
      />

      <CameraRig frame={frame} durationInFrames={durationInFrames} />

      <StreetAndTracks />
      <BackgroundCity />

      {/* Passagem de nível / Cancelas dos dois lados da rua */}
      <CrossingGate position={[-3.95, 0, -0.35]} direction={1} frame={frame} />
      <CrossingGate position={[3.95, 0, -0.35]} direction={-1} frame={frame} />

      <LowPolyCharacter frame={frame} />
      <LowPolyTrain frame={frame} />
    </ThreeCanvas>
  );
};
