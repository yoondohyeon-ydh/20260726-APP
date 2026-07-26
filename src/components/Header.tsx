import React from 'react';
import { Shirt, Sparkles, Layers, FileCheck, Zap } from 'lucide-react';

interface HeaderProps {
  activeTab: 'studio' | 'batch' | 'gallery' | 'techpack';
  setActiveTab: (tab: 'studio' | 'batch' | 'gallery' | 'techpack') => void;
  aiRenderCount: number;
  hasLogo: boolean;
  onOpenPartnership?: () => void;
  onOpenLegal?: (tab?: 'privacy' | 'terms' | 'about' | 'guide') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  aiRenderCount,
  hasLogo,
}) => {
  return (
    <header id="main-header" className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo / Title */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('studio')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 p-0.5 shadow-lg shadow-orange-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Shirt className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                MerchCraft AI
              </h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Zap className="w-3 h-3 mr-1 fill-amber-400" /> Studio
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">On-Demand AI Merchandise Mockups & Tech Packs</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2">
          <button
            id="nav-tab-studio"
            onClick={() => setActiveTab('studio')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'studio'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Shirt className="w-4 h-4" />
            <span>Studio Editor</span>
          </button>

          <button
            id="nav-tab-batch"
            onClick={() => setActiveTab('batch')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'batch'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All Products</span>
          </button>

          <button
            id="nav-tab-gallery"
            onClick={() => setActiveTab('gallery')}
            className={`relative flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'gallery'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Renders</span>
            {aiRenderCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950">
                {aiRenderCount}
              </span>
            )}
          </button>

          <button
            id="nav-tab-techpack"
            onClick={() => setActiveTab('techpack')}
            disabled={!hasLogo}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              !hasLogo
                ? 'opacity-40 cursor-not-allowed text-slate-500'
                : activeTab === 'techpack'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
            title={!hasLogo ? 'Upload a logo first to generate print tech pack' : ''}
          >
            <FileCheck className="w-4 h-4" />
            <span className="hidden md:inline">Print Tech Pack</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
