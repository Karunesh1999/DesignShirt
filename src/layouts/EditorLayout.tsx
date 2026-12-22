import React from 'react';
import { Outlet } from 'react-router-dom';
import { BottomNav } from '../components/navigation/BottomNav';

export const EditorLayout: React.FC = () => (
  <div className="min-h-screen w-full flex justify-center bg-[#EEF0F4]">
    <div className="w-full max-w-[430px] min-h-screen bg-bg flex flex-col relative shadow-[0_0_32px_rgba(20,43,69,0.08)]">
      <main className="flex-1 flex flex-col pb-[72px]">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  </div>
);
