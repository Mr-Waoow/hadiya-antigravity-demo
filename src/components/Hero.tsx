'use client';

import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

const RELATION_TAGS = [
  'Friend / Associate',
  'Husband / Wife / Partner',
  'Son / Daughter / Child',
  'Father / Mother / Parent',
];

export default function Hero() {
  const [relationText, setRelationText] = useState('');

  return (
    <section className="relative flex min-h-[500px] items-center justify-center overflow-hidden py-20 px-4 text-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `url('/hero-bg.jpg')` }}
      />
      <div className="absolute inset-0 bg-black/45" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl drop-shadow-sm font-sans">
          Let's find the perfect gift for you
        </h1>
        
        {/* Search / Gift Finder Form */}
        <div className="mt-8 mx-auto max-w-2xl bg-white/10 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-white/20">
          <div className="flex items-center bg-white rounded-full p-1 overflow-hidden shadow-inner">
            <input
              type="text"
              placeholder="What is your relation?"
              value={relationText}
              onChange={(e) => setRelationText(e.target.value)}
              className="flex-grow px-6 py-3 text-zinc-800 placeholder-zinc-400 focus:outline-none text-sm sm:text-base bg-transparent font-medium"
            />
            <div className="flex items-center gap-1.5 pr-1">
              <button 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition shadow-md"
                aria-label="Search"
              >
                <Search className="h-4 w-4" />
              </button>
              <button 
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:bg-zinc-50 transition"
                aria-label="Options"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Relationship Tags */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {RELATION_TAGS.map((tag, idx) => (
            <button
              key={idx}
              onClick={() => setRelationText(tag)}
              className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition border border-white/10 backdrop-blur-sm"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
