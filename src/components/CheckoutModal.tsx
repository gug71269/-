import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, CheckCircle2, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { createOrder } from '../lib/firebase';
import { User } from 'firebase/auth';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currentUser: User | null;
  onOrderSuccess: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currentUser,
  onOrderSuccess
}) => {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState(currentUser?.displayName || '');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || '');
  const [shippingAddress, setShippingAddress] = useState('');
  const [deliveryDateRequest, setDeliveryDateRequest] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('신용카드 / 간편결제');
  const [loading, setLoading] = useState(false);

  const productsSubtotal = cartItems.reduce(
    (acc, item) => acc + (item.unitPrice || item.product.price) * item.quantity,
    0
  );
  const packagingSubtotal = cartItems.reduce(
    (acc, item) => acc + (item.packagingPrice || 0) * item.quantity,
    0
  );
  const totalAmount = productsSubtotal + packagingSubtotal;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !shippingAddress) {
      alert('배송 정보를 정확히 작성해 주세요.');
      return;
    }

    setLoading(true);
    try {
      const orderItems = cartItems.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        weight: item.selectedWeightText || item.selectedWeight || item.product.weight,
        quantity: item.quantity,
        price: item.unitPrice || item.product.price,
        packagingOption: item.packagingOption,
        packagingPrice: item.packagingPrice || 0,
        packagingName: item.packagingName || '일반 친환경 완충 포장',
        isGiftWrapped: item.isGiftWrapped,
        customMessage: item.customMessage,
        harvestSeason: item.harvestSeason
      }));

      const orderId = await createOrder({
        userId: currentUser?.uid,
        customerName,
        customerPhone,
        customerEmail,
        shippingAddress,
        deliveryDateRequest,
        items: orderItems,
        totalAmount,
        paymentMethod
      });

      onOrderSuccess(orderId);
    } catch (err) {
      console.error('Order checkout error:', err);
      alert('주문 처리 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0B1016] border border-amber-300/30 text-[#f5f2ed] p-6 sm:p-10 shadow-2xl rounded-3xl space-y-6 my-8 max-h-[90vh] overflow-y-auto font-sans">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-[#0f1722] border border-amber-300/40 text-[#f5f2ed]/70 hover:text-white cursor-pointer transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1">
          <span className="text-[10px] uppercase tracking-[0.25em] text-amber-300 block">
            HANIP CHECKOUT &amp; COLD-CHAIN DELIVERY
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#f5f2ed]">
            주문 정보 및 배송지 작성
          </h2>
          <p className="text-[#f5f2ed]/70 text-xs font-light">
            한잎 전용 콜드체인 안심 패킹으로 고객님의 수령일시에 맞춰 산지에서 배송됩니다.
          </p>
        </div>

        {/* Order Summary Box */}
        <div className="p-4 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20 space-y-3">
          <h3 className="text-xs font-medium text-amber-300 uppercase tracking-wider">주문 및 포장 상세</h3>
          <div className="space-y-2 divide-y divide-[#f5f2ed]/10">
            {cartItems.map((item, idx) => {
              const basePrice = item.unitPrice || item.product.price;
              const itemUnitPrice = basePrice + (item.packagingPrice || 0);
              const itemTotal = itemUnitPrice * item.quantity;
              const weightDisplay = item.selectedWeightText || item.selectedWeight || item.product.weight;
              return (
                <div key={`${item.product.id}_${idx}`} className="pt-2 first:pt-0 space-y-1 text-xs">
                  <div className="flex justify-between font-medium text-[#f5f2ed]">
                    <span>{item.product.name} ({weightDisplay}) x {item.quantity}개</span>
                    <span className="text-amber-300">₩{itemTotal.toLocaleString()}</span>
                  </div>
                  {item.harvestSeason && (
                    <div className="text-[11px] text-amber-300/90 font-light">
                      <span>🌾 수확시기/구성: {item.harvestSeason}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[11px] text-[#f5f2ed]/60">
                    <span>포장: {item.packagingName || '일반 친환경 완충 포장'}</span>
                    <span>{item.packagingPrice ? `+₩${(item.packagingPrice * item.quantity).toLocaleString()}` : '무료'}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#f5f2ed]/10 space-y-1 text-xs text-[#f5f2ed]/70">
            <div className="flex justify-between">
              <span>상품 금액</span>
              <span>₩{productsSubtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>포장 옵션비</span>
              <span>{packagingSubtotal === 0 ? '무료' : `+₩${packagingSubtotal.toLocaleString()}`}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-amber-300/30 flex justify-between font-serif text-lg text-amber-300">
            <span>총 결제금액</span>
            <span>₩{totalAmount.toLocaleString()}</span>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleSubmitOrder} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#f5f2ed]/80">주문자 성함 *</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="홍길동"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#f5f2ed]/80">연락처 *</label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="010-1234-5678"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-[#f5f2ed]/80">배송지 주소 *</label>
            <input
              type="text"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="서울특별시 강남구 테헤란로 123 한잎 타워 10층"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#f5f2ed]/80">희망 배송 도착일 (선택)</label>
              <input
                type="date"
                value={deliveryDateRequest}
                onChange={(e) => setDeliveryDateRequest(e.target.value)}
                min="2026-08-13"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-[#f5f2ed]/80">결제 방식 선택 *</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: '네이버페이 (N Pay)', name: '네이버페이', badge: 'N Pay', color: 'border-[#03C75A]/60 bg-[#03C75A]/10 text-white' },
                  { id: '카카오페이', name: '카카오페이', badge: 'Kakao', color: 'border-yellow-400/60 bg-yellow-400/10 text-yellow-200' },
                  { id: '신용 / 체크카드', name: '신용카드', badge: 'Card', color: 'border-amber-300/40 bg-[#0f1722] text-[#f5f2ed]' },
                  { id: '무통장 입금', name: '무통장입금', badge: 'Bank', color: 'border-amber-300/40 bg-[#0f1722] text-[#f5f2ed]' },
                ].map((pm) => (
                  <button
                    type="button"
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                      paymentMethod === pm.id
                        ? `${pm.color} border-2 shadow-md scale-[1.02]`
                        : 'bg-[#0f1722]/50 border-amber-300/20 text-[#f5f2ed]/60 hover:border-amber-300/40'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold tracking-wider opacity-90">{pm.badge}</span>
                    <span className="text-xs font-medium">{pm.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#0f1722] border border-amber-300/20 text-center text-[11px] text-[#f5f2ed]/60 flex items-center justify-center space-x-1.5">
            <Truck className="w-3.5 h-3.5 text-amber-300" />
            <span>우체국 신선 냉장 콜드체인 택배로 신선하게 배송됩니다.</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-full border-2 border-amber-300/80 bg-gradient-to-r from-[#f5f2ed] via-amber-100 to-[#f5f2ed] hover:brightness-105 text-[#0B1016] font-medium text-xs tracking-[0.25em] uppercase transition-all shadow-[0_0_20px_rgba(251,191,36,0.2)] disabled:opacity-50 cursor-pointer"
          >
            {loading ? '결제 및 주문 생성 중...' : `₩${totalAmount.toLocaleString()} 결제하기`}
          </button>
        </form>

      </div>
    </div>
  );
};
