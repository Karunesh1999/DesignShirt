import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type Konva from 'konva';
import {
  Undo2,
  Redo2,
  Save,
  Copy,
  Trash2,
  Palette,
  Type,
  Shapes,
  Upload,
  Layers,
  Download,
  Check,
  AlertTriangle,
  Plus,
  RotateCw,
  Box,
  LayoutGrid,
} from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Button } from '../../components/common/Button';
import { Chip } from '../../components/common/Chip';
import { ColorSwatch } from '../../components/product/ColorSwatch';
import { ColorPickerSheet } from '../../components/product/ColorPickerSheet';
import { StudioCanvas, PRINT_AREA } from '../../components/design-studio/StudioCanvas';
import {
  ProductViewer3D,
  type ProductViewer3DHandle,
} from '../../components/design-studio/ProductViewer3D';
import { Product2DPreview } from '../../components/design-studio/Product2DPreview';
import { ProductSelector } from '../../components/design-studio/ProductSelector';
import { LayerPanel } from '../../components/design-studio/LayerPanel';
import { MockupExporter } from '../../components/design-studio/MockupExporter';
import { CLIP_ART_GROUPS, CLIP_ART_ITEMS, type ClipArtGroup } from '../../data/clipArt';
import {
  getMockupModelForProduct,
  getProductMapping,
} from '../../data/productModelMapping';
import { catalogService } from '../../services/catalogService';
import { useAppStore } from '../../store/useAppStore';
import type { DesignElement, DesignSide, Product } from '../../types';

type ToolTab = 'color' | 'text' | 'graphics' | 'upload' | 'layers';
const FONTS = ['Inter', 'Georgia', 'Courier New', 'Impact'];
const TEXT_COLORS = ['#FFFFFF', '#142B45', '#E96B2C', '#171B22', '#23865A', '#D94343'];

