/**
 * Verified GLB mesh & material group mappings for all 17 3D models.
 *
 * Every mesh/node name below was audited directly from the glTF JSON chunk
 * inside `public/models/**\/*.glb`. No mannequin/avatar meshes exist in any
 * of these assets, and all metallic/hardware trims (`button`, `zipper`,
 * `aglet`, `buckle`, `grommet`) are explicitly protected from recolouring.
 */

export type MaterialGroupKey =
  | 'body'
  | 'sleeves'
  | 'collar'
  | 'hood'
  | 'cuffs'
  | 'waistband'
  | 'pockets'
  | 'straps'
  | 'lining'
  | 'stitching';

export interface MaterialGroupConfig {
  /** Mesh/node names belonging to the main garment body */
  body?: string[];
  /** Sleeve fabric meshes */
  sleeves?: string[];
  /** Collar, neck rib, placket, or hood-neck seam */
  collar?: string[];
  /** Hood panels & hood hem */
  hood?: string[];
  /** Ribbed cuffs & hem ribs */
  cuffs?: string[];
  /** Elastic/ribbed waistband */
  waistband?: string[];
  /** Front pockets (e.g. hoodie kangaroo pocket, apron pocket) */
  pockets?: string[];
  /** Tote handles, apron neck loops & waist ties */
  straps?: string[];
  /** Interior lining (inside shirt back, hood lining, tote inner lining) */
  lining?: string[];
  /** Stitching meshes if present as separate geometry */
  stitching?: string[];
  /**
   * Hardware / trim / non-fabric meshes that must NEVER be recoloured
   * when the garment body colour changes.
   */
  protectedTrim?: string[];
  /**
   * Material-name patterns (case-insensitive) that must NEVER be recoloured
   * (mannequin, avatar, skin, metallic hardware, etc.).
   */
  protectedMaterialPatterns?: string[];
}

export const GLOBAL_PROTECTED_PATTERNS: string[] = [
  'skin',
  'face',
  'hand',
  'hair',
  'eye',
  'shoe',
  'mannequin',
  'avatar',
  'metal',
  'zipper',
  'button',
  'aglet',
  'buckle',
  'grommet',
  'hardware',
];

