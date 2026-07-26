import React, { useState, useRef, useEffect } from 'react';
import {
  ProductSpec,
  LogoItem,
  PlacementConfig,
  ProductColor,
  PrintTechnique,
} from '../types';
import {
  Sparkles,
  Download,
  FileCheck,
  RotateCw,
  Maximize2,
  Move,
  Eye,
  Sliders,
  Palette,
  Layers,
  Sparkle,
  Zap,
} from 'lucide-react';

interface MockupStudioProps {
  product: ProductSpec;
  logo: LogoItem | null;
  placement: PlacementConfig;
  onUpdatePlacement: (updates: Partial<PlacementConfig>) => void;
  onGenerateAiMockup: () => void;
  onOpenExportModal: () => void;
  onOpenTechPack: () => void;
  isGeneratingAi: boolean;
}

export const MockupStudio: React.FC<MockupStudioProps> = ({
  product,
  logo,
  placement,
  onUpdatePlacement,
  onGenerateAiMockup,
  onOpenExportModal,
  onOpenTechPack,
  isGeneratingAi,
}) => {
  const [showPrintAreaBounds, setShowPrintAreaBounds] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const selectedColor =
    product.colors.find((c) => c.id === placement.colorId) || product.colors[0];

  const currentPrintArea =
    product.printAreas.find((a) => a.id === placement.printAreaId) ||
    product.printAreas[0];

  // Mouse Drag to position logo on canvas stage
  const handleStageMouseDown = (e: React.MouseEvent) => {
    if (!logo || !stageRef.current) return;
    setIsDragging(true);
  };

  const handleStageMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100 - currentPrintArea.x;
    const y = ((e.clientY - rect.top) / rect.height) * 100 - currentPrintArea.y;

    onUpdatePlacement({
      x: Math.max(-40, Math.min(40, Math.round(x * 10) / 10)),
      y: Math.max(-40, Math.min(40, Math.round(y * 10) / 10)),
    });
  };

  const handleStageMouseUp = () => {
    setIsDragging(false);
  };

  // Render Product Vector Background Shape
  const renderProductVector = () => {
    const hex = selectedColor?.hex || '#1F2937';
    const isDark = selectedColor?.isDark ?? true;

    switch (product.svgTemplateType) {
      case 'tshirt':
        return (
          <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
            {/* T-Shirt Silhouette */}
            <path
              d="M160 80 Q250 120 340 80 L440 160 L380 230 L340 190 L340 440 Q340 460 320 460 L180 460 Q160 460 160 440 L160 190 L120 230 L60 160 Z"
              fill={hex}
              stroke="#000000"
              strokeWidth="4"
              strokeOpacity="0.2"
            />
            {/* Collar Detail */}
            <path
              d="M190 85 Q250 135 310 85 Q250 100 190 85 Z"
              fill="none"
              stroke="#000000"
              strokeWidth="6"
              strokeOpacity={isDark ? '0.4' : '0.15'}
            />
            {/* Shoulder Seams */}
            <path
              d="M160 80 L120 230 M340 80 L380 230 M160 190 L340 190"
              fill="none"
              stroke="#000000"
              strokeWidth="2"
              strokeOpacity="0.15"
              strokeDasharray="4 4"
            />
          </svg>
        );

      case 'hoodie':
        return (
          <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
            {/* Hoodie Body */}
            <path
              d="M150 90 Q250 130 350 90 L450 170 L390 250 L350 200 L350 450 Q350 470 330 470 L170 470 Q150 470 150 450 L150 200 L110 250 L50 170 Z"
              fill={hex}
              stroke="#000000"
              strokeWidth="4"
              strokeOpacity="0.25"
            />
            {/* Hood outline */}
            <path
              d="M170 95 Q250 30 330 95 Q250 115 170 95 Z"
              fill={hex}
              stroke="#000000"
              strokeWidth="5"
              strokeOpacity="0.3"
            />
            {/* Hood Drawstrings */}
            <path
              d="M220 105 Q215 150 210 180 M280 105 Q285 150 290 180"
              fill="none"
              stroke={isDark ? '#E2E8F0' : '#475569'}
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Kangaroo Pocket */}
            <path
              d="M190 320 L310 320 L330 420 L170 420 Z"
              fill="none"
              stroke="#000000"
              strokeWidth="4"
              strokeOpacity="0.2"
            />
          </svg>
        );

      case 'mug':
        return (
          <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
            {/* Mug Handle */}
            <path
              d="M340 180 C430 180 430 340 340 340"
              fill="none"
              stroke={hex}
              strokeWidth="32"
              strokeLinecap="round"
            />
            {/* Mug Body */}
            <rect
              x="140"
              y="110"
              width="220"
              height="280"
              rx="24"
              fill={hex}
              stroke="#000000"
              strokeWidth="4"
              strokeOpacity="0.15"
            />
            {/* Rim Highlight */}
            <ellipse
              cx="250"
              cy="110"
              rx="110"
              ry="18"
              fill={hex}
              stroke="#000000"
              strokeWidth="3"
              strokeOpacity="0.2"
            />
          </svg>
        );

      case 'tote':
        return (
          <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
            {/* Tote Straps */}
            <path
              d="M190 180 Q190 60 250 60 Q310 60 310 180"
              fill="none"
              stroke={hex}
              strokeWidth="24"
              strokeLinecap="round"
            />
            {/* Canvas Body */}
            <path
              d="M120 180 L380 180 L360 450 L140 450 Z"
              fill={hex}
              stroke="#000000"
              strokeWidth="4"
              strokeOpacity="0.2"
            />
          </svg>
        );

      case 'cap':
        return (
          <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
            {/* Visor / Bill */}
            <path
              d="M100 310 C180 370 320 370 400 310 Q250 280 100 310 Z"
              fill={hex}
              stroke="#000000"
              strokeWidth="4"
              strokeOpacity="0.3"
            />
            {/* Crown Panels */}
            <path
              d="M130 300 Q250 120 370 300 Q250 280 130 300 Z"
              fill={hex}
              stroke="#000000"
              strokeWidth="4"
              strokeOpacity="0.2"
            />
            {/* Top Button */}
            <circle cx="250" cy="180" r="10" fill={hex} stroke="#000" strokeOpacity="0.3" strokeWidth="2" />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
            <rect
              x="120"
              y="100"
              width="260"
              height="320"
              rx="20"
              fill={hex}
              stroke="#000"
              strokeWidth="4"
              strokeOpacity="0.2"
            />
          </svg>
        );
    }
  };

  return (
    <div id="mockup-studio" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Interactive Visualizer Stage (Left Column) */}
      <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl flex flex-col items-center">
        {/* Stage Header Toolbar */}
        <div className="w-full flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-semibold text-slate-200">Interactive Canvas Stage</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
              {currentPrintArea.name} ({currentPrintArea.physicalWidthInches}" × {currentPrintArea.physicalHeightInches}")
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowPrintAreaBounds(!showPrintAreaBounds)}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs transition-colors ${
                showPrintAreaBounds
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Guides</span>
            </button>
          </div>
        </div>

        {/* Canvas Stage */}
        <div
          ref={stageRef}
          onMouseDown={handleStageMouseDown}
          onMouseMove={handleStageMouseMove}
          onMouseUp={handleStageMouseUp}
          onMouseLeave={handleStageMouseUp}
          className="relative w-full max-w-[440px] aspect-square bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-inner flex items-center justify-center cursor-crosshair select-none"
        >
          {/* Subtle Stage Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

          {/* Product Vector Template */}
          <div className="absolute inset-0 p-6 flex items-center justify-center pointer-events-none">
            {renderProductVector()}
          </div>

          {/* Texture Effect Overlay */}
          {placement.textureEffect === 'fabric' && (
            <div className="absolute inset-0 bg-fabric-pattern opacity-15 pointer-events-none mix-blend-overlay" />
          )}
          {placement.textureEffect === 'embroidery' && (
            <div className="absolute inset-0 bg-embroidery-pattern opacity-25 pointer-events-none mix-blend-soft-light" />
          )}

          {/* Print Area Overlay Frame */}
          <div
            className={`absolute border-2 transition-all pointer-events-none ${
              showPrintAreaBounds
                ? 'border-dashed border-amber-400/80 bg-amber-400/5'
                : 'border-transparent'
            }`}
            style={{
              left: `${currentPrintArea.x - currentPrintArea.width / 2}%`,
              top: `${currentPrintArea.y - currentPrintArea.height / 2}%`,
              width: `${currentPrintArea.width}%`,
              height: `${currentPrintArea.height}%`,
            }}
          >
            {showPrintAreaBounds && (
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-bold whitespace-nowrap">
                {currentPrintArea.name} PRINT BOUNDS
              </span>
            )}
          </div>

          {/* Placed Logo Layer */}
          {logo ? (
            <div
              className="absolute pointer-events-auto transition-transform hover:outline hover:outline-1 hover:outline-amber-400 cursor-grab active:cursor-grabbing"
              style={{
                left: `${currentPrintArea.x + placement.x}%`,
                top: `${currentPrintArea.y + placement.y}%`,
                width: `${currentPrintArea.width * placement.scale}%`,
                transform: `translate(-50%, -50%) rotate(${placement.rotation}deg)`,
                opacity: placement.opacity,
                mixBlendMode: placement.blendMode,
              }}
            >
              <img
                src={placement.invertLogoColors && logo.invertedUrl ? logo.invertedUrl : logo.url}
                alt="Placed Logo"
                className="w-full h-auto object-contain pointer-events-none drop-shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : (
            <div className="absolute z-10 text-center pointer-events-none p-4 bg-slate-900/90 border border-slate-700/80 rounded-xl max-w-xs shadow-lg">
              <Sparkles className="w-6 h-6 text-amber-400 mx-auto mb-2 animate-bounce" />
              <p className="font-semibold text-xs text-white">Upload or select a logo</p>
              <p className="text-[11px] text-slate-400 mt-1">Logo will appear on the merchandise stage</p>
            </div>
          )}
        </div>

        {/* Action Bar Under Stage */}
        <div className="w-full mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            id="btn-generate-ai-shot"
            onClick={onGenerateAiMockup}
            disabled={!logo || isGeneratingAi}
            className={`col-span-1 sm:col-span-2 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-slate-950 shadow-lg transition-all ${
              !logo || isGeneratingAi
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:from-amber-300 hover:to-orange-400 shadow-amber-500/20 active:scale-[0.99]'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${isGeneratingAi ? 'animate-spin' : ''}`} />
            <span>{isGeneratingAi ? 'Generating AI Studio Photo...' : 'Generate AI Studio Photo'}</span>
          </button>

          <button
            id="btn-export-print-file"
            onClick={onOpenExportModal}
            disabled={!logo}
            className={`flex items-center justify-center space-x-1.5 py-3 px-3 rounded-xl font-semibold text-xs border transition-all ${
              !logo
                ? 'bg-slate-800/50 border-slate-800 text-slate-600 cursor-not-allowed'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200 hover:text-white'
            }`}
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Print Export</span>
          </button>
        </div>
      </div>

      {/* Customization Controls Panel (Right Column) */}
      <div className="lg:col-span-5 space-y-4">
        {/* Product Color Selection */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Palette className="w-4 h-4 text-amber-400" />
              <h3 className="font-semibold text-xs text-white">Product Color</h3>
            </div>
            <span className="text-xs text-amber-400 font-medium">{selectedColor.name}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => {
              const isSelected = color.id === placement.colorId;
              return (
                <button
                  key={color.id}
                  onClick={() => onUpdatePlacement({ colorId: color.id })}
                  className={`relative w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center ${
                    isSelected ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-slate-700'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {isSelected && (
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        color.isDark ? 'bg-white' : 'bg-slate-900'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Print Area Switcher */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <h3 className="font-semibold text-xs text-white">Print Area</h3>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {product.printAreas.map((area) => {
              const isSelected = area.id === placement.printAreaId;
              return (
                <button
                  key={area.id}
                  onClick={() => onUpdatePlacement({ printAreaId: area.id, x: 0, y: 0 })}
                  className={`p-2.5 rounded-xl border text-left transition-all text-xs ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 font-semibold'
                      : 'bg-slate-950/40 hover:bg-slate-800 border-slate-800 text-slate-300'
                  }`}
                >
                  <p className="font-medium">{area.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {area.physicalWidthInches}" × {area.physicalHeightInches}"
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Print Technique & Effect */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <h3 className="font-semibold text-xs text-white">Print Technique & Texture</h3>
            </div>
          </div>

          <div className="space-y-2">
            {product.recommendedTechniques.map((tech) => {
              const isSelected = placement.technique === tech.id;
              return (
                <button
                  key={tech.id}
                  onClick={() =>
                    onUpdatePlacement({
                      technique: tech.id,
                      textureEffect:
                        tech.id === 'embroidery'
                          ? 'embroidery'
                          : tech.id === 'sublimation'
                          ? 'gloss'
                          : 'fabric',
                    })
                  }
                  className={`w-full p-2.5 rounded-xl border text-left transition-all text-xs flex items-center justify-between ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 font-medium'
                      : 'bg-slate-950/40 hover:bg-slate-800 border-slate-800 text-slate-300'
                  }`}
                >
                  <div>
                    <p className="font-semibold">{tech.name}</p>
                    <p className="text-[10px] text-slate-400">{tech.description}</p>
                  </div>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-amber-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Placement Sliders (Scale, Position, Blend Mode) */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              <h3 className="font-semibold text-xs text-white">Logo Fine-Tuning</h3>
            </div>
            <button
              onClick={() =>
                onUpdatePlacement({
                  scale: 1.0,
                  x: 0,
                  y: 0,
                  rotation: 0,
                  opacity: 1.0,
                  blendMode: 'normal',
                })
              }
              className="text-[10px] text-slate-400 hover:text-amber-400 underline"
            >
              Reset Controls
            </button>
          </div>

          {/* Scale Slider */}
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-300">Logo Scale</span>
              <span className="font-mono text-amber-400">{Math.round(placement.scale * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.3"
              max="2.2"
              step="0.05"
              value={placement.scale}
              onChange={(e) => onUpdatePlacement({ scale: parseFloat(e.target.value) })}
              className="w-full accent-amber-400 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
            />
          </div>

          {/* Rotation Slider */}
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-300">Rotation</span>
              <span className="font-mono text-amber-400">{placement.rotation}°</span>
            </div>
            <input
              type="range"
              min="-180"
              max="180"
              step="5"
              value={placement.rotation}
              onChange={(e) => onUpdatePlacement({ rotation: parseInt(e.target.value) })}
              className="w-full accent-amber-400 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
            />
          </div>

          {/* Blend Mode Option */}
          <div>
            <span className="text-[11px] text-slate-300 block mb-1">Fabric Blend Mode</span>
            <div className="grid grid-cols-3 gap-1.5 text-[10px]">
              {(['normal', 'multiply', 'overlay'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => onUpdatePlacement({ blendMode: mode })}
                  className={`py-1.5 rounded-lg border text-center capitalize transition-colors ${
                    placement.blendMode === mode
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-semibold'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
