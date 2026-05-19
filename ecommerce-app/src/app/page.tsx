'use client';

import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import PromoBanner from '@/components/home/PromoBanner';
import Newsletter from '@/components/home/Newsletter';
import { Product } from '@/types';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts
        title="Featured"
        subtitle="Products"
        tag="Hand-picked for you"
      />
      <PromoBanner />
      <FeaturedProducts
        title="Trending"
        subtitle="This Week"
        tag="🔥 Hot right now"
        filter={(p: Product) => p.rating.rate >= 4.5}
      />
      <Newsletter />
    </>
  );
}
