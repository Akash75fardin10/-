import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  X,
} from 'lucide-react';
import { Language, Product } from '../types';
import { buildSku, formatBDT, UITextBundle } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  lang: Language;
  text: UITextBundle;
  onLanguageChange: (lang: Language) => void;
  onClose: () => void;
  onAddToCart: (payload: {
    product: Product;
    colorId: string;
    configId: string;
    qty: number;
  }) => void;
  onOpenCart: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  text,
  onLanguageChange,
  onClose,
  onAddToCart,
  onOpenCart,
}) => {
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [selectedConfigId, setSelectedConfigId] = useState<string>('');
  const [qty, setQty] = useState<number>(1);
  const [showAddedBanner, setShowAddedBanner] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedColorId(product.colors[0].id);
    setSelectedConfigId(product.configs[0].id);
    setQty(1);
    setShowAddedBanner(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const info = product[lang];
  const selectedColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  const selectedConfig =
    product.configs.find((c) => c.id === selectedConfigId) ?? product.configs[0];
  const sku = buildSku(product, selectedColor.id, selectedConfig.id);
  const totalPrice = selectedConfig.price * qty;
  const totalOldPrice = selectedConfig.oldPrice * qty;
  const monthlyEmi = Math.round(totalPrice / 12);

  const handleAdd = () => {
    if (!product.inStock) return;
    onAddToCart({
      product,
      colorId: selectedColor.id,
      configId: selectedConfig.id,
      qty,
    });
    setShowAddedBanner(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6 bg-light-inverse-surface/60 animate-backdrop-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pd-modal-title"
        className="w-full md:max-w-4xl max-h-[90vh] rounded-t-[16px] md:rounded-[12px] border border-light-outline-variant bg-light-surface-container-lowest shadow-2xl overflow-hidden flex flex-col animate-sheet-enter md:animate-modal-enter"
      >
        {/* Modal Header */}
        <div className="px-4 md:px-6 py-3 md:py-4 border-b border-light-outline-variant flex items-center justify-between gap-3 bg-light-surface-container-lowest shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-primary font-body text-[12px] font-semibold whitespace-nowrap">
              {text.categories[product.category]}
            </span>
            <span className="hidden sm:inline font-mono text-[12px] text-light-on-surface-variant truncate">
              SKU: {sku}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low p-0.5">
              <button
                type="button"
                onClick={() => onLanguageChange('bn')}
                className={`px-2.5 py-1 rounded-full font-body text-[12px] font-semibold transition-colors cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-full font-body text-[12px] font-semibold transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-9 h-9 md:w-10 md:h-10 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-4 md:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start flex-1">
          {/* Left Column: Media & Specs */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="rounded-[8px] border border-light-outline-variant bg-light-surface-container-low p-4 md:p-6 flex items-center justify-center aspect-[4/3]">
              <ProductImage
                src={product.img}
                fallbackSrc={product.fallbackImg}
                alt={info.name}
                className="w-full h-full object-contain max-h-60"
              />
            </div>

            <div className="hidden md:flex flex-col gap-2 rounded-[8px] border border-light-outline-variant bg-light-surface p-4">
              <span className="font-body text-[14px] font-semibold text-light-on-surface">
                {text.specsHeading}
              </span>
              <ul className="flex flex-col gap-1.5 font-body text-[13px] text-light-on-surface-variant">
                {info.specs.map((spec) => (
                  <li key={spec} className="leading-snug">
                    • {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Title, Price, Variant Controls, Actions */}
          <div className="md:col-span-7 flex flex-col gap-4 md:gap-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[12px] text-light-on-surface-variant uppercase tracking-wide">
                  {product.brand}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-body text-[12px] font-semibold ${
                    product.inStock
                      ? 'bg-light-surface-variant text-light-primary'
                      : 'bg-light-error-container text-light-on-error-container'
                  }`}
                >
                  {product.inStock && <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.2} />}
                  {product.inStock ? text.inStock : text.outOfStock}
                </span>
              </div>

              <h2
                id="pd-modal-title"
                className="font-headline font-bold text-[22px] leading-[28px] md:text-[30px] md:leading-[36px] tracking-[-0.015em] text-light-on-surface text-balance"
              >
                {info.name}
              </h2>

              <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                {info.desc}
              </p>
            </div>

            {/* Price & EMI Card */}
            <div className="rounded-[8px] border border-light-outline-variant bg-light-surface-container-low p-3.5 md:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono font-bold text-[22px] text-light-primary tabular-nums">
                  {formatBDT(totalPrice)}
                </span>
                <span className="font-mono text-[14px] text-light-on-surface-variant line-through tabular-nums">
                  {formatBDT(totalOldPrice)}
                </span>
              </div>
              <span className="font-body text-[12px] font-semibold text-light-secondary tabular-nums">
                {text.emiPrefix} {formatBDT(monthlyEmi)} {text.emiSuffix}
              </span>
            </div>

            {/* Color Selector */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 text-[13px]">
                <span className="font-body font-semibold text-light-on-surface">
                  {text.colorLabel}
                </span>
                <span className="font-body font-semibold text-light-primary">
                  {selectedColor[lang]}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {product.colors.map((c) => {
                  const active = c.id === selectedColor.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedColorId(c.id);
                        setShowAddedBanner(false);
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-[6px] font-body text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-2 border-light-primary bg-light-surface-variant text-light-primary'
                          : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: c.swatch }}
                        aria-hidden="true"
                      />
                      <span>{c[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Storage / Config Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-body text-[13px] font-semibold text-light-on-surface">
                {text.storageLabel}
              </span>
              <div
                className={`grid gap-2 ${
                  product.configs.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                }`}
              >
                {product.configs.map((cfg) => {
                  const active = cfg.id === selectedConfig.id;
                  return (
                    <button
                      key={cfg.id}
                      type="button"
                      onClick={() => {
                        setSelectedConfigId(cfg.id);
                        setShowAddedBanner(false);
                      }}
                      className={`p-2.5 rounded-[6px] text-left flex flex-col gap-0.5 transition-colors cursor-pointer ${
                        active
                          ? 'border-2 border-light-primary bg-light-surface-variant'
                          : 'border border-light-outline-variant bg-light-surface hover:border-light-primary'
                      }`}
                    >
                      <span className="font-mono text-[12px] font-bold text-light-on-surface leading-tight">
                        {cfg.label}
                      </span>
                      <span className="font-mono text-[12px] text-light-primary tabular-nums">
                        {formatBDT(cfg.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Specs Card */}
            <div className="flex md:hidden flex-col gap-1.5 rounded-[8px] border border-light-outline-variant bg-light-surface p-3">
              <span className="font-body text-[13px] font-semibold text-light-on-surface">
                {text.specsHeading}
              </span>
              <ul className="flex flex-col gap-1 font-body text-[12px] text-light-on-surface-variant">
                {info.specs.map((spec) => (
                  <li key={spec}>• {spec}</li>
                ))}
              </ul>
            </div>

            {/* Warranty & Delivery Trust Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="flex items-center gap-2 rounded-[6px] border border-light-outline-variant bg-light-surface p-2.5">
                <ShieldCheck className="w-4 h-4 text-light-primary shrink-0" strokeWidth={2} />
                <span className="font-body text-[12px] text-light-on-surface leading-tight">
                  {info.warranty}
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-[6px] border border-light-outline-variant bg-light-surface p-2.5">
                <Truck className="w-4 h-4 text-light-primary shrink-0" strokeWidth={2} />
                <span className="font-body text-[12px] text-light-on-surface leading-tight">
                  {text.deliveryBadge}
                </span>
              </div>
            </div>

            {/* Desktop Qty + CTA Row */}
            <div className="hidden md:flex items-center gap-3 pt-3 border-t border-light-outline-variant">
              <div className="inline-flex items-center rounded-[6px] border border-light-outline-variant bg-light-surface h-11">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <Minus className="w-4 h-4" strokeWidth={2.2} />
                </button>
                <span className="w-10 text-center font-mono font-bold text-[15px] tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.2} />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleAdd}
                className="flex-1 h-11 px-6 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 disabled:cursor-not-allowed font-body text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" strokeWidth={2} />
                <span>{product.inStock ? text.addToCart : text.outOfStock}</span>
              </button>
            </div>

            {/* Added Confirmation Banner */}
            {showAddedBanner && (
              <div className="rounded-[6px] border border-light-primary bg-light-surface-variant px-4 py-2.5 flex items-center justify-between gap-3 text-light-primary font-body text-[13px] font-semibold">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{text.addedModalMsg}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="underline hover:opacity-80 whitespace-nowrap cursor-pointer"
                >
                  {text.viewCartBtn}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Sticky Bottom Action Bar */}
        <div className="flex md:hidden px-4 py-3 border-t border-light-outline-variant bg-light-surface-container-lowest items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center rounded-[6px] border border-light-outline-variant bg-light-surface h-11">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-9 h-full inline-flex items-center justify-center text-light-on-surface cursor-pointer"
            >
              <Minus className="w-4 h-4" strokeWidth={2.2} />
            </button>
            <span className="w-8 text-center font-mono font-bold text-[14px] tabular-nums">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-9 h-full inline-flex items-center justify-center text-light-on-surface cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </div>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAdd}
            className="flex-1 h-11 rounded-[6px] bg-light-primary text-light-on-primary disabled:opacity-50 font-body text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" strokeWidth={2} />
            <span>{product.inStock ? text.addToCart : text.outOfStock}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
