import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { state } = useCart();
  const navigate = useNavigate();

  return (
    <header className="bg-white/80 backdrop-blur-lg rounded-2xl p-4 shadow-lg border border-white/20">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <div className="text-2xl font-bold text-gray-900">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              N
            </span>
            <span className="text-gray-900">itec.</span>
          </div>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-lg mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 bg-gray-100/80 backdrop-blur-sm rounded-xl border-0 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  navigate('/products');
                }
              }}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <button
                onClick={() => navigate('/products')}
                className="w-8 h-8 bg-black rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-800 transition-colors"
              >
                <Search className="text-white w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <Link to="/cart" className="relative">
            <ShoppingCart className="w-6 h-6 text-gray-600 hover:text-blue-600 cursor-pointer transition-colors" />
            {state.itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {state.itemCount}
              </span>
            )}
          </Link>
          <Heart className="w-6 h-6 text-gray-600 hover:text-red-500 cursor-pointer transition-colors" />
          <Link to="/profile" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <span className="text-sm font-medium text-gray-700">Ryman Alex</span>
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;