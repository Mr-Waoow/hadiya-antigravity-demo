'use client';

import React from 'react';
import { OCCASIONS_DATA, FRIENDSHIP_IDEAS } from '@/data/mockData';

export default function OccasionsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      {/* Gifts for Every Occasion */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 font-sans mb-6">
          Gifts for Every Occasion
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 justify-items-center">
          {OCCASIONS_DATA.map((occasion) => (
            <div key={occasion.id} className="flex flex-col items-center group cursor-pointer text-center">
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-zinc-200 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-red-200 group-hover:shadow-md">
                <img
                  src={occasion.image}
                  alt={occasion.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="mt-3 text-xs font-bold text-zinc-700 leading-tight">
                {occasion.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Gift Ideas from Friendship */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 font-sans mb-6">
          Gift Ideas from Friendship
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 justify-items-center">
          {FRIENDSHIP_IDEAS.map((idea) => (
            <div key={idea.id} className="flex flex-col items-center group cursor-pointer text-center">
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-zinc-200 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-red-200 group-hover:shadow-md">
                <img
                  src={idea.image}
                  alt={idea.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="mt-3 text-xs font-bold text-zinc-700 leading-tight">
                {idea.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
