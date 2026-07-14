'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryTabs from '@/components/CategoryTabs';
import RelationsList from '@/components/RelationsList';
import PromoCards from '@/components/PromoCards';
import ProductCarousel from '@/components/ProductCarousel';
import CategoryBanners from '@/components/CategoryBanners';
import OccasionsGrid from '@/components/OccasionsGrid';
import Banners from '@/components/Banners';
import Footer from '@/components/Footer';

import {
  WATCHES_DATA,
  PERFUMES_DATA,
  JEWELRY_DATA,
  FLOWERS_DATA,
  CHOCOLATES_DATA,
} from '@/data/mockData';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleLogin = () => {
    setIsLoggedIn((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col antialiased">
      {/* Dynamic Header */}
      <Header isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} />

      {/* Hero Banner */}
      <Hero />

      {/* Main Layout Containers */}
      <main className="flex-grow">
        {/* Shop By Partner Tabs */}
        <CategoryTabs />

        {/* Dynamic Section: "Find Gifts by Relations" (Top Position for Anonymous View) */}
        {!isLoggedIn && <RelationsList />}

        {/* Promo Recommendation Cards */}
        <PromoCards />

        {/* Watches Carousel */}
        <div id="gifts">
          <ProductCarousel title="Handpicked Luxury Gifts" products={WATCHES_DATA} />
        </div>

        {/* Target Category Banners (Men's Shoes, Ladies Heels, Kids Bags) */}
        <CategoryBanners />

        {/* Perfumes Carousel */}
        <ProductCarousel title="The Perfume Box Gift" products={PERFUMES_DATA} />

        {/* Occasions & Friendship Lists */}
        <OccasionsGrid />

        {/* Fireplace Banner & Holiday Sale Banner */}
        <Banners />

        {/* Dynamic Section: "Find Gifts by Relations" (Bottom Position for Logged-In User) */}
        {isLoggedIn && <RelationsList />}

        {/* Treat Yourself Today Carousel */}
        <ProductCarousel title="Treat Yourself Today" products={CHOCOLATES_DATA} />

        {/* Trending This Week Carousel */}
        <ProductCarousel title="Trending This Week in Your Area" products={CHOCOLATES_DATA} />

        {/* Shop By Partner Tabs (Bottom Repeat as in Design) */}
        <div className="border-t border-zinc-100 mt-8">
          <CategoryTabs />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
