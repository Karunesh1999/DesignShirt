import {
  getAllProduct3DConfigs,
  getProduct3DConfig,
  getProduct3DConfigBySku,
  type Product3DConfig,
} from '../config/productModelMapping';
import {
  getEditableMaterialGroups,
  MODEL_MATERIAL_GROUPS,
  type MaterialGroupConfig,
  type MaterialGroupKey,
} from '../config/productMaterialMapping';
import {
  getColorVariantsForProduct,
  type ColorVariant,
} from '../config/productColorVariants';
import { MOCKUP_MODELS, type MockupModelSpec } from '../data/mockupModels';
import { getMappingStats } from '../data/productModelMapping';

export const productModelService = {
  getConfig(productId: string): Product3DConfig | undefined {
    return getProduct3DConfig(productId);
  },

  getConfigBySku(sku: string): Product3DConfig | undefined {
    return getProduct3DConfigBySku(sku);
  },

  getAllConfigs(): Product3DConfig[] {
    return getAllProduct3DConfigs();
  },

  getModelSpec(modelId: string): MockupModelSpec | undefined {
    return MOCKUP_MODELS[modelId];
  },

  getMaterialGroups(modelId: string): MaterialGroupConfig {
    return MODEL_MATERIAL_GROUPS[modelId] ?? MODEL_MATERIAL_GROUPS['classic-tshirt'];
  },

  getEditableGroups(modelId: string): MaterialGroupKey[] {
    return getEditableMaterialGroups(modelId);
  },

  getColorVariants(productId: string): ColorVariant[] {
    return getColorVariantsForProduct(productId);
  },

  getStats() {
    return getMappingStats();
  },
};
