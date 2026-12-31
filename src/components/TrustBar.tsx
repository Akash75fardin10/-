import React from 'react';
import { CreditCard, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { UITextBundle } from '../data/catalog';

interface TrustBarProps {
  text: UITextBundle;
}

export const TrustBar: React.FC<TrustBarProps> = ({ text }) => {
  const items = [
    { icon: ShieldCheck, title: text.trust1Title, sub: text.trust1Sub },
    { icon: Truck, title: text.trust2Title, sub: text.trust2Sub },
    { icon: CreditCard, title: text.trust3Title, sub: text.trust3Sub },
    { icon: RefreshCw, title: text.trust4Title, sub: text.trust4Sub },
  ];

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="rounded-[8px] border border-light-outline-variant bg-light-surface-container-lowest p-3 sm:p-4 flex items-center gap-3"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-[6px] bg-light-surface-variant text-light-primary inline-flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" strokeWidth={2} />
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-body text-[13px] sm:text-[14px] font-semibold text-light-on-surface leading-tight">
                {item.title}
              </span>
              <span className="hidden sm:block font-body text-[12px] text-light-on-surface-variant leading-snug mt-0.5">
                {item.sub}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
};
