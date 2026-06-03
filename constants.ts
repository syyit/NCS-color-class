
import { ColorHSL, HarmonyType, ColorNCS } from './types';

export const hslToCss = (hsl: ColorHSL): string => {
  return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
};

// Simplified NCS to HSL mapping for visualization
export const ncsToHsl = (ncs: ColorNCS): ColorHSL => {
  // L calculation: High whiteness means high lightness, high blackness means low lightness
  // Pure chromatic color sits in the middle (L=50)
  const lightness = (100 - ncs.s + (100 - ncs.c - ncs.s)) / 2;
  // Saturation calculation: Chromaticness normalized relative to available range
  const saturation = ncs.c; 
  
  return {
    h: ncs.hueAngle,
    s: saturation,
    l: lightness
  };
};

export const getNCSLabel = (ncs: ColorNCS): string => {
  const s = ncs.s.toString().padStart(2, '0');
  const c = ncs.c.toString().padStart(2, '0');
  return `S ${s}${c}-${ncs.hue}`;
};

export const getHarmonyColors = (base: ColorHSL, type: HarmonyType): ColorHSL[] => {
  switch (type) {
    case HarmonyType.COMPLEMENTARY:
      return [base, { ...base, h: (base.h + 180) % 360 }];
    case HarmonyType.ANALOGOUS:
      return [{ ...base, h: (base.h + 330) % 360 }, base, { ...base, h: (base.h + 30) % 360 }];
    case HarmonyType.TRIADIC:
      return [base, { ...base, h: (base.h + 120) % 360 }, { ...base, h: (base.h + 240) % 360 }];
    case HarmonyType.MONOCHROMATIC:
      return [{ ...base, l: Math.max(0, base.l - 30) }, base, { ...base, l: Math.min(100, base.l + 30) }];
    default:
      return [base];
  }
};

export const PRESET_CHALLENGES = [
  {
    title: "NCS 同調性配色挑戰",
    description: "請在色相環上選擇三個不同的色相，但必須在 NCS 三角形中保持完全相同的黑度與彩度位置。",
    targetMood: "統一感、專業、和諧"
  },
  {
    title: "科技感產品設計",
    description: "為一款新型智慧手機外殼設計配色。",
    targetMood: "現代、冷酷、高效"
  },
  {
    title: "有機護膚品包裝",
    description: "為一個主打天然、草本的保養品牌設計。",
    targetMood: "自然、放鬆、清新"
  }
];
