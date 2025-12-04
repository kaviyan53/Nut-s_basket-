import React from 'react';
import { Heart, Leaf, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl">
                <Leaf className="h-7 w-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  EAT DRY FRUITS DAILY
                </h3>
                <p className="text-amber-300 text-sm">Your Daily Wellness Guide</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Empowering you to make healthy choices with interactive tools, expert knowledge, 
              and personalized wellness plans. Transform your health, one dry fruit at a time.
            </p>
            <div className="flex items-center space-x-2 text-amber-300">
              <Heart className="h-5 w-5 text-red-400" />
              <span className="text-sm font-semibold">Made with love for your health</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><a href="#explorer" className="text-gray-300 hover:text-amber-300 transition-colors">Dry Fruit Explorer</a></li>
              <li><a href="#comparison" className="text-gray-300 hover:text-amber-300 transition-colors">Nutrient Comparison</a></li>
              <li><a href="#planner" className="text-gray-300 hover:text-amber-300 transition-colors">Daily Mix Planner</a></li>
              <li><a href="#quiz" className="text-gray-300 hover:text-amber-300 transition-colors">Wellness Quiz</a></li>
            </ul>
          </div>

          {/* Health Tips */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Daily Tips</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>🌟 Start with 5-7 almonds for brain health</li>
              <li>💚 Add 2-3 walnuts for heart benefits</li>
              <li>⚡ Try dates for natural energy boost</li>
              <li>🌿 Mix different fruits for variety</li>
              <li>💧 Stay hydrated while eating dry fruits</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 EAT DRY FRUITS DAILY. All rights reserved. | Built with ❤️ for your wellness
            </div>
            <div className="flex space-x-6 text-gray-400 text-sm">
              <span>🌍 Available in Tamil & English</span>
              <span>📱 Mobile Optimized</span>
              <span>🔒 Privacy First</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;