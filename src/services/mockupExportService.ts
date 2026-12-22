import type { ProductViewer3DHandle } from '../components/design-studio/ProductViewer3D';

export type MockupExportView = 'front' | 'back' | 'angle45' | 'side';

export interface MockupExportOptions {
  view: MockupExportView;
  transparent?: boolean;
  scale?: number;
  filename?: string;
}

const VIEW_ANGLES: Record<MockupExportView, number> = {
  front: 0,
  back: 180,
  angle45: 38,
  side: 90,
};

/**
 * Triggers a clean browser download for a data URL PNG image.
 */
export function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Exports a clean product mockup (NO editor UI) from the live 3D viewer.
 * Temporarily moves the camera to the requested angle, optionally strips
 * the studio background for a transparent PNG, renders, captures, and restores.
 */
export async function export3DMockup(
  viewer: ProductViewer3DHandle,
  options: MockupExportOptions
): Promise<string | null> {
  const yaw = VIEW_ANGLES[options.view];
  const dataUrl = viewer.captureAngle(yaw, {
    transparent: options.transparent,
    scale: options.scale ?? 1,
  });

  if (dataUrl && options.filename) {
    downloadDataUrl(dataUrl, options.filename);
  }
  return dataUrl;
}
