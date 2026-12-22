import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

/**
 * Generates a tileable procedural jersey-cotton roughness map.
 * Values sit in the 222-248 range (0.87-0.97 roughness) so the fabric
 * renders strictly matte with subtle woven variation and zero plastic shine.
 */
function createCottonRoughnessTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        // Subtle knit wale + course pattern (jersey cotton micro-weave)
        const wale = Math.sin((x / size) * Math.PI * 64) * 0.5 + 0.5;
        const course = Math.sin((y / size) * Math.PI * 96) * 0.5 + 0.5;
        const noise = ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1;
        const knit = 0.45 * wale + 0.35 * course + 0.2 * noise;
        const v = Math.round(220 + knit * 28); // 220..248 => 0.86..0.97 matte cotton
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
  tex.repeat.set(10, 10);
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a subtle tileable cotton albedo micro-variation texture
 * so pure white and solid colors read as real woven cloth rather than flat CG.
 */
function createCottonAlbedoTexture(size = 256): THREE.CanvasTexture {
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
  tex.repeat.set(12, 12);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Softens extreme hex values slightly (e.g. pure #FFFFFF -> #F4F5F7, pure #000000 -> #17191E)
 * so studio lighting preserves natural folds, shadows, and ribbed neckline detail.
 */
export function normalizeFabricColor(hex: string): THREE.Color {
  const c = new THREE.Color(hex || '#FFFFFF');
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  // Keep cotton whites crisp without clipping highlights, and blacks deep while keeping folds legible
  const clampedL = Math.max(0.025, Math.min(0.92, hsl.l));
  c.setHSL(hsl.h, hsl.s, clampedL);
  return c;
}

interface UseGarmentMaterialOptions {
  baseMaterial?: THREE.Material | null;
  color: string;
}

/**
 * Builds and manages a photorealistic PBR cotton fabric MeshPhysicalMaterial
 * reusing the GLB's baked normal and ambient occlusion maps when available.
 */
export function useGarmentMaterial({ baseMaterial, color }: UseGarmentMaterialOptions) {
  const roughnessMap = useMemo(() => createCottonRoughnessTexture(256), []);
  const albedoMap = useMemo(() => createCottonAlbedoTexture(256), []);

  const material = useMemo(() => {
    const src = baseMaterial instanceof THREE.MeshStandardMaterial ? baseMaterial : null;

    const mat = new THREE.MeshPhysicalMaterial({
      color: normalizeFabricColor(color),
      map: albedoMap,
      roughnessMap,
      roughness: 1.0, // Multiplied by roughnessMap (0.86-0.97)
      metalness: 0.0,
      sheen: 0.22,
      sheenRoughness: 0.92,
      sheenColor: new THREE.Color('#F0F2F5'),
      side: THREE.DoubleSide,
      envMapIntensity: 0.26,
    });

    if (src?.normalMap) {
      mat.normalMap = src.normalMap;
      // Gentle woven normal intensity (avoid overly bumpy look)
      mat.normalScale = new THREE.Vector2(0.55, 0.55);
    }

    if (src?.aoMap) {
      mat.aoMap = src.aoMap;
      mat.aoMapIntensity = 0.78;
    }

    return mat;
  }, [baseMaterial, albedoMap, roughnessMap]);

  // Update color & subtle sheen tint dynamically without rebuilding the material
  useEffect(() => {
    const targetColor = normalizeFabricColor(color);
    material.color.copy(targetColor);

    const hsl = { h: 0, s: 0, l: 0 };
    targetColor.getHSL(hsl);

    // Keep dark fabrics (black/navy) deep & rich rather than milky from bright sheen
    const isDark = hsl.l < 0.22;
    material.sheen = isDark ? 0.08 : 0.24;
    material.envMapIntensity = isDark ? 0.16 : 0.28;

    const sheen = targetColor.clone().lerp(new THREE.Color('#FFFFFF'), isDark ? 0.12 : 0.3);
    material.sheenColor.copy(sheen);
    material.needsUpdate = false;
  }, [color, material]);

  // Clean up GPU resources on unmount
  useEffect(() => {
    return () => {
      roughnessMap.dispose();
      albedoMap.dispose();
      material.dispose();
    };
  }, [roughnessMap, albedoMap, material]);

  return material;
}
