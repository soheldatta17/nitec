import React from 'react';
import { Heart, Star, Users } from 'lucide-react';

const FeaturedProducts = () => {
  const moreProducts = [
    {
      name: 'Gaming Headset',
      image: 'https://images.pexels.com/photos/3945668/pexels-photo-3945668.jpeg?auto=compress&cs=tinysrgb&w=200',
      color: 'bg-red-500'
    },
    {
      name: 'Studio Monitor',
      image: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=200',
      color: 'bg-blue-500'
    },
    {
      name: 'Smart Speaker',
      image: 'https://images.pexels.com/photos/4790280/pexels-photo-4790280.jpeg?auto=compress&cs=tinysrgb&w=200',
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* More Products Section */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">More Products</h3>
            <p className="text-sm text-gray-600">460 plus items.</p>
          </div>
          <Heart className="w-6 h-6 text-red-500" />
        </div>

        <div className="grid grid-cols-3 gap-4">
          {moreProducts.map((product, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="w-20 h-20 rounded-2xl bg-gray-100 overflow-hidden mb-2 group-hover:scale-110 transition-transform">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Downloads */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-500" />
            <span className="text-lg font-semibold text-blue-600">5m+</span>
          </div>
          <Heart className="w-6 h-6 text-gray-300" />
        </div>
        
        <p className="text-sm text-gray-600 mb-4">Downloads</p>
        
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-2 border-white"></div>
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full border-2 border-white"></div>
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full border-2 border-white"></div>
          </div>
        </div>

        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium">4.6 reviews</span>
        </div>

        <div className="mt-4">
          <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
            ⭐ Popular
          </span>
        </div>
      </div>

      {/* Latest Release */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
            🧡 Popular
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Listening Has Been Released
        </h3>

        <div className="flex items-center space-x-4 mb-4">
          <div className="flex -space-x-2">
            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3755021/pexels-photo-3755021.jpeg?auto=compress&cs=tinysrgb&w=100"
                alt="Product"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-12 h-12 bg-gray-800 rounded-full overflow-hidden">
              <img
                src="https://images.pexels.com/photos/4019405/pexels-photo-4019405.jpeg?auto=compress&cs=tinysrgb&w=100"
                alt="Product"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium">4.7</span>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;