import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2, Building, Send } from 'lucide-react';
import { createReservation } from '../lib/firebase';
import { User } from 'firebase/auth';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  currentUser
}) => {
  if (!isOpen) return null;

  const [date, setDate] = useState('2026-08-15');
  const [time, setTime] = useState('14:00');
  const [categories, setCategories] = useState<string[]>(['대량 주문']);
  const [name, setName] = useState(currentUser?.displayName || '');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [companyName, setCompanyName] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);

  const availableTimes = ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
  const categoryOptions = ['상품 문의', '대량 주문', '선물 주문', '백화점/기업 납품', '기타'];

  const toggleCategory = (cat: string) => {
    if (categories.includes(cat)) {
      setCategories(categories.filter((c) => c !== cat));
    } else {
      setCategories([...categories, cat]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('성함과 연락처를 작성해 주세요.');
      return;
    }

    setLoading(true);
    try {
      const resId = await createReservation({
        userId: currentUser?.uid,
        date,
        time,
        categories,
        name,
        phone,
        email,
        companyName,
        notes
      });
      setSuccessId(resId);
    } catch (err) {
      console.error('Reservation error:', err);
      alert('상담 예약 신청 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccessId(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0B1016] border border-amber-300/30 text-[#f5f2ed] p-6 sm:p-10 shadow-2xl rounded-3xl space-y-6 my-8 max-h-[90vh] overflow-y-auto font-sans">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-[#0f1722] border border-amber-300/40 text-[#f5f2ed]/70 hover:text-white cursor-pointer transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {successId ? (
          <div className="text-center py-10 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#0f1722] border border-amber-300 text-amber-300 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(251,191,36,0.2)]">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-normal text-[#f5f2ed]">상담 예약이 접수되었습니다</h2>
              <p className="text-[#f5f2ed]/60 text-xs mt-2">
                예약번호: <span className="text-amber-300 font-medium">{successId}</span>
              </p>
            </div>
            <p className="text-[#f5f2ed]/80 text-xs font-light max-w-md mx-auto leading-relaxed">
              선택하신 날짜(<span className="text-amber-300">{date} {time}</span>)에 맞춰 한잎 전문 컨설턴트가 입력하신 연락처({phone})로 직접 전화 상담을 드릴 예정입니다.
            </p>
            <button
              onClick={handleReset}
              className="px-8 py-3 rounded-full border border-amber-300/80 bg-[#f5f2ed] text-[#0B1016] font-medium text-xs uppercase tracking-widest hover:bg-white transition-all shadow-lg cursor-pointer"
            >
              확인 및 닫기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Header */}
            <div className="text-center space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-amber-300 block">
                HANIP CONSULTATION RESERVATION
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#f5f2ed]">
                원하는 상담 시간을 선택해주세요
              </h2>
              <p className="text-[#f5f2ed]/70 text-xs font-light">
                대량 주문, 백화점/기업 납품 및 특별 맞춤 패키지 상담을 안내해 드립니다.
              </p>
            </div>

            {/* Date & Time Selectors */}
            <div className="space-y-4 p-5 rounded-2xl bg-[#0f1722]/80 border border-amber-300/20">
              
              {/* Date */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#f5f2ed]/80 flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  <span>상담 희망 날짜</span>
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min="2026-08-12"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0B1016] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
                  required
                />
              </div>

              {/* Time Slots */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#f5f2ed]/80 flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-300" />
                  <span>상담 희망 시간</span>
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {availableTimes.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTime(t)}
                      className={`py-2 rounded-xl text-xs transition-all cursor-pointer ${
                        time === t
                          ? 'bg-[#f5f2ed] text-[#0B1016] font-medium border border-amber-300 shadow-md'
                          : 'bg-[#0B1016] border border-amber-300/20 text-[#f5f2ed]/60 hover:border-amber-300/40'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Categories Checkboxes */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#f5f2ed]/80 block">
                상담 내용 (중복 선택 가능)
              </label>
              <div className="flex flex-wrap gap-2">
                {categoryOptions.map((cat) => {
                  const isChecked = categories.includes(cat);
                  return (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className={`px-3.5 py-2 rounded-full text-xs transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-[#0f1722] border border-amber-300/80 text-amber-200 font-medium shadow-sm'
                          : 'bg-[#0f1722]/50 border border-amber-300/20 text-[#f5f2ed]/60 hover:border-amber-300/40'
                      }`}
                    >
                      {isChecked ? '✓ ' : ''}{cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contact Details Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-[#f5f2ed]/80">이름 / 담당자명 *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#f5f2ed]/80">연락처 *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-1234-5678"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#f5f2ed]/80">이메일 주소</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@hanip.kr"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#f5f2ed]/80">회사 / 기관명 (선택)</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="백화점 또는 기업체명"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300"
                />
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1">
              <label className="text-xs text-[#f5f2ed]/80">기타 문의 내용 (선택)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="희망 수량, 배송 희망일, 특이 사항 등을 자유롭게 기재해 주세요."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs focus:outline-none focus:border-amber-300 resize-none"
              />
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full border-2 border-amber-300/80 bg-gradient-to-r from-[#f5f2ed] via-amber-100 to-[#f5f2ed] hover:brightness-105 text-[#0B1016] font-medium text-xs tracking-[0.25em] uppercase transition-all shadow-[0_0_20px_rgba(251,191,36,0.2)] flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? '예약 신청 중...' : '상담 예약하기'}</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
