import type { FabricPreset } from './garmentColors';
import { MOCKUP_MODELS, type MockupModelSpec } from './mockupModels';

export type PreviewMode = '3d' | '2d';

export interface ProductModelMappingEntry {
  productId: string;
  sku: string;
  mode: PreviewMode;
  /** References MOCKUP_MODELS when mode === '3d' */
  modelId?: string;
  /** Fabric material preset override */
  materialPreset: FabricPreset;
  /** Scale multiplier (e.g. 0.92 for youth fit) */
  fitScale?: number;
  /** Whether back-side decoration is available */
  supportsBack: boolean;
  /** Human-readable mapping rationale / construction note */
  note: string;
}

/**
 * Complete SKU-to-Model mapping covering ALL 47 catalog products from
 * https://www.designaprintnow.com/ (src/data/products.ts).
 *
 * - ALL 47 catalog SKUs mapped to 17 verified GLB 3D models (including Tote Bags & Aprons).
 */
export const PRODUCT_MODEL_MAPPING: Record<string, ProductModelMappingEntry> = {
  // ─────────────────── T-SHIRTS (16) ───────────────────
  'gildan-g200-mens-ultra-cotton-t-shirt': {
    productId: 'gildan-g200-mens-ultra-cotton-t-shirt',
    sku: 'G200',
    mode: '3d',
    modelId: 'classic-tshirt',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Default classic heavyweight cotton crew-neck T-shirt.',
  },
  'gildan-g640-softstyle-t-shirt': {
    productId: 'gildan-g640-softstyle-t-shirt',
    sku: 'G640',
    mode: '3d',
    modelId: 'classic-tshirt',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Ring-spun softstyle crew-neck T-shirt.',
  },
  'gildan-g200l-ultra-cotton-ladies-t-shirt': {
    productId: 'gildan-g200l-ultra-cotton-ladies-t-shirt',
    sku: 'G200L',
    mode: '3d',
    modelId: 'classic-tshirt',
    materialPreset: 'cotton',
    fitScale: 0.96,
    supportsBack: true,
    note: 'Ladies classic cotton crew-neck tee.',
  },
  'gildan-g640l-softstyle-ladies-junior-fit-t-shirt': {
    productId: 'gildan-g640l-softstyle-ladies-junior-fit-t-shirt',
    sku: 'G640L',
    mode: '3d',
    modelId: 'classic-tshirt',
    materialPreset: 'cotton',
    fitScale: 0.94,
    supportsBack: true,
    note: 'Ladies junior-fit softstyle tee.',
  },
  'gildan-g230-ultra-cotton-pocket-t-shirt': {
    productId: 'gildan-g230-ultra-cotton-pocket-t-shirt',
    sku: 'G230',
    mode: '3d',
    modelId: 'classic-tshirt',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Classic crew-neck pocket tee silhouette.',
  },
  'gildan-g64v-softstyle-v-neck-t-shirt': {
    productId: 'gildan-g64v-softstyle-v-neck-t-shirt',
    sku: 'G64V',
    mode: '3d',
    modelId: 'classic-tshirt',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Softstyle tee base (V-neck detail visible in 2D photo mode).',
  },
  'gildan-g200b-ultra-cotton-youth-t-shirt': {
    productId: 'gildan-g200b-ultra-cotton-youth-t-shirt',
    sku: 'G200B',
    mode: '3d',
    modelId: 'youth-tshirt',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Proportional youth crew-neck T-shirt model.',
  },
  'a4-n3165-long-sleeve-cooling-performance-crew-shirt': {
    productId: 'a4-n3165-long-sleeve-cooling-performance-crew-shirt',
    sku: 'N3165',
    mode: '3d',
    modelId: 'longsleeve-tshirt',
    materialPreset: 'performance',
    supportsBack: true,
    note: 'Long-sleeve performance crew shirt.',
  },
  'gildan-g240-ultra-cotton-long-sleeve-t-shirt': {
    productId: 'gildan-g240-ultra-cotton-long-sleeve-t-shirt',
    sku: 'G240',
    mode: '3d',
    modelId: 'longsleeve-tshirt',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Heavyweight cotton long-sleeve T-shirt.',
  },
  'gildan-g240b-ultra-cotton-youth-long-sleeve-t-shirt': {
    productId: 'gildan-g240b-ultra-cotton-youth-long-sleeve-t-shirt',
    sku: 'G240B',
    mode: '3d',
    modelId: 'longsleeve-tshirt',
    materialPreset: 'cotton',
    fitScale: 0.9,
    supportsBack: true,
    note: 'Youth-scaled cotton long-sleeve T-shirt.',
  },
  'adult-long-sleeve-pocket-t-shirt': {
    productId: 'adult-long-sleeve-pocket-t-shirt',
    sku: '2410',
    mode: '3d',
    modelId: 'longsleeve-tshirt',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Adult long-sleeve cotton tee.',
  },
  'adult-3-4-sleeve-baseball-t-shirt': {
    productId: 'adult-3-4-sleeve-baseball-t-shirt',
    sku: '6930',
    mode: '3d',
    modelId: 'performance-tee',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Athletic tee base (contrast 3/4 raglan shown in 2D photo mode).',
  },
  'adult-fine-jersey-football-t-shirt': {
    productId: 'adult-fine-jersey-football-t-shirt',
    sku: '6937',
    mode: '3d',
    modelId: 'athletic-jersey',
    materialPreset: 'jersey',
    supportsBack: true,
    note: 'Fine jersey football athletic tee.',
  },
  'a4-nb3016-youth-legend-soccer-jersey': {
    productId: 'a4-nb3016-youth-legend-soccer-jersey',
    sku: 'NB3016',
    mode: '3d',
    modelId: 'athletic-jersey',
    materialPreset: 'jersey',
    fitScale: 0.92,
    supportsBack: true,
    note: 'Youth soccer jersey athletic mesh.',
  },
  'a4-nb3017-youth-premier-soccer-jersey': {
    productId: 'a4-nb3017-youth-premier-soccer-jersey',
    sku: 'NB3017',
    mode: '3d',
    modelId: 'athletic-jersey',
    materialPreset: 'jersey',
    fitScale: 0.92,
    supportsBack: true,
    note: 'Youth premier soccer jersey athletic mesh.',
  },
  'a4-nb2375-youth-performance-jump-reversible-basketball-jersey': {
    productId: 'a4-nb2375-youth-performance-jump-reversible-basketball-jersey',
    sku: 'NB2375',
    mode: '3d',
    modelId: 'basketball-tank',
    materialPreset: 'jersey',
    fitScale: 0.92,
    supportsBack: true,
    note: 'Sleeveless reversible basketball jersey tank.',
  },

  // ─────────────────── SWEATSHIRTS & HOODIES (6) ───────────────────
  'adult-crewneck-sweatshirt': {
    productId: 'adult-crewneck-sweatshirt',
    sku: '562',
    mode: '3d',
    modelId: 'crewneck-sweatshirt',
    materialPreset: 'fleece',
    supportsBack: true,
    note: 'Adult fleece crewneck sweatshirt with ribbed cuffs & hem.',
  },
  'youth-crewneck-sweatshirt': {
    productId: 'youth-crewneck-sweatshirt',
    sku: '562B',
    mode: '3d',
    modelId: 'crewneck-sweatshirt',
    materialPreset: 'fleece',
    fitScale: 0.9,
    supportsBack: true,
    note: 'Youth-scaled fleece crewneck sweatshirt.',
  },
  'adult-hooded-pullover-sweatshirt': {
    productId: 'adult-hooded-pullover-sweatshirt',
    sku: '996',
    mode: '3d',
    modelId: 'pullover-hoodie',
    materialPreset: 'fleece',
    supportsBack: true,
    note: 'Adult pullover hoodie with two-piece hood & kangaroo pocket.',
  },
  'youth-hooded-pullover-sweatshirt': {
    productId: 'youth-hooded-pullover-sweatshirt',
    sku: '996Y',
    mode: '3d',
    modelId: 'pullover-hoodie',
    materialPreset: 'fleece',
    fitScale: 0.9,
    supportsBack: true,
    note: 'Youth-scaled pullover hoodie.',
  },
  'adult-zipper-hooded-sweatshirt': {
    productId: 'adult-zipper-hooded-sweatshirt',
    sku: '993',
    mode: '3d',
    modelId: 'zip-hoodie',
    materialPreset: 'fleece',
    supportsBack: true,
    note: 'Adult full-zip hoodie with zipper, pull tab & hood lining.',
  },
  'youth-zipper-hooded-sweatshirt': {
    productId: 'youth-zipper-hooded-sweatshirt',
    sku: '993B',
    mode: '3d',
    modelId: 'zip-hoodie',
    materialPreset: 'fleece',
    fitScale: 0.9,
    supportsBack: true,
    note: 'Youth-scaled full-zip hoodie.',
  },

  // ─────────────────── SWEATPANTS & SHORTS (5) ───────────────────
  'adult-elastic-cuff-sweatpants': {
    productId: 'adult-elastic-cuff-sweatpants',
    sku: '973',
    mode: '3d',
    modelId: 'sweatpants',
    materialPreset: 'fleece',
    supportsBack: true,
    note: 'Adult elastic-cuff fleece sweatpants.',
  },
  'youth-elastic-cuff-sweatpants': {
    productId: 'youth-elastic-cuff-sweatpants',
    sku: '973B',
    mode: '3d',
    modelId: 'sweatpants',
    materialPreset: 'fleece',
    fitScale: 0.9,
    supportsBack: true,
    note: 'Youth-scaled fleece sweatpants.',
  },
  'gildan-g123-mens-dryblend-50-50-open-bottom-sweatpants': {
    productId: 'gildan-g123-mens-dryblend-50-50-open-bottom-sweatpants',
    sku: 'G123',
    mode: '3d',
    modelId: 'sweatpants',
    materialPreset: 'fleece',
    supportsBack: true,
    note: 'DryBlend 50/50 open-bottom sweatpants.',
  },
  'jerzees-975mpr-adult-nublend-jogger': {
    productId: 'jerzees-975mpr-adult-nublend-jogger',
    sku: '975MPR',
    mode: '3d',
    modelId: 'joggers',
    materialPreset: 'fleece',
    supportsBack: true,
    note: 'Adult NuBlend tapered jogger with ribbed ankle cuffs.',
  },
  'adult-jersey-knit-shorts': {
    productId: 'adult-jersey-knit-shorts',
    sku: '8187',
    mode: '3d',
    modelId: 'shorts',
    materialPreset: 'cotton',
    supportsBack: true,
    note: 'Adult jersey knit athletic shorts with drawstring waistband.',
  },

  // ─────────────────── POLO SHIRTS (7) ───────────────────
  'gildan-mens-ultra-cotton-pique-polo-shirts': {
    productId: 'gildan-mens-ultra-cotton-pique-polo-shirts',
    sku: 'G380',
    mode: '3d',
    modelId: 'classic-polo',
    materialPreset: 'pique',
    supportsBack: true,
    note: 'Ultra Cotton piqué polo with collar & 3-button placket.',
  },
  'gildan-g8800-mens-50-50-jersey-polo': {
    productId: 'gildan-g8800-mens-50-50-jersey-polo',
    sku: 'G8800',
    mode: '3d',
    modelId: 'classic-polo',
    materialPreset: 'cotton',
    supportsBack: true,
    note: '50/50 jersey knit collared polo.',
  },
  'gildan-g880b-youth-dryblend-6-ounce-jersey-knit-sport-shirt': {
    productId: 'gildan-g880b-youth-dryblend-6-ounce-jersey-knit-sport-shirt',
    sku: 'G880B',
    mode: '3d',
    modelId: 'classic-polo',
    materialPreset: 'cotton',
    fitScale: 0.9,
    supportsBack: true,
    note: 'Youth-scaled DryBlend sport polo.',
  },
  'adult-cool-dry-sport-performance-color-block-interlock-polo': {
    productId: 'adult-cool-dry-sport-performance-color-block-interlock-polo',
    sku: '8427',
    mode: '3d',
    modelId: 'classic-polo',
    materialPreset: 'performance',
    supportsBack: true,
    note: 'Performance interlock sport polo.',
  },
  'adult-cool-n-dry-sport-performance-polo': {
    productId: 'adult-cool-n-dry-sport-performance-polo',
    sku: '8425',
    mode: '3d',
    modelId: 'classic-polo',
    materialPreset: 'performance',
    supportsBack: true,
    note: 'Cool N Dry moisture-wicking performance polo.',
  },
  'core-365-ladies-origin-performance-pique-polo': {
    productId: 'core-365-ladies-origin-performance-pique-polo',
    sku: '78181',
    mode: '3d',
    modelId: 'classic-polo',
    materialPreset: 'pique',
    fitScale: 0.95,
    supportsBack: true,
    note: 'Ladies origin performance piqué polo.',
  },
  'ultraclub-mens-cool-dry-mesh-pique-polo': {
    productId: 'ultraclub-mens-cool-dry-mesh-pique-polo',
    sku: '8210',
    mode: '3d',
    modelId: 'classic-polo',
    materialPreset: 'pique',
    supportsBack: true,
    note: 'Cool & Dry mesh piqué polo.',
  },

  // ─────────────────── TOTE BAGS (5 — Interactive 3D Models) ───────────────────
  '10oz-canvas-tote': {
    productId: '10oz-canvas-tote',
    sku: '9861',
    mode: '3d',
    modelId: 'canvas-tote',
    materialPreset: 'canvas',
    supportsBack: true,
    note: '10oz heavyweight gusseted canvas tote with arched webbing straps.',
  },
  'bagedge-be007-6-oz-canvas-promo-tote': {
    productId: 'bagedge-be007-6-oz-canvas-promo-tote',
    sku: 'BE007',
    mode: '3d',
    modelId: 'canvas-tote',
    materialPreset: 'canvas',
    fitScale: 0.96,
    supportsBack: true,
    note: '6oz promotional canvas tote bag.',
  },
  'basic-tote': {
    productId: 'basic-tote',
    sku: '8801',
    mode: '3d',
    modelId: 'canvas-tote',
    materialPreset: 'canvas',
    supportsBack: true,
    note: 'Classic everyday tote bag.',
  },
  'liberty-bags-lb8815-womens-must-have-tote': {
    productId: 'liberty-bags-lb8815-womens-must-have-tote',
    sku: 'LB8815',
    mode: '3d',
    modelId: 'canvas-tote',
    materialPreset: 'canvas',
    fitScale: 0.98,
    supportsBack: true,
    note: 'Women’s structured must-have canvas tote.',
  },
  'zippered-tote': {
    productId: 'zippered-tote',
    sku: '8802',
    mode: '3d',
    modelId: 'zippered-tote',
    materialPreset: 'canvas',
    supportsBack: true,
    note: 'Structured canvas tote with full metallic top zipper & pull tab.',
  },

  // ─────────────────── APRONS (8 — Interactive 3D Models) ───────────────────
  '5501-liberty-bags-ashley-w3-cotton-twill-waist-apron': {
    productId: '5501-liberty-bags-ashley-w3-cotton-twill-waist-apron',
    sku: '5501',
    mode: '3d',
    modelId: 'waist-apron',
    materialPreset: 'canvas',
    supportsBack: false,
    note: 'Cotton twill 3-pocket waist apron with contoured waistband & side ties.',
  },
  '5502-liberty-bags-caroline-al2b-butcher-style-2-pocket-apron': {
    productId: '5502-liberty-bags-caroline-al2b-butcher-style-2-pocket-apron',
    sku: '5502',
    mode: '3d',
    modelId: 'bib-apron',
    materialPreset: 'canvas',
    supportsBack: false,
    note: 'Butcher-style full bib apron with 2-section front pocket.',
  },
  '5507-liberty-bags-sara-as3r-cotton-twill-apron-forest': {
    productId: '5507-liberty-bags-sara-as3r-cotton-twill-apron-forest',
    sku: '5507',
    mode: '3d',
    modelId: 'bib-apron',
    materialPreset: 'canvas',
    supportsBack: false,
    note: 'Cotton twill full bib apron with neck loop & waist ties.',
  },
  '5508-liberty-bags-cafe-bistro-apron': {
    productId: '5508-liberty-bags-cafe-bistro-apron',
    sku: '5508',
    mode: '3d',
    modelId: 'waist-apron',
    materialPreset: 'canvas',
    fitScale: 1.08,
    supportsBack: false,
    note: 'Café bistro half waist apron with deep front pockets & side ties.',
  },
  'lb5505-liberty-bags-heather-nl2r-long-round-bottom-cotton-twill-apron': {
    productId: 'lb5505-liberty-bags-heather-nl2r-long-round-bottom-cotton-twill-apron',
    sku: 'LB5505',
    mode: '3d',
    modelId: 'bib-apron',
    materialPreset: 'canvas',
    fitScale: 1.04,
    supportsBack: false,
    note: 'Long cotton twill bib apron with rounded bottom hem.',
  },
  'rp129-artisan-collection-by-reprime-cross-back-barista-apron': {
    productId: 'rp129-artisan-collection-by-reprime-cross-back-barista-apron',
    sku: 'RP129',
    mode: '3d',
    modelId: 'bib-apron',
    materialPreset: 'canvas',
    supportsBack: false,
    note: 'Artisan cross-back barista bib apron with brass hardware.',
  },
  'rp137-artisan-collection-by-reprime-calibre-heavy-cotton-canvas-pocket-apron': {
    productId: 'rp137-artisan-collection-by-reprime-calibre-heavy-cotton-canvas-pocket-apron',
    sku: 'RP137',
    mode: '3d',
    modelId: 'bib-apron',
    materialPreset: 'canvas',
    supportsBack: false,
    note: 'Heavy cotton canvas pocket bib apron.',
  },
  'rp150-artisan-collection-by-reprime-colours-sustainable-bib-apron': {
    productId: 'rp150-artisan-collection-by-reprime-colours-sustainable-bib-apron',
    sku: 'RP150',
    mode: '3d',
    modelId: 'bib-apron',
    materialPreset: 'canvas',
    supportsBack: false,
    note: 'Sustainable colours bib apron with front pocket & neck strap.',
  },
};

export function getProductMapping(productId: string): ProductModelMappingEntry | undefined {
  return PRODUCT_MODEL_MAPPING[productId];
}

export function getMockupModelForProduct(productId: string): MockupModelSpec | null {
  const entry = PRODUCT_MODEL_MAPPING[productId];
  if (!entry || entry.mode !== '3d' || !entry.modelId) return null;
  return MOCKUP_MODELS[entry.modelId] ?? null;
}

export function getMappingStats() {
  const entries = Object.values(PRODUCT_MODEL_MAPPING);
  const total = entries.length;
  const count3D = entries.filter((e) => e.mode === '3d').length;
  const count2D = entries.filter((e) => e.mode === '2d').length;
  return { total, count3D, count2D };
}
