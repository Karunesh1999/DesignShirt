import React from 'react';
import { Phone } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { BRAND_INFO } from '../../utils/brand';

const FAQS = [
  {
    q: 'How does pricing work?',
    a: 'Design A Print Now provides custom, quote-based pricing tailored to your garment selection, quantities, and print locations.',
  },
  {
    q: 'Do you charge for setup or custom artwork?',
    a: 'Free custom art design and free setup are included with your order.',
  },
  {
    q: 'Where do you ship?',
    a: 'We serve thousands of satisfied customers and ship to all 50 states from Charleston, South Carolina.',
  },
  {
    q: 'What are your business hours?',
    a: 'Monday – Friday, 10am – 5pm ET. Closed Saturday and Sunday.',
  },
];

export const SupportPage: React.FC = () => (
  <div className="flex flex-col pb-6">
    <TopBar title="Support & FAQ" showBack />
    <div className="p-4 flex flex-col gap-3">
      {FAQS.map((item) => (
        <Card key={item.q} className="p-4">
          <h2 className="text-sm font-bold text-primary mb-1">{item.q}</h2>
          <p className="text-xs text-text-secondary leading-relaxed">{item.a}</p>
        </Card>
      ))}
      <a
        href={BRAND_INFO.phoneHref}
        className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-[12px] bg-accent text-white text-sm font-semibold"
      >
        <Phone className="w-4 h-4" />
        Call {BRAND_INFO.phone}
      </a>
    </div>
  </div>
);
