import React, { useState } from 'react';
import { ProductSpec, LogoItem, PlacementConfig, ExportSettings } from '../types';
import { exportHighResPrintFile } from '../utils/imageUtils';
import { Download, CheckCircle2, Sliders, ShieldCheck, FileCheck, X } from 'lucide-react';

interface PrintReadyExportModalProps {
  product: ProductSpec;
  logo: LogoItem | null;
  placement: PlacementConfig;
  isOpen: boolean;
  onClose: () => void;
}

export const PrintReadyExportModal: React.FC<PrintReadyExportModalProps> = ({
  product,
  logo,
  placement,
  isOpen,
  onClose,
}) => {
  const [settings, setSettings] = useState<ExportSettings>({
    dpi: 300,
    format: 'png',
    transparentBg: true,
    includeBleed: true,
    bleedMm: 3,
    includeCropMarks: true,
    colorProfile: 'sRGB',
  });

  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen || !logo) return null;

  const currentArea =
    product.printAreas.find((a) => a.id === placement.printAreaId) || product.printAreas[0];

  const handleDownloadFile = async () => {
    setIsExporting(true);
    try {
      const dataUrl = await exportHighResPrintFile(
        logo.url,
        settings.dpi,
        currentArea.physicalWidthInches,
        currentArea.physicalHeightInches,
        settings.includeBleed,
        settings.bleedMm,
        settings.transparentBg
      );

      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${product.name.toLowerCase().replace(/\s+/g, '-')}-${currentArea.id}-${settings.dpi}dpi-print-ready.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to export print file');
    } finally {
      setIsExporting(false);
    }
  };

  // Dimensions math
  const widthPx = Math.round(currentArea.physicalWidthInches * settings.dpi);
  const heightPx = Math.round(currentArea.physicalHeightInches * settings.dpi);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl text-slate-100 animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <Download className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Export Print-Ready Artwork</h3>
              <p className="text-xs text-slate-400">{product.name} • {currentArea.name}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Specs Overview Card */}
        <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 text-xs mb-5 flex items-center justify-between">
          <div>
            <span className="text-slate-400 block">Print Canvas Resolution</span>
            <span className="font-mono text-amber-400 font-bold text-sm">
              {widthPx} × {heightPx} pixels
            </span>
          </div>

          <div className="text-right">
            <span className="text-slate-400 block">Physical Size</span>
            <span className="font-mono text-slate-200 font-semibold">
              {currentArea.physicalWidthInches}" × {currentArea.physicalHeightInches}" ({Math.round(currentArea.physicalWidthInches * 25.4)} × {Math.round(currentArea.physicalHeightInches * 25.4)} mm)
            </span>
          </div>
        </div>

        {/* Export Settings Controls */}
        <div className="space-y-4">
          {/* DPI Selection */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Target DPI Resolution</label>
            <div className="grid grid-cols-3 gap-2">
              {[150, 300, 600].map((dpiVal) => (
                <button
                  key={dpiVal}
                  onClick={() => setSettings({ ...settings, dpi: dpiVal as any })}
                  className={`p-2.5 rounded-xl border text-center transition-all text-xs ${
                    settings.dpi === dpiVal
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <p className="font-mono">{dpiVal} DPI</p>
                  <p className="text-[10px] text-slate-500">
                    {dpiVal === 300 ? 'Standard Print' : dpiVal === 600 ? 'Ultra Fine' : 'Quick Proof'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2.5 pt-2">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs cursor-pointer">
              <div>
                <span className="font-semibold text-white block">Transparent Background</span>
                <span className="text-[11px] text-slate-400">Export PNG with alpha transparency for direct garment printing</span>
              </div>
              <input
                type="checkbox"
                checked={settings.transparentBg}
                onChange={(e) => setSettings({ ...settings, transparentBg: e.target.checked })}
                className="w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs cursor-pointer">
              <div>
                <span className="font-semibold text-white block">Include 3mm Bleed Box & Cut Guides</span>
                <span className="text-[11px] text-slate-400">Adds industrial safety margin to avoid edge shearing</span>
              </div>
              <input
                type="checkbox"
                checked={settings.includeBleed}
                onChange={(e) => setSettings({ ...settings, includeBleed: e.target.checked })}
                className="w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
          >
            Cancel
          </button>

          <button
            onClick={handleDownloadFile}
            disabled={isExporting}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Generating High-Res File...' : 'Download Print PNG'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
