import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { DesignElement, DesignSide } from '../../types';
import { PRINT_AREA } from './StudioCanvas';

interface Product2DPreviewProps {
  imageUrl: string;
  productName: string;
  side: DesignSide;
  elements: DesignElement[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

/**
 * Honest Original-Photo 2D Mockup Viewer used for products without a
 * verified 3D GLB model (Tote Bags & Aprons).
 * Clearly labeled as "2D Preview" so it is never confused with 3D.
 */
export const Product2DPreview: React.FC<Product2DPreviewProps> = ({
  imageUrl,
  productName,
  side,
  elements,
  selectedId,
  onSelect,
}) => {
  const visible = elements.filter((e) => e.side === side);

  return (
    <div className="relative w-full h-[380px] rounded-[16px] overflow-hidden border border-border bg-white shadow-[var(--shadow-soft)] flex items-center justify-center select-none">
      {/* Explicit 2D Preview badge */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-text-secondary border border-border shadow-xs">
        <ImageIcon className="w-3 h-3" />
        2D Preview · Original Photo
      </div>

      <div className="relative w-[300px] h-[340px] flex items-center justify-center">
        <img
          src={imageUrl}
          alt={productName}
          className="max-w-full max-h-full object-contain"
        />

        {/* Print area overlay aligned over product center */}
        <div
          className="absolute border border-dashed border-accent/40 pointer-events-none"
          style={{
            left: '26%',
            top: '28%',
            width: '48%',
            height: '44%',
          }}
        >
          {visible.map((el) => {
            const relX = ((el.x - PRINT_AREA.x) / PRINT_AREA.width) * 100;
            const relY = ((el.y - PRINT_AREA.y) / PRINT_AREA.height) * 100;
            const relW = (el.width / PRINT_AREA.width) * 100;
            const relH = (el.height / PRINT_AREA.height) * 100;
            const isSel = el.id === selectedId;

            return (
              <div
                key={el.id}
                onClick={() => onSelect(el.id)}
                className={`absolute pointer-events-auto cursor-pointer flex items-center justify-center ${
                  isSel ? 'ring-1 ring-accent' : ''
                }`}
                style={{
                  left: `${relX}%`,
                  top: `${relY}%`,
                  width: `${relW}%`,
                  height: `${relH}%`,
                  transform: `rotate(${el.rotation}deg)`,
                  transformOrigin: 'center center',
                }}
              >
                {el.type === 'text' ? (
                  <span
                    className="font-bold text-center leading-tight whitespace-nowrap"
                    style={{
                      fontFamily: el.fontFamily ?? 'Inter',
                      fontSize: Math.max(9, (el.fontSize ?? 18) * 0.65),
                      color: el.fill ?? '#142B45',
                    }}
                  >
                    {el.text}
                  </span>
                ) : el.src ? (
                  <img
                    src={el.src}
                    alt={el.label ?? 'Artwork'}
                    className="w-full h-full object-contain"
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap rounded-full bg-white/90 backdrop-blur px-2.5 py-0.5 text-[10px] font-medium text-text-secondary border border-border/70">
        Original photo · Use sliders below
      </div>
    </div>
  );
};
