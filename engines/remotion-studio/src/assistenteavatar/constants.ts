export const COMPOSITION_ID = "AssistenteYoutubeAvatarExplainer45s";
export const OUTPUT_NAME = "assistente-youtube-avatar-explainer-45s";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1470; // 45s conteúdo + 4s CTA final Iamazing School = 49s @ 30fps

// Safe Zones mobile rígidas (px)
export const SAFE = {
  left: 56,
  right: 150,
  top: 150,
  bottom: 380,
} as const;

export const SAFE_W = W - SAFE.left - SAFE.right; // 874px
export const SAFE_H = H - SAFE.top - SAFE.bottom; // 1390px
export const STAGE_H = 840; // Zona Superior / Palco (y: 150px .. ~990px)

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

// Cenas exatas — soma = 1470 frames (49s @ 30fps)
export const SCENES = {
  scene1: { from: 0, duration: 210 },    // 00:00–00:07 (Hook)
  scene2: { from: 210, duration: 210 },  // 00:07–00:14 (O Problema)
  scene3: { from: 420, duration: 240 },  // 00:14–00:22 (A Solução)
  scene4: { from: 660, duration: 240 },  // 00:22–00:30 (Pesquisa & Estratégia)
  scene5: { from: 900, duration: 240 },  // 00:30–00:38 (Segurança & Controle)
  scene6: { from: 1140, duration: 210 }, // 00:38–00:45 (Fechamento)
  scene7: { from: 1350, duration: 120 }, // 00:45–00:49 (CTA Iamazing School)
} as const;

// 6 sprites RGBA reais em assets/assistente-youtube-avatar/ (espelhados no CI)
export const SPRITES = {
  hook: "assistente-youtube-avatar/01-avatar-hook.png",
  travado: "assistente-youtube-avatar/02-avatar-travado.png",
  apresentando: "assistente-youtube-avatar/03-avatar-apresentando.png",
  pesquisa: "assistente-youtube-avatar/04-avatar-pesquisa.png",
  aprovando: "assistente-youtube-avatar/05-avatar-aprovando.png",
  fechamento: "assistente-youtube-avatar/06-avatar-fechamento.png",
} as const;

// Batidas calibradas pelos word_timestamps reais em frames locais
export const BEATS = {
  s1FlashLocal: 105,     // Flash frame branco de 2f -> troca para 03-avatar-apresentando
  s1BadgeLocal: 132,     // "quase tudo por você"
  s2LockLocal: 105,      // Impacto / cadeado (~315f global)
  s3Click1Local: 108,    // Clique "CRIAR UPLOAD"
  s3Click2Local: 178,    // Clique "VERIFICAR"
  s4TermosLocal: 71,     // "termos,"
  s4HorariosLocal: 90,   // "horários"
  s4RefsLocal: 113,      // "referências."
  s4SlamLocal: 160,      // Slam "SEM ADIVINHAÇÃO" (~820f global)
  s5TituloLocal: 65,     // "título"
  s5NaoListadoLocal: 131,// "Não listado"
  s5AprovarLocal: 164,   // "aprovar."
  s6ComandoLocal: 28,    // "comando."
  s6MaisLocal: 99,       // "Mais tempo para criar."
  s6MenosLocal: 141,     // "Menos trabalho repetitivo."
  voiceEndGlobal: 1321,  // 44.04s (~0.96s de hold final legível)
} as const;

export const AUDIO_FILE = `audio/${OUTPUT_NAME}.wav`;
export const VOICE_VOLUME = 0.75;

// Molas Blockbuster Cinético
export const SPRING_SLAM = { damping: 14, stiffness: 210, mass: 0.85 } as const;
export const SPRING_POP = { damping: 12, stiffness: 175, mass: 0.9 } as const;
export const SPRING_WHIP = { damping: 18, stiffness: 220, mass: 0.8 } as const;
export const SPRING_AVATAR = { damping: 14, stiffness: 180, mass: 0.9 } as const;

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

// SFX alegres/cinéticos (0.14–0.20, sem abafar a voz em 0.75)
export const SFX_CUES: SfxCue[] = [
  { frame: 2, file: "impact-80s.wav", volume: 0.16, durationInFrames: 24 },
  { frame: 87, file: "riser-blockbuster.wav", volume: 0.14, durationInFrames: 26 },
  { frame: 105, file: "pop-blockbuster.wav", volume: 0.18, durationInFrames: 16 },
  { frame: 210, file: "whoosh-80s.wav", volume: 0.18, durationInFrames: 22 },
  { frame: 245, file: "pop-blockbuster.wav", volume: 0.16, durationInFrames: 16 },
  { frame: 315, file: "impact-80s.wav", volume: 0.19, durationInFrames: 24 },
  { frame: 420, file: "whoosh-80s.wav", volume: 0.19, durationInFrames: 22 },
  { frame: 528, file: "clique-neon.wav", volume: 0.16, durationInFrames: 14 },
  { frame: 598, file: "clique-neon.wav", volume: 0.15, durationInFrames: 14 },
  { frame: 660, file: "whoosh-80s.wav", volume: 0.17, durationInFrames: 22 },
  { frame: 731, file: "pop-blockbuster.wav", volume: 0.15, durationInFrames: 14 },
  { frame: 750, file: "pop-blockbuster.wav", volume: 0.15, durationInFrames: 14 },
  { frame: 773, file: "pop-blockbuster.wav", volume: 0.16, durationInFrames: 14 },
  { frame: 820, file: "chime-aprovacao.wav", volume: 0.18, durationInFrames: 18 },
  { frame: 900, file: "whoosh-80s.wav", volume: 0.18, durationInFrames: 22 },
  { frame: 965, file: "clique-neon.wav", volume: 0.14, durationInFrames: 14 },
  { frame: 1031, file: "chime-aprovacao.wav", volume: 0.2, durationInFrames: 20 },
  { frame: 1140, file: "whoosh-80s.wav", volume: 0.18, durationInFrames: 22 },
  { frame: 1168, file: "pop-blockbuster.wav", volume: 0.17, durationInFrames: 16 },
  { frame: 1239, file: "chime-aprovacao.wav", volume: 0.18, durationInFrames: 20 },
  { frame: 1281, file: "pop-blockbuster.wav", volume: 0.17, durationInFrames: 16 },
  { frame: 1350, file: "whoosh-80s.wav", volume: 0.18, durationInFrames: 22 },
  { frame: 1366, file: "chime-aprovacao.wav", volume: 0.19, durationInFrames: 20 },
  { frame: 1390, file: "pop-blockbuster.wav", volume: 0.16, durationInFrames: 16 },
];
