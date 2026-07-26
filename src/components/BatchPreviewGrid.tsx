import React, { useState } from 'react';
import { ProductSpec, LogoItem, ProductCategory, PlacementConfig } from '../types';
import { PRODUCTS } from '../data/products';
import { Layers, Sparkles, ArrowRight, Eye, Tag } from 'lucide-react';

interface BatchPreviewGridProps {
  logo: LogoItem | null;
  onSelectProductToEdit: (product: ProductSpec) => void;
  onGenerateAiForProduct: (product: ProductSpec) => void;
  selectedColorId: string;
}

export const BatchPreviewGrid: React.FC<BatchPreviewGridProps> = ({
  logo,
  onSelectProductToEdit,
  onGenerateAiForProduct,
  selectedColorId,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'all'>('all');

  const filteredProducts = PRODUCTS.filter((p) =>
    categoryFilter === 'all' ? true : p.category === categoryFilter
  );

  return (
    <div id="batch-preview-grid" className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-sm text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-lg text-white">All Products Batch Preview</h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            View your artwork placed across the entire merchandise collection simultaneously
          </p>
        </div>

        {/* Category filter pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {(['all', 'apparel', 'drinkware', 'accessories', 'stationery'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all whitespace-nowrap ${
                categoryFilter === cat
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Mockup Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const colorObj =
            product.colors.find((c) => c.id === selectedColorId) || product.colors[0];
          const area = product.printAreas[0];

          return (
            <div
              key={product.id}
              className="group bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between"
            >
              {/* Product Canvas Card Header */}
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-[11px] text-slate-400 capitalize">{product.category}</span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    ${product.basePrice.toFixed(2)}
                  </span>
                </div>

                {/* Simulated Product Canvas Preview Box */}
                <div
                  className="relative w-full aspect-square bg-slate-900 rounded-xl border border-slate-800/80 overflow-hidden flex items-center justify-center p-4 cursor-pointer group-hover:scale-[1.01] transition-transform"
                  onClick={() => onSelectProductToEdit(product)}
                >
                  {/* Backdrop Color Simulation */}
                  <div
                    className="absolute inset-4 rounded-xl opacity-90 shadow-inner flex items-center justify-center transition-colors"
                    style={{ backgroundColor: colorObj.hex }}
                  />

                  {/* Placed Logo overlay */}
                  {logo ? (
                    <div
                      className="absolute z-10 p-2 transition-transform"
                      style={{
                        width: `${area.width * 1.1}%`,
                        top: `${area.y}%`,
                        left: `${area.x}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    >
                      <img
                        src={logo.url}
                        alt={logo.name}
                        className="w-full h-auto object-contain max-h-28 drop-shadow"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : (
                    <div className="relative z-10 text-center text-xs text-slate-400">
                      Upload logo to preview
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                    <span className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold flex items-center shadow-lg">
                      Open Studio <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1">
                  <span className="w-2.5 h-2.5 rounded-full border border-slate-700" style={{ backgroundColor: colorObj.hex }} />
                  <span className="text-slate-400 text-[11px] truncate max-w-[100px]">{colorObj.name}</span>
                </div>

                <button
                  onClick={() => onGenerateAiForProduct(product)}
                  disabled={!logo}
                  className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                    !logo
                      ? 'bg-slate-800/40 border-slate-800 text-slate-600 cursor-not-allowed'
                      : 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-300'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>AI Shot</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
