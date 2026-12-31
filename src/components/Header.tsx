import React from 'react';
import { Search, ShoppingCart, Zap } from 'lucide-react';
import { Language } from '../types';
import { UITextBundle } from '../data/catalog';

interface HeaderProps {
  lang: Language;
  text: UITextBundle;
  searchQuery: string;
  cartCount: number;
  onLanguageChange: (lang: Language) => void;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onOpenCart: () => void;
  onBrandClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  text,
  searchQuery,
  cartCount,
  onLanguageChange,
  onSearchChange,
  onSearchSubmit,
  onOpenCart,
  onBrandClick,
}) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-3 md:py-4 flex flex-col gap-3 md:gap-0">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          {/* Brand Mark */}
          <a
            href="#top"
            onClick={onBrandClick}
            className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
          >
            <span className="w-9 h-9 md:w-10 md:h-10 rounded-[6px] bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" strokeWidth={2.2} fill="currentColor" />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-headline font-bold text-[18px] leading-[22px] text-light-on-surface whitespace-nowrap">
                {text.brandName}
              </span>
              <span className="hidden sm:block font-body text-[12px] leading-[16px] text-light-on-surface-variant whitespace-nowrap">
                {text.brandTagline}
              </span>
            </div>
          </a>

          {/* Desktop Global Searchbar */}
          <form
            onSubmit={handleFormSubmit}
            role="search"
            className="hidden md:flex flex-1 max-w-xl items-center rounded-[6px] border border-light-outline-variant bg-light-surface overflow-hidden focus-within:border-light-primary transition-colors duration-150"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search electronics"
              placeholder={text.searchPlaceholder}
              className="w-full border-0 bg-transparent px-4 py-2 text-[14px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="px-4 py-2 bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 cursor-pointer shrink-0 inline-flex items-center justify-center"
            >
              <Search className="w-5 h-5" strokeWidth={2} />
            </button>
          </form>

          {/* Header Actions: Language Switcher + Cart */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <div
              className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low p-1"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('bn')}
                className={`px-2.5 md:px-3 py-1 rounded-full font-body text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 md:px-3 py-1 rounded-full font-body text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={text.cartBtn}
              className="relative inline-flex items-center gap-2 px-3 md:px-4 h-10 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors duration-150 cursor-pointer shrink-0"
            >
              <ShoppingCart className="w-5 h-5 text-light-primary" strokeWidth={2} />
              <span className="hidden sm:inline font-body text-[14px] font-semibold whitespace-nowrap">
                {text.cartBtn}
              </span>
              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-light-primary text-light-on-primary font-mono text-[12px] font-bold tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Searchbar */}
        <form
          onSubmit={handleFormSubmit}
          role="search"
          className="flex md:hidden items-center rounded-[6px] border border-light-outline-variant bg-light-surface overflow-hidden focus-within:border-light-primary transition-colors duration-150"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search products"
            placeholder={text.searchPlaceholderMobile}
            className="w-full border-0 bg-transparent px-3 py-2 text-[14px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            aria-label="Search"
            className="px-3 py-2 bg-light-primary text-light-on-primary cursor-pointer shrink-0 inline-flex items-center justify-center"
          >
            <Search className="w-5 h-5" strokeWidth={2} />
          </button>
        </form>
      </div>
    </header>
  );
};
