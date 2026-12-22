import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, Heart, Sparkles, Send, CheckCircle, Package, Calendar } from 'lucide-react';
import { BRAND_CONFIG, GIFT_IMAGE, DEFAULT_HARVEST_SEASONS } from '../data/brandData';

interface GiftSectionProps {
  onSelectGiftProduct: (giftOption: string, message: string, harvestSeason?: string) => void;
}

export const GiftSection: React.FC<GiftSectionProps> = ({ onSelectGiftProduct }) => {
  const [selectedAudience, setSelectedAudience] = useState<'family' | 'thanks' | 'special'>('thanks');
  const [selectedWrapping, setSelectedWrapping] = useState<'wooden' | 'holiday' | 'standard'>('wooden');
  const [customMessage, setCustomMessage] = useState('소중한 분께 감사의 마음을 담아 한잎 프리미엄 블루베리를 전합니다.');

  const audiences = [
    { id: 'family', label: 'FOR FAMILY', kr: '가족에게', desc: '사랑하는 가족을 위한 귀한 건강 과실' },
    { id: 'thanks', label: 'FOR THANKS', kr: '감사의 마음을', desc: '은사, 비즈니스 파트너, 감사를 전할 분께' },
    { id: 'special', label: 'FOR SPECIAL DAY', kr: '특별한 날', desc: '기념일 및 소중한 연인을 위한 백화점급 스페셜 선물' }
  ];

  const wrappings = [
    {
      id: 'wooden',
      name: '프리미엄 목함 & 보자기 포장',
      priceText: '+₩10,000 (로열 프레스티지 포함)',
      desc: '천연 오동나무 지함 박스 + 수제 은은한 비단 노리개 보자기 포장',
      recommended: true
    },
    {
      id: 'holiday',
      name: '명절 특별 세트 포장',
      priceText: '+₩5,000',
      desc: '품격 있는 음각 금박 지함 박스 + 감사 문구 리본 래핑',
      recommended: false
    },
    {
      id: 'standard',
      name: '한잎 기본 에어 충격 완충 포장',
      priceText: '무료',
      desc: '과실의 탱글함을 지켜주는 신선 콜드체인 에어쿠션 기본 팩',
      recommended: false
    }
  ];

  return (
    <section id="gift" className="scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 bg-[#0B1016] text-[#f5f2ed] border-t border-[#f5f2ed]/10 relative overflow-hidden">
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-950/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-sans tracking-[0.4em] uppercase text-[#f5f2ed]/50 block mb-3">
            04 / GIFT EXPERIENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight text-[#f5f2ed] tracking-tight mb-4">
            {BRAND_CONFIG.giftSlogan}
          </h2>
          <p className="text-[#f5f2ed]/80 font-light text-sm sm:text-base leading-relaxed whitespace-pre-line mb-6 font-sans">
            {BRAND_CONFIG.giftBody}
          </p>
          <div className="inline-block px-6 py-2.5 rounded-full bg-[#0f1722] border border-amber-300/40 text-[#f5f2ed] font-serif text-sm font-light shadow-xl">
            &quot;{BRAND_CONFIG.giftHighlight}&quot;
          </div>
        </div>

        {/* Target Audience Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16 font-sans">
          {audiences.map((aud) => (
            <button
              key={aud.id}
              onClick={() => setSelectedAudience(aud.id as any)}
              className={`p-6 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                selectedAudience === aud.id
                  ? 'bg-[#0f1722] border-amber-300/80 text-[#f5f2ed] shadow-[0_0_20px_rgba(251,191,36,0.12)]'
                  : 'bg-[#0f1722]/40 border-[#f5f2ed]/10 text-[#f5f2ed]/60 hover:border-amber-300/40'
              }`}
            >
              <span className="text-[10px] text-amber-300 tracking-widest block mb-1 uppercase font-medium">
                {aud.label}
              </span>
              <h3 className="font-serif text-xl font-normal mb-1">{aud.kr}</h3>
              <p className="text-xs text-[#f5f2ed]/60 font-light">{aud.desc}</p>
            </button>
          ))}
        </div>

        {/* Gift Packaging Customizer Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#0f1722]/90 border border-amber-300/30 rounded-3xl p-8 sm:p-12 shadow-2xl">
          
          {/* Left Gift Packaging Visual */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-amber-300/20 shadow-2xl group">
            <img
              src={GIFT_IMAGE}
              alt="HANIP Royal Prestige Wooden Gift Packaging"
              referrerPolicy="no-referrer"
              className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1016] via-[#0B1016]/30 to-transparent" />
            
            <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#0B1016]/90 border border-amber-300/60 text-amber-300 text-xs font-sans flex items-center space-x-1.5 shadow-md">
              <Gift className="w-3.5 h-3.5" />
              <span>백화점 스페셜 각인 오동나무 지함</span>
            </div>

            {/* Custom Message Card Live Overlay Preview */}
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-[#0B1016]/90 backdrop-blur-md border border-amber-300/30 shadow-2xl font-sans">
              <div className="flex items-center justify-between text-xs text-amber-300 uppercase mb-2">
                <span>HANIP MESSAGE CARD PREVIEW</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <p className="font-serif text-[#f5f2ed] text-sm italic leading-relaxed">
                &quot;{customMessage || '메시지를 작성해 주세요.'}&quot;
              </p>
            </div>
          </div>

          {/* Right Packaging Selection & Card Form */}
          <div className="lg:col-span-6 space-y-8 font-sans">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-amber-300 block mb-1">
                CUSTOM GIFT OPTION
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#f5f2ed]">
                선물 포장 및 메시지 구성
              </h3>
              <p className="text-[#f5f2ed]/70 text-xs sm:text-sm font-light mt-1">
                받으시는 분의 품격에 맞춰 포장 방식과 메시지 카드를 커스텀할 수 있습니다.
              </p>
            </div>

            {/* Harvest Season Variety Notice Box (Read-only) */}
            <div className="p-4 rounded-2xl bg-[#0B1016]/90 border border-amber-300/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-4 h-4 text-amber-300" />
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    수확시기별 블루베리 구성 안내
                  </span>
                </div>
                <span className="text-[10px] text-amber-300/90 font-medium bg-amber-300/20 px-2 py-0.5 rounded-full border border-amber-300/40">
                  제철 과실 자동 구성
                </span>
              </div>

              <p className="text-[11px] text-[#f5f2ed]/80 leading-relaxed font-light">
                한잎 로열 프레스티지 선물세트는 재배/수확 시기별로 가장 맛과 크기가 뛰어난 대표 품종(드래퍼, 메가블루, 리버티)으로 엄선됩니다. 주문 당일 새벽 농원에서 수확한 100% 최상급 특대과로 신선하게 구성되어 발송됩니다.
              </p>

              <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-[#f5f2ed]/10 text-center">
                <div className="p-2 rounded-xl bg-[#0B1016] border border-amber-300/20">
                  <span className="text-[9px] text-amber-300 font-bold block">6월 중~말</span>
                  <span className="text-[10px] text-[#f5f2ed] font-medium block">한잎 드래퍼</span>
                </div>
                <div className="p-2 rounded-xl bg-[#0B1016] border border-amber-300/20">
                  <span className="text-[9px] text-amber-300 font-bold block">6월 말~7월 초</span>
                  <span className="text-[10px] text-[#f5f2ed] font-medium block">한잎 메가블루</span>
                </div>
                <div className="p-2 rounded-xl bg-[#0B1016] border border-amber-300/20">
                  <span className="text-[9px] text-amber-300 font-bold block">7월 초~중순</span>
                  <span className="text-[10px] text-[#f5f2ed] font-medium block">한잎 리버티</span>
                </div>
              </div>
            </div>

            {/* Packaging Option Radio Cards */}
            <div className="space-y-3">
              {wrappings.map((wrap) => (
                <button
                  key={wrap.id}
                  onClick={() => setSelectedWrapping(wrap.id as any)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between transition-all cursor-pointer ${
                    selectedWrapping === wrap.id
                      ? 'bg-[#0B1016] border-amber-300/80 text-[#f5f2ed] shadow-md'
                      : 'bg-[#0B1016]/40 border-[#f5f2ed]/10 text-[#f5f2ed]/60 hover:border-amber-300/30'
                  }`}
                >
                  <div className="space-y-1 pr-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-sm text-[#f5f2ed]">{wrap.name}</span>
                      {wrap.recommended && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-300 text-[#0B1016] font-bold text-[9px] uppercase">
                          BEST
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#f5f2ed]/60 font-light">{wrap.desc}</p>
                  </div>
                  <span className="text-xs text-amber-300 font-medium shrink-0">
                    {wrap.priceText}
                  </span>
                </button>
              ))}
            </div>

            {/* Custom Message Input */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#f5f2ed]/80 tracking-wider uppercase block">
                메시지 카드 동봉 (최대 100자)
              </label>
              <textarea
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                maxLength={100}
                rows={3}
                placeholder="받으시는 분께 전할 고품격 메시지를 적어주세요."
                className="w-full px-4 py-3 rounded-2xl bg-[#0B1016] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300 transition-colors resize-none"
              />
            </div>

            {/* Action CTA */}
            <button
              onClick={() => onSelectGiftProduct(selectedWrapping, customMessage, '주문 당일 산지 최상급 제철 수확 과실')}
              className="w-full py-4 rounded-full border-2 border-amber-300/80 bg-gradient-to-r from-[#f5f2ed] via-amber-100 to-[#f5f2ed] text-[#0B1016] hover:brightness-105 text-xs font-medium tracking-[0.25em] uppercase transition-all shadow-[0_0_25px_rgba(251,191,36,0.25)] flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Gift className="w-4 h-4" />
              <span>선물 세트 보러 가기 &amp; 주문하기</span>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
