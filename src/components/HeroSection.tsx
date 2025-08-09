import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Twitter, Music, Instagram, Linkedin } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-4 right-4 w-2 h-2 bg-gray-300 rounded-full"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-blue-500 rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-4 h-4 bg-cyan-400 rounded-full"></div>
      
      <div className="flex items-center justify-between">
        <div className="flex-1 pr-8">
          {/* Category Tag */}
          <div className="flex items-center space-x-2 text-gray-600 mb-6">
            <Music className="w-5 h-5" />
            <span className="text-sm font-medium">Music is Classic</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Sequoia Inspiring
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Musico.
            </span>
          </h1>

          {/* Feature Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-6xl font-light text-gray-200">01</span>
              <div className="h-px flex-1 bg-gradient-to-r from-gray-300 to-transparent"></div>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Clear Sounds</h3>
            <p className="text-gray-600 leading-relaxed">
              Making your dream music come true
              <br />
              stay with Sequios Sounds!
            </p>
          </div>

          {/* CTA Button */}
          <Link
            to="/products"
            className="bg-gradient-to-r from-lime-400 to-green-400 text-black font-semibold px-8 py-4 rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2 group w-fit"
          >
            <span>View All Products</span>
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </Link>

          {/* Social Links */}
          <div className="flex items-center space-x-1 mt-12">
            <span className="text-sm text-gray-500 mr-4">Follow us on:</span>
            <div className="flex space-x-3">
              <Twitter className="w-5 h-5 text-gray-400 hover:text-blue-500 cursor-pointer transition-colors" />
              <Music className="w-5 h-5 text-gray-400 hover:text-purple-500 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-pink-500 cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        {/* Product Image */}
        <div className="relative">
          <div className="relative z-10">
            <img
              src="https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=500"
              alt="Blue Headphones"
              className="w-80 h-80 object-cover rounded-full shadow-2xl"
            />
          </div>
          {/* Decorative circles */}
          <div className="absolute inset-0 border-2 border-blue-200 rounded-full animate-pulse"></div>
          <div className="absolute -inset-4 border border-blue-100 rounded-full"></div>
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white rounded-lg rotate-45 shadow-lg"></div>
        </div>
      </div>

      {/* Bottom Indicators */}
      <div className="flex justify-center space-x-2 mt-8">
        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
};

export default HeroSection;