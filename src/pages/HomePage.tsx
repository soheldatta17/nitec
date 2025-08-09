import React from 'react';
import HeroSection from '../components/HeroSection';
import PopularColors from '../components/PopularColors';
import ProductShowcase from '../components/ProductShowcase';
import FeaturedProducts from '../components/FeaturedProducts';

const HomePage = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <HeroSection />
        </div>
        <div className="space-y-6">
          <PopularColors />
          <ProductShowcase />
        </div>
      </div>
      <FeaturedProducts />
    </div>
  );
};

export default HomePage;