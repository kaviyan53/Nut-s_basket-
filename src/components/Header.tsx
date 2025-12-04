import React from 'react';
import { Heart, Leaf } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-amber-50 to-orange-50 shadow-lg border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl shadow-lg">
              <Leaf className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">
                EAT DRY FRUITS DAILY
              </h1>
              <p className="text-xs sm:text-sm text-amber-600 font-medium">Your Daily Wellness Guide</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md border border-orange-100">
            <Heart className="h-5 w-5 text-red-500" />
            <span className="text-sm font-semibold text-gray-700">Stay Healthy</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;