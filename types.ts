
export interface ReferenceImage {
  id: string;
  url: string;
  base64: string;
}

export interface Preset {
  id: string;
  name: string;
  imageUrl: string;
  prompt: string;
}

export enum AppState {
  HOME = 'home',
  EDITOR = 'editor',
  PROCESSING = 'processing',
  RESULT = 'result'
}

export interface GenerationConfig {
  prompt: string;
  references: ReferenceImage[];
  preset?: Preset;
}
