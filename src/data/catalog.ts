import { CategoryId, Language, Product } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_flagship_tech_1798612202670.jpg';
export const HERO_IMAGE_FALLBACK =
  'https://lh3.googleusercontent.com/aida/ALJJyrBsVpOcDAyFY8IZjr5uUKHwO6YWSb5r5YheYlbvfSqbrzEtK80d8AikdLkVANv0x-8gODsWLh-yI0yHuLxHyvjL-2PEpIcizQTDXtbGzd0FOA1Rnj9rZgd66uyBPPHZlQhjaIfv-R4fk3uBrF9bc0m8I-MrPY_qJHSKzInOvnPsoqoCdEr66S-DPpSss9U3lt__LzWqPB4ClFVvWLoP33EdAl3E8rGCy-TtkRGFVgk90Ahz1tS2n9Y9JkfZq3A';

const IMG_LAPTOP = '/src/assets/images/prod_laptop_pro_1798612200879.jpg';
const IMG_PHONE_STITCH =
  'https://lh3.googleusercontent.com/aida/ALJJyrA64_0kMpzXsQLcsteBKwyzO2kOQfbUgAQauq90bdgl3bJ_UzXKffHgnAAm9yomMeMz2qFLuSeaLu8thTL2nIR-MqBS7SikiJ_leO285q-C3Q3w6hiFVxZlYCbXccKXJXnSHLNSpYWaArd5kj1HXU2zUNzXa6jkV0jQiKOMGiEvyxPQW1vNqGhy1pL8o6oIeH63uH7IYB2drRHjUBN-RTtWbFBa-yHjeI3oXYqd6JFRSPx2R6oqLCDtyyK7pg';
