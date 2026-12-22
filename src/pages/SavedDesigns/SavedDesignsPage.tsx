import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Palette, Trash2 } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { EmptyState } from '../../components/common/EmptyState';
import { useAppStore } from '../../store/useAppStore';

export const SavedDesignsPage: React.FC = () => {
  const navigate = useNavigate();
  const { savedDesigns, deleteDesign } = useAppStore();

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Saved designs" showBack />
      <div className="p-4 flex flex-col gap-3">
        {savedDesigns.length === 0 ? (
          <EmptyState
            icon={<Palette className="w-6 h-6" />}
            title="No saved designs yet"
            description="Open the Design Studio to create and save custom apparel drafts."
            actionLabel="Open studio"
            onAction={() => navigate('/studio')}
          />
        ) : (
          savedDesigns.map((d) => (
            <Card key={d.id} className="p-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate(`/studio?productId=${d.productId}&designId=${d.id}`)}
                className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
              >
                {d.thumbnailDataUrl && (
                  <img
                    src={d.thumbnailDataUrl}
                    alt={d.name}
                    className="w-16 h-16 rounded-[10px] bg-bg border border-border object-contain shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-primary truncate">{d.name}</h2>
                  <p className="text-xs text-text-secondary">
                    {d.elements.length} elements • {d.colorName}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => deleteDesign(d.id)}
                aria-label={`Delete ${d.name}`}
                className="tap-target inline-flex items-center justify-center text-error hover:bg-bg rounded-[10px] cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
