import React, { useState } from 'react';
import { ProductSpec, ProductCategory } from '../types';
import { PRODUCTS } from '../data/products';
import { Shirt, Coffee, ShoppingBag, Sparkles, Smartphone, Tag, Bookmark } from 'lucide-react';

interface ProductSelectorProps {
  selectedProduct: ProductSpec;
  onSelectProduct: (product: ProductSpec) => void;
}

export const ProductSelector: React.FC<ProductSelectorProps> = ({
  selectedProduct,
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');

  const categories: { id: ProductCategory | 'all'; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'all', label: 'All Merch', icon: Sparkles },
    { id: 'apparel', label: 'Apparel', icon: Shirt },
    { id: 'drinkware', label: 'Drinkware', icon: Coffee },
    { id: 'accessories', label: 'Accessories', icon: ShoppingBag },
    { id: 'stationery', label: 'Stationery & Prints', icon: Bookmark },
  ];

  const filteredProducts = PRODUCTS.filter((p) =>
    activeCategory === 'all' ? true : p.category === activeCategory
  );

  return (
    <div id="product-selector-card" className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm text-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-semibold text-base text-white">Select Product Canvas</h2>
          <p className="text-xs text-slate-400">Choose merchandise type to place artwork</p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 mb-4 scrollbar-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                  : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredProducts.map((product) => {
          const isSelected = selectedProduct.id === product.id;
          return (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className={`group relative p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-500 shadow-md shadow-amber-500/10'
                  : 'bg-slate-950/50 hover:bg-slate-800/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-xs sm:text-sm text-white group-hover:text-amber-300 transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-[11px] font-mono text-amber-400 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                    ${product.basePrice.toFixed(2)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 mb-3">
                  {product.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                <div className="flex items-center space-x-1">
                  <span className="text-slate-400">Colors:</span>
                  <div className="flex -space-x-1">
                    {product.colors.slice(0, 4).map((c) => (
                      <span
                        key={c.id}
                        className="w-2.5 h-2.5 rounded-full border border-slate-700 inline-block"
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                    {product.colors.length > 4 && (
                      <span className="text-slate-500 text-[9px] pl-1">+{product.colors.length - 4}</span>
                    )}
                  </div>
                </div>

                <span className="text-slate-400 capitalize bg-slate-800 px-1.5 py-0.5 rounded">
                  {product.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
