import React from 'react';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { HERO_IMAGE, HERO_IMAGE_FALLBACK, UITextBundle } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface HeroSectionProps {
  text: UITextBundle;
  onFlagshipClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ text, onFlagshipClick }) => {
  return (
    <section className="rounded-[12px] border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
      {/* Copy Column */}
      <div className="order-2 lg:order-1 lg:col-span-6 p-5 sm:p-6 lg:p-10 flex flex-col justify-center gap-4 lg:gap-5">
        <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-surface-variant text-light-primary">
          <BadgeCheck className="w-4 h-4 shrink-0" strokeWidth={2} />
          <span className="font-body text-[12px] font-semibold leading-tight">
            {text.heroEyebrow}
          </span>
        </div>

        <h1 className="font-headline font-bold text-[28px] leading-[34px] sm:text-[36px] sm:leading-[42px] lg:text-[42px] lg:leading-[48px] tracking-[-0.02em] text-light-on-surface text-balance">
          {text.heroTitle}
        </h1>

        <p className="font-body text-[14px] sm:text-[16px] leading-[22px] sm:leading-[25px] text-light-on-surface-variant max-w-prose">
          {text.heroSubtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#catalog-section"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 font-body text-[14px] font-semibold whitespace-nowrap"
          >
            <span>{text.heroCtaPrimary}</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.2} />
          </a>

          <button
            type="button"
            onClick={onFlagshipClick}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-150 font-body text-[14px] font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>{text.heroCtaSecondary}</span>
          </button>
        </div>
      </div>

      {/* Photography Column */}
      <div className="order-1 lg:order-2 lg:col-span-6 bg-light-surface-container-low min-h-[200px] sm:min-h-[300px] lg:min-h-[380px] overflow-hidden">
        <ProductImage
          src={HERO_IMAGE}
          fallbackSrc={HERO_IMAGE_FALLBACK}
          alt="Flagship ultrabook laptop, wireless headphones, and smartphone"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};
