import React from 'react';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    title: 'New Gen X-Bud',
    image: 'https://images.pexels.com/photos/3755021/pexels-photo-3755021.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-gray-800 to-gray-900'
  },
  {
    title: 'Light Grey Surface Headphone',
    subtitle: 'Boosted with bass',
    image: 'https://images.pexels.com/photos/4019405/pexels-photo-4019405.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-gray-600 to-gray-800'
  }
];

const ProductShowcase = () => {
  return (
    <div className="space-y-4">
      {products.map((product, index) => (
        <div
          key={index}
          className={`relative bg-gradient-to-br ${product.gradient} rounded-2xl p-6 text-white overflow-hidden group cursor-pointer hover:scale-105 transition-all duration-300`}
        >
          <div className="relative z-10">
            <h4 className="text-lg font-semibold mb-1">{product.title}</h4>
            {product.subtitle && (
              <p className="text-sm text-gray-300">{product.subtitle}</p>
            )}
            <div className="absolute top-4 right-4">
              <ArrowRight className="w-6 h-6 group-hover:transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>
          <div className="absolute right-0 bottom-0 w-32 h-32 opacity-20">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover rounded-tl-3xl"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductShowcase;