'use client';

import React, { useState } from 'react';
import { Gift, Flower2, Cake } from 'lucide-react';

export default function CategoryTabs() {
  const [activeTab, setActiveTab] = useState<'gifts' | 'flowers' | 'chocolates'>('gifts');

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="text-xl font-bold tracking-tight text-zinc-900 font-sans mb-6">
        Shop By Partner
      </h2>
      
      <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        {/* Tab 1: Gifts */}
        <button
          onClick={() => setActiveTab('gifts')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 rounded-xl py-6 px-4 text-center font-bold transition shadow-sm border ${
            activeTab === 'gifts'
              ? 'bg-[#FEE21E] border-[#FEE21E] text-zinc-950 scale-[1.02]'
              : 'bg-zinc-50 border-zinc-100 hover:bg-zinc-100 text-zinc-700'
          }`}
        >
          <Gift className="h-6 w-6 stroke-[2.5]" />
          <span className="text-sm sm:text-base font-extrabold uppercase tracking-wider">Gifts</span>
        </button>

        {/* Tab 2: Flowers */}
        <button
          onClick={() => setActiveTab('flowers')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 rounded-xl py-6 px-4 text-center font-bold transition shadow-sm border ${
            activeTab === 'flowers'
              ? 'bg-zinc-100 border-zinc-200 text-zinc-900 scale-[1.02]'
              : 'bg-zinc-50 border-zinc-100 hover:bg-zinc-100 text-zinc-700'
          }`}
        >
          <Flower2 className="h-6 w-6 stroke-[2.5] text-red-500" />
          <span className="text-sm sm:text-base font-extrabold uppercase tracking-wider">Flower</span>
        </button>

        {/* Tab 3: Truffles/Chocolates */}
        <button
          onClick={() => setActiveTab('chocolates')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 rounded-xl py-6 px-4 text-center font-bold transition shadow-sm border ${
            activeTab === 'chocolates'
              ? 'bg-zinc-950 border-zinc-950 text-white scale-[1.02]'
              : 'bg-zinc-50 border-zinc-100 hover:bg-zinc-100 text-zinc-700'
          }`}
        >
          <Cake className="h-6 w-6 stroke-[2.5] text-amber-400" />
          <span className="text-sm sm:text-base font-extrabold uppercase tracking-wider">Combo</span>
        </button>
      </div>
    </section>
  );
}
