import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BRAND_INFO } from '../../utils/brand';

export const SplashPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding', { replace: true });
    }, 1600);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-surface px-8 min-h-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center gap-4"
      >
        <img
          src={BRAND_INFO.logo}
          alt={BRAND_INFO.name}
          className="h-14 w-auto object-contain"
        />
        {/* <div>
          <h1 className="text-xl font-bold text-primary">{BRAND_INFO.name}</h1>
          <p className="text-sm text-text-secondary mt-0.5">
            {BRAND_INFO.tagline}
          </p>
        </div> */}

        <div className="mt-6 w-8 h-8 border-3 border-border border-t-accent rounded-full animate-spin" />
      </motion.div>

      <p className="absolute bottom-8 text-xs text-text-secondary">
        {BRAND_INFO.location}
      </p>
    </div>
  );
};
