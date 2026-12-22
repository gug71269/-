import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { loginWithGoogle, loginWithNaver, logoutUser, fetchOrdersByPhoneOrUser } from '../lib/firebase';
import { Order } from '../types';
import { X, User as UserIcon, LogOut, Package, Search, LogIn } from 'lucide-react';

interface MyPageModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
}

export const MyPageModal: React.FC<MyPageModalProps> = ({
  isOpen,
  onClose,
  currentUser
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'orders' | 'reservations'>('orders');
  const [searchPhone, setSearchPhone] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser?.uid || currentUser?.phoneNumber) {
      loadUserOrders(currentUser.uid);
    }
  }, [currentUser]);

  const loadUserOrders = async (queryKey: string) => {
    setLoading(true);
    try {
      const data = await fetchOrdersByPhoneOrUser(queryKey);
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchPhone) {
      loadUserOrders(searchPhone);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0B1016] border border-[#f5f2ed]/20 text-[#f5f2ed] p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto font-sans">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-[#f5f2ed]/10">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-[#0f1722] border border-amber-300/40 text-amber-300 flex items-center justify-center shrink-0">
              <UserIcon className="w-4 h-4" />
            </div>
            <h2 className="font-serif font-normal text-[#f5f2ed] text-lg sm:text-xl">
              마이페이지 / 로그인 정보
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-[#0f1722] border border-[#f5f2ed]/20 text-[#f5f2ed]/70 hover:text-white rounded-lg cursor-pointer transition-colors"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth Profile Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0f1722]/80 border border-[#f5f2ed]/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#0B1016] border border-amber-300/40 text-amber-300 font-bold flex items-center justify-center shrink-0 shadow-md">
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <span className="font-serif font-normal text-[#f5f2ed] text-base">
                  {currentUser ? (currentUser.displayName || '한잎 회원') : '비회원 / Guest'}
                </span>
                {currentUser && (currentUser.providerId === 'naver.com' || currentUser.uid?.startsWith('naver')) && (
                  <span className="px-2 py-0.5 rounded-full bg-[#03C75A] text-white text-[10px] font-bold tracking-wider">
                    NAVER
                  </span>
                )}
                {currentUser && currentUser.providerId === 'google.com' && (
                  <span className="px-2 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold tracking-wider">
                    GOOGLE
                  </span>
                )}
              </div>
              <p className="text-[#f5f2ed]/60 text-xs mt-0.5">
                {currentUser ? currentUser.email || '소셜 로그인 계정' : '네이버 또는 구글로 간편 로그인하세요.'}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            {currentUser ? (
              <button
                onClick={() => logoutUser()}
                className="px-3.5 py-1.5 rounded-full bg-[#0B1016] text-[#f5f2ed]/80 hover:text-white hover:border-amber-300 border border-amber-300/30 text-xs flex items-center space-x-1.5 cursor-pointer transition-colors shadow-sm"
              >
                <LogOut className="w-3.5 h-3.5 text-amber-300" />
                <span>로그아웃</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2 flex-wrap gap-2">
                <button
                  onClick={() => loginWithNaver()}
                  className="px-3.5 py-2 rounded-full bg-[#03C75A] hover:bg-[#02b350] text-white font-medium text-xs flex items-center space-x-1.5 shadow-md cursor-pointer transition-all"
                  title="네이버로 간편 로그인"
                >
                  <span className="font-black text-sm leading-none">N</span>
                  <span>네이버 로그인</span>
                </button>
                <button
                  onClick={() => loginWithGoogle()}
                  className="px-3.5 py-2 rounded-full bg-[#f5f2ed] hover:bg-white text-[#0B1016] font-medium text-xs flex items-center space-x-1.5 shadow-md cursor-pointer transition-all"
                  title="구글로 간편 로그인"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Google 로그인</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Search Order by Phone Form (if non-member or quick lookup) */}
        <form onSubmit={handlePhoneSearch} className="flex gap-2">
          <input
            type="tel"
            value={searchPhone}
            onChange={(e) => setSearchPhone(e.target.value)}
            placeholder="연락처(휴대폰 번호)로 주문 조회"
            className="flex-1 px-4 py-2.5 bg-[#0f1722] border border-[#f5f2ed]/20 text-[#f5f2ed] text-xs focus:outline-none focus:border-[#f5f2ed]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#0f1722] border border-[#f5f2ed]/30 text-[#f5f2ed] text-xs font-medium flex items-center space-x-1 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>조회</span>
          </button>
        </form>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#f5f2ed]/10">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-4 text-xs tracking-wider transition-colors border-b-2 cursor-pointer ${
              activeTab === 'orders'
                ? 'border-amber-300 text-amber-300 font-medium'
                : 'border-transparent text-[#f5f2ed]/50 hover:text-[#f5f2ed]'
            }`}
          >
            주문 내역 ({orders.length})
          </button>
        </div>

        {/* Content Area */}
        <div className="space-y-4">
          {loading ? (
            <p className="text-center text-xs text-[#f5f2ed]/50 py-10">조회 중입니다...</p>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <Package className="w-10 h-10 text-[#f5f2ed]/30 mx-auto" />
              <p className="text-[#f5f2ed]/50 text-xs">조회된 주문 내역이 없습니다.</p>
            </div>
          ) : (
            orders.map((ord) => (
              <div key={ord.id} className="p-5 bg-[#0f1722]/80 border border-[#f5f2ed]/10 space-y-3">
                <div className="flex justify-between items-center text-xs border-b border-[#f5f2ed]/10 pb-2">
                  <span className="text-[#f5f2ed]/60">
                    주문번호: {ord.id.slice(0, 8)} | {new Date(ord.createdAt).toLocaleDateString()}
                  </span>
                  <span className="px-2.5 py-0.5 bg-[#0f1722] border border-amber-300/40 text-amber-300 font-medium text-[10px]">
                    {ord.status}
                  </span>
                </div>

                <div className="space-y-1">
                  {ord.items.map((it, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <div className="flex justify-between text-xs text-[#f5f2ed]">
                        <span>{it.productName} ({it.weight}) x {it.quantity}</span>
                        <span>₩{(it.price * it.quantity).toLocaleString()}</span>
                      </div>
                      {it.harvestSeason && (
                        <div className="text-[10px] text-amber-300 font-light">
                          🌾 {it.harvestSeason}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#f5f2ed]/10 flex justify-between text-xs">
                  <span className="text-[#f5f2ed]/60">배송지: {ord.shippingAddress}</span>
                  <span className="font-serif font-normal text-amber-300">
                    총 ₩{ord.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
