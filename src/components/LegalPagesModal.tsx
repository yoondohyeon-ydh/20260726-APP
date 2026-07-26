import React, { useState } from 'react';
import { ShieldCheck, FileText, Info, BookOpen, X, CheckCircle2, Lock, Sparkles, Scale } from 'lucide-react';

interface LegalPagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'privacy' | 'terms' | 'about' | 'guide';
}

export const LegalPagesModal: React.FC<LegalPagesModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'about',
}) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'about' | 'guide'>(defaultTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 my-8 animate-fadeIn">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">MerchCraft AI 정책 및 서비스 센터</h3>
              <p className="text-xs text-slate-400">Google AdSense 준수 항목 및 이용약관, 개인정보 처리방침</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-6 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('about')}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'about'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10'
                : 'bg-slate-950 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>서비스 소개 (About Us)</span>
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'guide'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10'
                : 'bg-slate-950 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>굿즈 인쇄 가이드</span>
          </button>

          <button
            onClick={() => setActiveTab('privacy')}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'privacy'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10'
                : 'bg-slate-950 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>개인정보 처리방침</span>
          </button>

          <button
            onClick={() => setActiveTab('terms')}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'terms'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10'
                : 'bg-slate-950 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>서비스 이용약관</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
          {/* ABOUT US TAB */}
          {activeTab === 'about' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <h4 className="text-sm font-bold text-amber-300 mb-2 flex items-center">
                  <Sparkles className="w-4 h-4 mr-1.5 text-amber-400" />
                  MerchCraft AI 소개
                </h4>
                <p>
                  MerchCraft AI는 크리에이터, 브랜드 및 기업 고객이 로고 이미지 하나만으로 
                  실사급 굿즈 목업을 제작하고, 300DPI 고해상도 인쇄용 파일과 공장 제출용 테크팩 스펙 시트를 
                  실시간으로 원스톱 생성할 수 있도록 지원하는 전문 AI 굿즈 스튜디오 어플리케이션입니다.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <h5 className="font-bold text-white text-xs mb-1">1. 실사 AI 목업 엔진</h5>
                  <p className="text-slate-400 text-[11px]">
                    Gemini AI 모델을 기반으로 주름, 가죽 질감, 음료용기 반사광 및 조명을 실제 촬영 사진처럼 자연스럽게 합성합니다.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <h5 className="font-bold text-white text-xs mb-1">2. 300DPI 인쇄용 파일 출력</h5>
                  <p className="text-slate-400 text-[11px]">
                    실제 실크스크린, DTG(Direct-To-Garment), 자수, 레이저 각인 공정에 적합하도록 안전 출혈 영역(3mm Bleed)이 적용된 고해상도 PNG를 생성합니다.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <h5 className="font-bold text-white text-xs mb-1">3. 테크팩(Tech Pack) 스펙 시트</h5>
                  <p className="text-slate-400 text-[11px]">
                    인쇄 위치, mm 및 inch 단위 물리적 배치 크기, Pantone 컬러 분석 및 세탁/제작 가이드라인이 포함된 스펙 문서를 즉시 PDF로 인쇄할 수 있습니다.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <h5 className="font-bold text-white text-xs mb-1">4. 전 제품 일괄 배치 미리보기</h5>
                  <p className="text-slate-400 text-[11px]">
                    티셔츠, 후드, 머그컵, 텀블러, 에코백, 에어팟 케이스, 모자, 스티커 등 다양한 상품 카테고리를 한눈에 비교하고 관리합니다.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PRINT GUIDE TAB */}
          {activeTab === 'guide' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <h4 className="text-sm font-bold text-amber-300 mb-2">실크스크린 vs DTG vs 자수 제작 가이드</h4>
                <p className="text-slate-400 mb-3">
                  굿즈 제작 시 인쇄 방식에 맞춰 그래픽 파일을 준비하면 최상의 인쇄 품질을 얻을 수 있습니다.
                </p>

                <div className="space-y-3">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="font-bold text-amber-400 block text-xs">DTG (Direct-To-Garment 디지털 직접 인쇄)</span>
                    <p className="text-[11px] text-slate-300 mt-1">
                      다채로운 색상과 그라데이션 표현에 적합합니다. 배경이 투명한 PNG 파일과 300DPI 이상의 해상도가 필수적입니다.
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="font-bold text-amber-400 block text-xs">실크스크린 (Screen Printing)</span>
                    <p className="text-[11px] text-slate-300 mt-1">
                      대량 생산 시 가장 경제적입니다. 색상 분판 작업이 필요하며 Pantone 스팟 컬러 매칭을 추천합니다.
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="font-bold text-amber-400 block text-xs">컴퓨터 자수 (Embroidery)</span>
                    <p className="text-[11px] text-slate-300 mt-1">
                      볼캡 모자나 자켓에 고급스러운 입체감을 줍니다. 선 두께가 최소 1mm 이상 유지되어야 펀칭 박음질이 깔끔하게 표현됩니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PRIVACY POLICY TAB */}
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="text-sm font-bold text-white">개인정보 처리방침 (Privacy Policy)</h4>
                <p className="text-[11px] text-slate-400">최종 수정일: 2026년 7월 26일</p>

                <p>
                  MerchCraft AI(이하 '회사' 또는 '서비스')는 이용자의 개인정보 보호를 매우 중요시하며, 
                  「개인정보 보호법」 및 관련 법령을 준수하고 있습니다. 본 개인정보 처리방침은 이용자의 개인정보가 
                  어떠한 목적과 방식으로 수집·이용되고 있으며 개인정보 보호를 위해 어떠한 조치가 취해지고 있는지 알려드립니다.
                </p>

                <div className="space-y-2">
                  <h5 className="font-bold text-amber-300 text-xs">1. 수집하는 개인정보 항목 및 방법</h5>
                  <p>
                    - 제휴/문의 시: 회사/브랜드명, 담당자 성함, 이메일 주소, 연락처, 문의 내용<br />
                    - 서비스 이용 과정에서 자동으로 생성되는 정보: 접속 IP 정보, 쿠키(Cookie), 접속 기기 및 브라우저 정보
                  </p>

                  <h5 className="font-bold text-amber-300 text-xs">2. 쿠키(Cookie)의 사용 및 Google AdSense 정책 안내</h5>
                  <p className="text-slate-300 bg-slate-900 p-3 rounded-xl border border-slate-800">
                    본 웹사이트는 Google AdSense를 포함한 타사 광고 서비스를 이용할 수 있습니다.<br />
                    - Google을 포함한 타사 판매자는 쿠키를 사용하여 이용자의 이전 웹사이트 방문 기록을 바탕으로 맞춤형 광고를 게재합니다.<br />
                    - Google의 DART 쿠키 사용을 통해 Google 및 파트너사는 이용자의 본 사이트 및 다른 인터넷 사이트 방문을 기반으로 맞춤 광고를 제공할 수 있습니다.<br />
                    - 이용자는 <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">Google 광고 설정</a>을 방문하여 맞춤형 광고 수신을 거부할 수 있습니다.
                  </p>

                  <h5 className="font-bold text-amber-300 text-xs">3. 로고 업로드 및 데이터 보안</h5>
                  <p>
                    이용자가 굿즈 목업 생성을 위해 업로드하는 이미지 및 로고 파일은 브라우저 세션 및 AI 목업 합성 목적으로만 일시 처리되며, 타인에게 무단 공개되거나 타 목적으로 이용되지 않습니다.
                  </p>

                  <h5 className="font-bold text-amber-300 text-xs">4. 개인정보의 보유 및 파기</h5>
                  <p>
                    제휴 문의 데이터는 수집 및 이용 목적이 달성된 후(문의 처리 완료 후 3개월) 지체 없이 파기합니다.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TERMS OF SERVICE TAB */}
          {activeTab === 'terms' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="text-sm font-bold text-white">서비스 이용약관 (Terms of Service)</h4>

                <div className="space-y-2">
                  <h5 className="font-bold text-amber-300 text-xs">제1조 (목적)</h5>
                  <p>
                    본 약관은 MerchCraft AI가 제공하는 AI 굿즈 목업 및 인쇄 스펙 시트 생성 서비스의 이용조건 및 절차에 관한 사항을 규정함을 목적으로 합니다.
                  </p>

                  <h5 className="font-bold text-amber-300 text-xs">제2조 (지적재산권 및 사용 권한)</h5>
                  <p>
                    1. 이용자가 서비스에 업로드한 로고 및 그래픽에 대한 상표권, 저작권 등 모든 지적재산권은 이용자 본인에게 있습니다.<br />
                    2. 타인의 저작권이나 상표권을 침해하는 이미지 업로드로 인해 발생하는 모든 법적 책임은 이용자에게 있습니다.<br />
                    3. 본 서비스를 통해 생성된 고해상도 인쇄용 PNG 및 테크팩 시트는 이용자가 상업적 굿즈 제작 및 판매 목적으로 자유롭게 활용할 수 있습니다.
                  </p>

                  <h5 className="font-bold text-amber-300 text-xs">제3조 (면책 조항)</h5>
                  <p>
                    AI 생성 목업 결과물은 인쇄 공정 및 모니터 해상도 환경에 따라 실제 제작물과 미세한 색상 차이가 발생할 수 있으며, 최종 대량 양산 전 샘플 제작을 권장합니다.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-500">Google AdSense Publisher Policy Compliant</span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
