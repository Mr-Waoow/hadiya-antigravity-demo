'use client';

import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Banners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Fireplace Banner: The Perfect Gift */}
      <div 
        className="relative overflow-hidden rounded-2xl bg-zinc-900 text-white min-h-[260px] flex items-center justify-between p-8 sm:p-12 shadow-md group"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-700 group-hover:scale-[1.02]"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80')` }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        <div className="relative z-10 max-w-md">
          <div className="flex items-center gap-1.5 text-red-400 font-bold text-xs uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            Curated Collections
          </div>
          <h2 className="mt-3 text-2xl sm:text-4xl font-black uppercase tracking-tight leading-none text-white">
            The Perfect Gift
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-300 font-medium leading-relaxed">
            Click here to find the perfect gift for your loved ones. Guided by smart AI filters.
          </p>
          <button className="mt-6 flex items-center gap-1.5 bg-red-600 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-red-700 transition shadow-md">
            Find a Gift
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {/* Holiday Sale Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Large Green banner */}
        <div className="md:col-span-2 relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950 to-emerald-900 text-white p-8 sm:p-10 flex items-center justify-between shadow-sm min-h-[160px]">
          <div className="max-w-md">
            <span className="text-[10px] uppercase font-black tracking-widest text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
              Limited Time Offer
            </span>
            <h3 className="mt-2 text-xl sm:text-3xl font-extrabold tracking-tight">
              holiday sale – up to 50% off
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/80 font-medium mt-1">
              Select premium gifts, jewelry, and flower sets on sale.
            </p>
          </div>
          <button className="bg-white text-emerald-950 font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-emerald-100 transition shadow-sm whitespace-nowrap">
            Shop Now
          </button>
        </div>

        {/* Small Decorative Grid Side Card */}
        <div className="relative overflow-hidden rounded-2xl bg-amber-900 text-white p-8 flex flex-col justify-between shadow-sm min-h-[160px]">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=400&q=80')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-950 via-amber-950/40 to-transparent" />
          <div className="relative z-10">
            <h4 className="text-lg font-black uppercase tracking-wider">Gift Wrapping</h4>
            <p className="text-xs text-amber-200/90 font-medium">Free premium wrapping with every order.</p>
          </div>
          <span className="relative z-10 text-xs font-bold underline cursor-pointer hover:text-amber-300">Learn More</span>
        </div>

      </div>

    </section>
  );
}
