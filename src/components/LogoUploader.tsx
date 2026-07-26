import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Scissors, RefreshCw, CheckCircle2, AlertCircle, Wand2 } from 'lucide-react';
import { LogoItem, LogoAnalysis } from '../types';
import { SAMPLE_LOGOS } from '../data/sampleLogos';
import { removeSolidBackground, invertLogoColors, analyzeLogo } from '../utils/imageUtils';

interface LogoUploaderProps {
  currentLogo: LogoItem | null;
  onSelectLogo: (logo: LogoItem) => void;
  logoAnalysis: LogoAnalysis | null;
  setLogoAnalysis: (analysis: LogoAnalysis | null) => void;
  onSuggestedGarmentColor?: (colorHex: string) => void;
}

export const LogoUploader: React.FC<LogoUploaderProps> = ({
  currentLogo,
  onSelectLogo,
  logoAnalysis,
  setLogoAnalysis,
  onSuggestedGarmentColor,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAnalyzingAi, setIsAnalyzingAi] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<any>(null);

  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, SVG, JPG, WebP)');
      return;
    }

    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      const img = new Image();
      img.onload = async () => {
        const logoItem: LogoItem = {
          id: `custom-${Date.now()}`,
          name: file.name.replace(/\.[^/.]+$/, ''),
          url: dataUrl,
          width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height,
          aspectRatio: (img.naturalWidth || img.width) / (img.naturalHeight || img.height),
          isSample: false,
        };

        onSelectLogo(logoItem);
        const analysis = await analyzeLogo(dataUrl);
        setLogoAnalysis(analysis);
        setIsProcessing(false);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBg = async () => {
    if (!currentLogo) return;
    setIsProcessing(true);
    try {
      const transparentUrl = await removeSolidBackground(currentLogo.url, 'white', 30);
      const updated: LogoItem = {
        ...currentLogo,
        url: transparentUrl,
      };
      onSelectLogo(updated);
      const analysis = await analyzeLogo(transparentUrl);
      setLogoAnalysis(analysis);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInvertColors = async () => {
    if (!currentLogo) return;
    setIsProcessing(true);
    try {
      const invertedUrl = await invertLogoColors(currentLogo.url);
      const updated: LogoItem = {
        ...currentLogo,
        url: invertedUrl,
      };
      onSelectLogo(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAiLogoAnalysis = async () => {
    if (!currentLogo) return;
    setIsAnalyzingAi(true);
    try {
      const res = await fetch('/api/analyze-logo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logoBase64: currentLogo.url, brandName: currentLogo.name }),
      });
      const data = await res.json();
      if (data.success && data.analysis) {
        setAiAnalysisResult(data.analysis);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingAi(false);
    }
  };

  return (
    <div id="logo-uploader-card" className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm text-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <ImageIcon className="w-5 h-5 text-amber-400" />
          <h2 className="font-semibold text-base tracking-tight text-white">Artwork & Logo</h2>
        </div>
        {currentLogo && (
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-mono">
            {currentLogo.width} × {currentLogo.height} px
          </span>
        )}
      </div>

      {/* Upload Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files?.[0]) {
            handleFileUpload(e.dataTransfer.files[0]);
          }
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer group ${
          dragOver
            ? 'border-amber-400 bg-amber-500/10'
            : currentLogo
            ? 'border-slate-700 hover:border-amber-500/50 bg-slate-950/60'
            : 'border-slate-700 hover:border-amber-400 bg-slate-950/40'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/svg+xml,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
          }}
        />

        {currentLogo ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-lg bg-checkerboard p-2 flex items-center justify-center border border-slate-700 shadow-inner overflow-hidden">
                <img
                  src={currentLogo.url}
                  alt={currentLogo.name}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm text-white truncate max-w-[180px] sm:max-w-[240px]">
                  {currentLogo.name}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-[11px] text-emerald-400 flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Ready
                  </span>
                  {logoAnalysis?.isTransparent && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                      Transparent
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="text-xs text-amber-400 group-hover:underline flex items-center">
              <Upload className="w-3.5 h-3.5 mr-1" /> Replace
            </div>
          </div>
        ) : (
          <div className="py-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6 text-amber-400" />
            </div>
            <p className="font-medium text-sm text-slate-200">
              Drag & drop your logo file here or <span className="text-amber-400 underline">browse</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">Supports PNG, SVG, JPG, WebP (Transparent PNG or SVG recommended)</p>
          </div>
        )}
      </div>

      {/* Quick Logo Tools */}
      {currentLogo && (
        <div className="mt-4 pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Logo Quick Utilities:</span>
            {isProcessing && <span className="text-amber-400 animate-pulse">Processing...</span>}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              id="tool-remove-bg"
              onClick={handleRemoveBg}
              disabled={isProcessing}
              className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 border border-slate-700 transition-colors"
            >
              <Scissors className="w-3.5 h-3.5 text-amber-400" />
              <span>Remove Solid BG</span>
            </button>

            <button
              id="tool-invert-colors"
              onClick={handleInvertColors}
              disabled={isProcessing}
              className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 border border-slate-700 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Invert Black/White</span>
            </button>

            <button
              id="tool-ai-analyze"
              onClick={handleAiLogoAnalysis}
              disabled={isAnalyzingAi}
              className="col-span-2 sm:col-span-1 flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-xs font-semibold text-amber-300 border border-amber-500/30 transition-colors"
            >
              <Wand2 className="w-3.5 h-3.5 text-amber-400" />
              <span>{isAnalyzingAi ? 'Analyzing...' : 'AI Brand Tips'}</span>
            </button>
          </div>

          {/* AI Analysis Insight Card */}
          {aiAnalysisResult && (
            <div className="mt-3 p-3 bg-slate-950 border border-amber-500/20 rounded-xl text-xs space-y-2 animate-fadeIn">
              {aiAnalysisResult.brandVibe && (
                <p className="text-amber-200/90 font-medium italic">"{aiAnalysisResult.brandVibe}"</p>
              )}

              {aiAnalysisResult.paletteSuggestions?.length > 0 && (
                <div>
                  <span className="text-slate-400 text-[11px] block mb-1">Recommended Garment Palette:</span>
                  <div className="flex items-center space-x-2">
                    {aiAnalysisResult.paletteSuggestions.map((hex: string, i: number) => (
                      <button
                        key={i}
                        onClick={() => onSuggestedGarmentColor?.(hex)}
                        className="flex items-center space-x-1 px-2 py-1 rounded bg-slate-800 border border-slate-700 hover:border-amber-400"
                        title="Click to apply garment color"
                      >
                        <span className="w-3 h-3 rounded-full border border-slate-600" style={{ backgroundColor: hex }} />
                        <span className="font-mono text-[10px] text-slate-300">{hex}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {aiAnalysisResult.sloganIdeas?.length > 0 && (
                <div>
                  <span className="text-slate-400 text-[11px] block mb-0.5">Merch Slogan Idea:</span>
                  <span className="text-slate-200 font-semibold">{aiAnalysisResult.sloganIdeas[0]}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Preset Sample Logos */}
      <div className="mt-4 pt-4 border-t border-slate-800">
        <p className="text-xs text-slate-400 mb-2">Or test with a sample brand logo:</p>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_LOGOS.map((sample) => (
            <button
              key={sample.id}
              onClick={async () => {
                onSelectLogo(sample);
                const analysis = await analyzeLogo(sample.url);
                setLogoAnalysis(analysis);
                setAiAnalysisResult(null);
              }}
              className={`flex items-center space-x-2 px-2.5 py-1.5 rounded-lg border text-xs transition-all ${
                currentLogo?.id === sample.id
                  ? 'bg-amber-500/10 border-amber-500 text-amber-300 font-medium'
                  : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              <img src={sample.url} alt={sample.name} className="w-4 h-4 object-contain" referrerPolicy="no-referrer" />
              <span>{sample.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
