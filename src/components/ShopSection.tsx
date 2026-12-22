import React, { useState } from 'react';
import { PRODUCTS } from '../data/brandData';
import { Product, WeightOptionId } from '../types';
import { Eye, Scale } from 'lucide-react';

interface ShopSectionProps {
  onOpenProductDetail: (product: Product, initialWeightId?: WeightOptionId) => void;
  onAddToCart: (product: Product, quantity: number, isGiftWrapped: boolean) => void;
  selectedVarietyFilter: string;
  onFilterChange: (filter: string) => void;
}

export const ShopSection: React.FC<ShopSectionProps> = ({
  onOpenProductDetail,
  selectedVarietyFilter,
  onFilterChange
}) => {
  const [selectedWeights, setSelectedWeights] = useState<{ [productId: string]: WeightOptionId }>({});

  const filters = [
    { id: 'all', label: 'ALL PRODUCTS' },
    { id: 'draper', label: 'DRAPER (드래퍼)' },
    { id: 'megablue', label: 'MEGABLUE (메가블루)' },
    { id: 'liberty', label: 'LIBERTY (리버티)' },
    { id: 'gift', label: 'GIFT SET (선물 세트)' }
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (selectedVarietyFilter === 'all') return true;
    if (selectedVarietyFilter === 'gift') return p.isGiftBox;
    return p.varietyId === selectedVarietyFilter;
  });

  const handleSelectWeight = (productId: string, weightId: WeightOptionId, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedWeights((prev) => ({ ...prev, [productId]: weightId }));
  };

  return (
    <section id="shop" className="scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 bg-[#0B1016] text-[#f5f2ed] border-t border-[#f5f2ed]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#f5f2ed]/10 pb-8">
          <div>
            <span className="text-[11px] font-sans tracking-[0.4em] uppercase text-[#f5f2ed]/50 block mb-2">
              05 / HANIP SELECTION SHOP
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#f5f2ed]">
              구매하기
            </h2>
          </div>
          <p className="text-[#f5f2ed]/70 text-xs sm:text-sm font-light max-w-md mt-3 md:mt-0 font-sans">
            백화점 상위 1% 당일 수확 대과 블루베리를 산지에서 냉장 우체국 파셀로 직배송합니다. (100g / 250g / 500g / 1kg 규격 선택)
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex space-x-2 sm:space-x-3 mb-12 overflow-x-auto pb-2 scrollbar-none font-sans">
          {filters.map((f) => {
            const isActive = selectedVarietyFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => onFilterChange(f.id)}
                className={`px-5 py-2.5 text-xs uppercase tracking-wider rounded-full transition-all duration-300 shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#f5f2ed] text-[#0B1016] font-medium border border-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.2)]'
                    : 'bg-[#0f1722]/50 border border-amber-300/30 text-[#f5f2ed]/70 hover:border-amber-300 hover:text-[#f5f2ed]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Product Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => {
            const activeWeightId = selectedWeights[product.id] || '1kg';
            const weightOpts = product.weightOptions || [];
            const activeWeightOpt = weightOpts.find((w) => w.id === activeWeightId) || weightOpts[weightOpts.length - 1] || {
              id: '1kg',
              label: '1kg',
              weightText: '1kg (250g x 4팩)',
              price: product.price,
              originalPrice: product.originalPrice
            };

            return (
              <div
                key={product.id}
                className="group bg-[#0f1722]/80 border border-amber-300/20 rounded-3xl overflow-hidden hover:border-amber-300/50 transition-all duration-500 flex flex-col justify-between shadow-xl"
              >
                {/* Product Thumbnail & Badge */}
                <div
                  className="relative overflow-hidden cursor-pointer"
                  onClick={() => onOpenProductDetail(product, activeWeightId)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-[#0B1016]/20 group-hover:bg-[#0B1016]/0 transition-colors" />

                  {product.badge && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-300 text-[#0B1016] font-medium text-[9px] tracking-widest uppercase font-sans shadow-md">
                      {product.badge}
                    </div>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProductDetail(product, activeWeightId);
                    }}
                    className="absolute bottom-3 right-3 p-2.5 rounded-full bg-[#0B1016]/90 backdrop-blur-md border border-amber-300/60 text-[#f5f2ed] hover:text-amber-300 transition-all opacity-0 group-hover:opacity-100 cursor-pointer shadow-lg"
                    title="상세보기"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 font-sans">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase text-amber-300 tracking-wider font-semibold">
                        {activeWeightOpt.weightText}
                      </span>
                      {activeWeightOpt.id === '1kg' && (
                        <span className="text-[9px] text-amber-200/90 bg-amber-300/20 px-1.5 py-0.5 rounded border border-amber-300/30">
                          1kg 기준
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-lg font-normal text-[#f5f2ed] line-clamp-1 group-hover:text-amber-200 transition-colors">
                      {product.name}
                    </h3>

                    {product.isGiftBox && (
                      <div className="text-[10px] text-amber-300/90 bg-amber-300/10 px-2 py-1 rounded-md border border-amber-300/20 flex items-center space-x-1">
                        <span>🌾 수확시기별 제철 특대과 자동 구성</span>
                      </div>
                    )}

                    {/* Weight Selector Pill Buttons on Card */}
                    <div className="pt-1">
                      <div className="text-[10px] text-[#f5f2ed]/50 mb-1 flex items-center space-x-1">
                        <Scale className="w-3 h-3 text-amber-300/80" />
                        <span>중량 선택:</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {weightOpts.map((w) => {
                          const isSelected = activeWeightId === w.id;
                          return (
                            <button
                              key={w.id}
                              onClick={(e) => handleSelectWeight(product.id, w.id, e)}
                              className={`py-1 text-[10px] font-medium rounded-lg border transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-amber-300 text-[#0B1016] border-amber-300 font-bold shadow-sm'
                                  : 'bg-[#0B1016]/60 border-[#f5f2ed]/10 text-[#f5f2ed]/70 hover:border-amber-300/50 hover:text-white'
                              }`}
                            >
                              {w.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <p className="text-xs text-[#f5f2ed]/60 font-light line-clamp-2 pt-1">
                      {product.description}
                    </p>
                  </div>

                  {/* Price and Action Button */}
                  <div className="pt-3 border-t border-[#f5f2ed]/10 flex items-center justify-between">
                    <div>
                      {activeWeightOpt.originalPrice && (
                        <span className="text-[10px] text-[#f5f2ed]/40 line-through block">
                          ₩{activeWeightOpt.originalPrice.toLocaleString()}
                        </span>
                      )}
                      <span className="font-serif text-xl font-normal text-amber-300">
                        ₩{activeWeightOpt.price.toLocaleString()}
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenProductDetail(product, activeWeightId)}
                      className="px-4 py-2 rounded-full border border-amber-300/60 text-amber-200 hover:bg-amber-300 hover:text-[#0B1016] text-xs uppercase tracking-wider transition-all cursor-pointer font-sans shadow-sm"
                    >
                      구매하기
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
