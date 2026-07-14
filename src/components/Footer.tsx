'use client';

import React from 'react';
import Link from 'next/link';
import { Gift, CreditCard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-50 border-t border-zinc-100 mt-16 font-sans">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Info */}
          <div id="about" className="space-y-4">
            <Link href="/" className="flex items-center">
              <img src="/brand-logo.png" alt="Hadiya Logo" className="h-6.5 w-auto object-contain" />
            </Link>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-xs font-medium">
              Your ultimate destination to find the perfect gifts, chocolates, flowers and combos curated with AI matching algorithms.
            </p>
            <div className="flex items-center gap-3 text-zinc-400">
              <Link href="#" className="hover:text-red-500 transition" aria-label="Instagram">
                <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </Link>
              <Link href="#" className="hover:text-red-500 transition" aria-label="Facebook">
                <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </Link>
              <Link href="#" className="hover:text-red-500 transition" aria-label="Twitter">
                <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-800">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-xs font-semibold text-zinc-600">
              <li><Link href="/" className="hover:text-red-600 transition">Home</Link></li>
              <li><Link href="#gifts" className="hover:text-red-600 transition">Gifts</Link></li>
              <li><Link href="#about" className="hover:text-red-600 transition">About Us</Link></li>
              <li><Link href="#contact" className="hover:text-red-600 transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-800">
              Policies
            </h4>
            <ul className="mt-4 space-y-2 text-xs font-semibold text-zinc-600">
              <li><Link href="#" className="hover:text-red-600 transition">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-red-600 transition">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-red-600 transition">Refund & Return Policy</Link></li>
              <li><Link href="#" className="hover:text-red-600 transition">Delivery Information</Link></li>
            </ul>
          </div>

          {/* Payment Badges & Newsletter */}
          <div id="contact" className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-800">
              We Accept
            </h4>
            <div className="flex flex-wrap gap-2 text-zinc-400">
              <span className="flex items-center gap-1 rounded bg-white px-2 py-1 text-[10px] font-bold text-zinc-700 border border-zinc-200">
                <CreditCard className="h-3 w-3" /> VISA
              </span>
              <span className="flex items-center gap-1 rounded bg-white px-2 py-1 text-[10px] font-bold text-zinc-700 border border-zinc-200">
                <CreditCard className="h-3 w-3" /> MC
              </span>
              <span className="flex items-center gap-1 rounded bg-white px-2 py-1 text-[10px] font-bold text-zinc-700 border border-zinc-200">
                <CreditCard className="h-3 w-3" /> AMEX
              </span>
              <span className="flex items-center gap-1 rounded bg-white px-2 py-1 text-[10px] font-bold text-zinc-700 border border-zinc-200">
                Apple Pay
              </span>
            </div>
            
            <div className="pt-2">
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Subscribe to newsletter</label>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="rounded-l-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-red-400 flex-grow"
                />
                <button className="bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 rounded-r-lg hover:bg-red-700 transition">
                  Join
                </button>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 font-medium">
          <span>&copy; {new Date().getFullYear()} Hadiya Inc. All rights reserved.</span>
          <div className="mt-2 sm:mt-0 flex gap-4">
            <Link href="#" className="hover:underline">Terms</Link>
            <Link href="#" className="hover:underline">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
