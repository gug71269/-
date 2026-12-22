import React from 'react';
import { motion } from 'motion/react';
import { BRAND_CONFIG, HERO_IMAGE } from '../data/brandData';
import { ArrowRight, Sparkles } from 'lucide-react';

interface BrandStorySectionProps {
  onShopClick: () => void;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = ({ onShopClick }) => {
  return (
    <section id="story" className="scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 bg-[#0B1016] text-[#f5f2ed] border-t border-[#f5f2ed]/10 relative overflow-hidden">
      
      {/* Background Graphic Accent */}
      <div className="absolute inset-0 bg-radial from-blue-950/20 via-transparent to-[#0B1016] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 text-center relative z-10 space-y-12">
        
        <span className="text-[11px] font-sans tracking-[0.4em] uppercase text-[#f5f2ed]/50 block">
          06 / HANIP BRAND STORY
        </span>

        {/* Narrative Box */}
        <div className="max-w-3xl mx-auto space-y-8 p-8 sm:p-12 rounded-3xl bg-[#0f1722]/60 border border-amber-300/20 shadow-2xl">
          <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#f5f2ed] tracking-widest">
            한잎
          </h2>

          <p className="font-serif text-lg sm:text-2xl font-light text-[#f5f2ed] leading-relaxed whitespace-pre-line tracking-wide">
            {BRAND_CONFIG.brandStoryNarrative}
          </p>
        </div>

        {/* Final CTA Slogan Card */}
        <div className="pt-12 max-w-2xl mx-auto space-y-6 font-sans">
          <p className="font-serif text-2xl sm:text-4xl font-normal text-amber-300">
            {BRAND_CONFIG.finalCTA}
          </p>

          <div className="pt-2">
            <button
              onClick={onShopClick}
              className="px-10 py-4 rounded-full border-2 border-amber-300/80 bg-gradient-to-r from-[#f5f2ed] via-amber-100 to-[#f5f2ed] text-[#0B1016] hover:brightness-105 text-xs font-medium tracking-[0.3em] uppercase transition-all shadow-[0_0_25px_rgba(251,191,36,0.25)] inline-flex items-center space-x-3 cursor-pointer group"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
