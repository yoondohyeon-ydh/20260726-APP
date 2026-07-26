import React, { useEffect } from 'react';
import { Sparkles, Info } from 'lucide-react';

interface AdSenseBannerProps {
  client?: string;
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal';
  className?: string;
}

export const AdSenseBanner: React.FC<AdSenseBannerProps> = ({
  client = 'ca-pub-1757154317313070',
  slot,
  format = 'auto',
  className = '',
}) => {
  useEffect(() => {
    // Trigger adsbygoogle push for display ad units
    try {
      if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      }
    } catch (e) {
      // Ignore initial render push errors when ads script is pending approval
    }
  }, []);

  return (
    <div
      id="adsense-banner-unit"
      className={`my-6 w-full max-w-7xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-center shadow-lg ${className}`}
    >
      <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-2">
        Sponsor / Google AdSense (Publisher: {client})
      </div>

      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight: '90px' }}
        data-ad-client={client}
        {...(slot ? { 'data-ad-slot': slot } : {})}
        data-ad-format={format}
        data-full-width-responsive="true"
      />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-800/80 px-1 text-[11px] text-slate-400">
        <div className="flex items-center space-x-2 text-left">
          <span className="text-[10px] uppercase tracking-widest font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            AdSense Activated
          </span>
          <span className="text-xs text-slate-300 font-semibold">
            MerchCraft AI 추천 파트너 & 굿즈 제작 인쇄소
          </span>
        </div>

        <div className="flex items-center space-x-1.5 text-slate-400">
          <Info className="w-3.5 h-3.5 text-amber-400" />
          <span>본 구역은 Google AdSense 정책 및 게시자 가이드라인을 엄격히 준수합니다.</span>
        </div>
      </div>
    </div>
  );
};
