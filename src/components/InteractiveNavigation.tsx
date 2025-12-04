import React, { useState } from 'react';
import { Home, Search, BarChart3, Calendar, Brain, Trophy, Settings } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const InteractiveNavigation: React.FC<NavigationProps> = ({ activeSection, onSectionChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home, color: 'from-blue-500 to-blue-600' },
    { id: 'explorer', label: 'Explorer', icon: Search, color: 'from-green-500 to-green-600' },
    { id: 'comparison', label: 'Compare', icon: BarChart3, color: 'from-purple-500 to-purple-600' },
    { id: 'planner', label: 'Planner', icon: Calendar, color: 'from-orange-500 to-orange-600' },
    { id: 'quiz', label: 'Quiz', icon: Brain, color: 'from-pink-500 to-pink-600' },
    { id: 'achievements', label: 'Progress', icon: Trophy, color: 'from-yellow-500 to-yellow-600' },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:block fixed left-6 top-1/2 transform -translate-y-1/2 z-50">
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200 p-2">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onSectionChange(item.id)}
                  className={`group relative w-12 h-12 rounded-xl transition-all duration-300 flex items-center justify-center ${
                    isActive 
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-110` 
                      : 'hover:bg-gray-100 text-gray-600 hover:scale-105'
                  }`}
                  title={item.label}
                >
                  <Icon className="h-5 w-5" />
                  
                  {/* Tooltip */}
                  <div className="absolute left-16 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                    {item.label}
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200 px-4 py-2">
          <div className="flex space-x-1">
            {navigationItems.slice(0, 5).map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onSectionChange(item.id)}
                  className={`relative w-12 h-12 rounded-xl transition-all duration-300 flex flex-col items-center justify-center ${
                    isActive 
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg` 
                      : 'hover:bg-gray-100 text-gray-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-xs mt-1 font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Floating Action Button for Mobile Menu */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="lg:hidden fixed top-6 right-6 w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full shadow-2xl flex items-center justify-center z-50 transition-transform duration-300 hover:scale-110"
      >
        <Settings className={`h-6 w-6 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
      </button>

      {/* Expanded Mobile Menu */}
      {isExpanded && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsExpanded(false)}>
          <div className="absolute top-20 right-6 bg-white rounded-2xl shadow-2xl p-4 min-w-[200px]">
            <div className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSectionChange(item.id);
                      setIsExpanded(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive 
                        ? `bg-gradient-to-r ${item.color} text-white` 
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InteractiveNavigation;