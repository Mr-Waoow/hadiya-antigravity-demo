'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, Star } from 'lucide-react';
import { Product } from '@/data/mockData';

interface ProductCarouselProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

export default function ProductCarousel({ title, products, viewAllLink = '#' }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 relative group/carousel">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 font-sans">
          {title}
        </h2>
        
        <div className="flex items-center gap-4">
          <a href={viewAllLink} className="text-xs font-bold text-zinc-500 hover:text-red-600 transition tracking-wide uppercase">
            View All
          </a>
          {/* Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => scroll('left')}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm hover:bg-zinc-50 hover:text-zinc-900 transition"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm hover:bg-zinc-50 hover:text-zinc-900 transition"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Products list wrapper */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 snap-start flex flex-col group/card bg-white rounded-2xl border border-zinc-100 overflow-hidden hover:shadow-md transition-all duration-300 relative cursor-pointer"
            style={{ width: '260px' }}
          >
            {/* Wishlist Button */}
            <button 
              className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-zinc-600 hover:text-red-500 transition shadow-sm"
              aria-label="Add to wishlist"
            >
              <Heart className="h-4 w-4" />
            </button>

            {/* Tag (e.g. Sale, New, Exclusive) */}
            {product.tag && (
              <span className={`absolute top-3 left-3 z-10 text-[10px] uppercase font-black tracking-widest px-2 py-0.5 rounded shadow-sm text-white ${
                product.isSale ? 'bg-red-500' : 'bg-zinc-900'
              }`}>
                {product.tag}
              </span>
            )}

            {/* Product Image */}
            <div className="relative h-[220px] w-full bg-zinc-50 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                draggable={false}
              />
            </div>

            {/* Content info */}
            <div className="p-4 flex flex-col justify-between flex-grow">
              <div>
                {/* Rating */}
                {product.rating && (
                  <div className="flex items-center gap-1 mb-1">
                    <Star className="h-3 w-3 fill-amber-400 stroke-amber-400" />
                    <span className="text-[10px] font-bold text-zinc-600">{product.rating}</span>
                  </div>
                )}
                <h3 className="text-sm font-bold text-zinc-800 line-clamp-2 leading-tight group-hover/card:text-red-600 transition">
                  {product.name}
                </h3>
              </div>
              
              {/* Pricing */}
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-sm font-extrabold text-zinc-900">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-xs text-zinc-400 line-through font-semibold">
                    {product.originalPrice}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
