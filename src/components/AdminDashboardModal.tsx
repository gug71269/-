import React, { useState, useEffect } from 'react';
import { Order, Reservation } from '../types';
import { subscribeAllOrders, subscribeAllReservations, updateOrderStatus, updateReservationStatus } from '../lib/firebase';
import { X, Shield, Package, Calendar, RefreshCw, CheckCircle2 } from 'lucide-react';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'orders' | 'reservations'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    const unsubscribeOrders = subscribeAllOrders((data) => setOrders(data));
    const unsubscribeRes = subscribeAllReservations((data) => setReservations(data));

    return () => {
      unsubscribeOrders();
      unsubscribeRes();
    };
  }, []);

  const handleUpdateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    await updateOrderStatus(orderId, newStatus);
  };

  const handleUpdateResStatus = async (resId: string, newStatus: Reservation['status']) => {
    await updateReservationStatus(resId, newStatus);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-[#0B1016] border border-[#f5f2ed]/20 text-[#f5f2ed] p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto font-sans">
        
        {/* Header Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#0f1722] border border-[#f5f2ed]/20 text-[#f5f2ed]/70 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Dashboard Title */}
        <div className="flex items-center space-x-3 pb-4 border-b border-[#f5f2ed]/10">
          <div className="w-10 h-10 bg-[#0f1722] border border-amber-300/40 text-amber-300 flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif font-normal text-xl text-[#f5f2ed]">한잎 관리자 파트너 센터 (HANIP Admin)</h2>
            <p className="text-[#f5f2ed]/60 text-xs">실시간 주문 내역 및 상담 예약 관리</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 border-b border-[#f5f2ed]/10">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 text-xs tracking-wider transition-colors border-b-2 flex items-center space-x-2 cursor-pointer ${
              activeTab === 'orders'
                ? 'border-amber-300 text-amber-300 font-medium'
                : 'border-transparent text-[#f5f2ed]/50'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>주문 관리 (ORDER: {orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reservations')}
            className={`pb-3 text-xs tracking-wider transition-colors border-b-2 flex items-center space-x-2 cursor-pointer ${
              activeTab === 'reservations'
                ? 'border-amber-300 text-amber-300 font-medium'
                : 'border-transparent text-[#f5f2ed]/50'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>상담 예약 관리 (RESERVATION: {reservations.length})</span>
          </button>
        </div>

        {/* Tab 1: Orders Table */}
        {activeTab === 'orders' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#f5f2ed]/10 text-amber-300">
                  <th className="p-3">주문번호</th>
                  <th className="p-3">고객명/연락처</th>
                  <th className="p-3">상품 및 수량</th>
                  <th className="p-3">금액</th>
                  <th className="p-3">상태 변경</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2ed]/10">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-[#f5f2ed]/40">접수된 주문이 없습니다.</td>
                  </tr>
                ) : (
                  orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-[#0f1722]/50">
                      <td className="p-3 text-[#f5f2ed]/60">{ord.id.slice(0, 8)}</td>
                      <td className="p-3">
                        <div className="font-medium text-[#f5f2ed]">{ord.customerName}</div>
                        <div className="text-[#f5f2ed]/60 text-[11px]">{ord.customerPhone}</div>
                      </td>
                      <td className="p-3 space-y-1">
                        {ord.items.map((it, i) => (
                          <div key={i} className="text-[#f5f2ed]/80">
                            <div>{it.productName} ({it.weight}) x {it.quantity}</div>
                            {it.harvestSeason && (
                              <div className="text-[10px] text-amber-300 font-light">🌾 {it.harvestSeason}</div>
                            )}
                          </div>
                        ))}
                      </td>
                      <td className="p-3 font-serif font-normal text-amber-300">
                        ₩{ord.totalAmount.toLocaleString()}
                      </td>
                      <td className="p-3">
                        <select
                          value={ord.status}
                          onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as any)}
                          className="px-2.5 py-1.5 bg-[#0f1722] border border-[#f5f2ed]/20 text-[#f5f2ed] text-xs font-medium focus:outline-none focus:border-amber-300"
                        >
                          <option value="결제완료">결제완료</option>
                          <option value="상품준비">상품준비</option>
                          <option value="배송중">배송중</option>
                          <option value="배송완료">배송완료</option>
                          <option value="주문취소">주문취소</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Reservations Table */}
        {activeTab === 'reservations' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#f5f2ed]/10 text-amber-300">
                  <th className="p-3">일시</th>
                  <th className="p-3">이름/연락처</th>
                  <th className="p-3">상담 분야</th>
                  <th className="p-3">기타 메모</th>
                  <th className="p-3">상태 변경</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2ed]/10">
                {reservations.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-[#f5f2ed]/40">신청된 상담 예약이 없습니다.</td>
                  </tr>
                ) : (
                  reservations.map((res) => (
                    <tr key={res.id} className="hover:bg-[#0f1722]/50">
                      <td className="p-3 text-[#f5f2ed]/80">
                        {res.date} <span className="text-amber-300">{res.time}</span>
                      </td>
                      <td className="p-3">
                        <div className="font-medium text-[#f5f2ed]">{res.name}</div>
                        <div className="text-[#f5f2ed]/60 text-[11px]">{res.phone}</div>
                        {res.companyName && <div className="text-amber-300/80 text-[10px]">{res.companyName}</div>}
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {res.categories.map((c, i) => (
                            <span key={i} className="px-1.5 py-0.5 bg-[#0f1722] border border-[#f5f2ed]/20 text-[#f5f2ed] text-[10px]">
                              {c}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-3 text-[#f5f2ed]/60 max-w-xs truncate">{res.notes || '-'}</td>
                      <td className="p-3">
                        <select
                          value={res.status}
                          onChange={(e) => handleUpdateResStatus(res.id, e.target.value as any)}
                          className="px-2.5 py-1.5 bg-[#0f1722] border border-[#f5f2ed]/20 text-[#f5f2ed] text-xs font-medium focus:outline-none focus:border-amber-300"
                        >
                          <option value="예약">예약</option>
                          <option value="상담완료">상담완료</option>
                          <option value="취소">취소</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};
