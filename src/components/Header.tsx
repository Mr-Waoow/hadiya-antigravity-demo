'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, Gift, User, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  onToggleLogin: () => void;
}

export default function Header({ isLoggedIn, onToggleLogin }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-white/95 backdrop-blur-md">
      {/* State Switcher Top Banner */}
      <div className="flex items-center justify-between bg-zinc-900 px-4 py-1.5 text-xs text-white sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-3.5 w-3.5 text-yellow-400" />
          <span>Interactive Preview Mode: Test both layout states here</span>
        </div>
        <button
          onClick={onToggleLogin}
          className="rounded bg-red-600 px-2 py-0.5 font-medium hover:bg-red-700 transition"
        >
          Switch to {isLoggedIn ? 'Anonymous View' : 'Logged-In User View'}
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <img src="/brand-logo.png" alt="Hadiya Logo" className="h-8 w-auto object-contain" />
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-700">
            <Link href="/" className="text-red-600 font-semibold hover:text-red-700 transition">
              Home
            </Link>
            <Link href="#gifts" className="hover:text-red-600 transition">
              Gifts
            </Link>
            <Link href="#about" className="hover:text-red-600 transition">
              About
            </Link>
          </nav>

          {/* Right Side Icons & Actions */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Gift Finder Button */}
            <Link
              href="#gift-finder"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/50 px-4 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 transition"
            >
              <Gift className="h-3.5 w-3.5" />
              GIFT FINDER
            </Link>

            {/* Icons */}
            <button className="text-zinc-600 hover:text-red-600 transition" aria-label="Search">
              <Search className="h-5 w-5" />
            </button>

            <button className="text-zinc-600 hover:text-red-600 transition relative" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                0
              </span>
            </button>

            <button className="text-zinc-600 hover:text-red-600 transition relative" aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                0
              </span>
            </button>

            <div className="h-6 w-px bg-zinc-200"></div>

            {/* User State */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="User profile"
                  className="h-8 w-8 rounded-full border border-zinc-200 object-cover ring-2 ring-red-50"
                />
                <span className="hidden lg:inline text-xs font-semibold text-zinc-700">Mahmood</span>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-sm font-medium">
                <Link href="/login" className="text-zinc-600 hover:text-red-600 transition">
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
