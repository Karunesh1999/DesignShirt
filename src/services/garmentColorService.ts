import * as THREE from 'three';
import {
  GLOBAL_PROTECTED_PATTERNS,
  resolveMeshMaterialGroup,
  type MaterialGroupConfig,
  type MaterialGroupKey,
} from '../config/productMaterialMapping';
import { FABRIC_PRESETS, type FabricPreset } from '../data/garmentColors';

export interface UpdateGarmentColorOptions {
  /** Independent color overrides per fabric group (e.g. contrast collar/sleeves) */
  partColors?: Partial<Record<MaterialGroupKey, string>>;
  /** Optional fabric preset to calibrate sheen & environment reflection */
  preset?: FabricPreset;
  /** Optional shared procedural albedo/roughness maps to keep woven fabric texture */
  albedoMap?: THREE.Texture | null;
  roughnessMap?: THREE.Texture | null;
  /** Optional product/model identifier for diagnostic logging */
  debugId?: string;
}

export interface InspectedMeshMaterial {
  meshName: string;
  parentName: string;
  materialName: string;
  materialType: string;
  isShared: boolean;
  hasMap: boolean;
  hasNormalMap: boolean;
  hasRoughnessMap: boolean;
  hasAoMap: boolean;
  hasBumpMap: boolean;
  hasVertexColors: boolean;
  vertexColorsEnabled: boolean;
  metalness: number | null;
  colorHex: string | null;
}

/**
 * Inspects a loaded GLB Object3D hierarchy and reports every mesh, its
 * material assignment, sharing status, textures, and vertex color flags.
 */
export function inspectModelMaterials(model: THREE.Object3D): InspectedMeshMaterial[] {
  const matCounts = new Map<THREE.Material, number>();
  model.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh) || obj.userData?.isDecal) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    mats.forEach((m) => {
      if (m) matCounts.set(m, (matCounts.get(m) ?? 0) + 1);
    });
  });

  const report: InspectedMeshMaterial[] = [];
  model.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh) || obj.userData?.isDecal) return;
    const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
    const std = mat instanceof THREE.MeshStandardMaterial ? mat : null;
    report.push({
      meshName: obj.name || '(unnamed)',
      parentName: obj.parent?.name || '(root)',
      materialName: mat?.name || '(unnamed)',
      materialType: mat?.type || '(none)',
      isShared: mat ? (matCounts.get(mat) ?? 0) > 1 : false,
      hasMap: Boolean(std?.map),
      hasNormalMap: Boolean(std?.normalMap),
      hasRoughnessMap: Boolean(std?.roughnessMap),
      hasAoMap: Boolean(std?.aoMap),
      hasBumpMap: Boolean(std?.bumpMap),
      hasVertexColors: Boolean(obj.geometry?.attributes?.color),
      vertexColorsEnabled: Boolean(mat?.vertexColors),
      metalness: std ? std.metalness : null,
      colorHex: std ? `#${std.color.getHexString()}` : null,
    });
  });
  return report;
}

/**
 * Clamps extreme lightness values slightly (#FFFFFF -> soft studio white,
 * #000000 -> rich matte charcoal-black) so folds, seams, and ribbed collars
 * remain crisp under studio lighting.
 */
export function normalizeGarmentHex(hex: string): THREE.Color {
  const color = new THREE.Color(hex || '#FFFFFF');
  const hsl = { h: 0, s: 0, l: 0 };
  color.getHSL(hsl);
  const clampedL = Math.max(0.025, Math.min(0.92, hsl.l));
  color.setHSL(hsl.h, hsl.s, clampedL);
  return color;
}

/** Returns true if a mesh or material name belongs to a protected trim or mannequin part. */
export function isProtectedMaterial(
  material: THREE.Material | null | undefined,
  meshName: string,
  config?: MaterialGroupConfig
): boolean {
  const lowerMesh = meshName.toLowerCase();
  if (
    config?.protectedTrim?.some(
      (t) => lowerMesh === t.toLowerCase() || lowerMesh.includes(t.toLowerCase())
    )
  ) {
    return true;
  }

  const patterns = config?.protectedMaterialPatterns ?? GLOBAL_PROTECTED_PATTERNS;
  if (patterns.some((p) => lowerMesh.includes(p.toLowerCase()))) {
    return true;
  }

  const matName = (material?.name ?? '').toLowerCase();
  if (matName && patterns.some((p) => matName.includes(p.toLowerCase()))) {
    return true;
  }

  // Protect highly metallic hardware even if unnamed
  if (
    material instanceof THREE.MeshStandardMaterial &&
    material.metalness >= 0.5
  ) {
    return true;
  }

  return false;
}

