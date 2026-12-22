import { Product, Variety, HarvestSeasonOption } from '../types';
import HERO_IMAGE from '../assets/images/hanip_hero_blueberry_1786524881599.jpg';
import MEGABLUE_IMAGE from '../assets/images/hanip_megablue_fruit_1786524913314.jpg';
import GIFT_IMAGE from '../assets/images/hanip_gift_packaging_1786524897836.jpg';
import LIFESTYLE_IMAGE from '../assets/images/hanip_lifestyle_table_1786524927736.jpg';

export { HERO_IMAGE, MEGABLUE_IMAGE, GIFT_IMAGE, LIFESTYLE_IMAGE };

export const BRAND_CONFIG = {
  name: '한잎',
  englishName: 'HANIP',
  tagline: 'Premium Blueberry Selection',
  mainSlogan: '크게 자란 한 알,\n깊게 남는 한입.',
  secondarySlogan: '한 알을 고르는 기준이 달라지면,\n블루베리의 기준도 달라집니다.',
  whyCopyHeader: '모든 블루베리가\n같은 블루베리는 아닙니다.',
  whyCopyBody: `한잎은 크기부터 다릅니다. 일반적인 블루베리보다 크게 자란 대과 품종을 엄선하고, 한 알 한 알의 크기, 식감, 당도, 표면 분가루(Bloom)의 완벽함을 기준으로 선별합니다.

입안 가득 느껴지는 탄탄하고 풍성한 과육과 깊고 진한 풍미.`,
  whyCopyHighlight: `우리가 블루베리를 고르는 기준은 '판매할 수 있는가'가 아니라 '한잎의 이름을 걸 수 있는가'입니다.`,
  
  notJustBigHeader: '크다고 다 좋은 것은 아닙니다.',
  notJustBigBody: `블루베리의 크기는 첫 번째 기준일 뿐입니다. 한잎은 크기뿐 아니라 과육의 밀도 높은 식감, 신선함이 오롯이 유지되는 당산비, 입안 가득 감도는 기품 있는 풍미까지 한데 살펴 하나의 최상급 기준으로 완성합니다.`,
  notJustBigHighlight: '큰 한 알을 만드는 것보다 좋은 한 알을 고르는 것이 더 어렵기 때문입니다.',

  giftSlogan: '좋은 것은 선물하는 순간에도 품격이 있어야 하니까.',
  giftBody: `명절, 감사의 마음을 전하는 선물, 소중한 분에게 마음을 전하는 순간. 한잎은 블루베리의 맛뿐만 아니라 정성스럽게 선별된 과실을 마주하는 오프닝 경험까지 섬세하게 설계합니다.`,
  giftHighlight: '과일을 선물하는 것이 아니라 좋은 것을 고르는 마음을 선물하세요.',

  brandStoryNarrative: `한잎 (HANIP)
좋은 블루베리는 길고 화려한 설명보다 한입이 먼저라고 믿습니다.
한 알을 입에 넣는 순간 느껴지는 큼직한 과실의 감촉,
톡 하고 경쾌하게 터지는 밀도 높은 과육,
입안 전체를 채우는 깊은 과향과 깔끔한 단맛.

그리고 자연스럽게 뒤따르는 "한 알 더."
그것이 한잎이 약속하는 완벽한 블루베리입니다.`,

  finalCTA: '한입이면 충분히 알 수 있습니다.'
};