const IMG_PHONE_FALLBACK = '/src/assets/images/prod_smartphone_x_1798612202638.jpg';
const IMG_HEADPHONES = '/src/assets/images/prod_headphones_anc_1798612202665.jpg';
const IMG_WATCH = '/src/assets/images/prod_smartwatch_fit_1798612203290.jpg';
const IMG_KEYBOARD = '/src/assets/images/prod_keyboard_mech_1798612205456.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    skuBase: 'MBA-M3',
    category: 'laptops',
    brand: 'Apple',
    price: 118500,
    oldPrice: 125000,
    inStock: true,
    rating: '4.9',
    img: IMG_LAPTOP,
    bn: {
      name: 'ম্যাকবুক এয়ার M3 (১৩.৬ ইঞ্চি)',
      shortSpec: '৮জিবি র‍্যাম · ২৫৬জিবি এসএসডি · ১৮ ঘণ্টা ব্যাটারি',
      desc: 'সুপার-স্লিম অ্যালুমিনিয়াম বডি, লিকুইড রেটিনা ডিসপ্লে এবং অ্যাপল M3 চিপের অসাধারণ পারফরম্যান্স।',
      specs: [
        'প্রসেসর: Apple M3 8-Core CPU',
        'ডিসপ্লে: 13.6" Liquid Retina (500 nits)',
        'ব্যাটারি: ১৮ ঘণ্টা পর্যন্ত ভিডিও প্লেব্যাক',
        'ওজন: মাত্র ১.২৪ কেজি',
      ],
      warranty: '১ বছর অফিশিয়াল অ্যাপল ওয়ারেন্টি',
    },
    en: {
      name: 'MacBook Air M3 (13.6-inch)',
      shortSpec: '8GB RAM · 256GB SSD · 18h Battery',
      desc: 'Ultra-thin aluminum chassis with Liquid Retina display and blazing-fast Apple M3 silicon.',
      specs: [
        'Processor: Apple M3 8-Core CPU',
        'Display: 13.6" Liquid Retina (500 nits)',
        'Battery: Up to 18 Hours Playback',
        'Weight: 1.24 kg',
      ],
      warranty: '1 Year Official Apple Warranty',
    },
    colors: [
      { id: 'midnight', bn: 'মিডনাইট ব্ল্যাক', en: 'Midnight Black', code: 'MD', swatch: '#1D2228' },
      { id: 'starlight', bn: 'স্টারলাইট সিলভার', en: 'Starlight Silver', code: 'SL', swatch: '#D7D4CE' },
      { id: 'spacegray', bn: 'স্পেস গ্রে', en: 'Space Gray', code: 'SG', swatch: '#6F7378' },
    ],
    configs: [
      { id: '256', label: '8GB · 256GB', price: 118500, oldPrice: 125000, sku: '256' },
      { id: '512', label: '16GB · 512GB', price: 142000, oldPrice: 150000, sku: '512' },
      { id: '1tb', label: '24GB · 1TB', price: 174000, oldPrice: 182000, sku: '1TB' },
    ],
  },
  {
    id: 2,
    skuBase: 'GS24U',
    category: 'smartphones',
    brand: 'Samsung',
    price: 94900,
    oldPrice: 102000,
    inStock: true,
    rating: '4.8',
    img: IMG_PHONE_STITCH,
    fallbackImg: IMG_PHONE_FALLBACK,
    bn: {
      name: 'গ্যালাক্সি S24 আল্ট্রা টাইটানিয়াম',
      shortSpec: '১২জিবি র‍্যাম · ২৫৬জিবি · ২০০MP ক্যামেরা',
      desc: 'বিল্ট-ইন এস-পেন, এআই নাইটোগ্রাফি ক্যামেরা এবং ১২০Hz অ্যামোলেড ডিসপ্লে।',
      specs: [
        'চিপসেট: Snapdragon 8 Gen 3',
        'ক্যামেরা: 200MP Quad Telephoto',
        'ডিসপ্লে: 6.8" Dynamic AMOLED 2X',
        'ব্যাটারি: 5000mAh 45W Fast Charge',
      ],
      warranty: '১ বছর অফিশিয়াল স্যামসাং বাংলাদেশ ওয়ারেন্টি',
    },
    en: {
      name: 'Galaxy S24 Ultra Titanium',
      shortSpec: '12GB RAM · 256GB · 200MP Camera',
      desc: 'Built-in S Pen, pro-grade AI Nightography camera, and 120Hz Dynamic AMOLED 2X display.',
      specs: [
        'Chipset: Snapdragon 8 Gen 3',
        'Camera: 200MP Quad Telephoto',
        'Display: 6.8" Dynamic AMOLED 2X',
        'Battery: 5000mAh 45W Fast Charge',
      ],
      warranty: '1 Year Official Samsung BD Warranty',
    },
    colors: [
      { id: 'titanium-gray', bn: 'টাইটানিয়াম গ্রে', en: 'Titanium Gray', code: 'TG', swatch: '#8B8D8E' },
      { id: 'titanium-black', bn: 'টাইটানিয়াম ব্ল্যাক', en: 'Titanium Black', code: 'TB', swatch: '#232528' },
      { id: 'titanium-violet', bn: 'টাইটানিয়াম ভায়োলেট', en: 'Titanium Violet', code: 'TV', swatch: '#645D78' },
    ],
    configs: [
      { id: '256', label: '12GB · 256GB', price: 94900, oldPrice: 102000, sku: '256' },
      { id: '512', label: '12GB · 512GB', price: 108500, oldPrice: 116000, sku: '512' },
      { id: '1tb', label: '12GB · 1TB', price: 129900, oldPrice: 138000, sku: '1TB' },
    ],
  },
  {
    id: 3,
    skuBase: 'WH1000XM5',
    category: 'audio',
    brand: 'Sony',
    price: 34500,
    oldPrice: 38000,
    inStock: true,
    rating: '4.9',
    img: IMG_HEADPHONES,
    bn: {
      name: 'সনি WH-1000XM5 ওয়্যারলেস হেডফোন',
      shortSpec: 'অ্যাক্টিভ নয়েজ ক্যান্সেলিং · ৩০ ঘণ্টা ব্যাটারি',
      desc: 'ইন্ডাস্ট্রি-লিডিং নয়েজ ক্যান্সেলেশন, ক্রিস্টাল ক্লিয়ার কল কোয়ালিটি এবং লাইটওয়েট কমফোর্ট।',
      specs: [
        'ড্রাইভার: 30mm Precision Driver',
        'ব্যাটারি: ৩০ ঘণ্টা (ANC সহ)',
        'সংযোগ: Bluetooth 5.2 Multipoint',
        'চার্জিং: USB-C কুইক চার্জ',
      ],
      warranty: '১ বছর ব্র্যান্ড রিপ্লেসমেন্ট ওয়ারেন্টি',
    },
    en: {
      name: 'Sony WH-1000XM5 ANC Headphones',
      shortSpec: 'Active Noise Canceling · 30h Battery',
      desc: 'Industry-leading noise cancellation with 8 microphones and ultra-comfortable lightweight fit.',
      specs: [
        'Driver: 30mm Precision Driver',
        'Battery: 30 Hours with ANC',
        'Connectivity: Bluetooth 5.2 Multipoint',
        'Charging: USB-C Quick Charge',
      ],
      warranty: '1 Year Brand Replacement Warranty',
    },
    colors: [
      { id: 'black', bn: 'ম্যাট ব্ল্যাক', en: 'Matte Black', code: 'BK', swatch: '#1F2022' },
      { id: 'silver', bn: 'প্ল্যাটিনাম সিলভার', en: 'Platinum Silver', code: 'PS', swatch: '#D6D4CE' },
      { id: 'navy', bn: 'মিডনাইট ব্লু', en: 'Midnight Blue', code: 'MB', swatch: '#28364A' },
    ],
    configs: [
      { id: 'std', label: 'Standard', price: 34500, oldPrice: 38000, sku: 'STD' },
      { id: 'case', label: '+ Hard Case', price: 36500, oldPrice: 40500, sku: 'KIT' },
      { id: 'care', label: '+ 2Y Care', price: 39200, oldPrice: 43000, sku: 'PRO' },
    ],
  },
  {
    id: 4,
    skuBase: 'GRMN-V3',
    category: 'wearables',
    brand: 'Garmin',
    price: 28900,
    oldPrice: 31500,
    inStock: true,
    rating: '4.7',
    img: IMG_WATCH,
    bn: {
      name: 'গার্মিন ভেনু ৩ অ্যামোলেড স্মার্টওয়াচ',
      shortSpec: '১৪ দিন ব্যাটারি · জিপিএস · হেলথ ট্র্যাকার',
      desc: 'অ্যামোলেড টাচস্ক্রিন, বিল্ট-ইন জিপিএস, হার্ট-রেট ও স্লিপ কোচিংসহ প্রিমিয়াম ফিটনেস ওয়াচ।',
      specs: [
        'ডিসপ্লে: 1.4" AMOLED Gorilla Glass 3',
        'ব্যাটারি: ১৪ দিন পর্যন্ত',
        'ওয়াটার রেটিং: 5 ATM ওয়াটারপ্রুফ',
        'সেন্সর: Pulse Ox, Heart Rate, GPS',
      ],
      warranty: '১ বছর অফিশিয়াল ওয়ারেন্টি',
    },
    en: {
      name: 'Garmin Venu 3 AMOLED Smartwatch',
      shortSpec: '14-Day Battery · Built-in GPS · 5ATM',
      desc: 'Bright AMOLED fitness smartwatch with sleep coaching, built-in GPS, and wrist calling.',
      specs: [
        'Display: 1.4" AMOLED Gorilla Glass 3',
        'Battery: Up to 14 Days',
        'Water Rating: 5 ATM Waterproof',
        'Sensors: Pulse Ox, Heart Rate, GPS',
      ],
      warranty: '1 Year Official Warranty',
    },
    colors: [
      { id: 'slate', bn: 'স্লেট গানমেটাল', en: 'Slate Gunmetal', code: 'SG', swatch: '#4B5056' },
      { id: 'whitestone', bn: 'হোয়াইটস্টোন', en: 'Whitestone', code: 'WS', swatch: '#DDDCD6' },
    ],
    configs: [
      { id: '41mm', label: '41mm (3S)', price: 28900, oldPrice: 31500, sku: '41' },
      { id: '45mm', label: '45mm (Venu 3)', price: 32500, oldPrice: 35900, sku: '45' },
      { id: '45-strap', label: '45mm + Strap', price: 34800, oldPrice: 38500, sku: '45B' },
    ],
  },
  {
    id: 5,
    skuBase: 'KC-K2PRO',
    category: 'accessories',
    brand: 'Keychron',
    price: 11800,
    oldPrice: 13200,
    inStock: true,
    rating: '4.8',
    img: IMG_KEYBOARD,
    bn: {
      name: 'কিক্রন K2 প্রো মেকানিক্যাল কিবোর্ড',
      shortSpec: '৭৫% লেআউট · ওয়্যারলেস · হট-সোয়াপেবল',
      desc: 'ম্যাক ও উইন্ডোজ সমর্থিত কিউএমকে/ভিআইএ প্রোগ্রামেবল ওয়্যারলেস মেকানিক্যাল কিবোর্ড।',
      specs: [
        'লেআউট: 75% Compact (84 Keys)',
        'সুইচ: Keychron K Pro Red (Hot-swap)',
        'সংযোগ: Bluetooth 5.1 & USB-C',
        'ব্যাটারি: 4000mAh রিচার্জেবল',
      ],
      warranty: '৬ মাস অফিশিয়াল ওয়ারেন্টি',
    },
    en: {
      name: 'Keychron K2 Pro Mechanical Keyboard',
      shortSpec: '75% Layout · Wireless · Hot-Swappable',
      desc: 'QMK/VIA programmable wireless mechanical keyboard with PBT keycaps for Mac & Windows.',
      specs: [
        'Layout: 75% Compact (84 Keys)',
        'Switch: Keychron K Pro Red (Hot-swap)',
        'Connectivity: Bluetooth 5.1 & USB-C',
        'Battery: 4000mAh Rechargeable',
      ],
      warranty: '6 Months Official Warranty',
    },
    colors: [
      { id: 'charcoal', bn: 'চারকোল অ্যালুমিনিয়াম', en: 'Charcoal Aluminum', code: 'CH', swatch: '#35383D' },
      { id: 'retro', bn: 'রেট্রো অফ-হোয়াইট', en: 'Retro Off-White', code: 'RW', swatch: '#CBC9C2' },
    ],
    configs: [
      { id: 'red', label: 'Red Linear', price: 11800, oldPrice: 13200, sku: 'RED' },
      { id: 'brown', label: 'Brown Tactile', price: 12200, oldPrice: 13600, sku: 'BRN' },
      { id: 'banana', label: 'Banana Tactile', price: 12900, oldPrice: 14500, sku: 'BAN' },
    ],
  },
  {
    id: 6,
    skuBase: 'GB4P-16',
    category: 'laptops',
    brand: 'Samsung',
    price: 105000,
    oldPrice: 112000,
    inStock: false,
    rating: '4.6',
    img: IMG_LAPTOP,
    bn: {
      name: 'গ্যালাক্সি বুক ৪ প্রো (১৬ ইঞ্চি)',
      shortSpec: '১৬জিবি র‍্যাম · ৫১২জিবি এসএসডি · কোর আল্ট্রা ৭',
      desc: 'অ্যামোলেড টাচস্ক্রিন ও ইন্টেল কোর আল্ট্রা প্রসেসর সমৃদ্ধ প্রফেশনাল আল্ট্রাবুক।',
      specs: [
        'প্রসেসর: Intel Core Ultra 7',
        'মেমোরি: 16GB LPDDR5X, 512GB NVMe',
        'ডিসপ্লে: 16" 3K Dynamic AMOLED 2X',
        'পোর্ট: 2x Thunderbolt 4, HDMI 2.1',
      ],
      warranty: '১ বছর ইন্টারন্যাশনাল ওয়ারেন্টি',
    },
    en: {
      name: 'Galaxy Book4 Pro (16-inch)',
      shortSpec: '16GB RAM · 512GB SSD · Core Ultra 7',
      desc: 'Pro-grade thin ultrabook featuring a 3K Dynamic AMOLED 2X touchscreen and Intel Core Ultra 7.',
      specs: [
        'Processor: Intel Core Ultra 7',
        'Memory: 16GB LPDDR5X, 512GB NVMe',
        'Display: 16" 3K Dynamic AMOLED 2X',
        'Ports: 2x Thunderbolt 4, HDMI 2.1',
      ],
      warranty: '1 Year International Warranty',
    },
    colors: [
      { id: 'moonstone', bn: 'মুনস্টোন গ্রে', en: 'Moonstone Gray', code: 'MG', swatch: '#595E64' },
      { id: 'platinum', bn: 'প্ল্যাটিনাম সিলভার', en: 'Platinum Silver', code: 'PS', swatch: '#CFCFD2' },
    ],
    configs: [
      { id: '512', label: '16GB · 512GB', price: 105000, oldPrice: 112000, sku: '512' },
      { id: '1tb', label: '32GB · 1TB', price: 132000, oldPrice: 141000, sku: '1TB' },
    ],
  },
  {
    id: 7,
    skuBase: 'IP16P',
    category: 'smartphones',
    brand: 'Apple',
    price: 129000,
    oldPrice: 136000,
    inStock: true,
    rating: '4.9',
    img: IMG_PHONE_STITCH,
    fallbackImg: IMG_PHONE_FALLBACK,
    bn: {
      name: 'আইফোন ১৬ প্রো (২৫৬জিবি)',
      shortSpec: 'A18 প্রো চিপ · টাইটানিয়াম · ৪K১২০fps',
      desc: 'ক্যামেরা কন্ট্রোল বাটন, প্রো-মোশন ১২০Hz ডিসপ্লে এবং শক্তিশালী A18 প্রো প্রসেসর।',
      specs: [
        'চিপ: Apple A18 Pro (3nm)',
        'স্টোরেজ: 256GB NVMe',
        'ক্যামেরা: 48MP Fusion + 5x Telephoto',
        'বডি: Grade 5 Titanium',
      ],
      warranty: '১ বছর অফিশিয়াল অ্যাপল ওয়ারেন্টি',
    },
    en: {
      name: 'iPhone 16 Pro (256GB)',
      shortSpec: 'A18 Pro Chip · Titanium · 4K 120fps',
      desc: 'Aerospace-grade titanium design with Camera Control, 5x Telephoto, and A18 Pro performance.',
      specs: [
        'Chip: Apple A18 Pro (3nm)',
        'Storage: 256GB NVMe',
        'Camera: 48MP Fusion + 5x Telephoto',
        'Body: Grade 5 Titanium',
      ],
      warranty: '1 Year Official Apple Warranty',
    },
    colors: [
      { id: 'natural', bn: 'ন্যাচারাল টাইটানিয়াম', en: 'Natural Titanium', code: 'NT', swatch: '#A29F97' },
      { id: 'desert', bn: 'ডেজার্ট টাইটানিয়াম', en: 'Desert Titanium', code: 'DT', swatch: '#C0A58C' },
      { id: 'black', bn: 'ব্ল্যাক টাইটানিয়াম', en: 'Black Titanium', code: 'BT', swatch: '#28292B' },
    ],
    configs: [
      { id: '128', label: '128GB', price: 116500, oldPrice: 123000, sku: '128' },
      { id: '256', label: '256GB', price: 129000, oldPrice: 136000, sku: '256' },
      { id: '512', label: '512GB', price: 152000, oldPrice: 160000, sku: '512' },
    ],
  },
  {
    id: 8,
    skuBase: 'APP2-USBC',
    category: 'audio',
    brand: 'Apple',
    price: 26500,
    oldPrice: 28900,
    inStock: true,
    rating: '4.8',
    img: IMG_HEADPHONES,
    bn: {
      name: 'এয়ারপডস প্রো (২য় জেনারেশন USB-C)',
      shortSpec: '২x নয়েজ ক্যান্সেলিং · ম্যাগসেফ কেস',
      desc: 'H2 চিপ, অ্যাডাপ্টিভ অডিও এবং ডাস্ট ও ওয়াটার রেজিস্ট্যান্স সহ কমপ্যাক্ট ইয়ারবাড।',
      specs: [
        'চিপ: Apple H2 Headphone Chip',
        'অডিও: Adaptive Transparency & ANC',
        'চার্জিং: MagSafe USB-C Case',
        'সুরক্ষা: IP54 Dust & Sweat Resistant',
      ],
      warranty: '১ বছর অফিশিয়াল ওয়ারেন্টি',
    },
    en: {
      name: 'AirPods Pro (2nd Gen USB-C)',
      shortSpec: '2x Active Noise Canceling · MagSafe',
      desc: 'Powered by the H2 chip for richer bass, Adaptive Audio, and IP54 dust and water resistance.',
      specs: [
        'Chip: Apple H2 Headphone Chip',
        'Audio: Adaptive Transparency & ANC',
        'Charging: MagSafe USB-C Case',
        'Rating: IP54 Dust & Sweat Resistant',
      ],
      warranty: '1 Year Official Warranty',
    },
    colors: [
      { id: 'white', bn: 'ক্লাসিক হোয়াইট', en: 'Classic White', code: 'WH', swatch: '#F0F1F2' },
    ],
    configs: [
      { id: 'std', label: 'USB-C MagSafe', price: 26500, oldPrice: 28900, sku: 'STD' },
      { id: 'care', label: '+ AppleCare+', price: 29900, oldPrice: 32500, sku: 'AC' },
    ],
  },
];

