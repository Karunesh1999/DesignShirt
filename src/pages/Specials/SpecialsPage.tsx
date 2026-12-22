import React from 'react';
import { Phone, Sparkles } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { BRAND_INFO } from '../../utils/brand';

export const SpecialsPage: React.FC = () => (
  <div className="flex flex-col pb-6">
    <TopBar title="Specials" showBack showCart />
    <div className="p-4 flex flex-col gap-3">
      <div className="rounded-[14px] p-5 bg-primary text-white border border-primary flex flex-col gap-2 shadow-[var(--shadow-soft)]">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
          <Sparkles className="w-4 h-4" />
          Always included
        </span>
        <h2 className="text-lg font-bold">Free Custom Art Design &amp; Free Setup</h2>
        <p className="text-sm text-white/85 leading-relaxed">
          No active seasonal coupons are currently published on designaprintnow.com/specials/. Call our team for competitive quote-based pricing on your order.
        </p>
        <a
          href={BRAND_INFO.phoneHref}
          className="mt-2 inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[12px] bg-accent text-white text-sm font-semibold"
        >
          <Phone className="w-4 h-4" />
          Call {BRAND_INFO.phone}
        </a>
      </div>
    </div>
  </div>
);