export const VARIETIES: Variety[] = [
  {
    id: 'draper',
    name: '드래퍼',
    englishName: 'DRAPER',
    tagline: '크기로 먼저 시선을 끌고, 풍미로 기억되는 품종.',
    description: '단단한 과육과 씹는 순간 톡 터지는 풍부한 식감이 특징인 한잎의 시그니처 대과 블루베리.',
    keyFeatures: ['압도적으로 단단한 조직감', '시원하고 청량한 과즙', '오랫동안 유지되는 신선함'],
    averageSize: '18 - 22mm',
    firmness: 9.5,
    sweetness: 8.8,
    aroma: 8.5,
    harvestSeason: '6월 중순 ~ 7월 초',
    bgGradient: 'from-slate-900 via-indigo-950 to-slate-900',
    image: HERO_IMAGE
  },
  {
    id: 'liberty',
    name: '리버티',
    englishName: 'LIBERTY',
    tagline: '한 알의 크기만으로 판단하지 않습니다.',
    description: '균형 잡힌 당산비와 깊고 그윽한 풍미. 한잎이 생각하는 블루베리의 엄격한 미식 기준에 맞춰 선별합니다.',
    keyFeatures: ['우아하고 깊은 향과 매끄러운 단맛', '조화로운 당산 비율', '백화점 디저트 매칭 최고급 품종'],
    averageSize: '16 - 20mm',
    firmness: 8.8,
    sweetness: 9.2,
    aroma: 9.6,
    harvestSeason: '7월 초 ~ 7월 중순',
    bgGradient: 'from-slate-900 via-purple-950 to-slate-900',
    image: LIFESTYLE_IMAGE
  },
  {
    id: 'megablue',
    name: '메가블루',
    englishName: 'MEGA BLUE',
    tagline: '블루베리의 크기에 대한 기준을 바꾸다.',
    description: '이름 그대로 큼직하고 압도적인 과실 크기가 선사하는 감동적인 첫인상과 한 입 가득 들어차는 묵직한 과육.',
    keyFeatures: ['국내 최고 수준의 슈퍼 대과급 크기', '손안에 가득 차는 압도적 스케일', '풍성한 즙과 진한 과육'],
    averageSize: '22 - 26mm+',
    firmness: 9.0,
    sweetness: 9.0,
    aroma: 8.9,
    harvestSeason: '6월 말 ~ 7월 중순',
    bgGradient: 'from-slate-950 via-blue-950 to-slate-900',
    image: MEGABLUE_IMAGE
  }
];