export const MODEL_MATERIAL_GROUPS: Record<string, MaterialGroupConfig> = {
  'classic-tshirt': {
    body: ['T_Shirt_male', 'Mesh'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'youth-tshirt': {
    body: ['shirt_front', 'shirt_back'],
    sleeves: ['shirt_left_sleeve', 'shirt_right_sleeve'],
    collar: ['shirt_neck_rib'],
    lining: ['shirt_back_inside'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'longsleeve-tshirt': {
    body: ['shirt_front', 'shirt_back'],
    sleeves: ['shirt_left_sleeve', 'shirt_right_sleeve'],
    collar: ['shirt_neck_rib'],
    cuffs: ['shirt_left_cuff', 'shirt_right_cuff', 'shirt_hem_rib'],
    lining: ['shirt_back_inside'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'performance-tee': {
    body: ['shirt_front', 'shirt_back'],
    sleeves: ['shirt_left_sleeve', 'shirt_right_sleeve'],
    collar: ['shirt_neck_rib'],
    lining: ['shirt_back_inside'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'athletic-jersey': {
    body: ['shirt_front', 'shirt_back'],
    sleeves: ['shirt_left_sleeve', 'shirt_right_sleeve'],
    collar: ['shirt_neck_rib'],
    lining: ['shirt_back_inside'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'basketball-tank': {
    body: ['shirt_front', 'shirt_back'],
    collar: ['shirt_neck_rib'],
    lining: ['shirt_back_inside'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'classic-polo': {
    body: ['shirt_front', 'shirt_back'],
    sleeves: ['shirt_left_sleeve', 'shirt_right_sleeve'],
    collar: ['shirt_collar', 'shirt_placket'],
    lining: ['shirt_back_inside'],
    protectedTrim: ['shirt_button_01', 'shirt_button_02', 'shirt_button_03'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'crewneck-sweatshirt': {
    body: ['shirt_front', 'shirt_back'],
    sleeves: ['shirt_left_sleeve', 'shirt_right_sleeve'],
    collar: ['shirt_neck_rib'],
    cuffs: ['shirt_left_cuff', 'shirt_right_cuff', 'shirt_hem_rib'],
    lining: ['shirt_back_inside'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'pullover-hoodie': {
    body: ['shirt_front', 'shirt_back'],
    sleeves: ['shirt_left_sleeve', 'shirt_right_sleeve'],
    hood: ['shirt_hood_left', 'shirt_hood_right'],
    cuffs: ['shirt_left_cuff', 'shirt_right_cuff', 'shirt_hem_rib'],
    pockets: ['shirt_pocket'],
    lining: ['shirt_back_inside'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'zip-hoodie': {
    body: ['Body_print'],
    sleeves: [
      'Sleeve_L_fabric',
      'Sleeve_L_shoulder',
      'Sleeve_R_fabric',
      'Sleeve_R_shoulder',
    ],
    hood: ['Hood', 'Hood_hem'],
    collar: ['Hood_neck_seam'],
    cuffs: ['Sleeve_L_cuff_rib', 'Sleeve_R_cuff_rib', 'Hem_rib'],
    lining: ['Hood_lining'],
    protectedTrim: [
      'Drawstring_trim',
      'Aglet_trim',
      'Zipper_trim',
      'Zipper_pull_trim',
    ],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  sweatpants: {
    body: ['Body_print', 'Hem_L', 'Hem_R'],
    waistband: ['Waistband_rib'],
    protectedTrim: ['Drawstring_trim', 'Aglet_trim'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  joggers: {
    body: ['Body_print'],
    waistband: ['Waistband_rib'],
    cuffs: ['Cuff_L_rib', 'Cuff_R_rib'],
    protectedTrim: ['Drawstring_trim', 'Aglet_trim'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  shorts: {
    body: ['Body_print', 'Hem_L', 'Hem_R'],
    waistband: ['Waistband_rib'],
    protectedTrim: ['Drawstring_trim', 'Aglet_trim'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'canvas-tote': {
    body: ['Body_print'],
    straps: ['Straps_fabric'],
    lining: ['Lining_inner'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'zippered-tote': {
    body: ['Body_print'],
    straps: ['Straps_fabric'],
    lining: ['Lining_inner'],
    protectedTrim: ['Zipper_trim'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'bib-apron': {
    body: ['Body_print'],
    pockets: ['Pocket_fabric'],
    straps: ['Straps_fabric'],
    protectedTrim: ['Buckle_grommet_trim'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
  'waist-apron': {
    body: ['Body_print'],
    pockets: ['Pocket_fabric'],
    straps: ['Straps_fabric'],
    protectedMaterialPatterns: GLOBAL_PROTECTED_PATTERNS,
  },
};

export const MATERIAL_GROUP_LABELS: Record<MaterialGroupKey, string> = {
  body: 'Body',
  sleeves: 'Sleeves',
  collar: 'Collar',
  hood: 'Hood',
  cuffs: 'Cuffs & Hem',
  waistband: 'Waistband',
  pockets: 'Pocket',
  straps: 'Straps',
  lining: 'Lining',
  stitching: 'Stitching',
};

/**
 * Returns the list of independently editable fabric group keys present
 * on a given model (always starting with `body`).
 */
export function getEditableMaterialGroups(modelId: string): MaterialGroupKey[] {
  const cfg = MODEL_MATERIAL_GROUPS[modelId];
  if (!cfg) return ['body'];
  const ordered: MaterialGroupKey[] = [
    'body',
    'sleeves',
    'collar',
    'hood',
    'cuffs',
    'waistband',
    'pockets',
    'straps',
    'lining',
    'stitching',
  ];
  return ordered.filter((k) => Array.isArray(cfg[k]) && cfg[k]!.length > 0);
}

/**
 * Resolves which material group a mesh name belongs to (or `'protected'`
 * if it must never be recoloured).
 */
export function resolveMeshMaterialGroup(
  meshName: string,
  config: MaterialGroupConfig
): MaterialGroupKey | 'protected' {
  const lower = meshName.toLowerCase();

  if (config.protectedTrim?.some((t) => lower === t.toLowerCase() || lower.includes(t.toLowerCase()))) {
    return 'protected';
  }
  if (config.protectedMaterialPatterns?.some((p) => lower.includes(p.toLowerCase()))) {
    return 'protected';
  }

  const keys: MaterialGroupKey[] = [
    'body',
    'sleeves',
    'collar',
    'hood',
    'cuffs',
    'waistband',
    'pockets',
    'straps',
    'lining',
    'stitching',
  ];

  for (const k of keys) {
    const names = config[k];
    if (names?.some((n) => n.toLowerCase() === lower)) {
      return k;
    }
  }

  return 'body';
}
