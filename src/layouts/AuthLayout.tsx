import React from 'react';
import { Outlet } from 'react-router-dom';

export const AuthLayout: React.FC = () => (
  <div className="min-h-screen w-full flex justify-center bg-[#EEF0F4]">
    <div className="w-full max-w-[430px] min-h-screen bg-surface flex flex-col relative shadow-[0_0_32px_rgba(20,43,69,0.08)]">
      <Outlet />
    </div>
  </div>
);
