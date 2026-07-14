'use client';

import React from 'react';
import { CATEGORY_CARDS } from '@/data/mockData';
import { ArrowRight } from 'lucide-react';

export default function CategoryBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {CATEGORY_CARDS.map((card) => (
          <div
            key={card.id}
            className="group relative h-[260px] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            {/* Background Image */}
            <img
              src={card.image}
              alt={card.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
            
            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <h3 className="text-xl font-extrabold text-white tracking-wide">
                {card.title}
              </h3>
              
              <div className="mt-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-700 transition">
                  {card.buttonText}
                  <ArrowRight className="h-3 w-3 stroke-[2.5]" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
