import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SELECTION_PILLARS, BRAND_CONFIG } from '../data/brandData';
import { Maximize2, Sparkles, ShieldCheck, Award, Ruler, CheckCircle } from 'lucide-react';

export const SelectionStandardSection: React.FC = () => {
  const [selectedSizeScale, setSelectedSizeScale] = useState<'standard' | 'hanip_large' | 'megablue'>('hanip_large');

  const sizeScales = [
    {
      id: 'standard',
      label: '일반 시중 블루베리',
      mm: '12 - 14mm',
      diameterRatio: 'w-10 h-10',
      color: 'bg-stone-700',
      note: '시중 유통되는 표준 소/중과'
    },
    {
      id: 'hanip_large',
      label: '한잎 대과 (Draper / Liberty)',
      mm: '18 - 22mm',
      diameterRatio: 'w-16 h-16',
      color: 'bg-indigo-900 border-2 border-amber-400',
      note: '500원 동전 크기에 육박하는 한잎 시그니처 대과'
    },
    {
      id: 'megablue',
      label: '한잎 메가블루 (MegaBlue)',
      mm: '22 - 26mm+',
      diameterRatio: 'w-20 h-20',
      color: 'bg-blue-950 border-2 border-amber-300 shadow-xl shadow-amber-500/20',
      note: '500원 동전을 뛰어넘는 압도적인 울트라 슈퍼 대과'
    }
  ];

  const getIcon = (id: string) => {
    switch (id) {
      case 'SIZE': return <Maximize2 className="w-6 h-6 text-amber-400" />;
      case 'TASTE': return <Sparkles className="w-6 h-6 text-amber-400" />;
      case 'TEXTURE': return <ShieldCheck className="w-6 h-6 text-amber-400" />;
      case 'SELECTION': return <Award className="w-6 h-6 text-amber-400" />;
      default: return <Award className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="selection" className="scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 bg-[#0B1016] text-[#f5f2ed] border-t border-[#f5f2ed]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[11px] font-sans tracking-[0.4em] uppercase text-[#f5f2ed]/50 block mb-3">
            03 / SELECTION STANDARD
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#f5f2ed] font-light leading-tight whitespace-pre-line tracking-tight mb-6">
            {BRAND_CONFIG.notJustBigHeader}
          </h2>
          <p className="text-[#f5f2ed]/80 font-light text-base sm:text-lg leading-relaxed whitespace-pre-line mb-6 font-sans">
            {BRAND_CONFIG.notJustBigBody}
          </p>
          <div className="inline-block px-6 py-2.5 rounded-full bg-[#0f1722] border border-amber-300/40 text-[#f5f2ed] text-xs sm:text-sm font-serif italic shadow-md">
            &quot;{BRAND_CONFIG.notJustBigHighlight}&quot;
          </div>
        </div>

        {/* Interactive Size Comparison Visual Tool */}
        <div className="mb-20 p-8 sm:p-12 bg-[#0f1722]/90 border border-amber-300/30 rounded-3xl shadow-2xl">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#f5f2ed]/10 font-sans">
            <div className="flex items-center space-x-2">
              <Ruler className="w-5 h-5 text-amber-300" />
              <h3 className="font-serif text-xl text-[#f5f2ed] font-normal">
                한잎 과실 크기 직관 비교 (Visual Size Scale)
              </h3>
            </div>
            <span className="text-xs text-[#f5f2ed]/50 hidden sm:inline">
              * 500원 동전 지름 = 26.5mm
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center font-sans">
            {sizeScales.map((scale) => {
              const isSelected = selectedSizeScale === scale.id;
              return (
                <button
                  key={scale.id}
                  onClick={() => setSelectedSizeScale(scale.id as any)}
                  className={`p-6 rounded-2xl border text-center flex flex-col items-center justify-between min-h-[260px] transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B1016] border-amber-300/80 shadow-[0_0_20px_rgba(251,191,36,0.15)] scale-105'
                      : 'bg-[#0B1016]/40 border-[#f5f2ed]/10 opacity-70 hover:opacity-100 hover:border-amber-300/30'
                  }`}
                >
                  <span className="text-xs tracking-wider text-amber-300 uppercase font-medium">
                    {scale.label}
                  </span>

                  {/* Fruit Sphere Simulation */}
                  <div className="my-6 relative flex items-center justify-center">
                    <div className={`rounded-full ${scale.diameterRatio} ${scale.color} flex items-center justify-center text-white text-xs font-bold transition-all duration-500 shadow-2xl relative`}>
                      <div className="absolute inset-1 rounded-full bg-white/10 blur-[1px]" />
                      <span>{scale.mm}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#f5f2ed]/70 font-light leading-snug">
                    {scale.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {SELECTION_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-8 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20 hover:border-amber-300/50 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="w-12 h-12 rounded-xl border border-amber-300/30 bg-[#0B1016] flex items-center justify-center mb-6 group-hover:border-amber-300 transition-colors shadow-inner">
                  {getIcon(pillar.id)}
                </div>
                <h3 className="font-serif text-xl font-normal text-[#f5f2ed] mb-1">
                  {pillar.title}
                </h3>
                <span className="text-xs font-sans text-amber-300 uppercase block mb-3">
                  {pillar.subtitle}
                </span>
                <p className="text-[#f5f2ed]/70 text-xs sm:text-sm font-light leading-relaxed font-sans">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Section Closing Banner */}
        <div className="text-center p-8 rounded-3xl bg-[#0f1722]/60 border border-amber-300/30 shadow-lg">
          <p className="font-serif text-lg sm:text-xl text-[#f5f2ed] italic font-light">
            &quot;좋은 블루베리는 수확하는 순간 끝나는 것이 아니라 선별하는 순간 완성됩니다.&quot;
          </p>
        </div>

      </div>
    </section>
  );
};
