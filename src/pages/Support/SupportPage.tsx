import React, { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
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

export const SupportPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Support & FAQ" showBack />
      <div className="p-2.5 flex flex-col gap-1">
        {FAQS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <Card key={item.q} className="overflow-hidden">
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                aria-expanded={isOpen}
                className="w-full px-3 py-2 flex items-center justify-between gap-2 text-left"
              >
                <h2 className="text-sm font-bold text-primary">{item.q}</h2>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-text-secondary transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-3 pb-2.5 pt-0">
                  <p className="text-xs text-text-secondary leading-relaxed">{item.a}</p>
                </div>
              )}
            </Card>
          );
        })}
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
};
