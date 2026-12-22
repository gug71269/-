export type VarietyId = 'draper' | 'liberty' | 'megablue';

export type PackagingOptionId = 'standard' | 'holiday' | 'wooden';

export interface PackagingOption {
  id: PackagingOptionId;
  name: string;
  price: number;
  description: string;
  badge?: string;
}

export const PACKAGING_OPTIONS: PackagingOption[] = [
  {
    id: 'standard',
    name: '일반 친환경 완충 포장',
    price: 0,
    description: '과실의 탱글함을 지켜주는 신선 콜드체인 에어쿠션 기본 팩 (무료)'
  },
  {
    id: 'holiday',
    name: '명절 특별 세트 포장',
    price: 5000,
    description: '품격 있는 음각 금박 지함 박스 + 감사 문구 리본 래핑 (+5,000원)'
  },
  {
    id: 'wooden',
    name: '프리미엄 목함 & 보자기 포장',
    price: 10000,
    description: '천연 오동나무 지함 박스 + 수제 은은한 비단 노리개 보자기 포장 (+10,000원)',
    badge: 'BEST'
  }
];

export interface Variety {
  id: VarietyId;
  name: string;
  englishName: string;
  tagline: string;
  description: string;
  keyFeatures: string[];
  averageSize: string; // e.g. "18-22mm"
  firmness: number; // 1-10
  sweetness: number; // 1-10
  aroma: number; // 1-10
  harvestSeason: string;
  bgGradient: string;
  image: string;
}

export type WeightOptionId = '100g' | '250g' | '500g' | '1kg';

export interface WeightOption {
  id: WeightOptionId;
  label: string;
  weightText: string;
  price: number;
  originalPrice?: number;
  description?: string;
  badge?: string;
}

export interface HarvestSeasonOption {
  id: string; // e.g., 'early-draper' | 'mid-megablue' | 'late-liberty' | 'season-mix'
  period: string; // e.g., '6월 중순 ~ 6월 말'
  varietyName: string; // e.g., '한잎 드래퍼 (Draper)'
  title: string; // e.g., '6월 중순~말 수확 [드래퍼]'
  description: string;
  badge?: string;
}

export interface Product {
  id: string;
  varietyId: VarietyId;
  name: string;
  subtitle: string;
  weight: string; // e.g., "100g", "250g", "500g", "1kg"
  price: number;
  originalPrice?: number;
  badge?: string;
  isGiftBox?: boolean;
  isBestSeller?: boolean;
  image: string;
  description: string;
  origin: string;
  packagingDetails: string;
  weightOptions: WeightOption[];
  harvestSeasonOptions?: HarvestSeasonOption[];
}

export interface CartItem {
  product: Product;
  selectedWeight: string; // e.g. "1kg"
  selectedWeightText: string; // e.g. "1kg (250g x 4팩)"
  unitPrice: number;
  quantity: number;
  packagingOption: PackagingOptionId;
  packagingPrice: number;
  packagingName: string;
  isGiftWrapped: boolean;
  giftWrappingType?: string;
  customMessage?: string;
  harvestSeason?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: string;
  deliveryDateRequest?: string;
  items: {
    productId: string;
    productName: string;
    weight: string;
    quantity: number;
    price: number;
    packagingOption?: PackagingOptionId;
    packagingPrice?: number;
    packagingName?: string;
    isGiftWrapped: boolean;
    giftWrappingType?: string;
    customMessage?: string;
    harvestSeason?: string;
  }[];
  totalAmount: number;
  status: '결제완료' | '상품준비' | '배송중' | '배송완료' | '주문취소';
  trackingNumber?: string;
  paymentMethod: string;
}

export interface Reservation {
  id: string;
  createdAt: string;
  userId?: string;
  date: string;
  time: string;
  categories: string[]; // e.g. ["상품 문의", "대량 주문", "선물 주문", "백화점/기업 납품"]
  name: string;
  phone: string;
  email: string;
  companyName?: string;
  notes?: string;
  status: '예약' | '상담완료' | '취소';
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  phone?: string;
  isAdmin?: boolean;
}