export function applyColorToMaterial(
  mat: THREE.Material,
  targetHex: string,
  preset: FabricPreset = 'cotton'
): void {
  if (!(mat instanceof THREE.MeshStandardMaterial)) return;

  const cfg = FABRIC_PRESETS[preset] ?? FABRIC_PRESETS.cotton;
  const target = normalizeGarmentHex(targetHex);
  mat.color.copy(target);

  if (mat instanceof THREE.MeshPhysicalMaterial) {
    const hsl = { h: 0, s: 0, l: 0 };
    target.getHSL(hsl);
    const isDark = hsl.l < 0.22;
    mat.sheen = isDark ? cfg.sheenDark : cfg.sheenLight;
    mat.envMapIntensity = isDark ? cfg.envIntensityDark : cfg.envIntensityLight;
    mat.sheenColor.copy(target).lerp(new THREE.Color('#FFFFFF'), isDark ? 0.12 : 0.3);
  }
}

/**
 * Clones a source PBR material while preserving all baked texture maps
 * (`normalMap`, `roughnessMap`, `bumpMap`, `aoMap`, `map`) and metallic/roughness properties.
 */
export function cloneGarmentMaterial(
  baseMaterial: THREE.Material | null | undefined,
  colorHex: string,
  preset: FabricPreset = 'cotton',
  albedoMap?: THREE.Texture | null,
  roughnessMap?: THREE.Texture | null
): THREE.MeshPhysicalMaterial {
  const cfg = FABRIC_PRESETS[preset] ?? FABRIC_PRESETS.cotton;
  const src = baseMaterial instanceof THREE.MeshStandardMaterial ? baseMaterial : null;
  const target = normalizeGarmentHex(colorHex);
  const hsl = { h: 0, s: 0, l: 0 };
  target.getHSL(hsl);
  const isDark = hsl.l < 0.22;

  const mat = new THREE.MeshPhysicalMaterial({
    name: src?.name ? `${src.name}__dap_cloned` : 'dap_garment_cloned',
    color: target,
    map: src?.map ?? albedoMap ?? null,
    roughnessMap: src?.roughnessMap ?? roughnessMap ?? null,
    roughness: src?.roughnessMap ? 1.0 : roughnessMap ? 1.0 : src?.roughness ?? 0.9,
    metalness: 0.0,
    vertexColors: false,
    sheen: isDark ? cfg.sheenDark : cfg.sheenLight,
    sheenRoughness: 0.92,
    sheenColor: target.clone().lerp(new THREE.Color('#FFFFFF'), isDark ? 0.12 : 0.3),
    side: THREE.DoubleSide,
    envMapIntensity: isDark ? cfg.envIntensityDark : cfg.envIntensityLight,
  });

  if (src?.normalMap) {
    mat.normalMap = src.normalMap;
    mat.normalScale = new THREE.Vector2(cfg.normalScale, cfg.normalScale);
  }
  if (src?.bumpMap) {
    mat.bumpMap = src.bumpMap;
    mat.bumpScale = src.bumpScale;
  }
  if (src?.aoMap) {
    mat.aoMap = src.aoMap;
    mat.aoMapIntensity = cfg.aoIntensity;
  }

  mat.userData.__dapCloned = true;
  return mat;
}

/**
 * Universal real-time 3D garment colour engine.
 *
 * Traverses a loaded GLB Object3D hierarchy, clones shared materials before editing,
 * preserves normal/roughness/bump/AO maps, protects hardware trims & mannequin
 * materials, and updates only eligible garment fabric material groups.
 */
export function updateGarmentColor(
  model: THREE.Object3D,
  materialConfiguration: MaterialGroupConfig,
  selectedColor: string,
  options?: UpdateGarmentColorOptions
): { updatedCount: number; protectedCount: number } {
  const preset = options?.preset ?? 'cotton';
  const partColors = options?.partColors;
  let updatedCount = 0;
  let protectedCount = 0;

  model.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    // Skip decal child overlays so uploaded artwork is never recoloured
    if (obj.userData?.isDecal) return;

    const meshName = obj.name || obj.parent?.name || '';
    const group = resolveMeshMaterialGroup(meshName, materialConfiguration);

    const existingMat = Array.isArray(obj.material) ? obj.material[0] : obj.material;

    if (group === 'protected' || isProtectedMaterial(existingMat, meshName, materialConfiguration)) {
      protectedCount++;
      return;
    }

    const desiredHex = partColors?.[group] ?? selectedColor;

    // Clone once before mutating so we never corrupt GLTF cached materials
    if (!existingMat || !existingMat.userData?.__dapCloned) {
      const cloned = cloneGarmentMaterial(
        existingMat,
        desiredHex,
        preset,
        options?.albedoMap,
        options?.roughnessMap
      );
      cloned.userData.__dapGroup = group;
      obj.material = cloned;
    } else {
      applyColorToMaterial(existingMat, desiredHex, preset);
    }

    updatedCount++;
  });

  if (updatedCount === 0) {
    console.error(
      `[garmentColorService] No editable garment materials found${options?.debugId ? ` for "${options.debugId}"` : ''}. Protected: ${protectedCount}`
    );
  }

  return { updatedCount, protectedCount };
}

/** Safely disposes cloned materials created by `garmentColorService`. */
export function disposeClonedMaterials(materials: (THREE.Material | null | undefined)[]): void {
  const seen = new Set<THREE.Material>();
  for (const m of materials) {
    if (m && m.userData?.__dapCloned && !seen.has(m)) {
      seen.add(m);
      m.dispose();
    }
  }
}
