import type { ProductColor } from '../types';

export type FabricPreset = 'cotton' | 'fleece' | 'pique' | 'performance' | 'jersey' | 'canvas';

export interface FabricPresetConfig {
  label: string;
  roughnessMin: number;
  roughnessMax: number;
  normalScale: number;
  sheenLight: number;
  sheenDark: number;
  envIntensityLight: number;
  envIntensityDark: number;
  aoIntensity: number;
  weaveRepeat: number;
}

export const FABRIC_PRESETS: Record<FabricPreset, FabricPresetConfig> = {
  cotton: {
    label: '100% Cotton Jersey',
    roughnessMin: 220,
    roughnessMax: 248,
    normalScale: 0.55,
    sheenLight: 0.24,
    sheenDark: 0.08,
    envIntensityLight: 0.28,
    envIntensityDark: 0.16,
    aoIntensity: 0.78,
    weaveRepeat: 10,
  },
  fleece: {
    label: '50/50 Brushed Fleece',
    roughnessMin: 230,
    roughnessMax: 252,
    normalScale: 0.7,
    sheenLight: 0.3,
    sheenDark: 0.1,
    envIntensityLight: 0.24,
    envIntensityDark: 0.14,
    aoIntensity: 0.85,
    weaveRepeat: 8,
  },
  pique: {
    label: 'Cotton Piqué Knit',
    roughnessMin: 218,
    roughnessMax: 246,
    normalScale: 0.8,
    sheenLight: 0.2,
    sheenDark: 0.08,
    envIntensityLight: 0.3,
    envIntensityDark: 0.18,
    aoIntensity: 0.82,
    weaveRepeat: 16,
  },
  performance: {
    label: 'Moisture-Wicking Poly',
    roughnessMin: 185,
    roughnessMax: 220,
    normalScale: 0.4,
    sheenLight: 0.28,
    sheenDark: 0.14,
    envIntensityLight: 0.42,
    envIntensityDark: 0.24,
    aoIntensity: 0.7,
    weaveRepeat: 14,
  },
  jersey: {
    label: 'Athletic Mesh Jersey',
    roughnessMin: 195,
    roughnessMax: 228,
    normalScale: 0.65,
    sheenLight: 0.24,
    sheenDark: 0.12,
    envIntensityLight: 0.36,
    envIntensityDark: 0.22,
    aoIntensity: 0.75,
    weaveRepeat: 18,
  },
  canvas: {
    label: 'Heavy Cotton Canvas',
    roughnessMin: 232,
    roughnessMax: 252,
    normalScale: 0.85,
    sheenLight: 0.15,
    sheenDark: 0.06,
    envIntensityLight: 0.22,
    envIntensityDark: 0.12,
    aoIntensity: 0.88,
    weaveRepeat: 12,
  },
};

export const DEFAULT_GARMENT_COLORS: ProductColor[] = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#171B22' },
  { name: 'Navy', hex: '#142B45' },
  { name: 'Heather Gray', hex: '#9CA3AF' },
  { name: 'Red', hex: '#DC2626' },
  { name: 'Royal Blue', hex: '#2563EB' },
  { name: 'Forest Green', hex: '#166534' },
  { name: 'Orange', hex: '#E96B2C' },
];
