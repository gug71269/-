import React, { useState, useEffect } from 'react';
import { Product, PACKAGING_OPTIONS, PackagingOptionId, WeightOptionId, WeightOption, HarvestSeasonOption } from '../types';
import { X, ShoppingBag, Gift, Truck, Sparkles, ChevronRight, Scale, Calendar } from 'lucide-react';
import { FARM_TIMELINE, DEFAULT_HARVEST_SEASONS } from '../data/brandData';

interface ProductDetailModalProps {
  product: Product | null;
  initialWeightId?: WeightOptionId;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    selectedWeight: string,
    selectedWeightText: string,
    unitPrice: number,
    quantity: number,
    packagingOption: PackagingOptionId,
    packagingPrice: number,
    packagingName: string,
    isGiftWrapped: boolean,
    customMessage: string,
    harvestSeason?: string
  ) => void;
  onInstantCheckout: (
    product: Product,
    selectedWeight: string,
    selectedWeightText: string,
    unitPrice: number,
    quantity: number,
    packagingOption: PackagingOptionId,
    packagingPrice: number,
    packagingName: string,
    isGiftWrapped: boolean,
    customMessage: string,
    harvestSeason?: string
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialWeightId = '1kg',
  onClose,
  onAddToCart,
  onInstantCheckout
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedWeightId, setSelectedWeightId] = useState<WeightOptionId>(
    initialWeightId || '1kg'
  );

  useEffect(() => {
    if (initialWeightId) {
      setSelectedWeightId(initialWeightId);
    }
  }, [initialWeightId, product]);

  const [selectedPackagingId, setSelectedPackagingId] = useState<PackagingOptionId>(
    product.isGiftBox ? 'wooden' : 'standard'
  );
  const [customMessage, setCustomMessage] = useState('한잎의 소중한 마음을 담아 전합니다.');

  const harvestSeasons = product.harvestSeasonOptions && product.harvestSeasonOptions.length > 0
    ? product.harvestSeasonOptions
    : DEFAULT_HARVEST_SEASONS;

  const availableWeightOptions: WeightOption[] = product.weightOptions && product.weightOptions.length > 0
    ? product.weightOptions
    : [
        { id: '100g', label: '100g', weightText: '100g (소포장 1팩)', price: 6000, originalPrice: 7000 },
        { id: '250g', label: '250g', weightText: '250g (싱글 1팩)', price: 12000, originalPrice: 14000 },
        { id: '500g', label: '500g (250g+250g)', weightText: '500g (250g + 250g 2팩)', price: 22000, originalPrice: 26000 },
        { id: '1kg', label: '1kg', weightText: '1kg (250g x 4팩)', price: 40000, originalPrice: 48000, badge: '1kg 기준 4만원' }
      ];

  const activeWeightOpt = availableWeightOptions.find((w) => w.id === selectedWeightId) || availableWeightOptions[availableWeightOptions.length - 1];

  const selectedPackaging =
    PACKAGING_OPTIONS.find((p) => p.id === selectedPackagingId) || PACKAGING_OPTIONS[0];

  const productBasePrice = activeWeightOpt.price;
  const unitPrice = productBasePrice + selectedPackaging.price;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    onAddToCart(
      product,
      activeWeightOpt.label,
      activeWeightOpt.weightText,
      productBasePrice,
      quantity,
      selectedPackaging.id,
      selectedPackaging.price,
      selectedPackaging.name,
      selectedPackaging.id !== 'standard',
      customMessage,
      product.isGiftBox ? '당일 산지 최상급 제철 수확 품종' : undefined
    );
    onClose();
  };

  const handleCheckout = () => {
    onInstantCheckout(
      product,
      activeWeightOpt.label,
      activeWeightOpt.weightText,
      productBasePrice,
      quantity,
      selectedPackaging.id,
      selectedPackaging.price,
      selectedPackaging.name,
      selectedPackaging.id !== 'standard',
      customMessage,
      product.isGiftBox ? '당일 산지 최상급 제철 수확 품종' : undefined
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#0B1016] border border-amber-300/30 text-[#f5f2ed] shadow-2xl rounded-3xl overflow-hidden my-8 max-h-[90vh] flex flex-col font-sans">
        
        {/* Header Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#0f1722] border border-amber-300/40 hover:border-amber-300 text-[#f5f2ed] transition-colors cursor-pointer shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-10 space-y-10">
          
          {/* Top Hero Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-[#f5f2ed]/10 pb-10">
            
            {/* Product Image */}
            <div className="md:col-span-6 relative overflow-hidden rounded-2xl border border-amber-300/20 md:sticky md:top-0">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-[320px] sm:h-[400px] object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-300 text-[#0B1016] font-bold text-[10px] tracking-wider uppercase shadow-md">
                  {product.badge}
                </div>
              )}
            </div>

            {/* Product Specs & Options */}
            <div className="md:col-span-6 space-y-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] text-amber-300 block mb-1">
                  {product.subtitle}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#f5f2ed]">
                  {product.name}
                </h2>
                <p className="text-[#f5f2ed]/70 text-xs mt-2 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Weight Options Selection (100g, 250g, 500g, 1kg) */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-amber-300 uppercase tracking-wider flex items-center space-x-1.5">
                    <Scale className="w-4 h-4 text-amber-300" />
                    <span>용량 / 중량 선택 (100g ~ 1kg)</span>
                  </label>
                  <span className="text-[10px] text-amber-300/90 font-medium bg-amber-300/10 px-2 py-0.5 rounded-full border border-amber-300/30">
                    1kg 기준 4만원 특가
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {availableWeightOptions.map((wOpt) => {
                    const isSelected = selectedWeightId === wOpt.id;
                    return (
                      <button
                        key={wOpt.id}
                        type="button"
                        onClick={() => setSelectedWeightId(wOpt.id)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between relative ${
                          isSelected
                            ? 'bg-[#0f1722] border-amber-300 text-[#f5f2ed] shadow-md ring-1 ring-amber-300/50'
                            : 'bg-[#0f1722]/40 border-[#f5f2ed]/10 text-[#f5f2ed]/60 hover:border-amber-300/40'
                        }`}
                      >
                        {wOpt.badge && (
                          <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-amber-300 text-[#0B1016] font-bold text-[8px] uppercase">
                            {wOpt.badge}
                          </span>
                        )}
                        <div>
                          <span className={`text-xs font-bold block ${isSelected ? 'text-amber-200' : 'text-[#f5f2ed]'}`}>
                            {wOpt.label}
                          </span>
                          <span className="text-[10px] text-[#f5f2ed]/60 block font-light mt-0.5">
                            {wOpt.weightText}
                          </span>
                        </div>
                        <div className="mt-2 flex items-baseline space-x-1">
                          <span className="text-xs font-serif font-semibold text-amber-300">
                            ₩{wOpt.price.toLocaleString()}
                          </span>
                          {wOpt.originalPrice && (
                            <span className="text-[9px] text-[#f5f2ed]/40 line-through">
                              ₩{wOpt.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20 space-y-1.5">
                <div className="flex justify-between text-xs text-[#f5f2ed]/80">
                  <span className="text-[#f5f2ed]/50">선택한 중량</span>
                  <span className="font-medium text-amber-200">{activeWeightOpt.weightText}</span>
                </div>
                {product.isGiftBox && (
                  <div className="flex justify-between text-xs text-[#f5f2ed]/80">
                    <span className="text-[#f5f2ed]/50">수확 구성</span>
                    <span className="font-medium text-amber-200">주문 당일 산지 최상급 제철 수확 과실</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#f5f2ed]/80">
                  <span className="text-[#f5f2ed]/50">원산지</span>
                  <span className="font-medium text-[#f5f2ed]">{product.origin}</span>
                </div>
                <div className="flex justify-between text-xs text-[#f5f2ed]/80">
                  <span className="text-[#f5f2ed]/50">배송 보관 방식</span>
                  <span className="font-medium text-[#f5f2ed]">{product.packagingDetails}</span>
                </div>
              </div>

              {/* Harvest Season Variety Notice (Read-only Guide Box for Gift Set Only) */}
              {product.isGiftBox && (
                <div className="p-4 rounded-2xl bg-amber-300/10 border border-amber-300/30 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="w-4 h-4 text-amber-300" />
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        수확시기별 블루베리 구성 안내
                      </span>
                    </div>
                    <span className="text-[10px] text-amber-300/90 font-medium bg-amber-300/20 px-2 py-0.5 rounded-full border border-amber-300/40">
                      시즌별 제철 품종 자동 발송
                    </span>
                  </div>

                  <p className="text-[11px] text-[#f5f2ed]/80 leading-relaxed">
                    한잎 로열 프레스티지 선물세트는 재배 및 수확 시기별로 최상의 맛을 내는 대표 품종이 차례로 출하됩니다. 주문 당일 농원에서 가장 신선하고 알이 큰 100% 특대과 제철 품종으로 엄선하여 배송됩니다.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 border-t border-amber-300/20">
                    <div className="p-2.5 rounded-xl bg-[#0f1722]/80 border border-amber-300/20 space-y-0.5">
                      <span className="text-[10px] font-bold text-amber-300 block">6월 중순 ~ 6월 말</span>
                      <span className="text-xs font-semibold text-[#f5f2ed] block">한잎 드래퍼 (Draper)</span>
                      <p className="text-[9px] text-[#f5f2ed]/60 leading-tight">초여름 첫 수확. 아삭하고 탄탄한 과육 & 톡 터지는 과즙</p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0f1722]/80 border border-amber-300/20 space-y-0.5">
                      <span className="text-[10px] font-bold text-amber-300 block">6월 말 ~ 7월 초</span>
                      <span className="text-xs font-semibold text-[#f5f2ed] block">한잎 메가블루 (MegaBlue)</span>
                      <p className="text-[9px] text-[#f5f2ed]/60 leading-tight">한여름 피크. 지름 22mm+ 압도적 크기의 울트라 대과</p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0f1722]/80 border border-amber-300/20 space-y-0.5">
                      <span className="text-[10px] font-bold text-amber-300 block">7월 초 ~ 7월 중순</span>
                      <span className="text-xs font-semibold text-[#f5f2ed] block">한잎 리버티 (Liberty)</span>
                      <p className="text-[9px] text-[#f5f2ed]/60 leading-tight">햇살을 머금은 그윽한 향과 깊고 우아한 당산비</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Packaging Selection (3 Options) */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-amber-300 uppercase tracking-wider flex items-center space-x-1.5">
                    <Gift className="w-4 h-4 text-amber-300" />
                    <span>포장 방식 선택 (3가지 옵션)</span>
                  </label>
                  <span className="text-[10px] text-[#f5f2ed]/60">선물용/일반용 포장 선택 가능</span>
                </div>

                <div className="space-y-2">
                  {PACKAGING_OPTIONS.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackagingId(pkg.id)}
                      className={`w-full p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        selectedPackagingId === pkg.id
                          ? 'bg-[#0f1722] border-amber-300/80 text-[#f5f2ed] shadow-md ring-1 ring-amber-300/50'
                          : 'bg-[#0f1722]/40 border-[#f5f2ed]/10 text-[#f5f2ed]/60 hover:border-amber-300/30'
                      }`}
                    >
                      <div className="space-y-0.5 pr-2">
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs font-medium ${selectedPackagingId === pkg.id ? 'text-amber-200' : 'text-[#f5f2ed]'}`}>
                            {pkg.name}
                          </span>
                          {pkg.badge && (
                            <span className="px-1.5 py-0.5 rounded-full bg-amber-300 text-[#0B1016] font-bold text-[9px]">
                              {pkg.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-[#f5f2ed]/50 font-light">{pkg.description}</p>
                      </div>
                      <span className={`text-xs font-medium shrink-0 ${pkg.price > 0 ? 'text-amber-300' : 'text-[#f5f2ed]/60'}`}>
                        {pkg.price === 0 ? '무료' : `+₩${pkg.price.toLocaleString()}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Message Card when paid packaging selected */}
              {selectedPackagingId !== 'standard' && (
                <div className="space-y-1.5 pt-1 animate-in fade-in duration-200">
                  <label className="text-[11px] text-[#f5f2ed]/80 block">동봉할 선물 메시지 카드 내용</label>
                  <textarea
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="소중한 분께 동봉할 메시지 카드 내용을 입력하세요."
                    rows={2}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
                  />
                </div>
              )}

              {/* Quantity Selector & Price Summary Box */}
              <div className="p-4 rounded-2xl bg-[#0f1722] border border-amber-300/30 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#f5f2ed]/70 border-b border-[#f5f2ed]/10 pb-2">
                  <span>수량 선택</span>
                  <div className="flex items-center space-x-3 bg-[#0B1016] border border-amber-300/30 rounded-full px-2 py-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-6 h-6 rounded-full bg-[#0f1722] text-[#f5f2ed] hover:bg-amber-300 hover:text-[#0B1016] font-bold cursor-pointer transition-colors text-xs"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-medium text-[#f5f2ed] text-xs">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-6 h-6 rounded-full bg-[#0f1722] text-[#f5f2ed] hover:bg-amber-300 hover:text-[#0B1016] font-bold cursor-pointer transition-colors text-xs"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-[#f5f2ed]/60">
                    <span>선택 용량 ({activeWeightOpt.label})</span>
                    <span>₩{productBasePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#f5f2ed]/60">
                    <span>선택 포장비 ({selectedPackaging.name})</span>
                    <span>{selectedPackaging.price === 0 ? '무료 (+₩0)' : `+₩${selectedPackaging.price.toLocaleString()}`}</span>
                  </div>
                  <div className="flex justify-between text-[#f5f2ed]/80 pt-1 font-medium">
                    <span>1개당 단가</span>
                    <span className="text-amber-200">₩{unitPrice.toLocaleString()}</span>
                  </div>
                </div>

                {/* Total Calculated Price Display */}
                <div className="pt-2 border-t border-amber-300/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-amber-300/80 uppercase tracking-widest block">최종 합계 금액</span>
                    <span className="text-[10px] text-[#f5f2ed]/50">(수량 {quantity}개 기준)</span>
                  </div>
                  <span className="font-serif text-2xl sm:text-3xl font-normal text-amber-300">
                    ₩{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleAdd}
                  className="py-3.5 rounded-full bg-[#0f1722] hover:bg-[#0f1722]/80 border border-amber-300/50 text-[#f5f2ed] text-xs font-medium tracking-wider uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-300" />
                  <span>장바구니 담기</span>
                </button>

                <button
                  onClick={handleCheckout}
                  className="py-3.5 rounded-full border-2 border-amber-300/80 bg-gradient-to-r from-[#f5f2ed] via-amber-100 to-[#f5f2ed] hover:brightness-105 text-[#0B1016] text-xs font-medium tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(251,191,36,0.2)] flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>바로 구매하기</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Detailed Narrative Section */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-normal text-[#f5f2ed] flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>왜 한잎 {product.name}인가?</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20">
                <h4 className="text-amber-300 font-medium text-xs uppercase mb-1">01. SIZE</h4>
                <p className="text-[#f5f2ed] text-sm font-medium">압도적인 대과 스케일</p>
                <p className="text-[#f5f2ed]/60 text-xs mt-1">상위 5% 대과만을 비파괴 측정 선별하여 일반 과실 대비 풍성한 과육을 제공합니다.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20">
                <h4 className="text-amber-300 font-medium text-xs uppercase mb-1">02. TASTE</h4>
                <p className="text-[#f5f2ed] text-sm font-medium">깊고 그윽한 당산비</p>
                <p className="text-[#f5f2ed]/60 text-xs mt-1">씹을 때 톡 터지는 경쾌한 과즙과 입안 전체를 감싸는 우아한 아로마.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20">
                <h4 className="text-amber-300 font-medium text-xs uppercase mb-1">03. COLD-CHAIN</h4>
                <p className="text-[#f5f2ed] text-sm font-medium">새벽 수확 당일 예냉</p>
                <p className="text-[#f5f2ed]/60 text-xs mt-1">수확 직후 저온 보관하여 흰색 분가루(Bloom) 손상 없이 신선하게 배송됩니다.</p>
              </div>
            </div>
          </div>

          {/* Farm-to-Table Timeline */}
          <div className="space-y-4 pt-4 border-t border-[#f5f2ed]/10">
            <h3 className="font-serif text-lg font-normal text-[#f5f2ed] flex items-center space-x-2">
              <Truck className="w-5 h-5 text-amber-300" />
              <span>한잎 수확에서 배송까지 (Farm to Table Process)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {FARM_TIMELINE.map((item) => (
                <div key={item.step} className="p-4 rounded-2xl bg-[#0f1722]/60 border border-amber-300/20 text-center">
                  <span className="text-amber-300 font-medium text-xs">{item.step}</span>
                  <p className="text-[#f5f2ed] font-medium text-xs mt-1">{item.title}</p>
                  <p className="text-[#f5f2ed]/60 text-[10px] mt-1 font-light leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Final Slogan Footer */}
          <div className="p-6 rounded-2xl bg-[#0f1722] border border-amber-300/30 text-center">
            <p className="font-serif text-base text-[#f5f2ed] italic font-light">
              &quot;오늘의 식탁을 위한 블루베리. 그리고 소중한 사람을 위한 선물.&quot;
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
