import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { BRAND_CONFIG, HERO_IMAGE } from '../data/brandData';

interface HeroProps {
  onShopClick: () => void;
  onConsultClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick, onConsultClick }) => {
  return (
    <section id="hero" className="scroll-mt-20 sm:scroll-mt-24 relative min-h-screen bg-[#0B1016] text-[#f5f2ed] flex flex-col justify-between overflow-hidden pt-20">
      
      {/* Background Macro Imagery with Blueberry Bloom Effect */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40 pointer-events-none">
        <div className="w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] blueberry-bloom rounded-full relative">
          <div className="absolute inset-0 dust-effect rounded-full"></div>
        </div>
      </div>

      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="HANIP Ultra Macro Premium Blueberry"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-25 scale-105 transform hover:scale-100 transition-transform duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1016] via-[#0B1016]/60 to-transparent" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#0B1016]/50 to-[#0B1016]" />
      </div>

      {/* Side Vertical Metadata (Sophisticated Dark signature layout) */}
      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 vertical-text font-sans text-[10px] tracking-[0.4em] text-[#f5f2ed]/40 uppercase z-10 select-none">
        Draper &bull; Liberty &bull; Mega Blue
      </div>

      <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 vertical-text font-sans text-[10px] tracking-[0.4em] text-[#f5f2ed]/40 uppercase z-10 select-none">
        Born in nature, Selected by Hanip
      </div>

      {/* Hero Content Box */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex-1 flex flex-col items-center justify-center py-16 sm:py-24">
        
        {/* Brand Tagline Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 text-[#f5f2ed]/70 font-sans text-xs tracking-[0.5em] uppercase flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300/80" />
          <span>{BRAND_CONFIG.tagline}</span>
        </motion.div>

        {/* Main Slogan Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-5xl sm:text-7xl lg:text-8xl font-light leading-tight mb-8 text-[#f5f2ed] tracking-wide"
        >
          크게 자란 한 알,<br />
          <span className="italic font-serif text-amber-200/90">깊게 남는 한입.</span>
        </motion.h1>

        {/* Sub Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-xl text-base sm:text-lg font-light text-[#f5f2ed]/80 mb-12 leading-relaxed tracking-wide font-sans"
        >
          모든 블루베리가 같은 블루베리는 아닙니다.<br />
          우리가 고르는 기준은 &apos;판매할 수 있는가&apos;가 아니라<br />
          &apos;한잎의 이름을 걸 수 있는가&apos;입니다.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8"
        >
          <button
            onClick={onShopClick}
            className="rounded-full border-2 border-amber-300/80 bg-gradient-to-r from-[#f5f2ed] via-amber-100 to-[#f5f2ed] text-[#0B1016] px-10 py-4 font-sans text-xs tracking-[0.25em] font-medium hover:brightness-105 transition-all shadow-[0_0_25px_rgba(251,191,36,0.25)] hover:shadow-[0_0_35px_rgba(251,191,36,0.45)] flex items-center space-x-3 cursor-pointer group"
          >
            <span>SHOP BLUEBERRY</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onConsultClick}
            className="rounded-full border border-amber-300/70 bg-[#0f1722]/80 text-[#f5f2ed] hover:border-amber-300 hover:bg-amber-400/15 hover:text-amber-200 font-sans text-xs tracking-[0.2em] uppercase px-8 py-4 transition-all shadow-[0_0_15px_rgba(251,191,36,0.1)] cursor-pointer"
          >
            상담 및 대량 주문 문의
          </button>
        </motion.div>
      </div>

      {/* Bottom Feature Bar (Design Theme Standard with Curved Accent) */}
      <div className="relative z-20 pb-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto border border-amber-300/20 rounded-3xl py-6 px-6 sm:px-10 bg-[#0f1722]/80 backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-sans text-stone-200">
            <div className="flex flex-col gap-1 border-r border-[#f5f2ed]/10 pr-4">
              <span className="text-[10px] tracking-[0.25em] text-amber-300/80 uppercase">01. Selection</span>
              <span className="text-sm sm:text-base italic font-serif text-[#f5f2ed]">압도적인 크기 (18mm+)</span>
            </div>
            <div className="flex flex-col gap-1 md:border-r border-[#f5f2ed]/10 pr-4">
              <span className="text-[10px] tracking-[0.25em] text-amber-300/80 uppercase">02. Texture</span>
              <span className="text-sm sm:text-base italic font-serif text-[#f5f2ed]">탄탄하고 아삭한 과육</span>
            </div>
            <div className="flex flex-col gap-1 border-r border-[#f5f2ed]/10 pr-4">
              <span className="text-[10px] tracking-[0.25em] text-amber-300/80 uppercase">03. Flavor</span>
              <span className="text-sm sm:text-base italic font-serif text-[#f5f2ed]">짙은 블루베리 아로마</span>
            </div>
            <div className="flex flex-col gap-1 justify-center">
              <span className="text-[10px] tracking-[0.25em] text-amber-300/80 uppercase">04. Gift</span>
              <button onClick={onShopClick} className="text-xs sm:text-sm italic font-serif text-left underline underline-offset-4 text-amber-200/90 hover:text-white transition-colors cursor-pointer">
                프리미엄 패키지 보기
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

