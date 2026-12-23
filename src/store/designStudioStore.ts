import { create } from 'zustand';
import { catalogService } from '../services/catalogService';
import { useAppStore } from './useAppStore';
import { getColorVariantsForProduct } from '../config/productColorVariants';
import type { MaterialGroupKey } from '../config/productMaterialMapping';
import type { DesignElement, DesignSide, SavedDesign } from '../types';

export type ModelLoadingStatus = 'idle' | 'loading' | 'loaded' | 'error';

interface DesignStudioState {
  selectedProductId: string;
  selectedSKU: string;
  selectedColor: string;
  selectedColorName: string;
  selectedSize: string;
  selectedView: DesignSide;
  designLayers: DesignElement[];
  modelLoadingStatus: ModelLoadingStatus;
  /** Optional independent color overrides per garment fabric group */
  partColors: Partial<Record<MaterialGroupKey, string>>;

  selectProduct: (productId: string, preferredColorHex?: string) => void;
  selectColor: (hex: string, name?: string) => void;
  setPartColor: (group: MaterialGroupKey, hex: string | null) => void;
  resetPartColors: () => void;
  selectSize: (size: string) => void;
  setView: (view: DesignSide) => void;
  updateDesign: (layers: DesignElement[]) => void;
  setModelLoadingStatus: (status: ModelLoadingStatus) => void;
  saveDesign: (thumbnailDataUrl?: string, existingId?: string) => SavedDesign | null;
}

const DEFAULT_PRODUCT_ID = 'gildan-g200-mens-ultra-cotton-t-shirt';
const DEFAULT_PRODUCT = catalogService.getProductById(DEFAULT_PRODUCT_ID);

function resolveInitialColor(productId: string, preferredHex?: string): { hex: string; name: string } {
  const variants = getColorVariantsForProduct(productId);
  if (preferredHex) {
    const match = variants.find(
      (v) => v.hex.toLowerCase() === preferredHex.toLowerCase()
    );
    if (match) return { hex: match.hex, name: match.name };
    return { hex: preferredHex, name: `Custom (${preferredHex.toUpperCase()})` };
  }
  const white = variants.find(
    (v) => v.name.toLowerCase() === 'white' || v.hex.toLowerCase() === '#ffffff'
  );
  const first = white ?? variants[0] ?? { name: 'White', hex: '#FFFFFF' };
  return { hex: first.hex, name: first.name };
}

const initialColor = resolveInitialColor(DEFAULT_PRODUCT_ID);

export const useDesignStudioStore = create<DesignStudioState>((set, get) => ({
  selectedProductId: DEFAULT_PRODUCT?.id ?? DEFAULT_PRODUCT_ID,
  selectedSKU: DEFAULT_PRODUCT?.sku ?? 'G200',
  selectedColor: initialColor.hex,
  selectedColorName: initialColor.name,
  selectedSize: DEFAULT_PRODUCT?.sizes[0] ?? 'M',
  selectedView: 'front',
  designLayers: [],
  modelLoadingStatus: 'idle',
  partColors: {},

  selectProduct: (productId, preferredColorHex) => {
    const product = catalogService.getProductById(productId);
    const nextColor = resolveInitialColor(
      productId,
      preferredColorHex ?? (get().selectedProductId === productId ? get().selectedColor : undefined)
    );
    set({
      selectedProductId: product?.id ?? productId,
      selectedSKU: product?.sku ?? '',
      selectedColor: nextColor.hex,
      selectedColorName: nextColor.name,
      selectedSize: product?.sizes[0] ?? 'M',
      partColors: {},
      modelLoadingStatus: 'loading',
    });
  },

  selectColor: (hex, name) => {
    const { selectedProductId } = get();
    const variants = getColorVariantsForProduct(selectedProductId);
    const match = variants.find((v) => v.hex.toLowerCase() === hex.toLowerCase());
    set({
      selectedColor: hex,
      selectedColorName: name ?? match?.name ?? `Custom (${hex.toUpperCase()})`,
    });
  },

  setPartColor: (group, hex) => {
    set((state) => {
      const next = { ...state.partColors };
      if (!hex) {
        delete next[group];
      } else {
        next[group] = hex;
      }
      return { partColors: next };
    });
  },

  resetPartColors: () => set({ partColors: {} }),

  selectSize: (size) => set({ selectedSize: size }),

  setView: (view) => set({ selectedView: view }),

  updateDesign: (layers) => set({ designLayers: layers }),

  setModelLoadingStatus: (status) => set({ modelLoadingStatus: status }),

  saveDesign: (thumbnailDataUrl, existingId) => {
    const {
      selectedProductId,
      selectedColor,
      selectedColorName,
      designLayers,
    } = get();
    const product = catalogService.getProductById(selectedProductId);
    if (!product) return null;

    const saved: SavedDesign = {
      id: existingId ?? `des-${Date.now()}`,
      name: `${product.name} (${selectedColorName})`,
      productId: product.id,
      productName: product.name,
      colorName: selectedColorName,
      colorHex: selectedColor,
      elements: designLayers,
      thumbnailDataUrl,
      updatedAt: new Date().toISOString(),
    };

    useAppStore.getState().saveDesign(saved);
    return saved;
  },
}));