export const DesignStudioPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const stageRef = useRef<Konva.Stage | null>(null);
  const viewer3DRef = useRef<ProductViewer3DHandle | null>(null);

  const allProducts = useMemo(() => catalogService.getProducts(), []);
  const productId = params.get('productId') ?? 'gildan-g200-mens-ultra-cotton-t-shirt';
  const colorParam = params.get('color');
  const designIdParam = params.get('designId');

  const product =
    catalogService.getProductById(productId) ?? allProducts[0];

  const mapping = getProductMapping(product.id);
  const modelSpec = getMockupModelForProduct(product.id);
  const supports3D = mapping?.mode === '3d' && modelSpec !== null;

  const { savedDesigns, saveDesign, addToCart } = useAppStore();
  const existing = designIdParam
    ? savedDesigns.find((d) => d.id === designIdParam)
    : undefined;

  const initialColor = useMemo(() => {
    if (existing) return { name: existing.colorName, hex: existing.colorHex };
    if (colorParam) {
      const m = product.colors.find((c) => c.hex.toLowerCase() === colorParam.toLowerCase());
      if (m) return m;
    }
    const whiteMatch = product.colors.find(
      (c) => c.name.toLowerCase() === 'white' || c.hex.toLowerCase() === '#ffffff'
    );
    return whiteMatch ?? product.colors[0] ?? { name: 'White', hex: '#FFFFFF' };
  }, [existing, colorParam, product.colors]);

  const [garmentColor, setGarmentColor] = useState(initialColor);
  const [side, setSide] = useState<DesignSide>('front');
  const [viewMode, setViewMode] = useState<'3d' | '2d'>(supports3D ? '3d' : '2d');
  const [autoRotate, setAutoRotate] = useState(false);
  const [cameraResetToken, setCameraResetToken] = useState(0);
  const [elements, setElements] = useState<DesignElement[]>(existing?.elements ?? []);
  const [history, setHistory] = useState<DesignElement[][]>([existing?.elements ?? []]);
  const [histIdx, setHistIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<ToolTab>('text');
  const [clipGroup, setClipGroup] = useState<ClipArtGroup>('School');
  const [savedToast, setSavedToast] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [uploadErr, setUploadErr] = useState('');
  const [lowRes, setLowRes] = useState(false);
  const [colorPickerTarget, setColorPickerTarget] = useState<'garment' | 'text' | null>(null);

  const [textVal, setTextVal] = useState('Design A Print');
  const [textFont, setTextFont] = useState('Inter');
  const [textColor, setTextColor] = useState(
    initialColor.hex.toUpperCase() === '#FFFFFF' ? '#142B45' : '#FFFFFF'
  );
  const [textSize, setTextSize] = useState(22);

  // Sync view mode when switching between a 3D product and a 2D-only product
  useEffect(() => {
    setViewMode(supports3D ? '3d' : '2d');
    if (!mapping?.supportsBack && side === 'back') {
      setSide('front');
    }
    setAutoRotate(false);
    setCameraResetToken((t) => t + 1);
  }, [product.id, supports3D, mapping?.supportsBack]);

  const selected = elements.find((e) => e.id === selectedId) ?? null;

  const commit = (next: DesignElement[]) => {
    const sliced = history.slice(0, histIdx + 1);
    setHistory([...sliced, next]);
    setHistIdx(sliced.length);
    setElements(next);
  };

  const updateEl = (id: string, u: Partial<DesignElement>) =>
    commit(elements.map((e) => (e.id === id ? { ...e, ...u } : e)));

  const handleSelectProduct = (next: Product) => {
    const nextParams = new URLSearchParams(params);
    nextParams.set('productId', next.id);
    nextParams.delete('designId');
    setParams(nextParams, { replace: true });

    const white = next.colors.find(
      (c) => c.name.toLowerCase() === 'white' || c.hex.toLowerCase() === '#ffffff'
    );
    setGarmentColor(white ?? next.colors[0] ?? { name: 'White', hex: '#FFFFFF' });
  };

  const addText = () => {
    if (!textVal.trim()) return;
    const el: DesignElement = {
      id: `el-${Date.now()}`,
      type: 'text',
      side,
      x: PRINT_AREA.x + 15,
      y: PRINT_AREA.y + 40,
      width: 120,
      height: 40,
      rotation: 0,
      text: textVal.trim(),
      fontFamily: textFont,
      fontSize: textSize,
      fill: textColor,
    };
    commit([...elements, el]);
    setSelectedId(el.id);
  };

  const addGraphic = (item: (typeof CLIP_ART_ITEMS)[number]) => {
    const el: DesignElement = {
      id: `el-${Date.now()}`,
      type: 'graphic',
      side,
      x: PRINT_AREA.x + 35,
      y: PRINT_AREA.y + 50,
      width: 80,
      height: 80,
      rotation: 0,
      src: item.src,
      label: item.label,
    };
    commit([...elements, el]);
    setSelectedId(el.id);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadErr('');
    setLowRes(false);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/svg+xml'].includes(file.type)) {
      setUploadErr('Upload a PNG, JPG, or SVG file.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadErr('File must be 10MB or less.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const src = reader.result as string;
      const img = new window.Image();
      img.onload = () => {
        const isLow = file.type !== 'image/svg+xml' && (img.naturalWidth < 600 || img.naturalHeight < 600);
        setLowRes(isLow);
        const el: DesignElement = {
          id: `el-${Date.now()}`,
          type: 'image',
          side,
          x: PRINT_AREA.x + 25,
          y: PRINT_AREA.y + 45,
          width: 100,
          height: 100,
          rotation: 0,
          src,
          label: file.name,
          lowResWarning: isLow,
        };
        commit([...elements, el]);
        setSelectedId(el.id);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const persistDesign = () => {
    setSelectedId(null);
    const thumb =
      supports3D && viewMode === '3d'
        ? viewer3DRef.current?.captureScreenshot() ?? stageRef.current?.toDataURL({ pixelRatio: 1 })
        : stageRef.current?.toDataURL({ pixelRatio: 1 }) ?? product.image;
    const id = existing?.id ?? `des-${Date.now()}`;
    saveDesign({
      id,
      name: `${product.name} (${garmentColor.name})`,
      productId: product.id,
      productName: product.name,
      colorName: garmentColor.name,
      colorHex: garmentColor.hex,
      elements,
      thumbnailDataUrl: thumb,
      updatedAt: new Date().toISOString(),
    });
    return { id, thumb };
  };

  const handleAddToCart = () => {
    const { id, thumb } = persistDesign();
    const locs: ('front' | 'back')[] = [];
    if (elements.some((e) => e.side === 'front')) locs.push('front');
    if (elements.some((e) => e.side === 'back')) locs.push('back');
    addToCart({
      id: `cart-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      image: product.image,
      colorName: garmentColor.name,
      colorHex: garmentColor.hex,
      sizeQuantities: { L: 12 },
      totalQuantity: 12,
      printLocations: locs.length ? locs : ['front'],
      designId: id,
      designThumbnail: thumb,
    });
    navigate('/cart');
  };

  const show3DCanvas = supports3D && viewMode === '3d' && modelSpec !== null;

  return (
    <div className="flex flex-col pb-24">
      <TopBar title="Design Studio" showBack showCart />

      {/* Universal Product Selector (all 47 catalog products) */}
      <ProductSelector
        products={allProducts}
        selectedProduct={product}
        onSelect={handleSelectProduct}
      />

      {/* Top Controls */}
      <div className="flex items-center justify-between flex-wrap gap-y-1.5 px-3 py-2 bg-surface border-b border-border gap-x-2">
        <div className="flex items-center gap-1.5 min-w-0">
          {mapping?.supportsBack !== false && (
            <div className="inline-flex rounded-[10px] bg-bg p-0.5 border border-border">
              {(['front', 'back'] as DesignSide[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSide(s);
                    setAutoRotate(false);
                    setCameraResetToken((t) => t + 1);
                    setSelectedId(null);
                  }}
                  className={`px-2 py-1 text-xs font-semibold rounded-[8px] capitalize cursor-pointer ${
                    side === s ? 'bg-surface text-primary shadow-xs' : 'text-text-secondary'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {supports3D && (
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === '3d' ? '2d' : '3d'))}
              aria-label="Toggle 3D or 2D view"
              className={`px-2 py-1 inline-flex items-center gap-1 text-[11px] font-semibold rounded-[8px] border cursor-pointer shrink-0 ${
                viewMode === '3d'
                  ? 'bg-primary text-white border-primary'
                  : 'bg-bg text-text-secondary border-border'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              {viewMode.toUpperCase()}
            </button>
          )}

          {show3DCanvas && (
            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              aria-label="Toggle 360 rotation"
              className={`p-1.5 inline-flex items-center justify-center rounded-[8px] border cursor-pointer shrink-0 ${
                autoRotate
                  ? 'bg-accent/15 text-accent border-accent/40'
                  : 'bg-bg text-text-secondary border-border hover:bg-surface'
              }`}
              title="360° auto-rotate"
            >
              <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            disabled={histIdx <= 0}
            onClick={() => {
              const i = histIdx - 1;
              setHistIdx(i);
              setElements(history[i]);
              setSelectedId(null);
            }}
            aria-label="Undo"
            className="p-1.5 inline-flex items-center justify-center rounded-[10px] hover:bg-bg disabled:opacity-35 cursor-pointer"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={histIdx >= history.length - 1}
            onClick={() => {
              const i = histIdx + 1;
              setHistIdx(i);
              setElements(history[i]);
              setSelectedId(null);
            }}
            aria-label="Redo"
            className="p-1.5 inline-flex items-center justify-center rounded-[10px] hover:bg-bg disabled:opacity-35 cursor-pointer"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setExportOpen(true)}
            aria-label="Export mockup"
            title="Export mockup"
            className="p-1.5 inline-flex items-center justify-center rounded-[10px] hover:bg-bg text-primary cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/studio/gallery')}
            aria-label="Open 3D model gallery"
            title="3D Model Gallery"
            className="p-1.5 inline-flex items-center justify-center rounded-[10px] hover:bg-bg text-primary cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              persistDesign();
              setSavedToast(true);
              setTimeout(() => setSavedToast(false), 1800);
            }}
            aria-label="Save draft"
            className="p-1.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:bg-bg rounded-[10px] cursor-pointer"
          >
            {savedToast ? <Check className="w-4 h-4 text-success" /> : <Save className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Central Viewer: 3D GLB Viewer OR Honest Original-Photo 2D Preview */}
      <div className="px-4 py-2 bg-bg">
        {show3DCanvas ? (
          <ProductViewer3D
            ref={viewer3DRef}
            garmentColor={garmentColor.hex}
            side={side}
            elements={elements}
            modelSpec={modelSpec}
            materialPreset={mapping?.materialPreset}
            fitScale={mapping?.fitScale ?? 1}
            autoRotate={autoRotate}
            cameraResetToken={cameraResetToken}
            fallback={
              <Product2DPreview
                imageUrl={product.image}
                productName={product.name}
                side={side}
                elements={elements}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            }
          />
        ) : !supports3D ? (
          <Product2DPreview
            imageUrl={product.image}
            productName={product.name}
            side={side}
            elements={elements}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        ) : (
          <StudioCanvas
            stageRef={stageRef}
            garmentColor={garmentColor.hex}
            side={side}
            elements={elements}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onUpdate={updateEl}
          />
        )}
      </div>

      {selected && (
        <div className="mx-4 mb-2 px-3 py-2 bg-surface border border-border rounded-[12px] flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary capitalize">
              Selected: {selected.type} {selected.label ? `(${selected.label})` : ''}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  const copy = { ...selected, id: `el-${Date.now()}`, x: selected.x + 10, y: selected.y + 10 };
                  commit([...elements, copy]);
                  setSelectedId(copy.id);
                }}
                aria-label="Duplicate element"
                className="tap-target inline-flex items-center justify-center hover:bg-bg rounded-[8px] cursor-pointer"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  commit(elements.filter((e) => e.id !== selected.id));
                  setSelectedId(null);
                }}
                aria-label="Delete element"
                className="tap-target inline-flex items-center justify-center text-error hover:bg-bg rounded-[8px] cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {(show3DCanvas || !supports3D) && (
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 pt-1.5 border-t border-border/60">
              <label className="flex items-center gap-2 text-[11px] text-text-secondary min-w-0">
                <span className="w-7 shrink-0 font-medium">X</span>
                <input
                  type="range"
                  min={PRINT_AREA.x}
                  max={PRINT_AREA.x + PRINT_AREA.width - Math.min(selected.width, PRINT_AREA.width)}
                  value={selected.x}
                  onChange={(e) => updateEl(selected.id, { x: Number(e.target.value) })}
                  className="w-full min-w-0 accent-accent"
                />
              </label>
              <label className="flex items-center gap-2 text-[11px] text-text-secondary min-w-0">
                <span className="w-7 shrink-0 font-medium">Y</span>
                <input
                  type="range"
                  min={PRINT_AREA.y}
                  max={PRINT_AREA.y + PRINT_AREA.height - Math.min(selected.height, PRINT_AREA.height)}
                  value={selected.y}
                  onChange={(e) => updateEl(selected.id, { y: Number(e.target.value) })}
                  className="w-full min-w-0 accent-accent"
                />
              </label>
              <label className="flex items-center gap-2 text-[11px] text-text-secondary min-w-0">
                <span className="w-7 shrink-0 font-medium">Size</span>
                <input
                  type="range"
                  min={32}
                  max={PRINT_AREA.width}
                  value={selected.width}
                  onChange={(e) => {
                    const nextW = Number(e.target.value);
                    const ratio = selected.height / Math.max(1, selected.width);
                    updateEl(selected.id, {
                      width: nextW,
                      height: Math.min(PRINT_AREA.height, Math.round(nextW * ratio)),
                    });
                  }}
                  className="w-full min-w-0 accent-accent"
                />
              </label>
              <label className="flex items-center gap-2 text-[11px] text-text-secondary min-w-0">
                <span className="w-7 shrink-0 font-medium">Rot</span>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  value={selected.rotation}
                  onChange={(e) => updateEl(selected.id, { rotation: Number(e.target.value) })}
                  className="w-full min-w-0 accent-accent"
                />
              </label>
            </div>
          )}
        </div>
      )}

      <div className="px-4">
        <div className="grid grid-cols-5 gap-1 bg-surface border border-border rounded-[14px] p-1 mb-3">
          {(
            [
              { id: 'color', label: 'Color', icon: Palette },
              { id: 'text', label: 'Text', icon: Type },
              { id: 'graphics', label: 'Art', icon: Shapes },
              { id: 'upload', label: 'Upload', icon: Upload },
              { id: 'layers', label: 'Layers', icon: Layers },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`min-h-[44px] rounded-[10px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
                tab === id ? 'bg-primary text-white' : 'text-text-secondary hover:bg-bg'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="bg-surface border border-border rounded-[14px] p-3 mb-3">
          {tab === 'color' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {product.colors.map((c) => (
                <ColorSwatch
                  key={c.name}
                  name={c.name}
                  hex={c.hex}
                  selected={c.hex.toLowerCase() === garmentColor.hex.toLowerCase()}
                  onSelect={() => setGarmentColor(c)}
                />
              ))}
              <button
                type="button"
                onClick={() => setColorPickerTarget('garment')}
                aria-label="Choose custom garment color"
                className="tap-target inline-flex items-center justify-center rounded-full cursor-pointer shrink-0"
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center border border-border"
                  style={{
                    background:
                      'conic-gradient(#ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
                  }}
                >
                  <Plus className="w-3.5 h-3.5 text-white drop-shadow-xs" strokeWidth={2.75} />
                </span>
              </button>
            </div>
          )}

          {tab === 'text' && (
            <div className="flex flex-col gap-2.5">
              <input
                id="studio-text-input"
                name="designText"
                type="text"
                aria-label="Text content"
                value={selected?.type === 'text' ? selected.text ?? '' : textVal}
                onChange={(e) =>
                  selected?.type === 'text'
                    ? updateEl(selected.id, { text: e.target.value })
                    : setTextVal(e.target.value)
                }
                className="w-full min-h-[44px] px-3 text-sm bg-bg border border-border rounded-[10px]"
              />
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {FONTS.map((f) => (
                  <Chip
                    key={f}
                    selected={(selected?.type === 'text' ? selected.fontFamily : textFont) === f}
                    onClick={() =>
                      selected?.type === 'text'
                        ? updateEl(selected.id, { fontFamily: f })
                        : setTextFont(f)
                    }
                  >
                    {f}
                  </Chip>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {TEXT_COLORS.map((hex) => (
                  <ColorSwatch
                    key={hex}
                    name={hex}
                    hex={hex}
                    selected={(selected?.type === 'text' ? selected.fill : textColor) === hex}
                    onSelect={() =>
                      selected?.type === 'text'
                        ? updateEl(selected.id, { fill: hex })
                        : setTextColor(hex)
                    }
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="studio-size" className="text-xs font-medium text-text-secondary">
                  Size
                </label>
                <input
                  id="studio-size"
                  name="fontSize"
                  type="range"
                  min={14}
                  max={42}
                  value={selected?.type === 'text' ? selected.fontSize ?? 22 : textSize}
                  onChange={(e) => {
                    const s = Number(e.target.value);
                    selected?.type === 'text' ? updateEl(selected.id, { fontSize: s }) : setTextSize(s);
                  }}
                  className="flex-1 accent-accent"
                />
              </div>
              <Button variant="primary" fullWidth onClick={addText}>
                Add text to {side}
              </Button>
            </div>
          )}

          {tab === 'graphics' && (
            <div className="flex flex-col gap-2.5">
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {CLIP_ART_GROUPS.map((g) => (
                  <Chip key={g} selected={clipGroup === g} onClick={() => setClipGroup(g)}>
                    {g}
                  </Chip>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {CLIP_ART_ITEMS.filter((i) => i.group === clipGroup).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => addGraphic(item)}
                    className="p-2 rounded-[10px] border border-border bg-bg hover:border-accent flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <img src={item.src} alt={item.label} className="w-11 h-11 object-contain" />
                    <span className="text-[11px] font-medium text-text">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === 'upload' && (
            <div className="flex flex-col gap-2">
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-[12px] p-5 text-center cursor-pointer hover:border-accent">
                <Upload className="w-6 h-6 text-accent mb-1" />
                <span className="text-sm font-semibold text-primary">Upload artwork</span>
                <span className="text-xs text-text-secondary">PNG, JPG, or SVG up to 10MB</span>
                <input
                  id="studio-artwork-upload"
                  name="artworkUpload"
                  type="file"
                  accept=".png,.jpg,.jpeg,.svg"
                  onChange={handleUpload}
                  className="hidden"
                />
              </label>
              {uploadErr && <p className="text-xs text-error">{uploadErr}</p>}
              {lowRes && (
                <div className="flex items-start gap-2 p-2.5 rounded-[10px] bg-accent/10 text-xs text-text">
                  <AlertTriangle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  Low-resolution image detected. Our team offers free art cleanup.
                </div>
              )}
            </div>
          )}

          {tab === 'layers' && (
            <LayerPanel
              elements={elements}
              activeSide={side}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onSwitchSide={setSide}
              onDuplicate={(el) => {
                const copy = { ...el, id: `el-${Date.now()}`, x: el.x + 10, y: el.y + 10 };
                commit([...elements, copy]);
                setSelectedId(copy.id);
              }}
              onDelete={(id) => {
                commit(elements.filter((e) => e.id !== id));
                if (selectedId === id) setSelectedId(null);
              }}
            />
          )}
        </div>

        <Button variant="accent" size="lg" fullWidth onClick={handleAddToCart}>
          Add to quote cart
        </Button>
      </div>

      <MockupExporter
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        productName={product.name}
        sku={product.sku}
        is3D={show3DCanvas}
        viewer3DRef={viewer3DRef}
        capture2D={() => stageRef.current?.toDataURL({ pixelRatio: 2 }) ?? null}
      />

      <ColorPickerSheet
        open={colorPickerTarget !== null}
        onClose={() => setColorPickerTarget(null)}
        value={
          colorPickerTarget === 'text'
            ? selected?.type === 'text'
              ? selected.fill ?? textColor
              : textColor
            : garmentColor.hex
        }
        onApply={(hex) => {
          if (colorPickerTarget === 'text') {
            if (selected?.type === 'text') {
              updateEl(selected.id, { fill: hex });
            } else {
              setTextColor(hex);
            }
          } else {
            setGarmentColor({ name: `Custom (${hex.toUpperCase()})`, hex });
          }
        }}
      />
    </div>
  );
};
