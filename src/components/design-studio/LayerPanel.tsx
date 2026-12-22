import React from 'react';
import { Copy, Trash2, Type, Shapes, Image as ImageIcon } from 'lucide-react';
import type { DesignElement, DesignSide } from '../../types';

interface LayerPanelProps {
  elements: DesignElement[];
  activeSide: DesignSide;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onDuplicate: (el: DesignElement) => void;
  onDelete: (id: string) => void;
  onSwitchSide: (side: DesignSide) => void;
}

export const LayerPanel: React.FC<LayerPanelProps> = ({
  elements,
  activeSide,
  selectedId,
  onSelect,
  onDuplicate,
  onDelete,
  onSwitchSide,
}) => {
  if (elements.length === 0) {
    return (
      <div className="text-center py-5 text-xs text-text-secondary">
        No layers yet. Add text, graphics, or upload artwork to customize.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 max-h-[210px] overflow-y-auto">
      {[...elements].reverse().map((el) => {
        const isSel = el.id === selectedId;
        const Icon =
          el.type === 'text' ? Type : el.type === 'graphic' ? Shapes : ImageIcon;
        return (
          <div
            key={el.id}
            onClick={() => {
              if (el.side !== activeSide) onSwitchSide(el.side);
              onSelect(el.id);
            }}
            className={`flex items-center gap-2 px-2.5 py-2 rounded-[10px] border cursor-pointer transition-colors ${
              isSel
                ? 'bg-accent/10 border-accent/50'
                : 'bg-bg border-border hover:border-primary/30'
            }`}
          >
            <Icon className="w-4 h-4 text-primary shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-primary truncate">
                {el.type === 'text' ? el.text || 'Text layer' : el.label || el.type}
              </p>
              <p className="text-[10px] text-text-secondary capitalize">
                {el.side} side · {Math.round(el.width)}px
              </p>
            </div>
            <button
              type="button"
              aria-label="Duplicate layer"
              onClick={(e) => {
                e.stopPropagation();
                onDuplicate(el);
              }}
              className="p-1.5 rounded-[8px] hover:bg-surface text-text-secondary cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              aria-label="Delete layer"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(el.id);
              }}
              className="p-1.5 rounded-[8px] hover:bg-surface text-error cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
