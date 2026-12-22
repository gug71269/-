import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VARIETIES } from '../data/brandData';
import { Variety, VarietyId } from '../types';
import { Sparkles, ArrowRight, ShieldAlert, Award } from 'lucide-react';

interface VarietiesSectionProps {
  onSelectVarietyProduct: (varietyId: VarietyId) => void;
}

export const VarietiesSection: React.FC<VarietiesSectionProps> = ({ onSelectVarietyProduct }) => {
  const [activeVarietyId, setActiveVarietyId] = useState<VarietyId>('draper');

  const activeVariety = VARIETIES.find((v) => v.id === activeVarietyId) || VARIETIES[0];

  return (
    <section id="blueberry" className="scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 bg-[#0B1016] text-[#f5f2ed] border-t border-[#f5f2ed]/10 relative overflow-hidden">
      
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-radial from-blue-950/20 via-transparent to-[#0B1016] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#f5f2ed]/10 pb-8">
          <div>
            <span className="text-[11px] font-sans tracking-[0.4em] uppercase text-[#f5f2ed]/50 block mb-2">
              02 / OUR BLUEBERRIES
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#f5f2ed]">
              품종의 가치
            </h2>
          </div>
          <p className="text-[#f5f2ed]/70 text-xs sm:text-sm font-light max-w-md mt-4 md:mt-0 tracking-wide font-sans">
            한잎이 엄선한 세 가지 프리미엄 대과 품종. 맛과 식감, 크기의 완벽한 조화를 선사합니다.
          </p>
        </div>

        {/* Variety Selection Tabs */}
        <div className="flex space-x-2 sm:space-x-4 mb-12 overflow-x-auto pb-2 scrollbar-none">
          {VARIETIES.map((v, idx) => {
            const isActive = v.id === activeVarietyId;
            return (
              <button
                key={v.id}
                onClick={() => setActiveVarietyId(v.id)}
                className={`flex-1 min-w-[200px] p-5 rounded-2xl border text-left transition-all duration-300 relative cursor-pointer ${
                  isActive
                    ? 'bg-[#0f1722] border-amber-300/80 text-[#f5f2ed] shadow-[0_0_20px_rgba(251,191,36,0.12)]'
                    : 'bg-[#0f1722]/40 border-[#f5f2ed]/10 text-[#f5f2ed]/60 hover:border-amber-300/40 hover:text-[#f5f2ed]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-amber-300">
                    0{idx + 1}. {v.englishName}
                  </span>
                  {isActive && <Award className="w-4 h-4 text-amber-300" />}
                </div>
                <h3 className="font-serif text-xl font-normal tracking-wide">{v.name}</h3>
                <p className="text-xs text-[#f5f2ed]/60 mt-1 line-clamp-1 font-sans">{v.averageSize}</p>
              </button>
            );
          })}
        </div>

        {/* Active Variety High-Impact Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeVariety.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#0f1722]/90 border border-amber-300/30 rounded-3xl p-6 sm:p-10 shadow-2xl"
          >
            {/* Left Big Visual Image */}
            <div className="lg:col-span-6 relative overflow-hidden rounded-2xl group border border-amber-300/20">
              <img
                src={activeVariety.image}
                alt={activeVariety.name}
                referrerPolicy="no-referrer"
                className="w-full h-[380px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1016] via-transparent to-transparent opacity-70" />
              
              <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#0B1016]/90 backdrop-blur-md border border-amber-300/60 text-amber-300 text-xs font-sans">
                평균 과실 크기: {activeVariety.averageSize}
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-sans tracking-widest text-amber-300 uppercase block mb-1">
                  VARIETY HIGHLIGHT
                </span>
                <p className="font-serif text-lg font-normal text-[#f5f2ed]">
                  {activeVariety.tagline}
                </p>
              </div>
            </div>

            {/* Right Detailed Variety Specs & Radar */}
            <div className="lg:col-span-6 space-y-6 font-sans">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-amber-300 block mb-1">
                  {activeVariety.englishName}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#f5f2ed]">
                  {activeVariety.name}
                </h3>
                <p className="text-[#f5f2ed]/80 text-sm font-light mt-3 leading-relaxed">
                  {activeVariety.description}
                </p>
              </div>

              {/* Flavor Profile Bars */}
              <div className="space-y-4 pt-2 bg-[#0B1016]/60 p-5 rounded-2xl border border-amber-300/20">
                <h4 className="text-xs font-medium tracking-wider text-[#f5f2ed] uppercase">
                  과실 미식 프로필 (Flavor Index)
                </h4>

                {/* Firmness */}
                <div>
                  <div className="flex justify-between text-xs text-[#f5f2ed]/80 mb-1">
                    <span>식감 / 조직감 (Firmness)</span>
                    <span className="text-amber-300 font-medium">{activeVariety.firmness} / 10</span>
                  </div>
                  <div className="h-1.5 bg-[#f5f2ed]/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-300 rounded-full transition-all duration-500"
                      style={{ width: `${activeVariety.firmness * 10}%` }}
                    />
                  </div>
                </div>

                {/* Sweetness */}
                <div>
                  <div className="flex justify-between text-xs text-[#f5f2ed]/80 mb-1">
                    <span>당도 (Sweetness)</span>
                    <span className="text-amber-300 font-medium">{activeVariety.sweetness} / 10</span>
                  </div>
                  <div className="h-1.5 bg-[#f5f2ed]/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-300 rounded-full transition-all duration-500"
                      style={{ width: `${activeVariety.sweetness * 10}%` }}
                    />
                  </div>
                </div>

                {/* Aroma */}
                <div>
                  <div className="flex justify-between text-xs text-[#f5f2ed]/80 mb-1">
                    <span>과향 / 아로마 (Aroma)</span>
                    <span className="text-amber-300 font-medium">{activeVariety.aroma} / 10</span>
                  </div>
                  <div className="h-1.5 bg-[#f5f2ed]/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-300 rounded-full transition-all duration-500"
                      style={{ width: `${activeVariety.aroma * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Key Features Bullet List */}
              <div className="space-y-2">
                {activeVariety.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-[#f5f2ed]/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="pt-2">
                <button
                  onClick={() => onSelectVarietyProduct(activeVariety.id)}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full border-2 border-amber-300/80 bg-gradient-to-r from-[#f5f2ed] via-amber-100 to-[#f5f2ed] text-[#0B1016] hover:brightness-105 text-xs font-medium tracking-[0.2em] uppercase transition-all flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(251,191,36,0.2)] cursor-pointer"
                >
                  <span>{activeVariety.name} 상품 보기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
