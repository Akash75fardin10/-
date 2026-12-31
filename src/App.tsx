import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Lock, SearchX } from 'lucide-react';
import {
  BRAND_OPTIONS,
  buildSku,
  CATEGORY_ORDER,
  PRODUCTS as INITIAL_PRODUCTS,
  UI_TEXT,
} from './data/catalog';
import {
  CartItem,
  CategoryId,
  DeliveryZoneCost,
  Language,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
  PriceRangeId,
  Product,
  SortOptionId,
} from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { SupportChatbot } from './components/SupportChatbot';

const STORAGE_KEYS = {
  lang: 'voltbazar_lang_v1',
  cart: 'voltbazar_cart_v1',
  orders: 'voltbazar_orders_v1',
  products: 'voltbazar_products_v1',
  adminAuth: 'voltbazar_admin_auth_v1',
};

function createDefaultCart(): CartItem[] {
  const initialIds = [3, 5];
  return initialIds
    .map((id) => {
      const p = INITIAL_PRODUCTS.find((item) => item.id === id);
      if (!p) return null;
      const color = p.colors[0];
      const config = p.configs[0];
      const sku = buildSku(p, color.id, config.id);
      return {
        key: `${p.id}::${color.id}::${config.id}`,
        productId: p.id,
        colorId: color.id,
        configId: config.id,
        sku,
        unitPrice: config.price,
        qty: 1,
      };
    })
    .filter((item): item is CartItem => item !== null);
}

function loadLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'en' || saved === 'bn') return saved;
  } catch {
    // ignore
  }
  return 'bn';
}

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.cart);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return createDefaultCart();
}

function loadOrders(): OrderRecord[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.orders);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [
    {
      orderId: 'VB-849201',
      customerName: 'তানভীর আহমেদ',
      phone: '01711223344',
      address: 'ধানমন্ডি ৩২, ঢাকা',
      deliveryZone: 60,
      paymentMethod: 'cod',
      subtotal: 34500,
      total: 34560,
      itemCount: 1,
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
  ];
}

