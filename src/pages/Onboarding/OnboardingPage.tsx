import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAppStore } from '../../store/useAppStore';

const SLIDES = [
  {
    title: 'Explore premium apparel',
    description:
      'Browse national name brands across T-shirts, sweatshirts, sweatpants, polos, tote bags, and aprons.',
    image: '/assets/categories/t-shirts.jpg',
  },
  {
    title: 'Customize your products',
    description:
      'Add text, upload your logo, or pick custom graphics in our independent mobile design studio.',
    image: '/assets/categories/sweatshirts.jpg',
  },
  {
    title: 'Get your custom designs printed',
    description:
      'Free custom art design, free setup, and reliable shipping to customers in all 50 states.',
    image: '/assets/categories/hero-slider.jpg',
  },
];

export const OnboardingPage: React.FC = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const setOnboardingComplete = useAppStore((s) => s.setOnboardingComplete);

  const finish = (to = '/home') => {
    setOnboardingComplete(true);
    navigate(to, { replace: true });
  };

  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-surface px-5 pt-6 pb-8 justify-between">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => finish('/home')}
          className="text-sm font-semibold text-text-secondary hover:text-primary min-h-[44px] px-2 cursor-pointer"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="w-full flex flex-col items-center text-center"
          >
            <div className="w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-bg border border-border mb-6">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-2xl font-bold text-primary mb-2 leading-tight">
              {slide.title}
            </h1>
            <p className="text-sm text-text-secondary max-w-[300px] leading-relaxed">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-5">
        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-7 bg-accent' : 'w-2 bg-border'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          <Button
            variant="accent"
            size="lg"
            fullWidth
            onClick={() => (isLast ? finish('/home') : setIndex((i) => i + 1))}
          >
            {isLast ? 'Get Started' : 'Next'}
            <ArrowRight className="w-4 h-4" />
          </Button>
          {isLast && (
            <Button
              variant="outline"
              fullWidth
              onClick={() => finish('/login')}
            >
              Sign in to account
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
