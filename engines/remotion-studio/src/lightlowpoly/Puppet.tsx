import React, { useMemo } from "react";
import * as THREE from "three";
import { PALETTE } from "./constants";

export interface PuppetProps {
  role: "analista" | "morador";
  position: [number, number, number];
  rotationY?: number;
  headYaw?: number;
  headPitch?: number;
  headRoll?: number;
  torsoLean?: number;
  leftArmX?: number;
  leftArmZ?: number;
  rightArmX?: number;
  rightArmZ?: number;
  /** Energia RMS normalizada (0..1) vinda do speech-energy.json */
  mouthOpen?: number;
  showTablet?: boolean;
  tabletAlert?: boolean;
}

function createTabletTexture(alertMode: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 180;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0B1220";
    ctx.fillRect(0, 0, 256, 180);

    // Borda de alerta
    ctx.strokeStyle = alertMode ? PALETTE.red : PALETTE.cyan;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 240, 164);

    // Ícone de raio
    ctx.fillStyle = alertMode ? PALETTE.amber : PALETTE.cyan;
    ctx.beginPath();
    ctx.moveTo(138, 24);
    ctx.lineTo(96, 86);
    ctx.lineTo(128, 86);
    ctx.lineTo(116, 134);
    ctx.lineTo(160, 72);
    ctx.lineTo(128, 72);
    ctx.closePath();
    ctx.fill();

    // Barra diagonal cortando o raio (SEM LUZ)
    if (alertMode) {
      ctx.strokeStyle = PALETTE.red;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(82, 126);
      ctx.lineTo(174, 34);
      ctx.stroke();
    }

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 28px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(alertMode ? "SEM LUZ" : "LIGHT RJ", 128, 160);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const MAT_PROPS = {
  flatShading: true as const,
  roughness: 0.8,
  metalness: 0.1,
};

