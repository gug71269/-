import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyHanipSection } from './components/WhyHanipSection';
import { VarietiesSection } from './components/VarietiesSection';
import { SelectionStandardSection } from './components/SelectionStandardSection';
import { GiftSection } from './components/GiftSection';
import { ShopSection } from './components/ShopSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StoreSelectorModal } from './components/StoreSelectorModal';
import { ConsultationModal } from './components/ConsultationModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { MyPageModal } from './components/MyPageModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { BrandStorySection } from './components/BrandStorySection';
import { Footer } from './components/Footer';
import { CartItem, Product, VarietyId, PackagingOptionId, PACKAGING_OPTIONS, WeightOptionId } from './types';
import { PRODUCTS } from './data/brandData';
import { subscribeToAuth } from './lib/firebase';
import { User } from 'firebase/auth';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hanip_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal Visibility States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStoreSelectorOpen, setIsStoreSelectorOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isMyPageOpen, setIsMyPageOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);
  const [productDetailInitialWeight, setProductDetailInitialWeight] = useState<WeightOptionId>('1kg');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Shop Filter State
  const [shopFilter, setShopFilter] = useState('all');

  useEffect(() => {
    const unsubscribe = subscribeToAuth((user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('hanip_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cartItems]);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 70;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth'
        });
      }
    }, 80);
  };

  const handleOpenProductDetail = (product: Product, initialWeightId?: WeightOptionId) => {
    setSelectedProductDetail(product);
    setProductDetailInitialWeight(initialWeightId || '1kg');
  };

  const handleAddToCart = (
    product: Product,
    selectedWeight: string = '1kg',
    selectedWeightText: string = '1kg (250g x 4팩)',
    unitPrice: number = product.price,
    quantity: number = 1,
    packagingOption: PackagingOptionId = 'standard',
    packagingPrice: number = 0,
    packagingName: string = '일반 친환경 완충 포장',
    isGiftWrapped: boolean = false,
    customMessage: string = '',
    harvestSeason?: string
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          (item.selectedWeight || '1kg') === selectedWeight &&
          (item.packagingOption || 'standard') === packagingOption &&
          item.harvestSeason === harvestSeason
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        if (customMessage) updated[existingIndex].customMessage = customMessage;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            selectedWeight,
            selectedWeightText,
            unitPrice,
            quantity,
            packagingOption,
            packagingPrice,
            packagingName,
            isGiftWrapped: packagingOption !== 'standard',
            customMessage,
            harvestSeason
          }
        ];
      }
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleSelectVarietyProduct = (varietyId: VarietyId) => {
    setShopFilter(varietyId);
    handleNavigate('shop');
  };

  const handleSelectGiftProduct = (wrappingType: string, message: string, harvestSeason?: string) => {
    const giftProduct = PRODUCTS.find((p) => p.isGiftBox) || PRODUCTS[0];
    const pkgObj =
      PACKAGING_OPTIONS.find((p) => p.id === wrappingType) ||
      PACKAGING_OPTIONS.find((p) => p.id === 'wooden') ||
      PACKAGING_OPTIONS[2];

    handleAddToCart(
      giftProduct,
      '1kg',
      '1kg 명품 오동나무 선물세트',
      giftProduct.price,
      1,
      pkgObj.id,
      pkgObj.price,
      pkgObj.name,
      pkgObj.id !== 'standard',
      message,
      harvestSeason
    );
  };

  const handleInstantCheckout = (
    product: Product,
    selectedWeight: string = '1kg',
    selectedWeightText: string = '1kg (250g x 4팩)',
    unitPrice: number = product.price,
    quantity: number = 1,
    packagingOption: PackagingOptionId = 'standard',
    packagingPrice: number = 0,
    packagingName: string = '일반 친환경 완충 포장',
    isGiftWrapped: boolean = false,
    customMessage: string = '',
    harvestSeason?: string
  ) => {
    setCartItems([
      {
        product,
        selectedWeight,
        selectedWeightText,
        unitPrice,
        quantity,
        packagingOption,
        packagingPrice,
        packagingName,
        isGiftWrapped: packagingOption !== 'standard',
        customMessage,
        harvestSeason
      }
    ]);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (orderId: string) => {
    setCartItems([]);
    setIsCheckoutOpen(false);
    setIsMyPageOpen(true);
    alert(`주문이 성공적으로 접수되었습니다. (주문번호: ${orderId})`);
  };

  return (
    <div className="min-h-screen bg-[#070A0E] text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-950">
      
      {/* Navigation Header */}
      <Navbar
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onOpenStoreSelector={() => setIsStoreSelectorOpen(true)}
        onOpenMyPage={() => setIsMyPageOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        currentUser={currentUser}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Page Sections */}
      <main>
        <Hero
          onShopClick={() => handleNavigate('shop')}
          onConsultClick={() => setIsConsultationOpen(true)}
        />

        <WhyHanipSection />

        <VarietiesSection
          onSelectVarietyProduct={handleSelectVarietyProduct}
        />

        <SelectionStandardSection />

        <GiftSection
          onSelectGiftProduct={handleSelectGiftProduct}
        />

        <ShopSection
          onOpenProductDetail={handleOpenProductDetail}
          onAddToCart={(p, q, g) => handleAddToCart(p, '1kg', '1kg (250g x 4팩)', p.price, q, 'standard', 0, '일반 친환경 완충 포장', g)}
          selectedVarietyFilter={shopFilter}
          onFilterChange={(f) => setShopFilter(f)}
        />

        <BrandStorySection
          onShopClick={() => handleNavigate('shop')}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <ProductDetailModal
        product={selectedProductDetail}
        initialWeightId={productDetailInitialWeight}
        onClose={() => setSelectedProductDetail(null)}
        onAddToCart={handleAddToCart}
        onInstantCheckout={handleInstantCheckout}
      />

      <StoreSelectorModal
        isOpen={isStoreSelectorOpen}
        onClose={() => setIsStoreSelectorOpen(false)}
        onSelectDirectShop={() => handleNavigate('shop')}
      />

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        currentUser={currentUser}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        currentUser={currentUser}
        onOrderSuccess={handleOrderSuccess}
      />

      <MyPageModal
        isOpen={isMyPageOpen}
        onClose={() => setIsMyPageOpen(false)}
        currentUser={currentUser}
      />

      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

    </div>
  );
}
