import { useEffect, useState } from 'react';
import * as THREE from 'three';
import type { DesignElement, DesignSide } from '../../types';
import { PRINT_AREA } from './StudioCanvas';

const TEX_SIZE = 1024;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Renders all DesignElements belonging to a single garment side ('front' or 'back')
 * into a transparent high-resolution CanvasTexture for projection via <Decal>.
 *
 * Coordinates are mapped directly from the studio's PRINT_AREA box onto the full
 * 1024x1024 decal texture so positioning, sizing, and rotation match accurately.
 */
export function useGarmentDecalTexture(
  elements: DesignElement[],
  side: DesignSide
): THREE.CanvasTexture | null {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  const sideElements = elements.filter((el) => el.side === side);
  const hasElements = sideElements.length > 0;
  const signature = JSON.stringify(sideElements);

  useEffect(() => {
    if (!hasElements) {
      setTexture((prev) => {
        prev?.dispose();
        return null;
      });
      return;
    }

    let cancelled = false;

    const render = async () => {
      const canvas = document.createElement('canvas');
      canvas.width = TEX_SIZE;
      canvas.height = TEX_SIZE;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);

      // Keep slight safety padding inside the decal boundary to prevent edge clipping
      const pad = 48;
      const drawW = TEX_SIZE - pad * 2;
      const drawH = TEX_SIZE - pad * 2;
      const scaleX = drawW / PRINT_AREA.width;
      const scaleY = drawH / PRINT_AREA.height;
      const scaleUniform = Math.min(scaleX, scaleY);

      for (const el of sideElements) {
        const localX = pad + (el.x - PRINT_AREA.x) * scaleX;
        const localY = pad + (el.y - PRINT_AREA.y) * scaleY;
        const w = el.width * scaleX;
        const h = el.height * scaleY;
        const cx = localX + w / 2;
        const cy = localY + h / 2;
        const rad = ((el.rotation || 0) * Math.PI) / 180;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rad);

        if (el.type === 'text') {
          const text = el.text ?? '';
          const fontSize = Math.round((el.fontSize ?? 22) * scaleUniform);
          const fontFamily = el.fontFamily ?? 'Inter';
          ctx.font = `700 ${fontSize}px "${fontFamily}", system-ui, sans-serif`;
          ctx.fillStyle = el.fill ?? '#142B45';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          const lines = wrapTextLines(ctx, text, Math.max(w, fontSize * 2));
          const lineHeight = fontSize * 1.18;
          const totalH = lines.length * lineHeight;
          const startY = -totalH / 2 + lineHeight / 2;

          lines.forEach((line, idx) => {
            ctx.fillText(line, 0, startY + idx * lineHeight);
          });
        } else if (el.src) {
          const img = await loadImage(el.src);
          if (img && !cancelled) {
            // Preserve aspect ratio within element bounds
            const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
            const boxAspect = w / Math.max(1, h);
            let rw = w;
            let rh = h;
            if (imgAspect > boxAspect) {
              rh = w / imgAspect;
            } else {
              rw = h * imgAspect;
            }
            ctx.drawImage(img, -rw / 2, -rh / 2, rw, rh);
          }
        }

        ctx.restore();
      }

      if (cancelled) return;

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;

      setTexture((prev) => {
        prev?.dispose();
        return tex;
      });
    };

    render();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature, hasElements]);

  // Dispose on unmount
  useEffect(() => {
    return () => {
      setTexture((prev) => {
        prev?.dispose();
        return null;
      });
    };
  }, []);

  return texture;
}
