import React, { useEffect } from 'react';
import * as THREE from 'three';
import {
  MODEL_MATERIAL_GROUPS,
  type MaterialGroupConfig,
  type MaterialGroupKey,
} from '../../config/productMaterialMapping';
import type { FabricPreset } from '../../data/garmentColors';
import { updateGarmentColor } from '../../services/garmentColorService';

interface GarmentMaterialControllerProps {
  /** Loaded Three.js garment root or group */
  model: THREE.Object3D | null;
  /** Model ID used to resolve material group mapping if config not supplied */
  modelId: string;
  /** Explicit material group configuration override */
  materialConfig?: MaterialGroupConfig;
  /** Primary garment color hex */
  color: string;
  /** Optional independent color overrides per material group */
  partColors?: Partial<Record<MaterialGroupKey, string>>;
  /** Fabric PBR preset */
  preset?: FabricPreset;
  /** Optional shared procedural fabric maps */
  albedoMap?: THREE.Texture | null;
  roughnessMap?: THREE.Texture | null;
}

/**
 * Reactively applies `updateGarmentColor` whenever the selected color,
 * independent part colors, or fabric preset changes — without reloading
 * geometry or disturbing uploaded decal artwork.
 */
export const GarmentMaterialController: React.FC<GarmentMaterialControllerProps> = ({
  model,
  modelId,
  materialConfig,
  color,
  partColors,
  preset = 'cotton',
  albedoMap,
  roughnessMap,
}) => {
  useEffect(() => {
    if (!model) return;
    const cfg =
      materialConfig ??
      MODEL_MATERIAL_GROUPS[modelId] ??
      MODEL_MATERIAL_GROUPS['classic-tshirt'];

    updateGarmentColor(model, cfg, color, {
      partColors,
      preset,
      albedoMap,
      roughnessMap,
    });
  }, [model, modelId, materialConfig, color, partColors, preset, albedoMap, roughnessMap]);

  return null;
};