export const DEFAULT_HARVEST_SEASONS: HarvestSeasonOption[] = [
  {
    id: 'early-draper',
    period: '6월 중순 ~ 6월 말',
    varietyName: '한잎 드래퍼 (Draper)',
    title: '6월 중순~말 수확 [드래퍼]',
    description: '초여름 첫 수확. 단단한 과육과 씹을 때 톡 터지는 경쾌한 과즙 (18-22mm 대과)',
    badge: '6월 초여름'
  },
  {
    id: 'mid-megablue',
    period: '6월 말 ~ 7월 초',
    varietyName: '한잎 메가블루 (MegaBlue)',
    title: '6월 말~7월 초 수확 [메가블루]',
    description: '한여름 피크 수확. 지름 22mm+ 압도적 크기의 울트라 슈퍼 대과',
    badge: 'SUPER 대과'
  },
  {
    id: 'late-liberty',
    period: '7월 초 ~ 7월 중순',
    varietyName: '한잎 리버티 (Liberty)',
    title: '7월 초~중순 수확 [리버티]',
    description: '햇살을 가장 오랫동안 머금은 우아하고 깊은 향의 최고 당산비 과실',
    badge: '최고 당도'
  },
  {
    id: 'season-mix',
    period: '시즌 상시 당일 수확',
    varietyName: '당일 최상급 2종 프리미엄 믹스',
    title: '당일 새벽 갓 수확 [최상급 믹스]',
    description: '당일 비파괴 당도 측정 결과 가장 당도 높은 2가지 제철 품종 엄선 믹스',
    badge: '추천 믹스'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'product-draper-500g',
    varietyId: 'draper',
    name: '한잎 드래퍼 시그니처',
    subtitle: 'HANIP Draper Signature Large Blueberry',
    weight: '1kg (250g x 4팩)',
    price: 40000,
    originalPrice: 48000,
    badge: 'BEST SELLER',
    isBestSeller: true,
    image: HERO_IMAGE,
    description: '한잎의 대표 품종 드래퍼. 알이 크고 탄탄하여 씹을 때 경쾌하게 터지는 과즙이 일품입니다.',
    origin: '대한민국 청정 당진/성환 농원',
    packagingDetails: '친환경 콜드체인 에어쿠션 팩 + 은박 하드케이스',
    harvestSeasonOptions: DEFAULT_HARVEST_SEASONS,
    weightOptions: [
      { id: '100g', label: '100g', weightText: '100g (소포장 1팩)', price: 6000, originalPrice: 7000, description: '부담없는 1인용 소포장 파우치' },
      { id: '250g', label: '250g', weightText: '250g (싱글 1팩)', price: 12000, originalPrice: 14000, description: '1인 가구 신선 간식용 팩' },
      { id: '500g', label: '500g (250g+250g)', weightText: '500g (250g + 250g 2팩)', price: 22000, originalPrice: 26000, description: '가장 많이 찾는 듀얼 신선 팩' },
      { id: '1kg', label: '1kg', weightText: '1kg (250g x 4팩)', price: 40000, originalPrice: 48000, description: '1kg 기준 4만원 (온가족/대용량 특가)', badge: '1kg 기준 4만원' }
    ]
  },
  {
    id: 'product-megablue-500g',
    varietyId: 'megablue',
    name: '한잎 메가블루 울트라',
    subtitle: 'HANIP MegaBlue Ultra-Large Selection',
    weight: '1kg (250g x 4팩)',
    price: 45000,
    originalPrice: 52000,
    badge: 'SUPER SIZE',
    isBestSeller: false,
    image: MEGABLUE_IMAGE,
    description: '지름 22mm 이상의 최고 등급 메가블루만 선별한 울트라 대과 블루베리 패키지입니다.',
    origin: '대한민국 엄선 신선 농원',
    packagingDetails: '독자 제작 하드 프레임 충격 방지 팩',
    harvestSeasonOptions: DEFAULT_HARVEST_SEASONS,
    weightOptions: [
      { id: '100g', label: '100g', weightText: '100g (울트라 소포장)', price: 7000, originalPrice: 8000, description: '울트라 대과 맛보기 소포장' },
      { id: '250g', label: '250g', weightText: '250g (울트라 싱글팩)', price: 14000, originalPrice: 16000, description: '22mm+ 대과 1팩' },
      { id: '500g', label: '500g (250g+250g)', weightText: '500g (250g + 250g 2팩)', price: 25000, originalPrice: 30000, description: '울트라 대과 듀얼 신선팩' },
      { id: '1kg', label: '1kg', weightText: '1kg (250g x 4팩)', price: 45000, originalPrice: 52000, description: '울트라 메가블루 대용량', badge: 'SUPER 대과' }
    ]
  },
  {
    id: 'product-gift-masterpiece-1kg',
    varietyId: 'megablue',
    name: '한잎 로열 프레스티지 선물세트',
    subtitle: 'HANIP Royal Prestige Gift Edition',
    weight: '1kg (250g x 4팩 + 수제 목함/보자기)',
    price: 50000,
    originalPrice: 58000,
    badge: 'PREMIUM GIFT',
    isGiftBox: true,
    isBestSeller: true,
    image: GIFT_IMAGE,
    description: '백화점 납품용 최상위 1% 과실만을 담은 한잎 로열 프레스티지 선물세트. 블루베리는 재배 시기에 따라 수확 품종(드래퍼/메가블루/리버티)이 달라지며, 주문 당일 농원에서 가장 신선한 100% 특대과 제철 품종으로 엄선하여 구성됩니다.',
    origin: '대한민국 프리미엄 한잎 단지',
    packagingDetails: '수제 고급 지함/목함 + 은은한 비단 보자기 + 메시지 카드',
    harvestSeasonOptions: DEFAULT_HARVEST_SEASONS,
    weightOptions: [
      { id: '100g', label: '100g', weightText: '100g (미니 선물 파우치)', price: 8000, originalPrice: 10000, description: '한잎 소형 미니 감사 선물' },
      { id: '250g', label: '250g', weightText: '250g (선물 소형 지함)', price: 16000, originalPrice: 18000, description: '품격있는 단품 선물 박스' },
      { id: '500g', label: '500g (250g+250g)', weightText: '500g (250g + 250g 선물박스)', price: 28000, originalPrice: 32000, description: '명절 인기 선물용 세트' },
      { id: '1kg', label: '1kg', weightText: '1kg (250g x 4팩 + 목함/보자기)', price: 50000, originalPrice: 58000, description: '최상위 1% 최고급 보자기 목함 세트', badge: '프리미엄 목함' }
    ]
  },
  {
    id: 'product-liberty-500g',
    varietyId: 'liberty',
    name: '한잎 리버티 리저브',
    subtitle: 'HANIP Liberty Reserve Selection',
    weight: '1kg (250g x 4팩)',
    price: 42000,
    originalPrice: 50000,
    badge: 'RESERVE',
    isBestSeller: false,
    image: LIFESTYLE_IMAGE,
    description: '풍부하고 그윽한 아로마와 균형 잡힌 단맛이 돋보이는 리버티 리저브 품종입니다.',
    origin: '대한민국 청정 농원',
    packagingDetails: '신선 온도 유지 특수 패키지',
    harvestSeasonOptions: DEFAULT_HARVEST_SEASONS,
    weightOptions: [
      { id: '100g', label: '100g', weightText: '100g (리저브 소포장)', price: 6500, originalPrice: 7500, description: '아로마 풍미 소포장 팩' },
      { id: '250g', label: '250g', weightText: '250g (리저브 싱글팩)', price: 13000, originalPrice: 15000, description: '백화점 디저트급 리버티 1팩' },
      { id: '500g', label: '500g (250g+250g)', weightText: '500g (250g + 250g 2팩)', price: 23000, originalPrice: 27000, description: '풍미 가득 듀얼 신선팩' },
      { id: '1kg', label: '1kg', weightText: '1kg (250g x 4팩)', price: 42000, originalPrice: 50000, description: '리버티 특선 대용량', badge: '아로마 특선' }
    ]
  }
];

