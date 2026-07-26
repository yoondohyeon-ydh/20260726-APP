import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LogoUploader } from './components/LogoUploader';
import { ProductSelector } from './components/ProductSelector';
import { MockupStudio } from './components/MockupStudio';
import { BatchPreviewGrid } from './components/BatchPreviewGrid';
import { AiStudioRenders } from './components/AiStudioRenders';
import { PrintReadyExportModal } from './components/PrintReadyExportModal';
import { TechPackModal } from './components/TechPackModal';

import { ProductSpec, LogoItem, PlacementConfig, LogoAnalysis, AiMockupResult } from './types';
import { PRODUCTS } from './data/products';
import { SAMPLE_LOGOS } from './data/sampleLogos';
import { analyzeLogo } from './utils/imageUtils';

export default function App() {
  const [activeTab, setActiveTab] = useState<'studio' | 'batch' | 'gallery' | 'techpack'>('studio');
  const [selectedProduct, setSelectedProduct] = useState<ProductSpec>(PRODUCTS[0]);
  const [selectedLogo, setSelectedLogo] = useState<LogoItem | null>(SAMPLE_LOGOS[0]);
  const [logoAnalysis, setLogoAnalysis] = useState<LogoAnalysis | null>(null);

  const [placement, setPlacement] = useState<PlacementConfig>({
    productId: PRODUCTS[0].id,
    colorId: PRODUCTS[0].colors[0].id,
    printAreaId: PRODUCTS[0].defaultPrintAreaId,
    x: 0,
    y: 0,
    scale: 1.0,
    rotation: 0,
    opacity: 1.0,
    blendMode: 'normal',
    technique: 'dtg',
    textureEffect: 'fabric',
    invertLogoColors: false,
  });

  const [aiRenders, setAiRenders] = useState<AiMockupResult[]>([]);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isTechPackModalOpen, setIsTechPackModalOpen] = useState(false);

  // Analyze initial sample logo on mount
  useEffect(() => {
    if (selectedLogo) {
      analyzeLogo(selectedLogo.url).then(setLogoAnalysis);
    }
  }, []);

  // Update placement when product changes
  const handleSelectProduct = (prod: ProductSpec) => {
    setSelectedProduct(prod);
    setPlacement((prev) => ({
      ...prev,
      productId: prod.id,
      colorId: prod.colors[0].id,
      printAreaId: prod.defaultPrintAreaId,
      x: 0,
      y: 0,
    }));
  };

  const handleUpdatePlacement = (updates: Partial<PlacementConfig>) => {
    setPlacement((prev) => ({ ...prev, ...updates }));
  };

  // Generate AI Photorealistic Mockup using server route
  const handleGenerateAiMockup = async (targetProduct?: ProductSpec) => {
    const prodToUse = targetProduct || selectedProduct;
    if (!selectedLogo) return;

    setIsGeneratingAi(true);
    const selectedColor =
      prodToUse.colors.find((c) => c.id === placement.colorId) || prodToUse.colors[0];
    const printArea =
      prodToUse.printAreas.find((a) => a.id === placement.printAreaId) || prodToUse.printAreas[0];

    try {
      const res = await fetch('/api/generate-mockup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          logoBase64: selectedLogo.url,
          productType: prodToUse.name,
          colorName: selectedColor.name,
          colorHex: selectedColor.hex,
          promptPrefix: prodToUse.aiPromptPrefix,
          placementNotes: `${printArea.name} with ${placement.technique} printing`,
        }),
      });

      const data = await res.json();

      if (data.success && data.imageUrl) {
        const newRender: AiMockupResult = {
          id: `ai-render-${Date.now()}`,
          productId: prodToUse.id,
          productName: prodToUse.name,
          colorName: selectedColor.name,
          imageUrl: data.imageUrl,
          promptUsed: data.promptUsed,
          timestamp: Date.now(),
          technique: placement.technique,
        };

        setAiRenders((prev) => [newRender, ...prev]);
        setActiveTab('gallery');
      } else {
        alert(data.error || 'AI generation failed. Please ensure GEMINI_API_KEY is configured.');
      }
    } catch (err: any) {
      console.error(err);
      alert('Error connecting to AI service. Using live interactive canvas preview.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleDeleteRender = (id: string) => {
    setAiRenders((prev) => prev.filter((r) => r.id !== id));
  };

  const handleOpenStudioForProduct = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (prod) {
      handleSelectProduct(prod);
      setActiveTab('studio');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      {/* Global Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        aiRenderCount={aiRenders.length}
        hasLogo={Boolean(selectedLogo)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Top Logo Upload & Analysis Section */}
        <LogoUploader
          currentLogo={selectedLogo}
          onSelectLogo={(logo) => {
            setSelectedLogo(logo);
          }}
          logoAnalysis={logoAnalysis}
          setLogoAnalysis={setLogoAnalysis}
          onSuggestedGarmentColor={(colorHex) => {
            const matchingColor = selectedProduct.colors.find(
              (c) => c.hex.toLowerCase() === colorHex.toLowerCase()
            );
            if (matchingColor) {
              handleUpdatePlacement({ colorId: matchingColor.id });
            }
          }}
        />

        {/* Tab Views */}
        {activeTab === 'studio' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Product Canvas Selector Bar */}
            <ProductSelector
              selectedProduct={selectedProduct}
              onSelectProduct={handleSelectProduct}
            />

            {/* Core Interactive Mockup Studio Stage */}
            <MockupStudio
              product={selectedProduct}
              logo={selectedLogo}
              placement={placement}
              onUpdatePlacement={handleUpdatePlacement}
              onGenerateAiMockup={() => handleGenerateAiMockup()}
              onOpenExportModal={() => setIsExportModalOpen(true)}
              onOpenTechPack={() => setIsTechPackModalOpen(true)}
              isGeneratingAi={isGeneratingAi}
            />
          </div>
        )}

        {activeTab === 'batch' && (
          <BatchPreviewGrid
            logo={selectedLogo}
            onSelectProductToEdit={(prod) => {
              handleSelectProduct(prod);
              setActiveTab('studio');
            }}
            onGenerateAiForProduct={(prod) => {
              handleGenerateAiMockup(prod);
            }}
            selectedColorId={placement.colorId}
          />
        )}

        {activeTab === 'gallery' && (
          <AiStudioRenders
            renders={aiRenders}
            isGenerating={isGeneratingAi}
            onDeleteRender={handleDeleteRender}
            onOpenStudioForProduct={handleOpenStudioForProduct}
          />
        )}

        {activeTab === 'techpack' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
            <p className="text-sm text-slate-300">
              Click below to view and print the full factory specification Tech Pack document.
            </p>
            <button
              onClick={() => setIsTechPackModalOpen(true)}
              className="mt-4 px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 shadow-lg shadow-amber-500/20"
            >
              Open Factory Tech Pack
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <p>MerchCraft AI • On-Demand Merchandise Mockups & Print Production Suite</p>
      </footer>

      {/* Modals */}
      <PrintReadyExportModal
        product={selectedProduct}
        logo={selectedLogo}
        placement={placement}
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

      <TechPackModal
        product={selectedProduct}
        logo={selectedLogo}
        placement={placement}
        logoAnalysis={logoAnalysis}
        isOpen={isTechPackModalOpen}
        onClose={() => setIsTechPackModalOpen(false)}
      />
    </div>
  );
}
