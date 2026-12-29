export const COMPOSITION_ID = "AssistenteYoutubeBlockbuster45s";
export const OUTPUT_NAME = "assistente-youtube-blockbuster-45s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1350; // 45s exatos @ 30fps

// Safe Zones mobile rígidas (px)
export const SAFE = {
  left: 56,
  right: 150,
  top: 150,
  bottom: 380,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 874px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1390px
export const CAPTION_RESERVE_H = 185; // Espaço reservado para RetentionCaptions

// Paleta alegre, clara e vibrante de alto contraste
export const PALETTE = {
  cream: "#FFFDF7",
  sun: "#FACC15",
  royal: "#2563EB",
  sky: "#0EA5E9",
  coral: "#FF5E3A",
  mint: "#10B981",
  purple: "#7C3AED",
  ink: "#0F172A",
  white: "#FFFFFF",
} as const;

export const FONT_DISPLAY = '"Montserrat", "Inter", system-ui, sans-serif';
export const FONT_BODY = '"Inter", "Montserrat", system-ui, sans-serif';

// Cenas exatas — soma = 1350 frames (45s @ 30fps)
export const SCENES = {
  scene1: { from: 0, duration: 210 },   // 00:00–00:07 (Hook)
  scene2: { from: 210, duration: 210 }, // 00:07–00:14 (O Problema)
  scene3: { from: 420, duration: 240 }, // 00:14–00:22 (A Solução)
  scene4: { from: 660, duration: 240 }, // 00:22–00:30 (Pesquisa & Estratégia)
  scene5: { from: 900, duration: 240 }, // 00:30–00:38 (Segurança & Controle)
  scene6: { from: 1140, duration: 210 }, // 00:38–00:45 (Fechamento / CTA)
} as const;

// Batidas reais calibradas pelos word_timestamps (gemini-transcribe-1) em frames locais
export const BEATS = {
  s1FlashLocal: 85,      // "E se um robô..." (global 85)
  s1BadgeLocal: 132,     // "quase tudo por você" (global 132)
  s2LockLocal: 145,      // "trava." (global 355)
  s3Click1Local: 108,    // Clique "CRIAR UPLOAD" (global 528)
  s3Click2Local: 178,    // Clique "VERIFICAR" (global 598)
  s4TermosLocal: 71,     // "termos," (global 731)
  s4HorariosLocal: 90,   // "horários" (global 750)
  s4RefsLocal: 113,      // "referências." (global 773)
  s4SlamLocal: 143,      // "Sem adivinhação." (global 803)
  s5TituloLocal: 65,     // "título" (global 965)
  s5NaoListadoLocal: 131,// "Não listado" (global 1031)
  s5AprovarLocal: 164,   // "aprovar." (global 1064)
  s6ComandoLocal: 28,    // "comando." (global 1168)
  s6MaisLocal: 99,       // "Mais tempo para criar." (global 1239)
  s6MenosLocal: 141,     // "Menos trabalho repetitivo." (global 1281)
  voiceEndGlobal: 1321,  // 44.03s (~0.97s de respiro final legível)
} as const;

export const AUDIO_FILE = `audio/${OUTPUT_NAME}.wav`;
export const VOICE_VOLUME = 0.75;

// Configurações de mola (Blockbuster Cinético com overshoot controlado)
export const SPRING_SLAM = { damping: 14, stiffness: 210, mass: 0.85 } as const;
export const SPRING_POP = { damping: 12, stiffness: 175, mass: 0.9 } as const;
export const SPRING_WHIP = { damping: 18, stiffness: 220, mass: 0.8 } as const;
export const SPRING_SMOOTH = { damping: 24, stiffness: 130, mass: 1 } as const;

/**
 * Micro-shake determinístico para impactos (zero Math.random).
 */
export function microShake(
  frame: number,
  hitFrame: number,
  intensity = 12,
  duration = 12
): { x: number; y: number } {
  const dt = frame - hitFrame;
  if (dt < 0 || dt >= duration) {
    return { x: 0, y: 0 };
  }
  const decay = 1 - dt / duration;
  return {
    x: Math.sin(dt * 2.9 + hitFrame * 0.3) * intensity * decay,
    y: Math.cos(dt * 3.7 + hitFrame * 0.7) * intensity * 0.7 * decay,
  };
}

export interface SfxCue {
  frame: number;
  file: string;
  volume: number;
  durationInFrames: number;
}

// SFX alegres/cinéticos calibrados entre 0.14 e 0.20 (nunca abafando a voz a 0.75)
export const SFX_CUES: SfxCue[] = [
  { frame: 2, file: "impact-80s.wav", volume: 0.16, durationInFrames: 24 },
  { frame: 67, file: "riser-blockbuster.wav", volume: 0.14, durationInFrames: 26 },
  { frame: 85, file: "pop-blockbuster.wav", volume: 0.18, durationInFrames: 16 },
  { frame: 210, file: "whoosh-80s.wav", volume: 0.18, durationInFrames: 22 },
  { frame: 245, file: "pop-blockbuster.wav", volume: 0.16, durationInFrames: 16 },
  { frame: 355, file: "impact-80s.wav", volume: 0.19, durationInFrames: 24 },
  { frame: 420, file: "whoosh-80s.wav", volume: 0.19, durationInFrames: 22 },
  { frame: 528, file: "clique-neon.wav", volume: 0.16, durationInFrames: 14 },
  { frame: 598, file: "clique-neon.wav", volume: 0.15, durationInFrames: 14 },
  { frame: 660, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 22 },
  { frame: 731, file: "pop-blockbuster.wav", volume: 0.15, durationInFrames: 14 },
  { frame: 750, file: "pop-blockbuster.wav", volume: 0.15, durationInFrames: 14 },
  { frame: 773, file: "pop-blockbuster.wav", volume: 0.16, durationInFrames: 14 },
  { frame: 805, file: "chime-aprovacao.wav", volume: 0.18, durationInFrames: 18 },
  { frame: 900, file: "whoosh-80s.wav", volume: 0.18, durationInFrames: 22 },
  { frame: 965, file: "clique-neon.wav", volume: 0.14, durationInFrames: 14 },
  { frame: 1031, file: "chime-aprovacao.wav", volume: 0.2, durationInFrames: 20 },
  { frame: 1140, file: "whoosh-80s.wav", volume: 0.18, durationInFrames: 22 },
  { frame: 1168, file: "pop-blockbuster.wav", volume: 0.17, durationInFrames: 16 },
  { frame: 1239, file: "chime-aprovacao.wav", volume: 0.18, durationInFrames: 20 },
  { frame: 1281, file: "pop-blockbuster.wav", volume: 0.17, durationInFrames: 16 },
];
