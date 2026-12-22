import React, { useEffect, useMemo } from 'react';
import { Decal, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { DesignElement } from '../../types';
import type { FabricPreset } from '../../data/garmentColors';
import {
  MOCKUP_MODELS,
  type ExplicitDecalZone,
  type MockupModelSpec,
  type RelativeDecalZone,
} from '../../data/mockupModels';
import { LOCAL_DRACO_PATH } from '../../services/modelLoaderService';
import { useGarmentMaterial } from './GarmentMaterial';
import { useGarmentDecalTexture } from './GarmentTextureEditor';

export const TSHIRT_MODEL_URL = MOCKUP_MODELS['classic-tshirt'].url;

interface GarmentModelProps {
  color: string;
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
  isTrim: boolean;
  isFrontTarget: boolean;
  isBackTarget: boolean;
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

function isTrimName(name: string, patterns?: string[]): boolean {
  if (!patterns || patterns.length === 0) return false;
  const lower = name.toLowerCase();
  return patterns.some((p) => lower.includes(p.toLowerCase()));
}

/**
 * Universal multi-mesh 3D garment renderer.
 *
 * Supports:
 * - Single-mesh sculpted GLB (Classic T-Shirt)
 * - Multi-panel MIT sewn GLBs (Polo with collar/buttons, Hoodie with hood/pocket,
 *   Sweatshirt with ribbed cuffs/hem, Long-sleeve, Youth tee, Jersey, Tank)
 * - Multi-part MG GLBs (Zip-up hoodie with zipper/aglets, Sweatpants, Joggers, Shorts)
 *
 * Automatically computes bounding-box-normalized scale & centering,
 * preserves realistic metallic/cord trim materials, and projects surface-conforming
 * <Decal> artwork directly onto the target front/back panel mesh.
 */
export const GarmentModel: React.FC<GarmentModelProps> = ({
  color,
  elements,
  modelSpec = MOCKUP_MODELS['classic-tshirt'],
  materialPreset,
  fitScale = 1,
}) => {
  const gltf = useGLTF(
    modelSpec.url,
    modelSpec.draco ? LOCAL_DRACO_PATH : undefined
  );

  const activePreset = materialPreset ?? modelSpec.materialPreset;

  const { meshes, groupTransform, frontDecal, backDecal, primaryBaseMaterial } =
    useMemo(() => {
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
          primaryBaseMaterial: null as THREE.Material | null,
        };
      }

      const overallBox = new THREE.Box3();
      const parsed: ParsedMeshInfo[] = [];

      let frontIdx = -1;
      let backIdx = -1;

      collected.forEach((mesh, idx) => {
        const geom = mesh.geometry.clone();
        // Bake node world transform into geometry so Box3 & Decal share local space cleanly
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
          isTrim: isTrimName(name, modelSpec.trimPatterns),
          isFrontTarget: false,
          isBackTarget: false,
        });
      });

      // Fallback to first mesh if explicit names were not found
      if (frontIdx === -1) frontIdx = 0;
      if (backIdx === -1) backIdx = 0;

      parsed[frontIdx].isFrontTarget = true;
      parsed[backIdx].isBackTarget = true;

      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      overallBox.getSize(size);
      overallBox.getCenter(center);

      const scale =
        (modelSpec.targetHeight * fitScale) / Math.max(0.001, size.y);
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
        primaryBaseMaterial: parsed[frontIdx].baseMaterial,
      };
    }, [gltf.scene, modelSpec, fitScale]);

  const fabricMaterial = useGarmentMaterial({
    baseMaterial: primaryBaseMaterial,
    color,
    preset: activePreset,
  });

  // Dispose cloned geometries on model switch / unmount
  useEffect(() => {
    return () => {
      meshes.forEach((m) => m.geometry.dispose());
    };
  }, [meshes]);

  const frontTexture = useGarmentDecalTexture(elements, 'front');
  const backTexture = useGarmentDecalTexture(elements, 'back');

  if (meshes.length === 0) return null;

  return (
    <group
      position={groupTransform.position}
      scale={[groupTransform.scale, groupTransform.scale, groupTransform.scale]}
    >
      {meshes.map((m) => {
        const mat =
          m.isTrim && m.baseMaterial ? m.baseMaterial : fabricMaterial;

        return (
          <mesh
            key={m.key}
            name={m.name}
            geometry={m.geometry}
            material={mat}
            castShadow
            receiveShadow
          >
            {m.isFrontTarget && frontTexture && frontDecal && (
              <Decal
                position={frontDecal.position}
                rotation={frontDecal.rotation}
                scale={frontDecal.scale}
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
        );
      })}
    </group>
  );
};

// Preload the default Classic T-shirt GLB so studio opens instantaneously
useGLTF.preload(TSHIRT_MODEL_URL);
