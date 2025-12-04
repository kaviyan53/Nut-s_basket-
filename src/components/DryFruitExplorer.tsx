import React, { useState } from 'react';
import { X, Clock, Package, Heart } from 'lucide-react';
import { dryFruitsData } from '../data/dryFruits';
import { DryFruit } from '../types';

const DryFruitExplorer: React.FC = () => {
  const [selectedFruit, setSelectedFruit] = useState<DryFruit | null>(null);

  const openModal = (fruit: DryFruit) => {
    setSelectedFruit(fruit);
  };

  const closeModal = () => {
    setSelectedFruit(null);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Explore Nature's <span className="text-amber-600">Premium Collection</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our premium collection of 11 carefully selected dry fruits, each with unique health benefits and delicious recipes!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dryFruitsData.map((fruit) => (
            <div
              key={fruit.id}
              onClick={() => openModal(fruit)}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer border border-gray-100 overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={fruit.image}
                  alt={fruit.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg">
                  <span className="text-sm font-semibold text-orange-600">{fruit.dailyAmount}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{fruit.name}</h3>
                <p className="text-amber-600 font-medium mb-2">{fruit.tamilName}</p>
                <p className="text-orange-600 font-semibold text-lg mb-2">{fruit.primaryBenefit}</p>
                <p className="text-gray-600 text-sm line-clamp-2">{fruit.description}</p>
                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <Heart className="h-4 w-4 mr-1 text-red-500" />
                  <span>{fruit.healthBenefits.length} Health Benefits</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedFruit && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="relative">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors z-10"
                >
                  <X className="h-5 w-5 text-gray-600" />
                </button>

                <div className="p-8">
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-1/3">
                      <img
                        src={selectedFruit.image}
                        alt={selectedFruit.name}
                        className="w-full h-64 object-cover rounded-2xl shadow-lg"
                      />
                      <div className="mt-6 space-y-4">
                        <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                          <div className="flex items-center mb-2">
                            <Clock className="h-5 w-5 text-amber-600 mr-2" />
                            <span className="font-semibold text-gray-900">Best Time</span>
                          </div>
                          <p className="text-gray-700">{selectedFruit.bestTimeToEat}</p>
                        </div>
                        <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                          <div className="flex items-center mb-2">
                            <Package className="h-5 w-5 text-green-600 mr-2" />
                            <span className="font-semibold text-gray-900">Storage</span>
                          </div>
                          <p className="text-gray-700">{selectedFruit.storageTime}</p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:w-2/3">
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedFruit.name}</h2>
                      <p className="text-xl text-amber-600 font-medium mb-2">{selectedFruit.tamilName}</p>
                      <p className="text-orange-600 font-semibold text-xl mb-4">{selectedFruit.primaryBenefit}</p>
                      <p className="text-gray-600 mb-6">{selectedFruit.description}</p>

                      {/* Nutrition Facts */}
                      <div className="mb-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Nutrition Facts (per piece)</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                          <div className="bg-blue-50 p-3 rounded-xl text-center border border-blue-100">
                            <p className="text-2xl font-bold text-blue-600">{selectedFruit.nutritionFacts.calories}</p>
                            <p className="text-sm text-gray-600">Calories</p>
                          </div>
                          <div className="bg-green-50 p-3 rounded-xl text-center border border-green-100">
                            <p className="text-2xl font-bold text-green-600">{selectedFruit.nutritionFacts.protein}g</p>
                            <p className="text-sm text-gray-600">Protein</p>
                          </div>
                          <div className="bg-yellow-50 p-3 rounded-xl text-center border border-yellow-100">
                            <p className="text-2xl font-bold text-yellow-600">{selectedFruit.nutritionFacts.fat}g</p>
                            <p className="text-sm text-gray-600">Fat</p>
                          </div>
                          <div className="bg-purple-50 p-3 rounded-xl text-center border border-purple-100">
                            <p className="text-2xl font-bold text-purple-600">{selectedFruit.nutritionFacts.fiber}g</p>
                            <p className="text-sm text-gray-600">Fiber</p>
                          </div>
                        </div>
                      </div>

                      {/* Health Benefits */}
                      <div className="mb-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Health Benefits</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedFruit.healthBenefits.map((benefit, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                              <p className="text-gray-700">{benefit}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Fun Facts */}
                      <div className="mb-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Fun Facts</h3>
                        <div className="space-y-2">
                          {selectedFruit.funFacts.map((fact, index) => (
                            <div key={index} className="bg-orange-50 p-3 rounded-xl border border-orange-100">
                              <p className="text-gray-700 italic">💡 {fact}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recipe Ideas */}
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Recipe Ideas</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedFruit.recipes.map((recipe, index) => (
                            <div key={index} className="bg-gradient-to-r from-amber-50 to-orange-50 p-3 rounded-xl border border-orange-100">
                              <p className="text-gray-700 font-medium">🍽️ {recipe}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DryFruitExplorer;