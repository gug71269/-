import React from 'react';
import { X, ExternalLink, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';

interface StoreSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDirectShop: () => void;
}

export const StoreSelectorModal: React.FC<StoreSelectorModalProps> = ({
  isOpen,
  onClose,
  onSelectDirectShop
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#0B1016] border border-amber-300/30 text-[#f5f2ed] p-6 sm:p-8 shadow-2xl rounded-3xl space-y-6 font-sans">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-[#0f1722] border border-amber-300/40 text-[#f5f2ed]/70 hover:text-white cursor-pointer transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-amber-300">
            HANIP OFFICIAL SHOPPING CHANNELS
          </span>
          <h2 className="font-serif text-2xl font-normal text-[#f5f2ed]">
            어디서 구매하시겠어요?
          </h2>
          <p className="text-[#f5f2ed]/70 text-xs font-light">
            한잎 공식 온라인몰 및 인증 제휴 공식 채널에서 만나실 수 있습니다.
          </p>
        </div>

        {/* Store Options List */}
        <div className="space-y-3">
          
          {/* Option 1: HANIP Official Direct Mall */}
          <button
            onClick={() => {
              onSelectDirectShop();
              onClose();
            }}
            className="w-full p-5 rounded-2xl bg-[#0f1722] border border-amber-300/60 hover:border-amber-300 text-left transition-all shadow-lg flex items-center justify-between group cursor-pointer"
          >
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-serif font-normal text-[#f5f2ed] text-base">한잎 공식 자사몰</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-300 text-[#0B1016] font-medium text-[9px] uppercase">
                  RECOMMENDED
                </span>
              </div>
              <p className="text-xs text-[#f5f2ed]/70 font-light">
                당일 새벽 수확 산지 직송 + 1:1 전담 메시지 카드 &amp; 전용 콜드체인 우선 배송
              </p>
            </div>
            <ShoppingBag className="w-5 h-5 text-amber-300 group-hover:translate-x-1 transition-transform shrink-0 ml-3" />
          </button>

          {/* Option 2: Naver Smartstore */}
          <a
            href="https://smartstore.naver.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full p-5 rounded-2xl bg-[#0f1722]/60 border border-amber-300/20 hover:border-amber-300/40 text-left transition-all flex items-center justify-between group"
          >
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-[#f5f2ed] text-sm">NAVER SMARTSTORE</span>
                <span className="text-[10px] text-amber-300">네이버페이 구매</span>
              </div>
              <p className="text-xs text-[#f5f2ed]/60 font-light">
                네이버 브랜드 스토어 한잎 공식몰 (N페이 포인트 적립)
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#f5f2ed]/40 group-hover:text-[#f5f2ed] transition-colors shrink-0 ml-3" />
          </a>

          {/* Option 3: Coupang */}
          <a
            href="https://www.coupang.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full p-5 rounded-2xl bg-[#0f1722]/60 border border-amber-300/20 hover:border-amber-300/40 text-left transition-all flex items-center justify-between group"
          >
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-[#f5f2ed] text-sm">COUPANG</span>
                <span className="text-[10px] text-amber-300">로켓프레시 신선배송</span>
              </div>
              <p className="text-xs text-[#f5f2ed]/60 font-light">
                쿠팡 브랜드관 내 한잎 프리미엄 대과관
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#f5f2ed]/40 group-hover:text-[#f5f2ed] transition-colors shrink-0 ml-3" />
          </a>

        </div>

        {/* Security Note */}
        <div className="p-3.5 rounded-2xl bg-[#0f1722] border border-amber-300/20 text-center text-[11px] text-[#f5f2ed]/60 flex items-center justify-center space-x-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
          <span>모든 채널에서 동일한 한잎 엄격 선별 당일 수확 대과 품질을 보장합니다.</span>
        </div>

      </div>
    </div>
  );
};
