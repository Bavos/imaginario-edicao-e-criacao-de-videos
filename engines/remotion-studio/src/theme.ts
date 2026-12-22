/**
 * Tokens padrão espelhados de `referencia-de-estilo/estilo.md`.
 * Atualize ou sobrescreva via props da composição quando o usuário personalizar o estilo.
 */
export const ESTILO_PADRAO = {
  estiloBase: "quadro_branco",
  cores: {
    fundo: "#F5F5F0",
    primario: "#1A1A1A",
    destaque: "#E63946",
    legendaAtiva: "#2563EB",
    legendaInativa: "#1A1A1A",
  },
  letras: {
    titulo: '"Caveat", cursive',
    corpo: '"Inter", system-ui, -apple-system, sans-serif',
  },
  animacao: {
    springConfig: {
      damping: 12,
      stiffness: 120,
      mass: 1,
    },
  },
  fps: 30,
} as const;

export interface WhisperWord {
  word: string;
  start: number;
  end: number;
}
