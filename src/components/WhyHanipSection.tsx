import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG, LIFESTYLE_IMAGE } from '../data/brandData';

export const WhyHanipSection: React.FC = () => {
  return (
    <section id="brand" className="scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 bg-[#0B1016] text-[#f5f2ed] border-t border-[#f5f2ed]/10 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header Eyebrow */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-sans tracking-[0.4em] uppercase text-[#f5f2ed]/50 block mb-3">
            01 / BRAND COMMITMENT
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#f5f2ed] font-light leading-tight whitespace-pre-line tracking-tight">
            {BRAND_CONFIG.whyCopyHeader}
          </h2>
          <div className="w-12 h-[1px] bg-[#f5f2ed]/30 mx-auto mt-6" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Narrative */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-6 text-[#f5f2ed]/80 font-light text-base sm:text-lg leading-relaxed whitespace-pre-line font-sans">
              <p>{BRAND_CONFIG.whyCopyBody}</p>
            </div>

            {/* Core Slogan Quote Box */}
            <div className="p-8 bg-[#0f1722]/80 border border-amber-300/30 rounded-3xl shadow-[0_0_25px_rgba(251,191,36,0.08)] relative">
              <div className="absolute -top-3 left-6 px-4 py-0.5 bg-gradient-to-r from-[#f5f2ed] to-amber-100 border border-amber-300/80 text-[#0B1016] font-sans text-[10px] tracking-widest font-medium uppercase rounded-full shadow-md">
                HANIP SLOGAN
              </div>
              <p className="font-serif text-xl sm:text-2xl text-[#f5f2ed] font-light leading-snug tracking-wide italic">
                &quot;{BRAND_CONFIG.whyCopyHighlight}&quot;
              </p>
            </div>

            {/* Key Differentiators List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3 p-5 bg-[#0f1722]/60 border border-amber-300/20 rounded-2xl">
                <CheckCircle2 className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-[#f5f2ed] font-medium text-sm font-sans">백화점 등급의 엄격한 규격</h4>
                  <p className="text-[#f5f2ed]/60 text-xs mt-1 font-sans">지름 18mm 이상의 상위 대과 및 은백색 분가루 유지 과실만 엄선</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-5 bg-[#0f1722]/60 border border-amber-300/20 rounded-2xl">
                <ShieldCheck className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-[#f5f2ed] font-medium text-sm font-sans">콜드체인 저온 보존</h4>
                  <p className="text-[#f5f2ed]/60 text-xs mt-1 font-sans">새벽 당일 수확 후 2시간 내 저온 예냉으로 탱글한 식감 완전 유지</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Image Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-amber-300/30 shadow-2xl group">
              <img
                src={LIFESTYLE_IMAGE}
                alt="HANIP Luxury Table Experience"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1016] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#0B1016]/90 backdrop-blur-md border border-amber-300/20 rounded-2xl">
                <div className="flex items-center space-x-2 text-amber-300 text-[10px] font-sans uppercase tracking-widest mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>PREMIUM SELECTION</span>
                </div>
                <p className="text-[#f5f2ed]/80 text-xs font-light font-sans">
                  단순한 농산물이 아닌, 식탁의 품격을 높이는 미식의 가치를 선물합니다.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
