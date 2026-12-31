import React from 'react';
import { Language, Product } from '../types';
import { formatBDT, UITextBundle } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  lang: Language;
  text: UITextBundle;
  onOpenDetails: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  text,
  onOpenDetails,
  onQuickAdd,
}) => {
  const info = product[lang];

  return (
    <article className="group h-full rounded-[8px] border border-light-outline-variant bg-light-surface-container-lowest p-3 sm:p-4 flex flex-col justify-between gap-3 sm:gap-4 hover:border-light-primary hover:-translate-y-0.5 transition-all duration-150">
      <div className="flex flex-col gap-3">
        {/* Product Thumbnail */}
        <button
          type="button"
          onClick={() => onOpenDetails(product)}
          className="w-full rounded-[6px] bg-light-surface-container-low overflow-hidden aspect-[4/3] p-2 sm:p-3 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          aria-label={info.name}
        >
          <ProductImage
            src={product.img}
            fallbackSrc={product.fallbackImg}
            alt={info.name}
            className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-200"
          />
        </button>

        {/* Brand & Stock */}
        <div className="flex items-center justify-between gap-2 text-[12px]">
          <span className="font-mono text-light-on-surface-variant uppercase tracking-wide">
            {product.brand}
          </span>
          <span
            className={`font-body font-semibold whitespace-nowrap ${
              product.inStock ? 'text-light-primary' : 'text-light-error'
            }`}
          >
            {product.inStock ? text.inStock : text.outOfStock}
          </span>
        </div>

        {/* Title & Spec */}
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="text-left font-headline font-semibold text-[15px] sm:text-[17px] leading-[22px] sm:leading-[24px] text-light-on-surface hover:text-light-primary transition-colors duration-150 cursor-pointer line-clamp-2"
          >
            {info.name}
          </button>
          <p className="font-body text-[12px] sm:text-[13px] leading-[18px] text-light-on-surface-variant line-clamp-2">
            {info.shortSpec}
          </p>
        </div>
      </div>

      {/* Price & Actions */}
      <div className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant/70">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono font-bold text-[15px] sm:text-[16px] text-light-primary tabular-nums">
            {formatBDT(product.price)}
          </span>
          <span className="font-mono text-[12px] text-light-on-surface-variant line-through tabular-nums">
            {formatBDT(product.oldPrice)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="hidden sm:inline-flex items-center justify-center py-2 px-2 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary font-body text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            {text.detailsBtn}
          </button>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => onQuickAdd(product)}
            className="inline-flex items-center justify-center py-2 px-2 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 disabled:cursor-not-allowed font-body text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            {product.inStock ? text.addToCart : text.outOfStock}
          </button>
        </div>
      </div>
    </article>
  );
};
