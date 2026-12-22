import React from 'react';
import { Store, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B1016] border-t border-[#f5f2ed]/10 text-[#f5f2ed]/60 py-16 text-xs font-light font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full border border-amber-300/50 bg-[#0f1722] flex items-center justify-center text-[#f5f2ed] font-serif text-sm">
                葉
              </div>
              <span className="font-serif text-xl font-normal tracking-widest text-[#f5f2ed]">
                한잎 HANIP
              </span>
            </div>
            <p className="text-[#f5f2ed]/70 leading-relaxed max-w-sm">
              백화점에서 발견한 감동을 그대로, 집에 돌아와서도 다시 찾게 되는 대한민국 최상급 프리미엄 대과 블루베리 브랜드.
            </p>
            <div className="text-[11px] text-amber-300">
              © 2026 HANIP PREMIUM BLUEBERRY. ALL RIGHTS RESERVED.
            </div>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-[#f5f2ed] uppercase tracking-wider font-medium mb-3">
              CUSTOMER SUPPORT &amp; CONSULTATION
            </h4>
            <div className="flex items-center space-x-2 text-[#f5f2ed]/90">
              <Phone className="w-4 h-4 text-amber-300" />
              <span className="font-medium text-sm">1588-8920 (한잎 전담 고객센터)</span>
            </div>
            <p className="text-[11px] text-[#f5f2ed]/50">평일 09:00 ~ 18:00 (주말 및 공휴일 휴무)</p>
            <div className="flex items-center space-x-2 text-[#f5f2ed]/90 pt-1">
              <Mail className="w-4 h-4 text-amber-300" />
              <span>contact@hanip.kr</span>
            </div>
          </div>

          {/* Guarantee Badges */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[#f5f2ed] uppercase tracking-wider font-medium mb-3">
              QUALITY GUARANTEE
            </h4>
            <div className="p-4 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20 space-y-1">
              <div className="flex items-center space-x-1.5 text-amber-300 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>100% 품질 보장제</span>
              </div>
              <p className="text-[11px] text-[#f5f2ed]/60">
                배송 중 과실 손상 시 100% 재배송 또는 환불을 보증합니다.
              </p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-[#f5f2ed]/10 text-[11px] text-[#f5f2ed]/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>주식회사 한잎 | 사업자등록번호: 220-88-91823 | 통신판매업신고: 2026-서울강남-0182호</p>
          <div className="flex space-x-4">
            <a href="#brand" className="hover:text-[#f5f2ed] transition-colors">이용약관</a>
            <a href="#brand" className="hover:text-[#f5f2ed] transition-colors">개인정보처리방침</a>
            <a href="#brand" className="hover:text-[#f5f2ed] transition-colors">기업 납품 문의</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
