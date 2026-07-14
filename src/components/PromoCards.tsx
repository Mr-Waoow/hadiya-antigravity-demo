'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function PromoCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Card 1: Promoted by AI */}
        <div 
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-950 to-amber-900 text-white p-8 min-h-[220px] flex flex-col justify-between shadow-lg group hover:shadow-xl transition-all duration-300"
        >
          {/* Decorative image/background mesh */}
          <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-35 bg-cover bg-center pointer-events-none group-hover:scale-105 transition-transform duration-500"
               style={{ backgroundImage: `url('https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=400&q=80')` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-950 via-amber-950/80 to-transparent" />

          <div className="relative z-10 max-w-sm">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
              AI Recommendation
            </span>
            <h3 className="mt-3 text-xl font-extrabold tracking-tight text-amber-50">
              Promoted by AI
            </h3>
            <p className="mt-1 text-sm text-amber-200/90 font-medium leading-relaxed">
              Inspired by you. Discover curated paths matching their personality.
            </p>
          </div>

          <div className="relative z-10 mt-6 flex items-center">
            <button className="flex items-center gap-1 bg-white text-amber-950 font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-amber-100 transition shadow-sm">
              Get Started
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Card 2: Birthdays & Milestones */}
        <div 
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900 to-indigo-950 text-white p-8 min-h-[220px] flex flex-col justify-between shadow-lg group hover:shadow-xl transition-all duration-300"
        >
          {/* Decorative design/avatars */}
          <div className="absolute right-4 bottom-4 flex -space-x-2 pointer-events-none">
            <img className="inline-block h-8 w-8 rounded-full ring-2 ring-purple-900 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" alt="avatar" />
            <img className="inline-block h-8 w-8 rounded-full ring-2 ring-purple-900 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" alt="avatar" />
            <img className="inline-block h-8 w-8 rounded-full ring-2 ring-purple-900 object-cover" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" alt="avatar" />
          </div>

          <div className="relative z-10 max-w-sm">
            <span className="text-[10px] uppercase font-bold tracking-widest text-purple-300 bg-purple-400/10 px-2 py-0.5 rounded">
              Celebration Planner
            </span>
            <h3 className="mt-3 text-xl font-extrabold tracking-tight text-purple-555">
              From Birthdays to Big Milestones
            </h3>
            <p className="mt-1 text-sm text-purple-200/90 font-medium leading-relaxed">
              Celebrate every special moment with love, and let us handle the gifts.
            </p>
          </div>

          <div className="relative z-10 mt-6 flex items-center">
            <button className="flex items-center gap-1 bg-purple-600 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-purple-700 transition shadow-sm border border-purple-500/30">
              Explore Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
