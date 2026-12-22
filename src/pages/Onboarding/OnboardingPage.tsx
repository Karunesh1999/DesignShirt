import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAppStore } from '../../store/useAppStore';

const SLIDES = [
  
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
    image: '/assets/products/sweatshirt-996Y.jpg',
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
    <div className="relative flex-1 flex flex-col min-h-screen w-full bg-surface overflow-hidden justify-between">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex items-center justify-end px-5 pt-6">
        <button
          type="button"
          onClick={() => finish('/home')}
          className="text-sm font-semibold text-white bg-black/35 hover:bg-black/50 backdrop-blur-sm rounded-full min-h-[40px] px-4 cursor-pointer transition-colors"
        >
          Skip
        </button>
      </div>

      <div className="relative z-10 flex flex-col gap-5 px-5 pb-8 pt-10 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-7 bg-accent' : 'w-2 bg-white/50'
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
              className="bg-surface/90 backdrop-blur-sm"
            >
              Sign in to account
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
