import { forwardRef } from 'react';
import { ProductViewer3D, type ProductViewer3DHandle } from './ProductViewer3D';
import { Product2DPreview } from './Product2DPreview';
import { productModelService } from '../../services/productModelService';
import type { MaterialGroupKey } from '../../config/productMaterialMapping';
import type { DesignElement, DesignSide, Product } from '../../types';

interface UniversalProductViewerProps {
  product: Product;
  garmentColor: string;
  partColors?: Partial<Record<MaterialGroupKey, string>>;
  side: DesignSide;
  elements: DesignElement[];
  selectedId?: string | null;
  onSelectElement?: (id: string | null) => void;
  autoRotate?: boolean;
  cameraResetToken?: number;
  viewMode?: '3d' | '2d';
  className?: string;
}

/**
 * Universal product previewer that automatically resolves the product's
 * verified 3D GLB config, material groups, and color engine — and falls back
 * gracefully to an honest 2D original-photo preview whenever WebGL or 3D is
 * unavailable.
 */
export const UniversalProductViewer = forwardRef<
  ProductViewer3DHandle,
  UniversalProductViewerProps
>(
  (
    {
      product,
      garmentColor,
      partColors,
      side,
      elements,
      selectedId = null,
      onSelectElement = () => {},
      autoRotate = false,
      cameraResetToken = 0,
      viewMode = '3d',
      className,
    },
    ref
  ) => {
    const config = productModelService.getConfig(product.id);
    const modelSpec = config
      ? productModelService.getModelSpec(config.modelId)
      : undefined;
    const canRender3D = Boolean(
      viewMode === '3d' && config?.supports3DRotation && modelSpec
    );

    const fallback2D = (
      <Product2DPreview
        imageUrl={product.image}
        productName={product.name}
        side={side}
        elements={elements}
        selectedId={selectedId}
        onSelect={onSelectElement}
      />
    );

    if (!canRender3D || !modelSpec) {
      return fallback2D;
    }

    return (
      <ProductViewer3D
        ref={ref}
        garmentColor={garmentColor}
        partColors={partColors}
        side={side}
        elements={elements}
        modelSpec={modelSpec}
        materialPreset={config?.materialPreset}
        fitScale={config?.fitScale ?? 1}
        autoRotate={autoRotate}
        cameraResetToken={cameraResetToken}
        className={className}
        fallback={fallback2D}
      />
    );
  }
);

UniversalProductViewer.displayName = 'UniversalProductViewer';