export const SELECTION_PILLARS = [
  {
    id: 'SIZE',
    title: '크기 (SIZE)',
    subtitle: '상위 5% 대과 선별',
    desc: '일반적인 블루베리(12~14mm)를 뛰어넘는 18mm~24mm 이상의 압도적 과실만을 직관적으로 측정하여 엄선합니다.',
    icon: 'Maximize2'
  },
  {
    id: 'TASTE',
    title: '풍미 (TASTE)',
    subtitle: '깊고 진한 당산비',
    desc: '단순히 당도만 높인 과일이 아닌, 상큼함과 신선한 즙의 조화로 입안에 여운이 오래 지속되는 풍미를 갖춥니다.',
    icon: 'Sparkles'
  },
  {
    id: 'TEXTURE',
    title: '식감 (TEXTURE)',
    subtitle: '탄탄하고 톡 터지는 과육',
    desc: '무르지 않고 손가락으로 누르면 탱글함이 느껴지는 조직감. 입안에서 톡 터지는 탄력적인 텍스처를 자랑합니다.',
    icon: 'ShieldCheck'
  },
  {
    id: 'SELECTION',
    title: '선별 (SELECTION)',
    subtitle: '비파괴 당도 & 표면 검수',
    desc: '과실 표면의 흰 분가루(Bloom) 손상을 최소화하는 100% 수작업 맞춤 선별로 한잎의 품질 기준을 통과시킵니다.',
    icon: 'Award'
  }
];

export const FARM_TIMELINE = [
  { step: '01', title: '맞춤 재배', desc: '대과종 품종(Draper, Liberty, MegaBlue) 적정 햇살과 영양 관리' },
  { step: '02', title: '새벽 당일 수확', desc: '이슬이 맺히는 최적 시각 과실 분가루(Bloom) 손상 없이 조심스런 손수확' },
  { step: '03', title: '비파괴 선별', desc: '크기 18mm 이상, 탄력 및 분가루 정밀 관찰 3단계 엄격 선별' },
  { step: '04', title: '저온 예냉 & 포장', desc: '수확 후 2시간 내 저온 예냉 시스템 적용으로 탱글함과 유기 농풍 유지' },
  { step: '05', title: '당일 우체국/신선 배송', desc: '완충 에어 패킹과 신선 콜드체인 보관함으로 고객 식탁까지 안심 전달' }
];
