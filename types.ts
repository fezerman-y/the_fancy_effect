
export enum EffectType {
  TYPEWRITER = 'TYPEWRITER',
  MATRIX = 'MATRIX',
  GLITCH = 'GLITCH',
  NEON = 'NEON',
  PARTICLES = 'PARTICLES',
  KINETIC = 'KINETIC',
  VAPORWAVE = 'VAPORWAVE',
  SPOTLIGHT = 'SPOTLIGHT',
  DISCO = 'DISCO',
  PHYSICS = 'PHYSICS',
  JELLY = 'JELLY',
  EMOJI = 'EMOJI',
  POPART = 'POPART',
  BOUNCE = 'BOUNCE',
  WAVE = 'WAVE',
  SOLITAIRE = 'SOLITAIRE',
  SPIRAL = 'SPIRAL',
}

export interface AnimationConfig {
  text: string;
  textColor: string;
  bgColor: string;
  bgPattern: 'none' | 'dots' | 'grid' | 'checker' | 'waves';
  fontSize: number;
  speed: number; // 1-20
  fontFamily: string;
  cursorMode: 'none' | 'fluid' | 'elastic' | 'sparkle';
  cameraMode: boolean;
  soundEnabled: boolean;
  audioReactive: boolean;
}

export interface RecorderState {
  isRecording: boolean;
  stream: MediaStream | null;
  mediaRecorder: MediaRecorder | null;
}