export const BRAND_OPTIONS = ['Apple', 'Samsung', 'Sony', 'Keychron', 'Garmin'];

export const CATEGORY_ORDER: CategoryId[] = [
  'all',
  'laptops',
  'smartphones',
  'audio',
  'wearables',
  'accessories',
];

export interface UITextBundle {
  brandName: string;
  brandTagline: string;
  searchPlaceholder: string;
  searchPlaceholderMobile: string;
  cartBtn: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  trust1Title: string;
  trust1Sub: string;
  trust2Title: string;
  trust2Sub: string;
  trust3Title: string;
  trust3Sub: string;
  trust4Title: string;
  trust4Sub: string;
  catalogHeading: string;
  catalogSubheading: string;
  categories: Record<CategoryId, string>;
  brandLabel: string;
  allBrands: string;
  priceLabel: string;
  priceOptions: Record<'all' | 'under-20k' | '20k-70k' | 'above-70k', string>;
  stockLabel: string;
  sortOptions: Record<'featured' | 'price-asc' | 'price-desc', string>;
  resetBtn: string;
  inStock: string;
  outOfStock: string;
  detailsBtn: string;
  addToCart: string;
  addedToast: string;
  specsHeading: string;
  colorLabel: string;
  storageLabel: string;
  emiPrefix: string;
  emiSuffix: string;
  deliveryBadge: string;
  addedModalMsg: string;
  viewCartBtn: string;
  emptyTitle: string;
  emptyDesc: string;
  emptyReset: string;
  drawerTitle: string;
  cartEmpty: string;
  browseBtn: string;
  checkoutHeading: string;
  lblName: string;
  phName: string;
  lblPhone: string;
  lblZone: string;
  zoneDhaka: string;
  zoneOutside: string;
  lblAddress: string;
  phAddress: string;
  lblPayment: string;
  payCod: string;
  payBkash: string;
  subtotal: string;
  delivery: string;
  total: string;
  confirmOrder: string;
  successTitle: string;
  continueShopping: string;
  recentOrdersTitle: string;
  footerCopy: string;
  footerSupport: string;
  footerHours: string;
  resultsSuffix: string;
}