export const Puppet: React.FC<PuppetProps> = ({
  role,
  position,
  rotationY = 0,
  headYaw = 0,
  headPitch = 0,
  headRoll = 0,
  torsoLean = 0,
  leftArmX = 0,
  leftArmZ = 0.22,
  rightArmX = 0,
  rightArmZ = -0.22,
  mouthOpen = 0,
  showTablet = false,
  tabletAlert = true,
}) => {
  const isAnalyst = role === "analista";
  const shirtColor = isAnalyst ? PALETTE.teal : PALETTE.orange;
  const skinColor = isAnalyst ? PALETTE.skinAnalyst : PALETTE.skinCitizen;
  const mouthScaleY = 0.22 + Math.min(1, Math.max(0, mouthOpen)) * 1.15;

  const tabletTex = useMemo(() => {
    if (!showTablet) return null;
    return createTabletTexture(tabletAlert);
  }, [showTablet, tabletAlert]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Tronco facetado */}
      <group rotation={[torsoLean, 0, 0]} position={[0, 1.05, 0]}>
        <mesh castShadow receiveShadow position={[0, 0.52, 0]}>
          <cylinderGeometry args={[0.42, 0.52, 1.15, 6]} />
          <meshStandardMaterial color={shirtColor} {...MAT_PROPS} />
        </mesh>

        {/* Gola / detalhe de blazer do Analista */}
        {isAnalyst && (
          <mesh position={[0, 0.92, 0.34]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[0.28, 0.36, 0.1]} />
            <meshStandardMaterial color="#E2E8F0" {...MAT_PROPS} />
          </mesh>
        )}

        {/* Pescoço */}
        <mesh castShadow position={[0, 1.18, 0]}>
          <cylinderGeometry args={[0.14, 0.16, 0.22, 6]} />
          <meshStandardMaterial color={skinColor} {...MAT_PROPS} />
        </mesh>

        {/* Cabeça articulada low-poly */}
        <group position={[0, 1.62, 0]} rotation={[headPitch, headYaw, headRoll]}>
          <mesh castShadow receiveShadow>
            <dodecahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color={skinColor} {...MAT_PROPS} />
          </mesh>

          {/* Cabelo curto castanho-escuro facetado */}
          <mesh castShadow position={[0, 0.22, -0.04]} scale={[1.06, 0.72, 1.04]}>
            <dodecahedronGeometry args={[0.4, 0]} />
            <meshStandardMaterial color={PALETTE.hairDark} {...MAT_PROPS} />
          </mesh>

          {/* Olhos */}
          <mesh position={[-0.14, 0.05, 0.36]}>
            <boxGeometry args={[0.075, 0.075, 0.05]} />
            <meshStandardMaterial color="#0F172A" {...MAT_PROPS} />
          </mesh>
          <mesh position={[0.14, 0.05, 0.36]}>
            <boxGeometry args={[0.075, 0.075, 0.05]} />
            <meshStandardMaterial color="#0F172A" {...MAT_PROPS} />
          </mesh>

          {/* Óculos poligonais escuros (Analista) */}
          {isAnalyst && (
            <group position={[0, 0.05, 0.38]}>
              <mesh position={[-0.14, 0, 0]}>
                <boxGeometry args={[0.19, 0.13, 0.04]} />
                <meshStandardMaterial
                  color={PALETTE.glassesDark}
                  transparent
                  opacity={0.78}
                  {...MAT_PROPS}
                />
              </mesh>
              <mesh position={[0.14, 0, 0]}>
                <boxGeometry args={[0.19, 0.13, 0.04]} />
                <meshStandardMaterial
                  color={PALETTE.glassesDark}
                  transparent
                  opacity={0.78}
                  {...MAT_PROPS}
                />
              </mesh>
              <mesh position={[0, 0.02, 0.01]}>
                <boxGeometry args={[0.1, 0.03, 0.03]} />
                <meshStandardMaterial color={PALETTE.glassesDark} {...MAT_PROPS} />
              </mesh>
            </group>
          )}

          {/* Boca reativa ao envelope RMS de fala */}
          <mesh position={[0, -0.15, 0.37]} scale={[1, mouthScaleY, 1]}>
            <boxGeometry args={[0.2, 0.1, 0.04]} />
            <meshStandardMaterial color="#3B1D1A" {...MAT_PROPS} />
          </mesh>
        </group>

        {/* Braço Esquerdo */}
        <group position={[-0.52, 0.92, 0]} rotation={[leftArmX, 0, leftArmZ]}>
          <mesh castShadow position={[0, -0.36, 0]}>
            <cylinderGeometry args={[0.11, 0.1, 0.72, 6]} />
            <meshStandardMaterial color={shirtColor} {...MAT_PROPS} />
          </mesh>
          <mesh castShadow position={[0, -0.76, 0]}>
            <dodecahedronGeometry args={[0.12, 0]} />
            <meshStandardMaterial color={skinColor} {...MAT_PROPS} />
          </mesh>
        </group>

        {/* Braço Direito (segura o tablet no Morador quando ativo) */}
        <group position={[0.52, 0.92, 0]} rotation={[rightArmX, 0, rightArmZ]}>
          <mesh castShadow position={[0, -0.36, 0]}>
            <cylinderGeometry args={[0.11, 0.1, 0.72, 6]} />
            <meshStandardMaterial color={shirtColor} {...MAT_PROPS} />
          </mesh>
          <mesh castShadow position={[0, -0.76, 0]}>
            <dodecahedronGeometry args={[0.12, 0]} />
            <meshStandardMaterial color={skinColor} {...MAT_PROPS} />
          </mesh>

          {showTablet && tabletTex && (
            <group position={[-0.12, -0.72, 0.24]} rotation={[-0.35, -0.25, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.68, 0.48, 0.05]} />
                <meshStandardMaterial color="#1E293B" {...MAT_PROPS} />
              </mesh>
              <mesh position={[0, 0, 0.028]}>
                <planeGeometry args={[0.62, 0.42]} />
                <meshBasicMaterial map={tabletTex} />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
};
