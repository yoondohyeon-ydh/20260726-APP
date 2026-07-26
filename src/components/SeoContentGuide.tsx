import React, { useState } from 'react';
import { BookOpen, Sparkles, HelpCircle, CheckCircle2, FileText, ChevronDown, ChevronUp, Layers, Printer, Shield } from 'lucide-react';

export const SeoContentGuide: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'AI 굿즈 목업 생성을 위한 로고 파일 형식은 무엇이 제일 적합한가요?',
      a: '투명 배경(Alpha channel)이 적용된 PNG 파일이나 고해상도 SVG/JPG 이미지를 추천합니다. 배경이 투명하면 원단 색상 위에 자연스럽게 합성되며, 300DPI 이상의 이미지를 사용하면 인쇄용 고해상도 PNG 출력 시 최상의 화질을 보장합니다.',
    },
    {
      q: '300DPI 고해상도 인쇄용 PNG 파일과 일반 목업의 차이는 무엇인가요?',
      a: '일반 목업 이미지(72DPI)는 모니터 화면 확인용입니다. 반면 300DPI 고해상도 인쇄용 PNG는 3mm 출혈 영역(Bleed)과 자르기 선(Crop marks)이 포함되어 공장 실크스크린 판화 나 DTG 프린터에 직접 투입 가능한 실제 픽셀 크기로 정밀 출력됩니다.',
    },
    {
      q: '테크팩(Tech Pack) 스펙 시트는 공장에 어떻게 제출하나요?',
      a: '상단 [Print Tech Pack] 버튼을 눌러 PDF로 저장하거나 인쇄할 수 있습니다. 스펙 시트에는 로고 인쇄 위치, mm 및 inch 단위의 정밀 인쇄 가로세로 길이, 추출된 주요 컬러 패밀리가 명시되어 제조업체에서 오차 없이 양산할 수 있습니다.',
    },
    {
      q: '제작된 굿즈 목업 및 디자인의 상업적 이용이 가능한가요?',
      a: '네, 이용자가 소유한 로고나 직접 업로드한 디자인을 바탕으로 생성된 인쇄용 파일 및 AI 실사 샷은 텀블벅/와디즈 펀딩, 온라인 쇼핑몰 상품 등록, B2B 납품 목적으로 제한 없이 상업적 이용이 가능합니다.',
    },
  ];

  return (
    <section id="seo-content-guide" className="my-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 text-slate-100 shadow-xl space-y-8">
      {/* Article 1: Educational / SEO High Value Content */}
      <article className="space-y-4">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-white">
            성공적인 커스텀 굿즈 제작을 위한 필수 가이드 & 인쇄 공정 지식
          </h2>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          커스텀 굿즈 시장이 확대됨에 따라 브랜드와 크리에이터에게 고품질 실사 목업과 정밀한 인쇄 스펙 시트의 중요성이 커지고 있습니다. 
          MerchCraft AI는 로고 이미지 업로드만으로 의류(티셔츠, 후드), 음료용기(텀블러, 머그컵), 액세서리(모자, 에어팟 케이스), 문구류(스티커)에 
          즉시 적용 가능한 최고 화질의 300DPI 출력을 지원합니다.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <Printer className="w-5 h-5 text-amber-400 mb-2" />
            <h3 className="font-bold text-xs text-white mb-1">DTG (Direct To Garment)</h3>
            <p className="text-[11px] text-slate-400 leading-normal">
              면 100% 원단에 직접 인쇄하는 방식으로 다채로운 색상과 사진 느낌의 섬세한 표현에 적합합니다.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <Layers className="w-5 h-5 text-amber-400 mb-2" />
            <h3 className="font-bold text-xs text-white mb-1">실크스크린 (Silk Screen)</h3>
            <p className="text-[11px] text-slate-400 leading-normal">
              잉크 밀도가 높아 선명도가 뛰어나며, 100장 이상의 대량 제작 시 개당 단가가 대폭 절감되는 표준 공정입니다.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <Shield className="w-5 h-5 text-amber-400 mb-2" />
            <h3 className="font-bold text-xs text-white mb-1">300DPI & 안전 출혈 영역</h3>
            <p className="text-[11px] text-slate-400 leading-normal">
              재단 시 생길 수 있는 여백 오차를 방지하는 3mm Bleed 설정으로 제작 공장의 재작업 비율을 최소화합니다.
            </p>
          </div>
        </div>
      </article>

      {/* FAQ Accordion Section */}
      <article className="pt-6 border-t border-slate-800 space-y-4">
        <div className="flex items-center space-x-2">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-white">자주 묻는 질문 (FAQ)</h2>
        </div>

        <div className="space-y-2.5">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-4 py-3.5 text-left text-xs font-semibold text-white flex items-center justify-between hover:text-amber-300 transition-colors"
                >
                  <span className="flex items-center">
                    <span className="text-amber-400 font-mono mr-2">Q{idx + 1}.</span>
                    {faq.q}
                  </span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-amber-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-slate-300 border-t border-slate-800/60 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
};