export const UI_TEXT: Record<Language, UITextBundle> = {
  bn: {
    brandName: 'ভোল্টবাজার',
    brandTagline: 'অথেনটিক টেক স্টোর',
    searchPlaceholder: 'ল্যাপটপ, স্মার্টফোন, হেডফোন খুঁজুন...',
    searchPlaceholderMobile: 'ল্যাপটপ, ফোন, অডিও খুঁজুন...',
    cartBtn: 'কার্ট',
    heroEyebrow: 'অফিশিয়াল ওয়ারেন্টি ও ০% ইএমআই',
    heroTitle: 'আসল প্রযুক্তির সেরা সংগ্রহ, সরাসরি আপনার হাতে',
    heroSubtitle:
      'ল্যাপটপ, স্মার্টফোন, অডিও গিয়ার এবং প্রিমিয়াম এক্সেসরিজ—স্বচ্ছ মূল্য, ক্যাশ অন ডেলিভারি এবং দ্রুত হোম ডেলিভারিসহ।',
    heroCtaPrimary: 'পণ্য দেখুন',
    heroCtaSecondary: 'ফ্ল্যাগশিপ ডিল',
    trust1Title: '১০০% আসল পণ্য',
    trust1Sub: 'অফিশিয়াল ব্র্যান্ড ওয়ারেন্টি',
    trust2Title: 'ক্যাশ অন ডেলিভারি',
    trust2Sub: 'সারা দেশে ২৪–৭২ ঘণ্টায়',
    trust3Title: '০% সহজ ইএমআই',
    trust3Sub: '১২ মাস পর্যন্ত কিস্তি সুবিধা',
    trust4Title: '৭ দিনের রিপ্লেসমেন্ট',
    trust4Sub: 'ঝামেলামুক্ত রিটার্ন পলিসি',
    catalogHeading: 'জনপ্রিয় ইলেকট্রনিক্স ও গ্যাজেট',
    catalogSubheading: 'ক্যাটাগরি, ব্র্যান্ড ও বাজেট অনুযায়ী আপনার পছন্দের পণ্য বেছে নিন',
    categories: {
      all: 'সব পণ্য',
      laptops: 'ল্যাপটপ',
      smartphones: 'স্মার্টফোন',
      audio: 'অডিও ও হেডফোন',
      wearables: 'স্মার্টওয়াচ',
      accessories: 'এক্সেসরিজ',
    },
    brandLabel: 'ব্র্যান্ড:',
    allBrands: 'সব ব্র্যান্ড',
    priceLabel: 'মূল্য সীমা:',
    priceOptions: {
      all: 'যেকোনো মূল্য',
      'under-20k': '৳২০,০০০ এর নিচে',
      '20k-70k': '৳২০,০০০ – ৳৭০,০০০',
      'above-70k': '৳৭০,০০০+',
    },
    stockLabel: 'শুধু স্টকে থাকা পণ্য',
    sortOptions: {
      featured: 'জনপ্রিয়তা অনুযায়ী',
      'price-asc': 'কম থেকে বেশি দাম',
      'price-desc': 'বেশি থেকে কম দাম',
    },
    resetBtn: 'রিসেট',
    inStock: 'ইন স্টক',
    outOfStock: 'স্টক শেষ',
    detailsBtn: 'বিস্তারিত',
    addToCart: 'কার্টে যোগ করুন',
    addedToast: 'পণ্যটি কার্টে যোগ হয়েছে',
    specsHeading: 'মূল স্পেসিফিকেশন',
    colorLabel: 'রঙ নির্বাচন করুন:',
    storageLabel: 'ভ্যারিয়েন্ট নির্বাচন করুন:',
    emiPrefix: '০% ইএমআই:',
    emiSuffix: '/ মাস (১২ মাস)',
    deliveryBadge: 'ক্যাশ অন ডেলিভারি সুবিধা',
    addedModalMsg: 'নির্বাচিত ভ্যারিয়েন্ট কার্টে যোগ হয়েছে!',
    viewCartBtn: 'কার্ট দেখুন',
    emptyTitle: 'কোনো পণ্য পাওয়া যায়নি',
    emptyDesc: 'অনুগ্রহ করে অন্য কি-ওয়ার্ড দিয়ে খুঁজুন অথবা ফিল্টার রিসেট করুন।',
    emptyReset: 'সব ফিল্টার মুছুন',
    drawerTitle: 'শপিং কার্ট ও অর্ডার',
    cartEmpty: 'আপনার কার্টটি বর্তমানে খালি।',
    browseBtn: 'পণ্য দেখুন',
    checkoutHeading: 'অনলাইন অর্ডার তথ্য',
    lblName: 'আপনার নাম *',
    phName: 'যেমন: তানভীর আহমেদ',
    lblPhone: 'মোবাইল নম্বর *',
    lblZone: 'ডেলিভারি এলাকা',
    zoneDhaka: 'ঢাকার ভেতরে (৳৬০)',
    zoneOutside: 'ঢাকার বাইরে (৳১২০)',
    lblAddress: 'বিস্তারিত ঠিকানা *',
    phAddress: 'বাসা নং, রোড, এলাকা...',
    lblPayment: 'পেমেন্ট মাধ্যম',
    payCod: 'ক্যাশ অন ডেলিভারি',
    payBkash: 'বিকাশ / নগদ',
    subtotal: 'সাবটোটাল',
    delivery: 'ডেলিভারি চার্জ',
    total: 'সর্বমোট',
    confirmOrder: 'অর্ডার নিশ্চিত করুন',
    successTitle: 'অর্ডার সফলভাবে গৃহীত হয়েছে!',
    continueShopping: 'আরও কেনাকাটা করুন',
    recentOrdersTitle: 'সাম্প্রতিক অর্ডারসমূহ',
    footerCopy: '© ২০২৬ ভোল্টবাজার। সর্বস্বত্ব সংরক্ষিত।',
    footerSupport: 'হেল্পলাইন: +880 1700-000000',
    footerHours: 'সকাল ১০টা – রাত ১০টা',
    resultsSuffix: 'টি পণ্য পাওয়া গেছে',
  },
  en: {
    brandName: 'VoltBazar',
    brandTagline: 'Authentic Tech Store',
    searchPlaceholder: 'Search laptops, phones, headphones...',
    searchPlaceholderMobile: 'Search laptops, phones, audio...',
    cartBtn: 'Cart',
    heroEyebrow: 'Official Warranty & 0% EMI',
    heroTitle: 'Precision Tech & Authentic Gear, Delivered Fast',
    heroSubtitle:
      'Flagship laptops, smartphones, studio audio, and mechanical accessories with transparent BDT pricing and nationwide Cash on Delivery.',
    heroCtaPrimary: 'Browse Catalog',
    heroCtaSecondary: 'Flagship Deal',
    trust1Title: '100% Authentic',
    trust1Sub: 'Official Brand Warranty',
    trust2Title: 'Cash on Delivery',
    trust2Sub: '24–72h Nationwide Shipping',
    trust3Title: '0% Easy EMI',
    trust3Sub: 'Up to 12 Months Installment',
    trust4Title: '7-Day Replacement',
    trust4Sub: 'Hassle-free Return Policy',
    catalogHeading: 'Featured Electronics & Gadgets',
    catalogSubheading: 'Filter by category, brand, and budget to find your exact hardware',
    categories: {
      all: 'All Products',
      laptops: 'Laptops',
      smartphones: 'Smartphones',
      audio: 'Audio & Headphones',
      wearables: 'Smartwatches',
      accessories: 'Accessories',
    },
    brandLabel: 'Brand:',
    allBrands: 'All Brands',
    priceLabel: 'Price:',
    priceOptions: {
      all: 'Any Price',
      'under-20k': 'Under ৳20,000',
      '20k-70k': '৳20,000 – ৳70,000',
      'above-70k': 'Above ৳70,000',
    },
    stockLabel: 'In Stock Only',
    sortOptions: {
      featured: 'Featured',
      'price-asc': 'Price: Low to High',
      'price-desc': 'Price: High to Low',
    },
    resetBtn: 'Reset',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    detailsBtn: 'Details',
    addToCart: 'Add to Cart',
    addedToast: 'Added to cart',
    specsHeading: 'Key Specifications',
    colorLabel: 'Select Finish:',
    storageLabel: 'Configuration Variant:',
    emiPrefix: '0% EMI:',
    emiSuffix: '/ mo (12 mos)',
    deliveryBadge: 'Cash on Delivery Available',
    addedModalMsg: 'Selected variant added to cart!',
    viewCartBtn: 'View Cart',
    emptyTitle: 'No matching products found',
    emptyDesc: 'Try a different search keyword or reset your active filters.',
    emptyReset: 'Clear All Filters',
    drawerTitle: 'Shopping Cart & Order',
    cartEmpty: 'Your shopping cart is currently empty.',
    browseBtn: 'Browse Products',
    checkoutHeading: 'Online Order Details',
    lblName: 'Full Name *',
    phName: 'e.g. Tanvir Ahmed',
    lblPhone: 'Mobile Number *',
    lblZone: 'Delivery Zone',
    zoneDhaka: 'Inside Dhaka (৳60)',
    zoneOutside: 'Outside Dhaka (৳120)',
    lblAddress: 'Delivery Address *',
    phAddress: 'House, Road, Area...',
    lblPayment: 'Payment Method',
    payCod: 'Cash on Delivery',
    payBkash: 'bKash / Nagad',
    subtotal: 'Subtotal',
    delivery: 'Delivery Fee',
    total: 'Total',
    confirmOrder: 'Confirm Order',
    successTitle: 'Order Confirmed!',
    continueShopping: 'Continue Shopping',
    recentOrdersTitle: 'Recent Orders',
    footerCopy: '© 2026 VoltBazar. All rights reserved.',
    footerSupport: 'Helpline: +880 1700-000000',
    footerHours: '10:00 AM – 10:00 PM',
    resultsSuffix: ' products found',
  },
};

export function formatBDT(amount: number): string {
  return '৳' + amount.toLocaleString('en-IN');
}

export function buildSku(product: Product, colorId: string, configId: string): string {
  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const config = product.configs.find((c) => c.id === configId) ?? product.configs[0];
  return `${product.skuBase}-${config.sku}-${color.code}`;
}
