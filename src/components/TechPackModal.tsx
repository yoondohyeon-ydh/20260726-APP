import React from 'react';
import { ProductSpec, LogoItem, PlacementConfig, LogoAnalysis } from '../types';
import { FileCheck, Printer, CheckCircle2, AlertCircle, X, Shirt, Layers, Ruler } from 'lucide-react';

interface TechPackModalProps {
  product: ProductSpec;
  logo: LogoItem | null;
  placement: PlacementConfig;
  logoAnalysis: LogoAnalysis | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TechPackModal: React.FC<TechPackModalProps> = ({
  product,
  logo,
  placement,
  logoAnalysis,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !logo) return null;

  const selectedColor =
    product.colors.find((c) => c.id === placement.colorId) || product.colors[0];
  const currentArea =
    product.printAreas.find((a) => a.id === placement.printAreaId) || product.printAreas[0];

  const handlePrint = () => {
    window.print();
  };

  // Dimensions
  const printWidthIn = (currentArea.physicalWidthInches * placement.scale).toFixed(2);
  const printHeightIn = (currentArea.physicalHeightInches * placement.scale).toFixed(2);
  const printWidthMm = Math.round(parseFloat(printWidthIn) * 25.4);
  const printHeightMm = Math.round(parseFloat(printHeightIn) * 25.4);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 my-8">
        {/* Modal Header Actions */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6 print:hidden">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Merchandise Technical Specification Sheet</h3>
              <p className="text-xs text-slate-400">Factory-ready Tech Pack & Artwork Placement Document</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE TECH PACK CONTENT */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 text-slate-200 space-y-6">
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
                TECH PACK SPECIFICATION #MP-{Date.now().toString().slice(-6)}
              </span>
              <h2 className="text-xl font-bold text-white mt-0.5">{product.name}</h2>
            </div>
            <div className="text-right text-xs">
              <span className="text-slate-400 block">Garment Color</span>
              <span className="font-semibold text-white flex items-center justify-end space-x-1 mt-0.5">
                <span className="w-3 h-3 rounded-full border border-slate-700" style={{ backgroundColor: selectedColor.hex }} />
                <span>{selectedColor.name} ({selectedColor.hex})</span>
              </span>
            </div>
          </div>

          {/* Grid Layout: Artwork Preview vs Specifications */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Artwork Preview Box */}
            <div className="md:col-span-5 bg-slate-900 rounded-xl p-4 border border-slate-800 text-center">
              <span className="text-[11px] font-mono text-slate-400 block mb-2">ARTWORK PLACEMENT PREVIEW</span>
              <div className="w-full aspect-square bg-checkerboard rounded-lg p-4 flex items-center justify-center border border-slate-800">
                <img
                  src={logo.url}
                  alt={logo.name}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs font-semibold text-slate-300 mt-2">{logo.name}</p>
              <p className="text-[10px] text-slate-500 font-mono">{logo.width} × {logo.height} px source</p>
            </div>

            {/* Spec Table */}
            <div className="md:col-span-7 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Print Location</span>
                  <span className="font-bold text-amber-300 text-sm">{currentArea.name}</span>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Print Method</span>
                  <span className="font-bold text-amber-300 text-sm uppercase">{placement.technique}</span>
                </div>
              </div>

              {/* Exact Physical Dimensions */}
              <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-1 text-slate-400 font-semibold text-[11px]">
                  <Ruler className="w-3.5 h-3.5 text-amber-400" />
                  <span>Physical Print Dimensions</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-slate-200 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px]">Width:</span>{' '}
                    <span className="font-bold text-white">{printWidthIn}"</span> ({printWidthMm} mm)
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px]">Height:</span>{' '}
                    <span className="font-bold text-white">{printHeightIn}"</span> ({printHeightMm} mm)
                  </div>
                </div>
              </div>

              {/* Color Separation / Pantone breakdown */}
              {logoAnalysis?.dominantColors && logoAnalysis.dominantColors.length > 0 && (
                <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[11px] block mb-2 font-semibold">
                    Detected Artwork Color Palette ({logoAnalysis.dominantColors.length} Colors)
                  </span>

                  <div className="flex flex-wrap gap-2">
                    {logoAnalysis.dominantColors.map((col, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 px-2 py-1 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono">
                        <span className="w-3 h-3 rounded-full border border-slate-700" style={{ backgroundColor: col.hex }} />
                        <span>{col.hex}</span>
                        <span className="text-slate-500">({col.percentage}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Print Notes */}
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="text-slate-400 text-[11px] font-semibold block mb-1">Production Guidelines</span>
                <ul className="text-[11px] text-slate-300 space-y-1 list-disc list-inside">
                  <li>Direct-to-Garment: Use white underbase layer on dark fabrics.</li>
                  <li>Positioning: Center artwork vertically on center chest baseline.</li>
                  <li>Screen Print: 160-mesh screen recommended for high detail.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-end space-x-3 print:hidden">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
          >
            Close Tech Pack
          </button>
        </div>
      </div>
    </div>
  );
};
