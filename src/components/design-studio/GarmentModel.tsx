import React, { useEffect, useMemo, useRef } from 'react';
import { Decal, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { DesignElement } from '../../types';
import { FABRIC_PRESETS, type FabricPreset } from '../../data/garmentColors';
import {
  MODEL_MATERIAL_GROUPS,
  resolveMeshMaterialGroup,
  type MaterialGroupKey,
} from '../../config/productMaterialMapping';
import {
  MOCKUP_MODELS,
  type ExplicitDecalZone,
  type MockupModelSpec,
  type RelativeDecalZone,
} from '../../data/mockupModels';
import {
  applyColorToMaterial,
  cloneGarmentMaterial,
  disposeClonedMaterials,
  inspectModelMaterials,
  isProtectedMaterial,
} from '../../services/garmentColorService';
import { LOCAL_DRACO_PATH } from '../../services/modelLoaderService';
import { useGarmentDecalTexture } from './GarmentTextureEditor';

export const TSHIRT_MODEL_URL = MOCKUP_MODELS['classic-tshirt'].url;

interface GarmentModelProps {
  color: string;
  /** Optional independent color overrides per material group (collar, sleeves, straps, etc.) */
  partColors?: Partial<Record<MaterialGroupKey, string>>;
  elements: DesignElement[];
  /** Full model specification from MOCKUP_MODELS */
  modelSpec?: MockupModelSpec;
  /** Optional fabric material preset override */
  materialPreset?: FabricPreset;
  /** Optional fit scale multiplier (e.g. 0.92 for youth) */
  fitScale?: number;
}

interface ParsedMeshInfo {
  key: string;
  name: string;
  geometry: THREE.BufferGeometry;
  baseMaterial: THREE.Material | null;
  managedMaterial: THREE.Material | null;
  group: MaterialGroupKey | 'protected';
  isFrontTarget: boolean;
  isBackTarget: boolean;
}

function createSharedFabricRoughness(
  size = 256,
  roughnessMin = 220,
  roughnessMax = 248,
  repeat = 10
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    const span = roughnessMax - roughnessMin;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const wale = Math.sin((x / size) * Math.PI * 64) * 0.5 + 0.5;
        const course = Math.sin((y / size) * Math.PI * 96) * 0.5 + 0.5;
        const noise = ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1;
        const v = Math.round(roughnessMin + (0.45 * wale + 0.35 * course + 0.2 * noise) * span);
        const idx = (y * size + x) * 4;
        data[idx] = v;
        data[idx + 1] = v;
        data[idx + 2] = v;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSharedFabricAlbedo(size = 256, repeat = 12): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const wale = Math.sin((x / size) * Math.PI * 64) * 0.5 + 0.5;
        const course = Math.sin((y / size) * Math.PI * 96) * 0.5 + 0.5;
        const noise = ((Math.sin(x * 37.719 + y * 91.173) * 19283.412) % 1 + 1) % 1;
        const v = Math.round(240 + (0.4 * wale + 0.35 * course + 0.25 * noise) * 15);
        const idx = (y * size + x) * 4;
        data[idx] = v;
        data[idx + 1] = v;
        data[idx + 2] = v;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function computeDecalFromRelative(
  box: THREE.Box3,
  zone: RelativeDecalZone
): ExplicitDecalZone {
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const sx = Math.max(0.001, size.x);
  const sy = Math.max(0.001, size.y);
  const sz = Math.max(0.001, size.z);

  const x = center.x + zone.xFraction * sx;
  const y = box.min.y + zone.yFraction * sy;
  const z = zone.zSide > 0 ? box.max.z - sz * 0.06 : box.min.z + sz * 0.06;

  return {
    position: [x, y, z],
    rotation: [0, zone.zSide > 0 ? 0 : Math.PI, 0],
    scale: [zone.wFraction * sx, zone.hFraction * sy, Math.max(sz * zone.dFraction, 0.05)],
  };
}

/**
 * Universal multi-mesh 3D garment renderer powered by `garmentColorService`.
 *
 * - Clones shared materials before editing so GLTF caches remain clean.
 * - Updates only eligible fabric material groups (body, sleeves, collar, hood,
 *   cuffs, waistband, pockets, straps, lining).
 * - Protects hardware trim (buttons, zippers, aglets, buckles, grommets) and
 *   any mannequin/avatar materials.
 * - Preserves normal, AO, bump, and roughness PBR detail.
 * - Keeps uploaded front/back `<Decal>` artwork intact during colour changes.
 */
export const GarmentModel: React.FC<GarmentModelProps> = ({
  color,
  partColors,
  elements,
  modelSpec = MOCKUP_MODELS['classic-tshirt'],
  materialPreset,
  fitScale = 1,
}) => {
  const groupRef = useRef<THREE.Group | null>(null);
  const gltf = useGLTF(
    modelSpec.url,
    modelSpec.draco ? LOCAL_DRACO_PATH : undefined
  );

  const activePreset = materialPreset ?? modelSpec.materialPreset;
  const presetCfg = FABRIC_PRESETS[activePreset] ?? FABRIC_PRESETS.cotton;
  const materialGroups =
    MODEL_MATERIAL_GROUPS[modelSpec.id] ?? MODEL_MATERIAL_GROUPS['classic-tshirt'];

  const roughnessMap = useMemo(
    () =>
      createSharedFabricRoughness(
        256,
        presetCfg.roughnessMin,
        presetCfg.roughnessMax,
        presetCfg.weaveRepeat
      ),
    [presetCfg.roughnessMin, presetCfg.roughnessMax, presetCfg.weaveRepeat]
  );

  const albedoMap = useMemo(
    () => createSharedFabricAlbedo(256, Math.round(presetCfg.weaveRepeat * 1.2)),
    [presetCfg.weaveRepeat]
  );

  const { meshes, groupTransform, frontDecal, backDecal } = useMemo(() => {
    gltf.scene.updateMatrixWorld(true);

    const collected: THREE.Mesh[] = [];
    gltf.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        collected.push(obj);
      }
    });

    if (collected.length === 0) {
      return {
        meshes: [] as ParsedMeshInfo[],
        groupTransform: {
          scale: 1,
          position: [0, 0, 0] as [number, number, number],
        },
        frontDecal: null as ExplicitDecalZone | null,
        backDecal: null as ExplicitDecalZone | null,
      };
    }

    const overallBox = new THREE.Box3();
    const parsed: ParsedMeshInfo[] = [];

    let frontIdx = -1;
    let backIdx = -1;

    collected.forEach((mesh, idx) => {
      const geom = mesh.geometry.clone();
      geom.applyMatrix4(mesh.matrixWorld);

      if (!geom.attributes.normal) {
        geom.computeVertexNormals();
      }
      if (geom.attributes.uv && !geom.attributes.uv1) {
        geom.setAttribute('uv1', geom.attributes.uv);
      }
      geom.computeBoundingBox();
      if (geom.boundingBox) {
        overallBox.union(geom.boundingBox);
      }

      const name = mesh.name || mesh.parent?.name || `mesh_${idx}`;
      const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;

      const resolvedGroup = resolveMeshMaterialGroup(name, materialGroups);
      const protectedFlag =
        resolvedGroup === 'protected' ||
        isProtectedMaterial(mat, name, materialGroups) ||
        Boolean(
          modelSpec.trimPatterns?.some((p) =>
            name.toLowerCase().includes(p.toLowerCase())
          )
        );

      const finalGroup: MaterialGroupKey | 'protected' = protectedFlag
        ? 'protected'
        : resolvedGroup;

      const managedMaterial =
        finalGroup === 'protected'
          ? mat ?? null
          : cloneGarmentMaterial(
              mat,
              partColors?.[finalGroup] ?? color,
              activePreset,
              albedoMap,
              roughnessMap
            );

      if (managedMaterial && managedMaterial.userData?.__dapCloned) {
        managedMaterial.userData.__dapGroup = finalGroup;
      }

      const matchesFront =
        modelSpec.frontMeshName &&
        name.toLowerCase() === modelSpec.frontMeshName.toLowerCase();
      const matchesBack =
        modelSpec.backMeshName &&
        name.toLowerCase() === modelSpec.backMeshName.toLowerCase();

      if (matchesFront && frontIdx === -1) frontIdx = idx;
      if (matchesBack && backIdx === -1) backIdx = idx;

      parsed.push({
        key: `${modelSpec.id}_${idx}_${name}`,
        name,
        geometry: geom,
        baseMaterial: mat ?? null,
        managedMaterial,
        group: finalGroup,
        isFrontTarget: false,
        isBackTarget: false,
      });
    });

    // Audit actual loaded GLB hierarchy once per model build
    const editableCount = parsed.filter((m) => m.group !== 'protected').length;
    if (import.meta.env.DEV) {
      const hierarchy = inspectModelMaterials(gltf.scene);
      console.info(
        `[GarmentModel] Loaded "${modelSpec.id}" (${parsed.length} meshes, ${editableCount} editable)`,
        hierarchy
      );
    }
    if (editableCount === 0) {
      console.error(
        `[GarmentModel] ERROR: No editable garment materials found for model "${modelSpec.id}"!`
      );
    }

    if (frontIdx === -1) frontIdx = 0;
    if (backIdx === -1) backIdx = 0;

    parsed[frontIdx].isFrontTarget = true;
    parsed[backIdx].isBackTarget = true;

    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    overallBox.getSize(size);
    overallBox.getCenter(center);

    const scale = (modelSpec.targetHeight * fitScale) / Math.max(0.001, size.y);
    const position: [number, number, number] = [
      -center.x * scale,
      -center.y * scale,
      -center.z * scale,
    ];

    const frontBox = parsed[frontIdx].geometry.boundingBox ?? overallBox;
    const backBox = parsed[backIdx].geometry.boundingBox ?? overallBox;

    const fDecal =
      modelSpec.explicitFrontDecal ??
      computeDecalFromRelative(frontBox, modelSpec.frontDecal);
    const bDecal =
      modelSpec.explicitBackDecal ??
      computeDecalFromRelative(backBox, modelSpec.backDecal);

    return {
      meshes: parsed,
      groupTransform: { scale, position },
      frontDecal: fDecal,
      backDecal: bDecal,
    };
  }, [gltf.scene, modelSpec, fitScale, materialGroups, activePreset, albedoMap, roughnessMap]);

  // Apply real-time material-group-aware colour updates directly on managed cloned materials
  useEffect(() => {
    if (meshes.length === 0) return;

    let updatedCount = 0;
    const appliedTargets: { mesh: string; group: string; material: string; color: string }[] = [];

    for (const m of meshes) {
      if (m.group === 'protected' || !m.managedMaterial) continue;
      const desiredHex = partColors?.[m.group] ?? color;
      applyColorToMaterial(m.managedMaterial, desiredHex, activePreset);
      updatedCount++;
      if (import.meta.env.DEV && m.managedMaterial instanceof THREE.MeshStandardMaterial) {
        appliedTargets.push({
          mesh: m.name,
          group: m.group,
          material: m.managedMaterial.name || m.managedMaterial.type,
          color: `#${m.managedMaterial.color.getHexString()}`,
        });
      }
    }

    if (updatedCount === 0) {
      console.error(
        `[GarmentModel] Failed to apply color "${color}" — no editable garment materials on "${modelSpec.id}"`
      );
    } else if (import.meta.env.DEV) {
      console.info(
        `[GarmentModel] Applied color "${color}" to "${modelSpec.id}" (${updatedCount} meshes)`,
        appliedTargets
      );
    }
  }, [meshes, modelSpec.id, color, partColors, activePreset]);

  // Dispose cloned geometries & cloned managed materials cleanly (never dispose cached GLTF baseMaterials)
  useEffect(() => {
    return () => {
      meshes.forEach((m) => m.geometry.dispose());
      disposeClonedMaterials(meshes.map((m) => m.managedMaterial));
    };
  }, [meshes]);

  useEffect(() => {
    return () => {
      roughnessMap.dispose();
      albedoMap.dispose();
    };
  }, [roughnessMap, albedoMap]);

  const frontTexture = useGarmentDecalTexture(elements, 'front');
  const backTexture = useGarmentDecalTexture(elements, 'back');

  if (meshes.length === 0) return null;

  return (
    <group
      ref={groupRef}
      position={groupTransform.position}
      scale={[groupTransform.scale, groupTransform.scale, groupTransform.scale]}
    >
      {meshes.map((m) => (
        <mesh
          key={m.key}
          name={m.name}
          geometry={m.geometry}
          material={m.managedMaterial ?? undefined}
          castShadow
          receiveShadow
        >
          {m.isFrontTarget && frontTexture && frontDecal && (
            <Decal
              position={frontDecal.position}
              rotation={frontDecal.rotation}
              scale={frontDecal.scale}
              userData={{ isDecal: true }}
            >
              <meshPhysicalMaterial
                map={frontTexture}
                transparent
                depthTest
                depthWrite={false}
                polygonOffset
                polygonOffsetFactor={-4}
                roughness={0.86}
                metalness={0}
                sheen={0.18}
                sheenRoughness={0.9}
                toneMapped
              />
            </Decal>
          )}

          {m.isBackTarget && backTexture && backDecal && (
            <Decal
              position={backDecal.position}
              rotation={backDecal.rotation}
              scale={backDecal.scale}
              userData={{ isDecal: true }}
            >
              <meshPhysicalMaterial
                map={backTexture}
                transparent
                depthTest
                depthWrite={false}
                polygonOffset
                polygonOffsetFactor={-4}
                roughness={0.86}
                metalness={0}
                sheen={0.18}
                sheenRoughness={0.9}
                toneMapped
              />
            </Decal>
          )}
        </mesh>
      ))}
    </group>
  );
};

// Preload the default Classic T-shirt GLB so studio opens instantaneously
useGLTF.preload(TSHIRT_MODEL_URL);
