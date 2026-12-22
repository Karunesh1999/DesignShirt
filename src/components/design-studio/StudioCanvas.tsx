import React, { useEffect, useRef, useState } from 'react';
import {
  Stage,
  Layer,
  Rect,
  Path,
  Text as KonvaText,
  Image as KonvaImage,
  Transformer,
} from 'react-konva';
import type Konva from 'konva';
import type { DesignElement, DesignSide } from '../../types';

export const STAGE_SIZE = 340;
export const PRINT_AREA = { x: 95, y: 82, width: 150, height: 190 };

function clamp(x: number, y: number, w: number, h: number) {
  return {
    x: Math.max(PRINT_AREA.x, Math.min(x, PRINT_AREA.x + PRINT_AREA.width - Math.min(w, PRINT_AREA.width))),
    y: Math.max(PRINT_AREA.y, Math.min(y, PRINT_AREA.y + PRINT_AREA.height - Math.min(h, PRINT_AREA.height))),
  };
}

const ImageNode: React.FC<{
  element: DesignElement;
  onSelect: () => void;
  onChange: (u: Partial<DesignElement>) => void;
}> = ({ element, onSelect, onChange }) => {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    if (!element.src) return;
    const i = new window.Image();
    i.crossOrigin = 'anonymous';
    i.src = element.src;
    i.onload = () => setImg(i);
  }, [element.src]);
  if (!img) return null;

  return (
    <KonvaImage
      id={element.id}
      image={img}
      x={element.x}
      y={element.y}
      width={element.width}
      height={element.height}
      rotation={element.rotation}
      draggable
      onClick={onSelect}
      onTap={onSelect}
      dragBoundFunc={(pos) => clamp(pos.x, pos.y, element.width, element.height)}
      onDragEnd={(e) => onChange(clamp(e.target.x(), e.target.y(), element.width, element.height))}
      onTransformEnd={(e) => {
        const node = e.target;
        const sx = node.scaleX();
        const sy = node.scaleY();
        node.scaleX(1);
        node.scaleY(1);
        const w = Math.max(24, Math.min(PRINT_AREA.width, node.width() * sx));
        const h = Math.max(24, Math.min(PRINT_AREA.height, node.height() * sy));
        onChange({ ...clamp(node.x(), node.y(), w, h), width: w, height: h, rotation: node.rotation() });
      }}
    />
  );
};

export const StudioCanvas: React.FC<{
  stageRef: React.RefObject<Konva.Stage | null>;
  garmentColor: string;
  side: DesignSide;
  elements: DesignElement[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onUpdate: (id: string, u: Partial<DesignElement>) => void;
}> = ({ stageRef, garmentColor, side, elements, selectedId, onSelect, onUpdate }) => {
  const trRef = useRef<Konva.Transformer | null>(null);
  const layerRef = useRef<Konva.Layer | null>(null);
  const visible = elements.filter((el) => el.side === side);

  useEffect(() => {
    const tr = trRef.current;
    const layer = layerRef.current;
    if (!tr || !layer) return;
    const node = selectedId ? layer.findOne(`#${selectedId}`) : null;
    tr.nodes(node ? [node] : []);
    tr.getLayer()?.batchDraw();
  }, [selectedId, visible]);

  return (
    <div className="flex items-center justify-center py-2 bg-bg">
      <div className="rounded-[16px] bg-surface border border-border shadow-[var(--shadow-soft)] overflow-hidden">
        <Stage
          ref={stageRef}
          width={STAGE_SIZE}
          height={STAGE_SIZE}
          onMouseDown={(e) => {
            if (
              e.target === e.target.getStage() ||
              e.target.name() === 'garment-bg' ||
              e.target.name() === 'print-area'
            ) {
              onSelect(null);
            }
          }}
        >
          <Layer ref={layerRef}>
            <Path
              name="garment-bg"
              data="M 80 42 L 130 28 C 150 40 190 40 210 28 L 260 42 L 308 100 L 274 128 L 250 102 L 250 315 L 90 315 L 90 102 L 66 128 L 32 100 Z"
              fill={garmentColor}
              stroke="#CBD5E1"
              strokeWidth={2}
            />
            <Rect
              name="print-area"
              x={PRINT_AREA.x}
              y={PRINT_AREA.y}
              width={PRINT_AREA.width}
              height={PRINT_AREA.height}
              stroke="#E96B2C"
              strokeWidth={1.5}
              dash={[5, 4]}
              cornerRadius={4}
            />
            {visible.map((el) =>
              el.type === 'text' ? (
                <KonvaText
                  key={el.id}
                  id={el.id}
                  text={el.text ?? 'Your Text'}
                  x={el.x}
                  y={el.y}
                  width={el.width}
                  fontSize={el.fontSize ?? 22}
                  fontFamily={el.fontFamily ?? 'Inter'}
                  fill={el.fill ?? '#FFFFFF'}
                  rotation={el.rotation}
                  align="center"
                  draggable
                  onClick={() => onSelect(el.id)}
                  onTap={() => onSelect(el.id)}
                  dragBoundFunc={(pos) => clamp(pos.x, pos.y, el.width, el.height)}
                  onDragEnd={(e) => onUpdate(el.id, clamp(e.target.x(), e.target.y(), el.width, el.height))}
                  onTransformEnd={(e) => {
                    const node = e.target;
                    const sx = node.scaleX();
                    node.scaleX(1);
                    node.scaleY(1);
                    const w = Math.max(40, Math.min(PRINT_AREA.width, node.width() * sx));
                    onUpdate(el.id, { ...clamp(node.x(), node.y(), w, el.height), width: w, rotation: node.rotation() });
                  }}
                />
              ) : (
                <ImageNode
                  key={el.id}
                  element={el}
                  onSelect={() => onSelect(el.id)}
                  onChange={(u) => onUpdate(el.id, u)}
                />
              )
            )}
            <Transformer
              ref={trRef}
              rotateEnabled
              enabledAnchors={['top-left', 'top-right', 'bottom-left', 'bottom-right']}
            />
          </Layer>
        </Stage>
      </div>
    </div>
  );
};
