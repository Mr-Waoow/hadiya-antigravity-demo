'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { RELATIONS_DATA } from '@/data/mockData';

export default function RelationsList() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.6;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 relative group">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 font-sans">
          Find Gifts by Relations
        </h2>
        {/* Navigation Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => scroll('left')}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm hover:bg-zinc-50 hover:text-zinc-900 transition"
            aria-label="Previous relations"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm hover:bg-zinc-50 hover:text-zinc-900 transition"
            aria-label="Next relations"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {RELATIONS_DATA.map((relation) => (
          <div
            key={relation.id}
            className="flex flex-col items-center flex-shrink-0 snap-start select-none cursor-pointer"
            style={{ width: '96px' }}
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-zinc-100 ring-4 ring-zinc-50 transition-all duration-300 hover:scale-105 hover:border-red-200 hover:ring-red-50">
              <img
                src={relation.image}
                alt={relation.name}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
            <span className="mt-3 text-xs font-bold text-zinc-700 tracking-wide text-center">
              {relation.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
