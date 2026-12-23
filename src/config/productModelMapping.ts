import { PRODUCTS } from '../data/products';
import { MOCKUP_MODELS } from '../data/mockupModels';
import { PRODUCT_MODEL_MAPPING } from '../data/productModelMapping';
import type { FabricPreset } from '../data/garmentColors';
import {
  MODEL_MATERIAL_GROUPS,
  type MaterialGroupConfig,
} from './productMaterialMapping';
import {
  getColorVariantsForProduct,
  type ColorVariant,
} from './productColorVariants';

/**
 * Complete typed 3D configuration for every catalog SKU.
 * Connects: catalog product ↔ GLB model ↔ material groups ↔ verified colors.
 */
export interface Product3DConfig {
  productId: string;
  sku: string;
  modelId: string;
  modelPath: string;
  category: string;
  garmentType: string;
  materialPreset: FabricPreset;
  fitScale: number;
  draco: boolean;
  materialGroups: MaterialGroupConfig;
  availableColors: ColorVariant[];
  supportsFrontView: boolean;
  supportsBackView: boolean;
  supportsArtwork: boolean;
  supports3DRotation: boolean;
}

export const PRODUCT_3D_CONFIGS: Record<string, Product3DConfig> = Object.fromEntries(
  PRODUCTS.map((product) => {
    const entry = PRODUCT_MODEL_MAPPING[product.id];
    const modelId = entry?.modelId ?? 'classic-tshirt';
    const spec = MOCKUP_MODELS[modelId] ?? MOCKUP_MODELS['classic-tshirt'];
    const materialGroups =
      MODEL_MATERIAL_GROUPS[modelId] ?? MODEL_MATERIAL_GROUPS['classic-tshirt'];

    const cfg: Product3DConfig = {
      productId: product.id,
      sku: product.sku,
      modelId: spec.id,
      modelPath: spec.url,
      category: product.category,
      garmentType: spec.family,
      materialPreset: entry?.materialPreset ?? spec.materialPreset,
      fitScale: entry?.fitScale ?? 1,
      draco: spec.draco,
      materialGroups,
      availableColors: getColorVariantsForProduct(product.id),
      supportsFrontView: true,
      supportsBackView: entry?.supportsBack ?? spec.supportsBack,
      supportsArtwork: true,
      supports3DRotation: entry?.mode === '3d',
    };

    return [product.id, cfg];
  })
);

export function getProduct3DConfig(productId: string): Product3DConfig | undefined {
  return PRODUCT_3D_CONFIGS[productId];
}

export function getProduct3DConfigBySku(sku: string): Product3DConfig | undefined {
  const target = sku.trim().toLowerCase();
  return Object.values(PRODUCT_3D_CONFIGS).find(
    (c) => c.sku.toLowerCase() === target
  );
}

export function getAllProduct3DConfigs(): Product3DConfig[] {
  return Object.values(PRODUCT_3D_CONFIGS);
}
