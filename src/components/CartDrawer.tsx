import React from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, Gift, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + ((item.unitPrice || item.product.price) + (item.packagingPrice || 0)) * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0B1016] border-l border-[#f5f2ed]/20 text-[#f5f2ed] shadow-2xl flex flex-col justify-between font-sans">
          
          {/* Top Header */}
          <div className="p-6 border-b border-[#f5f2ed]/10 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-amber-300" />
              <h2 className="font-serif text-lg font-normal">한잎 장바구니 ({cartItems.length})</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full text-[#f5f2ed]/70 hover:text-white bg-[#0f1722] border border-amber-300/40 cursor-pointer transition-colors shadow-md"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <ShoppingBag className="w-12 h-12 text-[#f5f2ed]/30 mx-auto" />
                <p className="text-[#f5f2ed]/50 text-xs font-light">장바구니가 비어 있습니다.</p>
              </div>
            ) : (
              cartItems.map((item) => {
                const basePrice = item.unitPrice || item.product.price;
                const itemUnitPrice = basePrice + (item.packagingPrice || 0);
                const itemLineTotal = itemUnitPrice * item.quantity;

                return (
                  <div
                    key={`${item.product.id}_${item.selectedWeight || '1kg'}_${item.packagingOption || 'standard'}`}
                    className="p-4 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20 flex space-x-4 relative shadow-md"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 object-cover shrink-0 rounded-xl border border-amber-300/20"
                    />

                    <div className="flex-1 space-y-1">
                      <h3 className="text-sm font-medium text-[#f5f2ed] line-clamp-1">
                        {item.product.name}
                      </h3>
                      <p className="text-[11px] text-amber-200 font-medium">
                        {item.selectedWeightText || item.selectedWeight || item.product.weight}
                      </p>

                      {item.harvestSeason && (
                        <p className="text-[10px] text-amber-300/90 font-light flex items-center space-x-1">
                          <span>🌾 {item.harvestSeason}</span>
                        </p>
                      )}

                      {/* Packaging badge & name */}
                      <div className="pt-1">
                        <span className="inline-flex items-center space-x-1 text-[10px] text-amber-300 bg-amber-300/10 px-2 py-0.5 rounded-full border border-amber-300/30">
                          <Gift className="w-3 h-3 shrink-0" />
                          <span className="truncate">
                            {item.packagingName || (item.isGiftWrapped ? '선물 포장' : '일반 친환경 완충 포장')}
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center space-x-2 bg-[#0B1016] px-2.5 py-1 rounded-full border border-amber-300/30">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="text-[#f5f2ed] hover:text-amber-300 px-1 font-bold cursor-pointer transition-colors"
                          >
                            -
                          </button>
                          <span className="text-xs font-medium">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="text-[#f5f2ed] hover:text-amber-300 px-1 font-bold cursor-pointer transition-colors"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-serif font-normal text-amber-300 text-sm">
                          ₩{itemLineTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-rose-500/20 text-[#f5f2ed]/40 hover:text-rose-400 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#f5f2ed]/10 bg-[#0f1722] space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#f5f2ed]/60">총 상품 금액</span>
                <span className="font-serif font-normal text-amber-300 text-xl">
                  ₩{subtotal.toLocaleString()}
                </span>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full py-4 rounded-full border-2 border-amber-300/80 bg-gradient-to-r from-[#f5f2ed] via-amber-100 to-[#f5f2ed] hover:brightness-105 text-[#0B1016] font-medium text-xs tracking-[0.25em] uppercase transition-all shadow-[0_0_20px_rgba(251,191,36,0.2)] flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>주문 결제 진행하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
