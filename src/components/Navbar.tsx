import React, { useState } from 'react';
import { ShoppingBag, Calendar, User as UserIcon, Store, Shield, Menu, X, ChevronRight } from 'lucide-react';
import { User } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenConsultation: () => void;
  onOpenStoreSelector: () => void;
  onOpenMyPage: () => void;
  onOpenAdmin: () => void;
  currentUser: User | null;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenConsultation,
  onOpenStoreSelector,
  onOpenMyPage,
  onOpenAdmin,
  currentUser,
  activeSection,
  onNavigate
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'brand', label: 'BRAND', kor: '브랜드 스토리' },
    { id: 'blueberry', label: 'BLUEBERRY', kor: '명품 블루베리' },
    { id: 'selection', label: 'SELECTION', kor: '선별 기준' },
    { id: 'gift', label: 'GIFT', kor: '프리미엄 선물세트' },
    { id: 'shop', label: 'SHOP', kor: '생과 주문하기' },
    { id: 'story', label: 'STORY', kor: '한잎 이야기' }
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1016]/95 backdrop-blur-md border-b border-amber-300/20 text-[#f5f2ed] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          onClick={() => handleNavClick('hero')} 
          className="group flex items-center space-x-2.5 text-left focus:outline-none cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-amber-300/40 bg-amber-300/10 flex items-center justify-center text-[#f5f2ed] font-serif text-sm sm:text-base font-bold group-hover:border-amber-300 transition-all">
            葉
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-2xl font-medium tracking-[0.25em] text-[#f5f2ed] group-hover:text-amber-200 transition-colors">
              HANIP
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-amber-300/70 -mt-1">
              BLUEBERRY
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links (Large Desktop Only) */}
        <nav className="hidden lg:flex items-center space-x-8 lg:space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-[11px] uppercase tracking-[0.2em] font-sans transition-opacity relative py-1 cursor-pointer ${
                activeSection === link.id
                  ? 'text-amber-300 font-medium opacity-100'
                  : 'text-[#f5f2ed]/70 hover:text-[#f5f2ed] hover:opacity-100'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-amber-300" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-1.5 sm:space-x-3">
          {/* External Stores (Large Desktop) */}
          <button
            onClick={onOpenStoreSelector}
            className="hidden xl:flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full border border-amber-300/50 text-amber-200/90 hover:text-white hover:border-amber-300 hover:bg-amber-400/10 text-[11px] font-sans tracking-wider transition-all cursor-pointer shadow-[0_0_10px_rgba(251,191,36,0.1)]"
            title="공식몰 / 스마트스토어 / 쿠팡"
          >
            <Store className="w-3.5 h-3.5 text-amber-300" />
            <span>BUY ON</span>
          </button>

          {/* Consultation Reservation Button (Large Desktop) */}
          <button
            onClick={onOpenConsultation}
            className="hidden xl:inline-flex font-sans text-[11px] tracking-widest uppercase rounded-full border border-amber-300/80 bg-gradient-to-r from-amber-400/10 via-amber-300/20 to-amber-400/10 px-3.5 sm:px-4 py-1.5 hover:bg-amber-300 hover:text-[#0B1016] transition-all cursor-pointer text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.2)] font-medium"
          >
            CONSULTATION
          </button>

          {/* Cart Icon Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2 rounded-full text-[#f5f2ed]/90 hover:text-white hover:bg-amber-300/10 transition-colors cursor-pointer"
            title="장바구니"
          >
            <ShoppingBag className="w-5 h-5 text-amber-100" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-300 text-[#0B1016] font-bold text-[10px] flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>

          {/* User MyPage Button */}
          <button
            onClick={onOpenMyPage}
            className="p-2 rounded-full text-[#f5f2ed]/90 hover:text-white hover:bg-amber-300/10 transition-colors cursor-pointer"
            title={currentUser ? `${currentUser.displayName || '내 정보'}` : '로그인 / 주문조회'}
          >
            <UserIcon className="w-5 h-5 text-amber-100" />
          </button>

          {/* Admin Switch Button */}
          <button
            onClick={onOpenAdmin}
            className="hidden xl:flex p-2 items-center space-x-1 text-[#f5f2ed]/50 hover:text-amber-300 transition-colors text-xs cursor-pointer"
            title="관리자 모드"
          >
            <Shield className="w-4 h-4" />
          </button>

          {/* Hamburger Menu Toggle (Mobile & Tablet) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-[#f5f2ed] hover:bg-amber-300/10 transition-colors cursor-pointer"
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-amber-300" /> : <Menu className="w-6 h-6 text-amber-300" />}
          </button>
        </div>
      </div>

      {/* Drawer Navigation (Mobile & Tablet) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -12 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-[#0a0e14]/98 border-b border-amber-300/30 px-5 py-6 space-y-5 shadow-2xl backdrop-blur-xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300/80 px-2 mb-1">카테고리 메뉴</span>
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center justify-between text-left py-3 px-3 rounded-xl transition-all cursor-pointer ${
                    activeSection === link.id
                      ? 'bg-amber-300/15 text-amber-200 font-medium border border-amber-300/40'
                      : 'text-[#f5f2ed]/80 hover:text-white hover:bg-amber-300/5'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="text-xs uppercase tracking-widest font-serif text-amber-300">{link.label}</span>
                    <span className="text-xs text-[#f5f2ed]/60 font-light">• {link.kor}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-amber-300/50 shrink-0" />
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-amber-300/20 flex flex-col space-y-2.5">
              <button
                onClick={() => { onOpenConsultation(); setMobileMenuOpen(false); }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400/20 via-amber-300/20 to-amber-400/20 border border-amber-300/60 text-amber-200 font-medium text-xs flex items-center justify-center space-x-2 shadow-md cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-amber-300" />
                <span>실시간 주문 / 대량 구매 상담 예약</span>
              </button>

              <button
                onClick={() => { onOpenStoreSelector(); setMobileMenuOpen(false); }}
                className="w-full py-3 rounded-xl bg-[#0f1722] border border-amber-300/30 text-[#f5f2ed] text-xs flex items-center justify-center space-x-2 cursor-pointer hover:border-amber-300/60 transition-colors"
              >
                <Store className="w-4 h-4 text-amber-300" />
                <span>구매처 선택 (스마트스토어 / 쿠팡 / 자사몰)</span>
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => { onOpenMyPage(); setMobileMenuOpen(false); }}
                  className="py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/20 text-[#f5f2ed]/80 text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <UserIcon className="w-3.5 h-3.5 text-amber-300" />
                  <span>{currentUser ? '마이페이지' : '로그인 / 조회'}</span>
                </button>

                <button
                  onClick={() => { onOpenAdmin(); setMobileMenuOpen(false); }}
                  className="py-2.5 rounded-xl bg-[#0f1722] border border-amber-300/20 text-[#f5f2ed]/50 text-xs flex items-center justify-center space-x-1.5 cursor-pointer hover:text-amber-300"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>관리자 모드</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
