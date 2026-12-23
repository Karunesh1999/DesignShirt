import React, { Suspense, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import { GarmentModel } from './GarmentModel';
import { LOCAL_DRACO_PATH } from '../../services/modelLoaderService';
import type { FabricPreset } from '../../data/garmentColors';
import type { MaterialGroupKey } from '../../config/productMaterialMapping';
import type { MockupModelSpec } from '../../data/mockupModels';
import type { DesignElement } from '../../types';
import type { ModelLoadingStatus } from '../../store/designStudioStore';

interface ProductModelLoaderProps {
  modelSpec: MockupModelSpec;
  color: string;
  partColors?: Partial<Record<MaterialGroupKey, string>>;
  elements: DesignElement[];
  materialPreset?: FabricPreset;
  fitScale?: number;
  onStatusChange?: (status: ModelLoadingStatus) => void;
}

const LoadedModelInner: React.FC<ProductModelLoaderProps> = ({
  modelSpec,
  color,
  partColors,
  elements,
  materialPreset,
  fitScale,
  onStatusChange,
}) => {
  useEffect(() => {
    onStatusChange?.('loaded');
  }, [modelSpec.url, onStatusChange]);

  return (
    <GarmentModel
      color={color}
      partColors={partColors}
      elements={elements}
      modelSpec={modelSpec}
      materialPreset={materialPreset}
      fitScale={fitScale}
    />
  );
};

/**
 * Lazy-loads any verified GLB model via React Three Fiber Suspense
 * and reports loading lifecycle states back to the parent/store.
 */
export const ProductModelLoader: React.FC<ProductModelLoaderProps> = (props) => {
  const { modelSpec, onStatusChange } = props;

  useEffect(() => {
    onStatusChange?.('loading');
  }, [modelSpec.url, onStatusChange]);

  return (
    <Suspense fallback={null}>
      <LoadedModelInner {...props} />
    </Suspense>
  );
};

/** Preloads a specific GLB asset into the drei cache. */
export function preloadProductModel(spec: MockupModelSpec): void {
  useGLTF.preload(spec.url, spec.draco ? LOCAL_DRACO_PATH : undefined);
}
