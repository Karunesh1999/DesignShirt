import React, { useState } from 'react';
import { Download, X, Check } from 'lucide-react';
import type { ProductViewer3DHandle } from './ProductViewer3D';
import {
  export3DMockup,
  downloadDataUrl,
  type MockupExportView,
} from '../../services/mockupExportService';

interface MockupExporterProps {
  open: boolean;
  onClose: () => void;
  productName: string;
  sku: string;
  is3D: boolean;
  viewer3DRef: React.RefObject<ProductViewer3DHandle | null>;
  capture2D?: () => string | null;
}

export const MockupExporter: React.FC<MockupExporterProps> = ({
  open,
  onClose,
  productName,
  sku,
  is3D,
  viewer3DRef,
  capture2D,
}) => {
  const [transparent, setTransparent] = useState(false);
  const [lastExport, setLastExport] = useState<string | null>(null);

  if (!open) return null;

  const safeSlug = sku.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const handleExport3D = async (view: MockupExportView) => {
    const viewer = viewer3DRef.current;
    if (!viewer) return;
    const filename = `designaprintnow-${safeSlug}-${view}${transparent ? '-transparent' : ''}.png`;
    await export3DMockup(viewer, { view, transparent, filename });
    setLastExport(`${view.toUpperCase()} mockup downloaded`);
    setTimeout(() => setLastExport(null), 2200);
  };

  const handleExport2D = () => {
    const dataUrl = capture2D?.();
    if (!dataUrl) return;
    downloadDataUrl(dataUrl, `designaprintnow-${safeSlug}-2d-mockup.png`);
    setLastExport('2D mockup downloaded');
    setTimeout(() => setLastExport(null), 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4">
      <div className="w-full max-w-sm bg-surface rounded-t-[20px] sm:rounded-[20px] border border-border shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div>
            <h2 className="text-sm font-bold text-primary">Export Mockup</h2>
            <p className="text-[11px] text-text-secondary truncate max-w-[240px]">
              {productName} · Clean product image only
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="p-1.5 rounded-full hover:bg-bg text-text-secondary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-3">
          {is3D ? (
            <>
              <label className="flex items-center justify-between p-2.5 rounded-[12px] bg-bg border border-border text-xs cursor-pointer">
                <span className="font-medium text-primary">Transparent background (PNG)</span>
                <input
                  id="export-transparent"
                  name="transparentBackground"
                  type="checkbox"
                  checked={transparent}
                  onChange={(e) => setTransparent(e.target.checked)}
                  className="accent-accent w-4 h-4"
                />
              </label>

              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { view: 'front', label: 'Front Mockup' },
                    { view: 'back', label: 'Back Mockup' },
                    { view: 'angle45', label: '45° Angle' },
                    { view: 'side', label: 'Side View' },
                  ] as { view: MockupExportView; label: string }[]
                ).map((item) => (
                  <button
                    key={item.view}
                    type="button"
                    onClick={() => handleExport3D(item.view)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[12px] bg-primary text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={handleExport2D}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-[12px] bg-primary text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download 2D Product Mockup (PNG)
            </button>
          )}

          {lastExport && (
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-success">
              <Check className="w-4 h-4" />
              {lastExport}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
