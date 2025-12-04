import React, { useState, useEffect } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { dryFruitsData, motivationalQuotes } from '../data/dryFruits';

const HeroSection: React.FC = () => {
  const [dailyFruit, setDailyFruit] = useState(dryFruitsData[0]);
  const [quote, setQuote] = useState(motivationalQuotes[0]);

  const generateDailyFruit = () => {
    const randomFruit = dryFruitsData[Math.floor(Math.random() * dryFruitsData.length)];
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    setDailyFruit(randomFruit);
    setQuote(randomQuote);
  };

  useEffect(() => {
    generateDailyFruit();
  }, []);

  return (
    <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              Transform Your Health
            </span>
            <br />
            One Dry Fruit at a Time
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our premium collection of 14 superfoods. Interactive tools to help you build 
            healthy habits that last a lifetime.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto border border-orange-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900 flex items-center">
              <Sparkles className="h-6 w-6 text-yellow-500 mr-2" />
              Dry Fruit of the Day
            </h3>
            <button
              onClick={generateDailyFruit}
              className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-6">
            <div className="flex-shrink-0">
              <img
                src={dailyFruit.image}
                alt={dailyFruit.name}
                className="w-32 h-32 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="flex-grow text-center sm:text-left">
              <h4 className="text-2xl font-bold text-gray-900 mb-1">{dailyFruit.name}</h4>
              <p className="text-lg text-amber-600 mb-2">{dailyFruit.tamilName}</p>
              <p className="text-orange-600 font-semibold text-lg mb-2">{dailyFruit.primaryBenefit}</p>
              <p className="text-gray-600 font-medium">Daily Amount: {dailyFruit.dailyAmount}</p>
              <p className="text-gray-600 text-sm mt-2">{dailyFruit.description}</p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-orange-100">
            <p className="text-center text-gray-700 font-medium italic text-lg">
              "{quote}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;