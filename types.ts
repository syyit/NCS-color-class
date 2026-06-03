
export enum TheoryMode {
  TRADITIONAL = '傳統色彩學',
  NCS = 'NCS 自然色彩系統'
}

export enum HarmonyType {
  COMPLEMENTARY = '補色 (Complementary)',
  ANALOGOUS = '類比色 (Analogous)',
  TRIADIC = '三等分 (Triadic)',
  MONOCHROMATIC = '單色 (Monochromatic)',
  SPLIT_COMPLEMENTARY = '分裂補色 (Split-Complementary)',
  NCS_EQUI_NUANCE = 'NCS 等色面配色'
}

export interface ColorHSL {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

export interface ColorNCS {
  hue: string; // e.g., Y10R
  s: number;   // blackness 0-100
  c: number;   // chromaticness 0-100
  w: number;   // whiteness (100 - s - c)
  hueAngle: number; // mapping to 0-360 for HSL representation
}

export interface PaletteChallenge {
  title: string;
  description: string;
  targetMood: string;
}

export interface AIFeedback {
  score: number;
  comments: string;
  suggestions: string[];
}
