import React, { useEffect, useMemo } from 'react';
import { Decal, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { DesignElement } from '../../types';
import { useGarmentMaterial } from './GarmentMaterial';
import { useGarmentDecalTexture } from './GarmentTextureEditor';

export const TSHIRT_MODEL_URL = '/models/tshirt.glb';

interface GarmentModelProps {
  color: string;
  elements: DesignElement[];
  modelUrl?: string;
}

/**
 * Photorealistic 3D crew-neck T-shirt loaded from a sculpted GLB apparel asset.
 *
 * - Single unified garment mesh (19.5k tris) with natural shoulder slopes,
 *   ribbed crew neckline, anatomically attached sleeves, and subtle folds.
 * - Uses PBR cotton fabric material (AO + woven normal + matte roughness + sheen).
 * - Projects custom text & uploaded artwork via <Decal> so prints conform
 *   directly to the garment's curved chest/back surface instead of floating flat.
 */
export const GarmentModel: React.FC<GarmentModelProps> = ({
  color,
  elements,
  modelUrl = TSHIRT_MODEL_URL,
}) => {
  const gltf = useGLTF(modelUrl);

  // Locate primary garment mesh and extract its geometry & base material
  const { geometry, baseMaterial, groupTransform } = useMemo(() => {
    let foundMesh: THREE.Mesh | null = null;
    gltf.scene.traverse((obj) => {
      if (!foundMesh && obj instanceof THREE.Mesh) {
        foundMesh = obj;
      }
    });

    const mesh = foundMesh as THREE.Mesh | null;
    if (!mesh) {
      return {
        geometry: null,
        baseMaterial: null,
        groupTransform: { scale: 1, position: [0, 0, 0] as [number, number, number] },
      };
    }

    const geom = mesh.geometry;
    // Ensure vertex normals & uv1 exist for aoMap
    if (!geom.attributes.normal) {
      geom.computeVertexNormals();
    }
    if (geom.attributes.uv && !geom.attributes.uv1) {
      geom.setAttribute('uv1', geom.attributes.uv);
    }

    geom.computeBoundingBox();
    const box = geom.boundingBox ?? new THREE.Box3();
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Normalize garment height to ~2.05 world units and center at origin
    const targetHeight = 2.05;
    const scale = targetHeight / Math.max(0.001, size.y);
    const position: [number, number, number] = [
      -center.x * scale,
      -center.y * scale,
      -center.z * scale,
    ];

    const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;

    return {
      geometry: geom,
      baseMaterial: mat,
      groupTransform: { scale, position },
    };
  }, [gltf.scene]);

  const fabricMaterial = useGarmentMaterial({ baseMaterial, color });
  const frontTexture = useGarmentDecalTexture(elements, 'front');
  const backTexture = useGarmentDecalTexture(elements, 'back');

  // Ensure proper shadow flags on scene clone if needed
  useEffect(() => {
    if (geometry) {
      geometry.computeBoundingSphere();
    }
  }, [geometry]);

  if (!geometry) return null;

  return (
    <group
      position={groupTransform.position}
      scale={[groupTransform.scale, groupTransform.scale, groupTransform.scale]}
    >
      <mesh
        geometry={geometry}
        material={fabricMaterial}
        castShadow
        receiveShadow
        dispose={null}
      >
        {/* Front chest surface-conforming print decal */}
        {frontTexture && (
          <Decal
            position={[0, 0.015, 0.11]}
            rotation={[0, 0, 0]}
            scale={[0.25, 0.30, 0.18]}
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

        {/* Back torso surface-conforming print decal */}
        {backTexture && (
          <Decal
            position={[0, 0.025, -0.105]}
            rotation={[0, Math.PI, 0]}
            scale={[0.25, 0.30, 0.18]}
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
    </group>
  );
};

// Preload the default T-shirt GLB so studio opens instantaneously
useGLTF.preload(TSHIRT_MODEL_URL);
