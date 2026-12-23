import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Image as ImageIcon, RotateCw, ArrowRight, ShieldCheck } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { ProductViewer3D } from '../../components/design-studio/ProductViewer3D';
import {
  getEditableMaterialGroups,
  MATERIAL_GROUP_LABELS,
  MODEL_MATERIAL_GROUPS,
} from '../../config/productMaterialMapping';
import { getColorVariantsForProduct } from '../../config/productColorVariants';
import { MOCKUP_MODEL_LIST, type MockupModelSpec } from '../../data/mockupModels';
import { PRODUCT_MODEL_MAPPING, getMappingStats } from '../../data/productModelMapping';
import { catalogService } from '../../services/catalogService';
import type { DesignSide } from '../../types';

const SWATCHES = ['#FFFFFF', '#171B22', '#142B45', '#9CA3AF', '#DC2626', '#2563EB'];

export const ModelGalleryPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeModel, setActiveModel] = useState<MockupModelSpec>(MOCKUP_MODEL_LIST[0]);
  const [color, setColor] = useState('#FFFFFF');
  const [side, setSide] = useState<DesignSide>('front');
  const [autoRotate, setAutoRotate] = useState(false);

  const stats = getMappingStats();
  const allProducts = catalogService.getProducts();

  const mappedSkusForModel = Object.values(PRODUCT_MODEL_MAPPING).filter(
    (m) => m.mode === '3d' && m.modelId === activeModel.id
  );

  const sampleProductId = mappedSkusForModel[0]?.productId;
  const activeVariants = sampleProductId
    ? getColorVariantsForProduct(sampleProductId)
    : SWATCHES.map((hex) => ({ name: hex, hex, available: true }));
  const editableGroups = getEditableMaterialGroups(activeModel.id);
  const protectedTrims = MODEL_MATERIAL_GROUPS[activeModel.id]?.protectedTrim ?? [];

  const twoDProducts = allProducts.filter(
    (p) => PRODUCT_MODEL_MAPPING[p.id]?.mode === '2d'
  );

  return (
    <div className="flex flex-col pb-24">
      <TopBar title="3D Model Library" showBack />

      <div className="px-4 py-3 space-y-3">
        {/* Coverage summary */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-surface border border-border rounded-[12px] p-2.5 text-center">
            <p className="text-lg font-bold text-primary">{stats.total}</p>
            <p className="text-[10px] text-text-secondary font-medium">Total SKUs</p>
          </div>
          <div className="bg-surface border border-border rounded-[12px] p-2.5 text-center">
            <p className="text-lg font-bold text-accent">{stats.count3D}</p>
            <p className="text-[10px] text-text-secondary font-medium">3D GLB Mapped</p>
          </div>
          <div className="bg-surface border border-border rounded-[12px] p-2.5 text-center">
            <p className="text-lg font-bold text-primary">{stats.count2D}</p>
            <p className="text-[10px] text-text-secondary font-medium">2D Photo Fallback</p>
          </div>
        </div>

        {/* Live 3D Inspector */}
        <div className="bg-surface border border-border rounded-[16px] p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-primary truncate">{activeModel.name}</h2>
              <p className="text-[10px] text-text-secondary truncate">
                {activeModel.family} · {activeModel.license}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {(['front', 'back'] as DesignSide[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSide(s);
                    setAutoRotate(false);
                  }}
                  className={`px-2 py-1 text-[10px] font-semibold rounded-[8px] capitalize border cursor-pointer ${
                    side === s
                      ? 'bg-primary text-white border-primary'
                      : 'bg-bg text-text-secondary border-border'
                  }`}
                >
                  {s}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                aria-label="Toggle 360 rotation"
                className={`p-1.5 rounded-[8px] border cursor-pointer ${
                  autoRotate
                    ? 'bg-accent/15 text-accent border-accent/40'
                    : 'bg-bg text-text-secondary border-border'
                }`}
              >
                <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <ProductViewer3D
            garmentColor={color}
            side={side}
            elements={[]}
            modelSpec={activeModel}
            autoRotate={autoRotate}
            className="h-[300px]"
          />

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {activeVariants.map((v) => (
                <button
                  key={v.name}
                  type="button"
                  title={v.name}
                  onClick={() => setColor(v.hex)}
                  aria-label={`Color ${v.name}`}
                  className={`w-6 h-6 rounded-full border cursor-pointer ${
                    color.toLowerCase() === v.hex.toLowerCase()
                      ? 'ring-2 ring-accent border-primary'
                      : 'border-border'
                  }`}
                  style={{ backgroundColor: v.hex }}
                />
              ))}
            </div>
            <span className="text-[10px] font-semibold text-text-secondary shrink-0">
              {mappedSkusForModel.length} SKU{mappedSkusForModel.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {editableGroups.map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 rounded-full bg-bg border border-border text-[9px] font-semibold text-primary"
              >
                {MATERIAL_GROUP_LABELS[g]}
              </span>
            ))}
            {protectedTrims.length > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 border border-success/30 text-[9px] font-semibold text-success">
                <ShieldCheck className="w-2.5 h-2.5" />
                {protectedTrims.length} protected trim{protectedTrims.length === 1 ? '' : 's'}
              </span>
            )}
          </div>

          <p className="text-[11px] text-text-secondary leading-snug">{activeModel.notes}</p>
        </div>

        {/* All 13 3D Models Grid */}
        <div>
          <h3 className="text-xs font-bold text-primary uppercase tracking-wide mb-2">
            Verified 3D Garment Models ({MOCKUP_MODEL_LIST.length})
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {MOCKUP_MODEL_LIST.map((m) => {
              const isActive = m.id === activeModel.id;
              const count = Object.values(PRODUCT_MODEL_MAPPING).filter(
                (e) => e.mode === '3d' && e.modelId === m.id
              ).length;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setActiveModel(m);
                    setSide('front');
                  }}
                  className={`p-2.5 rounded-[12px] border text-left cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-primary text-white border-primary'
                      : 'bg-surface text-primary border-border hover:border-accent'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <Box className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[11px] font-bold truncate">{m.name}</span>
                  </div>
                  <p className={`text-[10px] ${isActive ? 'text-white/75' : 'text-text-secondary'}`}>
                    {m.family} · {count} SKUs
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2D Fallback Products */}
        <div>
          <h3 className="text-xs font-bold text-primary uppercase tracking-wide mb-2">
            Original-Photo 2D Mockups ({twoDProducts.length})
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {twoDProducts.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => navigate(`/studio?productId=${p.id}`)}
                className="flex items-center gap-2 p-2 rounded-[12px] bg-surface border border-border hover:border-accent text-left cursor-pointer"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-10 h-10 rounded-[8px] object-contain bg-white border border-border shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-primary truncate">{p.name}</p>
                  <span className="inline-flex items-center gap-0.5 text-[9px] font-semibold text-text-secondary">
                    <ImageIcon className="w-2.5 h-2.5" /> 2D · #{p.sku}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-text-secondary shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
