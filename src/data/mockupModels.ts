import type { FabricPreset } from './garmentColors';

export type ModelFamilyId =
  | 'tshirts'
  | 'sweatshirts'
  | 'hoodies'
  | 'polos'
  | 'sweatpants'
  | 'shorts'
  | 'tote-bags'
  | 'aprons';

export interface RelativeDecalZone {
  /** Horizontal offset as fraction of target mesh width from center (-0.5..0.5) */
  xFraction: number;
  /** Vertical placement as fraction of target mesh height from bottom (0..1) */
  yFraction: number;
  /** Decal width as fraction of target mesh width */
  wFraction: number;
  /** Decal height as fraction of target mesh height */
  hFraction: number;
  /** Decal projection depth as fraction of target mesh depth */
  dFraction: number;
  /** Front = +1 (+Z), Back = -1 (-Z) */
  zSide: 1 | -1;
}

export interface ExplicitDecalZone {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

export interface PrintAreaInfo {
  label: string;
  widthInches: number;
  heightInches: number;
}

export interface MockupModelSpec {
  id: string;
  name: string;
  family: ModelFamilyId;
  /** Public URL to the GLB asset */
  url: string;
  /** Whether the GLB uses KHR_draco_mesh_compression */
  draco: boolean;
  /** Normalized display height in Three.js world units */
  targetHeight: number;
  /** Default camera Z distance for comfortable framing without cropping */
  cameraDistance: number;
  /** Vertical camera Y offset */
  cameraPitch: number;
  /** Floor contact shadow Y height */
  shadowY: number;
  /** Default PBR material preset */
  materialPreset: FabricPreset;
  /** Whether the model supports front & back customization */
  supportsBack: boolean;
  /** Optional explicit mesh names for front/back decal projection */
  frontMeshName?: string;
  backMeshName?: string;
  /** Case-insensitive node/mesh name substrings that keep realistic trim styling */
  trimPatterns?: string[];
  /** Bounding-box relative decal projection zones */
  frontDecal: RelativeDecalZone;
  backDecal: RelativeDecalZone;
  /** Optional exact decal override (used for pre-validated Classic T-shirt) */
  explicitFrontDecal?: ExplicitDecalZone;
  explicitBackDecal?: ExplicitDecalZone;
  /** Real-world recommended print area metadata */
  printArea: {
    front: PrintAreaInfo;
    back: PrintAreaInfo;
  };
  /** Source license attribution */
  license: string;
  /** Brief description for the validation gallery */
  notes: string;
}

export const MOCKUP_MODELS: Record<string, MockupModelSpec> = {
  'classic-tshirt': {
    id: 'classic-tshirt',
    name: 'Classic Crew-Neck T-Shirt',
    family: 'tshirts',
    url: '/models/tshirt.glb',
    draco: false,
    targetHeight: 2.05,
    cameraDistance: 3.55,
    cameraPitch: 0.08,
    shadowY: -1.08,
    materialPreset: 'cotton',
    supportsBack: true,
    frontDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.45, hFraction: 0.48, dFraction: 0.65, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.6, wFraction: 0.45, hFraction: 0.48, dFraction: 0.65, zSide: -1 },
    explicitFrontDecal: { position: [0, 0.015, 0.11], rotation: [0, 0, 0], scale: [0.25, 0.3, 0.18] },
    explicitBackDecal: { position: [0, 0.025, -0.105], rotation: [0, Math.PI, 0], scale: [0.25, 0.3, 0.18] },
    printArea: {
      front: { label: 'Center Chest', widthInches: 12, heightInches: 14 },
      back: { label: 'Full Back', widthInches: 12, heightInches: 15 },
    },
    license: 'MIT (Open-Source Baked Apparel Mesh)',
    notes: 'Approved primary crew-neck T-shirt (19.5k tris, unified mesh with baked AO & normal maps).',
  },
  'youth-tshirt': {
    id: 'youth-tshirt',
    name: 'Youth Crew-Neck T-Shirt',
    family: 'tshirts',
    url: '/models/tshirts/kids-tee.glb',
    draco: true,
    targetHeight: 1.9,
    cameraDistance: 3.5,
    cameraPitch: 0.06,
    shadowY: -1.02,
    materialPreset: 'cotton',
    supportsBack: true,
    frontMeshName: 'shirt_front',
    backMeshName: 'shirt_back',
    frontDecal: { xFraction: 0, yFraction: 0.56, wFraction: 0.56, hFraction: 0.5, dFraction: 1.4, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.56, hFraction: 0.5, dFraction: 1.4, zSide: -1 },
    printArea: {
      front: { label: 'Youth Chest', widthInches: 9, heightInches: 11 },
      back: { label: 'Youth Back', widthInches: 9, heightInches: 12 },
    },
    license: 'MIT (apparel-configurator sewn mesh)',
    notes: 'Proportional youth crew-neck tee with separate front/back panels and ribbed collar.',
  },
  'longsleeve-tshirt': {
    id: 'longsleeve-tshirt',
    name: 'Long-Sleeve T-Shirt',
    family: 'tshirts',
    url: '/models/tshirts/longsleeve.glb',
    draco: true,
    targetHeight: 1.85,
    cameraDistance: 5.5,
    cameraPitch: 0.06,
    shadowY: -1.0,
    materialPreset: 'cotton',
    supportsBack: true,
    frontMeshName: 'shirt_front',
    backMeshName: 'shirt_back',
    frontDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.56, hFraction: 0.46, dFraction: 1.4, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.6, wFraction: 0.56, hFraction: 0.46, dFraction: 1.4, zSide: -1 },
    printArea: {
      front: { label: 'Center Chest', widthInches: 12, heightInches: 14 },
      back: { label: 'Full Back', widthInches: 12, heightInches: 15 },
    },
    license: 'MIT (apparel-configurator sewn mesh)',
    notes: 'Full long-sleeve sewn garment with ribbed cuffs, hem, and collar.',
  },
  'performance-tee': {
    id: 'performance-tee',
    name: 'Performance Athletic Tee',
    family: 'tshirts',
    url: '/models/tshirts/sports-tee.glb',
    draco: true,
    targetHeight: 2.0,
    cameraDistance: 3.6,
    cameraPitch: 0.08,
    shadowY: -1.06,
    materialPreset: 'performance',
    supportsBack: true,
    frontMeshName: 'shirt_front',
    backMeshName: 'shirt_back',
    frontDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.55, hFraction: 0.46, dFraction: 1.4, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.6, wFraction: 0.55, hFraction: 0.46, dFraction: 1.4, zSide: -1 },
    printArea: {
      front: { label: 'Center Chest', widthInches: 11, heightInches: 13 },
      back: { label: 'Full Back', widthInches: 11, heightInches: 14 },
    },
    license: 'MIT (apparel-configurator sewn mesh)',
    notes: 'Athletic-cut short-sleeve tee with moisture-wicking poly sheen.',
  },
  'athletic-jersey': {
    id: 'athletic-jersey',
    name: 'Short-Sleeve Athletic Jersey',
    family: 'tshirts',
    url: '/models/tshirts/jersey.glb',
    draco: true,
    targetHeight: 2.02,
    cameraDistance: 3.65,
    cameraPitch: 0.08,
    shadowY: -1.06,
    materialPreset: 'jersey',
    supportsBack: true,
    frontMeshName: 'shirt_front',
    backMeshName: 'shirt_back',
    frontDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.56, hFraction: 0.48, dFraction: 1.4, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.6, wFraction: 0.56, hFraction: 0.48, dFraction: 1.4, zSide: -1 },
    printArea: {
      front: { label: 'Jersey Front', widthInches: 11, heightInches: 13 },
      back: { label: 'Jersey Back', widthInches: 12, heightInches: 15 },
    },
    license: 'MIT (apparel-configurator sewn mesh)',
    notes: 'Sewn team jersey silhouette for soccer & athletic jerseys.',
  },
  'basketball-tank': {
    id: 'basketball-tank',
    name: 'Sleeveless Basketball Jersey',
    family: 'tshirts',
    url: '/models/tshirts/tank.glb',
    draco: true,
    targetHeight: 2.08,
    cameraDistance: 3.55,
    cameraPitch: 0.06,
    shadowY: -1.1,
    materialPreset: 'jersey',
    supportsBack: true,
    frontMeshName: 'shirt_front',
    backMeshName: 'shirt_back',
    frontDecal: { xFraction: 0, yFraction: 0.54, wFraction: 0.58, hFraction: 0.45, dFraction: 1.4, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.56, wFraction: 0.58, hFraction: 0.45, dFraction: 1.4, zSide: -1 },
    printArea: {
      front: { label: 'Jersey Front', widthInches: 10, heightInches: 13 },
      back: { label: 'Jersey Back', widthInches: 10, heightInches: 14 },
    },
    license: 'MIT (apparel-configurator sewn mesh)',
    notes: 'Sleeveless athletic tank silhouette for reversible basketball jersey.',
  },
  'classic-polo': {
    id: 'classic-polo',
    name: 'Classic Collared Polo Shirt',
    family: 'polos',
    url: '/models/polos/polo.glb',
    draco: true,
    targetHeight: 2.04,
    cameraDistance: 3.65,
    cameraPitch: 0.08,
    shadowY: -1.08,
    materialPreset: 'pique',
    supportsBack: true,
    frontMeshName: 'shirt_front',
    backMeshName: 'shirt_back',
    trimPatterns: ['button'],
    frontDecal: { xFraction: 0, yFraction: 0.5, wFraction: 0.55, hFraction: 0.44, dFraction: 1.4, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.56, hFraction: 0.46, dFraction: 1.4, zSide: -1 },
    printArea: {
      front: { label: 'Chest / Left Chest', widthInches: 10, heightInches: 10 },
      back: { label: 'Upper / Full Back', widthInches: 12, heightInches: 14 },
    },
    license: 'MIT (apparel-configurator sewn mesh)',
    notes: 'Folded collar, 3-button placket, and separate sewn sleeves & panels.',
  },
  'crewneck-sweatshirt': {
    id: 'crewneck-sweatshirt',
    name: 'Crewneck Sweatshirt',
    family: 'sweatshirts',
    url: '/models/sweatshirts/sweatshirt.glb',
    draco: true,
    targetHeight: 1.85,
    cameraDistance: 5.55,
    cameraPitch: 0.06,
    shadowY: -1.0,
    materialPreset: 'fleece',
    supportsBack: true,
    frontMeshName: 'shirt_front',
    backMeshName: 'shirt_back',
    frontDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.56, hFraction: 0.48, dFraction: 1.4, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.6, wFraction: 0.56, hFraction: 0.48, dFraction: 1.4, zSide: -1 },
    printArea: {
      front: { label: 'Center Chest', widthInches: 12, heightInches: 13 },
      back: { label: 'Full Back', widthInches: 12, heightInches: 15 },
    },
    license: 'MIT (apparel-configurator sewn mesh)',
    notes: 'Heavyweight fleece crewneck with ribbed collar, cuffs, and waistband.',
  },
  'pullover-hoodie': {
    id: 'pullover-hoodie',
    name: 'Pullover Hoodie',
    family: 'hoodies',
    url: '/models/hoodies/hoodie.glb',
    draco: true,
    targetHeight: 2.0,
    cameraDistance: 5.35,
    cameraPitch: 0.08,
    shadowY: -1.08,
    materialPreset: 'fleece',
    supportsBack: true,
    frontMeshName: 'shirt_front',
    backMeshName: 'shirt_back',
    frontDecal: { xFraction: 0, yFraction: 0.62, wFraction: 0.52, hFraction: 0.42, dFraction: 1.4, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.54, hFraction: 0.46, dFraction: 1.4, zSide: -1 },
    printArea: {
      front: { label: 'Upper Chest (above pocket)', widthInches: 11, heightInches: 10 },
      back: { label: 'Full Back', widthInches: 12, heightInches: 14 },
    },
    license: 'MIT (apparel-configurator sewn mesh)',
    notes: 'Two-piece hood, kangaroo pocket, ribbed cuffs, and waist hem.',
  },
  'zip-hoodie': {
    id: 'zip-hoodie',
    name: 'Full-Zip Hoodie',
    family: 'hoodies',
    url: '/models/hoodies/hoodie-zip.glb',
    draco: false,
    targetHeight: 2.2,
    cameraDistance: 4.1,
    cameraPitch: 0.08,
    shadowY: -1.15,
    materialPreset: 'fleece',
    supportsBack: true,
    frontMeshName: 'Body_print',
    backMeshName: 'Body_print',
    trimPatterns: ['zipper', 'aglet', 'drawstring'],
    frontDecal: { xFraction: 0.16, yFraction: 0.66, wFraction: 0.28, hFraction: 0.26, dFraction: 0.85, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.58, wFraction: 0.54, hFraction: 0.46, dFraction: 0.85, zSide: -1 },
    printArea: {
      front: { label: 'Left Chest', widthInches: 4.5, heightInches: 4.5 },
      back: { label: 'Full Back', widthInches: 12, heightInches: 14 },
    },
    license: 'Open-Source Apparel GLB (mg)',
    notes: 'Full metal zipper, pull tab, hood lining, drawstrings & aglets.',
  },
  sweatpants: {
    id: 'sweatpants',
    name: 'Fleece Sweatpants',
    family: 'sweatpants',
    url: '/models/sweatpants/sweatpants.glb',
    draco: false,
    targetHeight: 2.28,
    cameraDistance: 3.9,
    cameraPitch: 0.04,
    shadowY: -1.18,
    materialPreset: 'fleece',
    supportsBack: true,
    frontMeshName: 'Body_print',
    backMeshName: 'Body_print',
    trimPatterns: ['aglet', 'drawstring'],
    frontDecal: { xFraction: 0.22, yFraction: 0.68, wFraction: 0.24, hFraction: 0.22, dFraction: 0.9, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.72, wFraction: 0.42, hFraction: 0.22, dFraction: 0.9, zSide: -1 },
    printArea: {
      front: { label: 'Left Thigh / Leg', widthInches: 4, heightInches: 10 },
      back: { label: 'Upper Back', widthInches: 8, heightInches: 5 },
    },
    license: 'Open-Source Apparel GLB (mg)',
    notes: 'Full-length sweatpants with ribbed waistband, drawstring & aglets.',
  },
  joggers: {
    id: 'joggers',
    name: 'Cuffed Fleece Joggers',
    family: 'sweatpants',
    url: '/models/sweatpants/joggers.glb',
    draco: false,
    targetHeight: 2.28,
    cameraDistance: 3.9,
    cameraPitch: 0.04,
    shadowY: -1.18,
    materialPreset: 'fleece',
    supportsBack: true,
    frontMeshName: 'Body_print',
    backMeshName: 'Body_print',
    trimPatterns: ['aglet', 'drawstring'],
    frontDecal: { xFraction: 0.22, yFraction: 0.68, wFraction: 0.24, hFraction: 0.22, dFraction: 0.9, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.72, wFraction: 0.42, hFraction: 0.22, dFraction: 0.9, zSide: -1 },
    printArea: {
      front: { label: 'Left Thigh / Leg', widthInches: 4, heightInches: 10 },
      back: { label: 'Upper Back', widthInches: 8, heightInches: 5 },
    },
    license: 'Open-Source Apparel GLB (mg)',
    notes: 'Tapered jogger silhouette with elastic ankle cuffs & waistband.',
  },
  shorts: {
    id: 'shorts',
    name: 'Athletic Knit Shorts',
    family: 'shorts',
    url: '/models/shorts/shorts.glb',
    draco: false,
    targetHeight: 1.85,
    cameraDistance: 3.6,
    cameraPitch: 0.04,
    shadowY: -0.98,
    materialPreset: 'cotton',
    supportsBack: true,
    frontMeshName: 'Body_print',
    backMeshName: 'Body_print',
    trimPatterns: ['aglet', 'drawstring'],
    frontDecal: { xFraction: 0.24, yFraction: 0.46, wFraction: 0.28, hFraction: 0.3, dFraction: 0.9, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.62, wFraction: 0.46, hFraction: 0.32, dFraction: 0.9, zSide: -1 },
    printArea: {
      front: { label: 'Left Hem / Thigh', widthInches: 4, heightInches: 4 },
      back: { label: 'Back Panel', widthInches: 8, heightInches: 5 },
    },
    license: 'Open-Source Apparel GLB (mg)',
    notes: 'Athletic shorts with elastic waistband, drawstring, and open hems.',
  },
  'canvas-tote': {
    id: 'canvas-tote',
    name: 'Classic Canvas Tote Bag',
    family: 'tote-bags',
    url: '/models/tote-bags/canvas-tote.glb',
    draco: false,
    targetHeight: 2.08,
    cameraDistance: 3.7,
    cameraPitch: 0.08,
    shadowY: -1.1,
    materialPreset: 'canvas',
    supportsBack: true,
    frontMeshName: 'Body_print',
    backMeshName: 'Body_print',
    frontDecal: { xFraction: 0, yFraction: 0.5, wFraction: 0.58, hFraction: 0.56, dFraction: 0.95, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.5, wFraction: 0.58, hFraction: 0.56, dFraction: 0.95, zSide: -1 },
    printArea: {
      front: { label: 'Front Panel', widthInches: 10, heightInches: 10 },
      back: { label: 'Back Panel', widthInches: 10, heightInches: 10 },
    },
    license: 'Custom Sculpted GLB (DesignPrint)',
    notes: 'Gusseted canvas tote with recessed interior lining, hemmed collar & arched cotton webbing straps.',
  },
  'zippered-tote': {
    id: 'zippered-tote',
    name: 'Zippered Canvas Tote Bag',
    family: 'tote-bags',
    url: '/models/tote-bags/zippered-tote.glb',
    draco: false,
    targetHeight: 2.08,
    cameraDistance: 3.75,
    cameraPitch: 0.08,
    shadowY: -1.1,
    materialPreset: 'canvas',
    supportsBack: true,
    frontMeshName: 'Body_print',
    backMeshName: 'Body_print',
    trimPatterns: ['zipper'],
    frontDecal: { xFraction: 0, yFraction: 0.5, wFraction: 0.58, hFraction: 0.54, dFraction: 0.95, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.5, wFraction: 0.58, hFraction: 0.54, dFraction: 0.95, zSide: -1 },
    printArea: {
      front: { label: 'Front Panel', widthInches: 10, heightInches: 9 },
      back: { label: 'Back Panel', widthInches: 10, heightInches: 9 },
    },
    license: 'Custom Sculpted GLB (DesignPrint)',
    notes: 'Structured tote with full metallic top zipper track, pull tab, recessed cavity & webbing straps.',
  },
  'bib-apron': {
    id: 'bib-apron',
    name: 'Full Bib / Barista Apron',
    family: 'aprons',
    url: '/models/aprons/bib-apron.glb',
    draco: false,
    targetHeight: 2.25,
    cameraDistance: 4.05,
    cameraPitch: 0.08,
    shadowY: -1.16,
    materialPreset: 'canvas',
    supportsBack: false,
    frontMeshName: 'Body_print',
    backMeshName: 'Body_print',
    trimPatterns: ['buckle', 'grommet'],
    frontDecal: { xFraction: 0, yFraction: 0.72, wFraction: 0.44, hFraction: 0.3, dFraction: 0.95, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.72, wFraction: 0.44, hFraction: 0.3, dFraction: 0.95, zSide: -1 },
    printArea: {
      front: { label: 'Upper Bib / Chest', widthInches: 9, heightInches: 8 },
      back: { label: 'Back (N/A)', widthInches: 0, heightInches: 0 },
    },
    license: 'Custom Sculpted GLB (DesignPrint)',
    notes: 'Draped full bib apron with curved neck loop, brass grommets & buckle, divided pocket & waist ties.',
  },
  'waist-apron': {
    id: 'waist-apron',
    name: 'Waist / Café Bistro Apron',
    family: 'aprons',
    url: '/models/aprons/waist-apron.glb',
    draco: false,
    targetHeight: 1.78,
    cameraDistance: 3.65,
    cameraPitch: 0.06,
    shadowY: -0.96,
    materialPreset: 'canvas',
    supportsBack: false,
    frontMeshName: 'Body_print',
    backMeshName: 'Body_print',
    frontDecal: { xFraction: 0, yFraction: 0.56, wFraction: 0.54, hFraction: 0.42, dFraction: 0.95, zSide: 1 },
    backDecal: { xFraction: 0, yFraction: 0.56, wFraction: 0.54, hFraction: 0.42, dFraction: 0.95, zSide: -1 },
    printArea: {
      front: { label: 'Front Panel / Pocket', widthInches: 10, heightInches: 6 },
      back: { label: 'Back (N/A)', widthInches: 0, heightInches: 0 },
    },
    license: 'Custom Sculpted GLB (DesignPrint)',
    notes: 'Contoured waist/bistro apron with folded waistband, 3-section front pocket & side tie straps.',
  },
};

export const MOCKUP_MODEL_LIST: MockupModelSpec[] = Object.values(MOCKUP_MODELS);
