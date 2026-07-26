import React, { useState } from 'react';
import { Send, Building2, User, Mail, Phone, MessageSquare, CheckCircle2, AlertCircle, X, Handshake, Sparkles } from 'lucide-react';

interface PartnershipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PartnershipModal: React.FC<PartnershipModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    category: '브랜드 콜라보레이션',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formspree.io/f/mrenovnw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          '회사/브랜드명': formData.company,
          '담당자명': formData.name,
          '이메일': formData.email,
          '연락처': formData.phone,
          '제휴/문의 유형': formData.category,
          '문의 내용': formData.message,
          _subject: `[MerchCraft AI] 제휴 문의 - ${formData.company || formData.name}`,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          company: '',
          name: '',
          email: '',
          phone: '',
          category: '브랜드 콜라보레이션',
          message: '',
        });
      } else {
        const data = await response.json();
        if (data.errors && data.errors.length > 0) {
          setErrorMessage(data.errors.map((err: any) => err.message).join(', '));
        } else {
          setErrorMessage('전송에 실패했습니다. 잠시 후 다시 시도해주세요.');
        }
        setStatus('error');
      }
    } catch (err) {
      console.error('Formspree submit error:', err);
      setErrorMessage('네트워크 오류가 발생했습니다. 인터넷 연결을 확인해주세요.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 my-8 animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <Handshake className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">제휴 및 B2B 문의</h3>
              <p className="text-xs text-slate-400">MerchCraft AI와의 비즈니스 협력 및 대량 제작 문의</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
            id="close-partnership-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success State View */}
        {status === 'success' ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white">제휴 문의가 접수되었습니다!</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
              작성해주신 제휴 문의 내용을 확인 후, 담당자가 빠른 시일 내에 기재해주신 이메일 또는 연락처로 답변드리겠습니다.
            </p>
            <div className="pt-4 flex justify-center space-x-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
              >
                추가 문의하기
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20"
              >
                닫기
              </button>
            </div>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleSubmit} className="space-y-4">
            {status === 'error' && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
                <span>{errorMessage || '오류가 발생했습니다.'}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Company / Brand Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center space-x-1">
                  <Building2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>회사 / 브랜드명 <span className="text-amber-400">*</span></span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: Merch Studio Inc."
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center space-x-1">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>담당자 성함 <span className="text-amber-400">*</span></span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 홍길동 팀장"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  <span>이메일 주소 <span className="text-amber-400">*</span></span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="partner@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>연락처</span>
                </label>
                <input
                  type="tel"
                  placeholder="010-0000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>제휴 및 문의 분야</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500 transition-colors"
              >
                <option value="브랜드 콜라보레이션">브랜드 콜라보레이션 (Brand Collaboration)</option>
                <option value="B2B 대량 굿즈 제작">B2B 대량 굿즈 제작 및 대량 납품</option>
                <option value="솔루션 및 API 연동">AI 목업 솔루션 및 API 제휴</option>
                <option value="기타 제휴 및 일반 문의">기타 제휴 및 일반 문의</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center space-x-1">
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                <span>문의 내용 <span className="text-amber-400">*</span></span>
              </label>
              <textarea
                required
                rows={4}
                placeholder="제휴 목적, 수량, 희망 일정 등 상세 내용을 자유롭게 적어주세요."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
              >
                취소
              </button>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{status === 'submitting' ? '전송 중...' : '제휴 문의 보내기'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