function loadProducts(): Product[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.products);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return INITIAL_PRODUCTS;
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadLanguage);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOptionId>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [products, setProducts] = useState<Product[]>(loadProducts);
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [orders, setOrders] = useState<OrderRecord[]>(loadOrders);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState<boolean>(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.adminAuth) === 'true';
    } catch {
      return false;
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const catalogRef = useRef<HTMLElement | null>(null);

  const text = UI_TEXT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.adminAuth, String(isAdminLoggedIn));
    } catch {
      // ignore
    }
  }, [isAdminLoggedIn]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (brandFilter !== 'all' && p.brand !== brandFilter) return false;
      if (inStockOnly && !p.inStock) return false;
      if (priceRange === 'under-20k' && p.price >= 20000) return false;
      if (priceRange === '20k-70k' && (p.price < 20000 || p.price > 70000)) return false;
      if (priceRange === 'above-70k' && p.price <= 70000) return false;
      if (q) {
        const hay = `${p.bn.name} ${p.en.name} ${p.brand} ${p.bn.shortSpec} ${p.en.shortSpec}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, brandFilter, priceRange, inStockOnly, sortBy, searchQuery]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const resetFilters = () => {
    setActiveCategory('all');
    setBrandFilter('all');
    setPriceRange('all');
    setInStockOnly(false);
    setSortBy('featured');
    setSearchQuery('');
  };

  const handleAddToCart = ({
    product,
    colorId,
    configId,
    qty,
  }: {
    product: Product;
    colorId: string;
    configId: string;
    qty: number;
  }) => {
    const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
    const config = product.configs.find((c) => c.id === configId) ?? product.configs[0];
    const key = `${product.id}::${color.id}::${config.id}`;
    const sku = buildSku(product, color.id, config.id);

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          colorId: color.id,
          configId: config.id,
          sku,
          unitPrice: config.price,
          qty,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    if (!product.inStock) return;
    handleAddToCart({
      product,
      colorId: product.colors[0].id,
      configId: product.configs[0].id,
      qty: 1,
    });
    showToast(`${product[lang].name} — ${text.addedToast}`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSubmitOrder = ({
    customerName,
    phone,
    address,
    deliveryZone,
    paymentMethod,
  }: {
    customerName: string;
    phone: string;
    address: string;
    deliveryZone: DeliveryZoneCost;
    paymentMethod: PaymentMethod;
  }): OrderRecord => {
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const orderId = 'VB-' + Math.floor(100000 + Math.random() * 900000);
    const order: OrderRecord = {
      orderId,
      customerName,
      phone,
      address,
      deliveryZone,
      paymentMethod,
      subtotal,
      total: subtotal + deliveryZone,
      itemCount,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  };

  // Admin Actions
  const handleUpdateProductStock = (productId: number, inStock: boolean) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inStock } : p))
    );
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (productId: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, status } : o))
    );
  };

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // If Admin is logged in, show Admin Dashboard
  if (isAdminLoggedIn) {
    return (
      <AdminDashboard
        lang={lang}
        products={products}
        orders={orders}
        onLanguageChange={setLang}
        onLogout={() => setIsAdminLoggedIn(false)}
        onUpdateProductStock={handleUpdateProductStock}
        onUpdateProduct={handleUpdateProduct}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
        onUpdateOrderStatus={handleUpdateOrderStatus}
      />
    );
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        lang={lang}
        text={text}
        searchQuery={searchQuery}
        cartCount={cartCount}
        onLanguageChange={setLang}
        onSearchChange={setSearchQuery}
        onSearchSubmit={scrollToCatalog}
        onOpenCart={() => setCartOpen(true)}
        onBrandClick={() => {
          resetFilters();
        }}
      />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-6 py-5 md:py-6 flex flex-col gap-6 md:gap-10">
        <HeroSection
          text={text}
          onFlagshipClick={() => {
            const flagship = products.find((p) => p.id === 1);
            if (flagship) setSelectedProduct(flagship);
          }}
        />

        <TrustBar text={text} />

        {/* Catalog Section */}
        <section
          id="catalog-section"
          ref={catalogRef}
          className="flex flex-col gap-5 md:gap-6 scroll-mt-24"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline font-bold text-[24px] leading-[30px] sm:text-[32px] sm:leading-[38px] tracking-[-0.015em] text-light-on-surface">
                {text.catalogHeading}
              </h2>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                {text.catalogSubheading}
              </p>
            </div>
            <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
              {filteredProducts.length}
              {text.resultsSuffix}
            </span>
          </div>

          {/* Category Tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap"
            role="tablist"
            aria-label="Product Categories"
          >
            {CATEGORY_ORDER.map((catId) => {
              const active = activeCategory === catId;
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(catId)}
                  className={`shrink-0 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-body text-[13px] sm:text-[14px] font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-on-surface'
                  }`}
                >
                  {text.categories[catId]}
                </button>
              );
            })}
          </div>

          {/* Filter Controls Bar */}
          <div className="rounded-[8px] border border-light-outline-variant bg-light-surface-container-lowest p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full lg:w-auto">
              {/* Brand Filter */}
              <div className="flex items-center gap-2 flex-1 sm:flex-none min-w-[140px]">
                <label
                  htmlFor="brand-select"
                  className="hidden sm:inline font-body text-[12px] font-semibold text-light-on-surface-variant whitespace-nowrap"
                >
                  {text.brandLabel}
                </label>
                <select
                  id="brand-select"
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                  className="w-full sm:w-auto rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary cursor-pointer"
                >
                  <option value="all">{text.allBrands}</option>
                  {BRAND_OPTIONS.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="flex items-center gap-2 flex-1 sm:flex-none min-w-[150px]">
                <label
                  htmlFor="price-select"
                  className="hidden sm:inline font-body text-[12px] font-semibold text-light-on-surface-variant whitespace-nowrap"
                >
                  {text.priceLabel}
                </label>
                <select
                  id="price-select"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as PriceRangeId)}
                  className="w-full sm:w-auto rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary cursor-pointer"
                >
                  <option value="all">{text.priceOptions.all}</option>
                  <option value="under-20k">{text.priceOptions['under-20k']}</option>
                  <option value="20k-70k">{text.priceOptions['20k-70k']}</option>
                  <option value="above-70k">{text.priceOptions['above-70k']}</option>
                </select>
              </div>

              {/* In Stock Only Toggle */}
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 rounded accent-light-primary border-light-outline-variant cursor-pointer"
                />
                <span className="font-body text-[13px] text-light-on-surface whitespace-nowrap">
                  {text.stockLabel}
                </span>
              </label>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOptionId)}
                aria-label="Sort products"
                className="flex-1 sm:flex-none rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary cursor-pointer"
              >
                <option value="featured">{text.sortOptions.featured}</option>
                <option value="price-asc">{text.sortOptions['price-asc']}</option>
                <option value="price-desc">{text.sortOptions['price-desc']}</option>
              </select>

              <button
                type="button"
                onClick={resetFilters}
                className="px-3.5 py-1.5 rounded-[6px] border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface hover:border-light-primary font-body text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {text.resetBtn}
              </button>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  text={text}
                  onOpenDetails={setSelectedProduct}
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[8px] border border-light-outline-variant bg-light-surface-container-lowest p-10 text-center flex flex-col items-center gap-3">
              <SearchX className="w-10 h-10 text-light-on-surface-variant opacity-70" strokeWidth={1.6} />
              <h3 className="font-headline font-semibold text-[20px] text-light-on-surface">
                {text.emptyTitle}
              </h3>
              <p className="font-body text-[14px] text-light-on-surface-variant max-w-md">
                {text.emptyDesc}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-1 px-6 py-2.5 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-[14px] font-semibold transition-colors cursor-pointer"
              >
                {text.emptyReset}
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest mt-8 md:mt-10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-5 md:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <span className="font-headline font-bold text-[17px] text-light-on-surface">
              VoltBazar
            </span>
            <span className="font-body text-[12px] text-light-on-surface-variant">
              {text.footerCopy}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAdminLoginOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary font-body text-[12px] font-semibold transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-light-primary" strokeWidth={2} />
              <span>{lang === 'bn' ? 'অ্যাডমিন প্যানেল ড্যাশবোর্ড' : 'Admin Panel Login'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-body text-[12px] text-light-on-surface-variant">
            <span>{text.footerSupport}</span>
            <span aria-hidden="true">·</span>
            <span>{text.footerHours}</span>
          </div>
        </div>
      </footer>

      {/* Quick-add Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 rounded-[8px] border border-light-primary bg-light-surface-container-lowest shadow-lg px-4 py-2.5 flex items-center gap-2.5 text-light-primary font-body text-[13px] font-semibold max-w-[92vw]"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.2} />
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="underline text-light-on-surface hover:text-light-primary whitespace-nowrap ml-1 cursor-pointer"
          >
            {text.viewCartBtn}
          </button>
        </div>
      )}

      {/* Product Detail & Variant Modal */}
      <ProductDetailModal
        product={selectedProduct}
        lang={lang}
        text={text}
        onLanguageChange={setLang}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Shopping Cart & Online Order Slide-over Drawer */}
      <CartDrawer
        open={cartOpen}
        lang={lang}
        text={text}
        products={products}
        cart={cart}
        recentOrders={orders}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onSubmitOrder={handleSubmitOrder}
      />

      {/* AI Support & Order Tracking Chatbot Widget */}
      <SupportChatbot
        lang={lang}
        text={text}
        products={products}
        orders={orders}
      />

      {/* Admin Login Modal */}
      <AdminLoginModal
        open={adminLoginOpen}
        lang={lang}
        onClose={() => setAdminLoginOpen(false)}
        onLoginSuccess={() => {
          setIsAdminLoggedIn(true);
        }}
      />
    </div>
  );
}
