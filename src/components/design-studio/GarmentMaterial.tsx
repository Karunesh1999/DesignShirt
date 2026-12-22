import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { FABRIC_PRESETS, type FabricPreset } from '../../data/garmentColors';

/**
 * Generates a tileable procedural fabric roughness map calibrated to the
 * selected garment fabric preset (cotton jersey, brushed fleece, piqué knit,
 * moisture-wicking performance poly, athletic mesh, or heavy canvas).
 */
function createFabricRoughnessTexture(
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
        const knit = 0.45 * wale + 0.35 * course + 0.2 * noise;
        const v = Math.round(roughnessMin + knit * span);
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

/**
 * Generates a subtle tileable fabric albedo micro-variation texture
 * so pure white and solid colors read as real woven cloth rather than flat CG.
 */
function createFabricAlbedoTexture(size = 256, repeat = 12): THREE.CanvasTexture {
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

/**
 * Softens extreme hex values slightly (e.g. pure #FFFFFF -> #F4F5F7, pure #000000 -> #17191E)
 * so studio lighting preserves natural folds, shadows, and ribbed neckline detail.
 */
export function normalizeFabricColor(hex: string): THREE.Color {
  const c = new THREE.Color(hex || '#FFFFFF');
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  const clampedL = Math.max(0.025, Math.min(0.92, hsl.l));
  c.setHSL(hsl.h, hsl.s, clampedL);
  return c;
}

interface UseGarmentMaterialOptions {
  baseMaterial?: THREE.Material | null;
  color: string;
  preset?: FabricPreset;
}

/**
 * Builds and manages a photorealistic PBR fabric MeshPhysicalMaterial
 * calibrated to the selected garment fabric preset, reusing the GLB's
 * baked normal and ambient occlusion maps when available.
 */
export function useGarmentMaterial({
  baseMaterial,
  color,
  preset = 'cotton',
}: UseGarmentMaterialOptions) {
  const cfg = FABRIC_PRESETS[preset] ?? FABRIC_PRESETS.cotton;

  const roughnessMap = useMemo(
    () =>
      createFabricRoughnessTexture(
        256,
        cfg.roughnessMin,
        cfg.roughnessMax,
        cfg.weaveRepeat
      ),
    [cfg.roughnessMin, cfg.roughnessMax, cfg.weaveRepeat]
  );

  const albedoMap = useMemo(
    () => createFabricAlbedoTexture(256, Math.round(cfg.weaveRepeat * 1.2)),
    [cfg.weaveRepeat]
  );

  const material = useMemo(() => {
    const src = baseMaterial instanceof THREE.MeshStandardMaterial ? baseMaterial : null;

    const mat = new THREE.MeshPhysicalMaterial({
      color: normalizeFabricColor(color),
      map: albedoMap,
      roughnessMap,
      roughness: 1.0,
      metalness: 0.0,
      sheen: cfg.sheenLight,
      sheenRoughness: 0.92,
      sheenColor: new THREE.Color('#F0F2F5'),
      side: THREE.DoubleSide,
      envMapIntensity: cfg.envIntensityLight,
    });

    if (src?.normalMap) {
      mat.normalMap = src.normalMap;
      mat.normalScale = new THREE.Vector2(cfg.normalScale, cfg.normalScale);
    }

    if (src?.aoMap) {
      mat.aoMap = src.aoMap;
      mat.aoMapIntensity = cfg.aoIntensity;
    }

    return mat;
  }, [baseMaterial, albedoMap, roughnessMap, cfg.normalScale, cfg.aoIntensity, cfg.sheenLight, cfg.envIntensityLight]);

  useEffect(() => {
    const targetColor = normalizeFabricColor(color);
    material.color.copy(targetColor);

    const hsl = { h: 0, s: 0, l: 0 };
    targetColor.getHSL(hsl);

    const isDark = hsl.l < 0.22;
    material.sheen = isDark ? cfg.sheenDark : cfg.sheenLight;
    material.envMapIntensity = isDark ? cfg.envIntensityDark : cfg.envIntensityLight;

    const sheen = targetColor.clone().lerp(new THREE.Color('#FFFFFF'), isDark ? 0.12 : 0.3);
    material.sheenColor.copy(sheen);
    material.needsUpdate = false;
  }, [color, material, cfg.sheenDark, cfg.sheenLight, cfg.envIntensityDark, cfg.envIntensityLight]);

  useEffect(() => {
    return () => {
      roughnessMap.dispose();
      albedoMap.dispose();
      material.dispose();
    };
  }, [roughnessMap, albedoMap, material]);

  return material;
}
