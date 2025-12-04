import React, { useState, useCallback } from 'react';
import { Plus, Minus, Download, Save, BarChart3 } from 'lucide-react';
import { dryFruitsData } from '../data/dryFruits';

interface SelectedFruit {
  fruitId: string;
  quantity: number;
}

const DailyMixPlanner: React.FC = () => {
  const [selectedFruits, setSelectedFruits] = useState<SelectedFruit[]>([]);

  const addFruit = useCallback((fruitId: string) => {
    setSelectedFruits(prev => {
      const existing = prev.find(f => f.fruitId === fruitId);
      if (existing) {
        return prev.map(f => 
          f.fruitId === fruitId 
            ? { ...f, quantity: f.quantity + 1 }
            : f
        );
      } else {
        return [...prev, { fruitId, quantity: 1 }];
      }
    });
  }, []);

  const removeFruit = useCallback((fruitId: string) => {
    setSelectedFruits(prev => {
      return prev.map(f => 
        f.fruitId === fruitId 
          ? { ...f, quantity: Math.max(0, f.quantity - 1) }
          : f
      ).filter(f => f.quantity > 0);
    });
  }, []);

  const getTotalNutrition = () => {
    return selectedFruits.reduce((total, selected) => {
      const fruit = dryFruitsData.find(f => f.id === selected.fruitId);
      if (!fruit) return total;
      
      return {
        calories: total.calories + (fruit.nutritionFacts.calories * selected.quantity),
        protein: total.protein + (fruit.nutritionFacts.protein * selected.quantity),
        fat: total.fat + (fruit.nutritionFacts.fat * selected.quantity),
        carbs: total.carbs + (fruit.nutritionFacts.carbs * selected.quantity),
        fiber: total.fiber + (fruit.nutritionFacts.fiber * selected.quantity),
      };
    }, { calories: 0, protein: 0, fat: 0, carbs: 0, fiber: 0 });
  };

  const getAllBenefits = () => {
    const benefits = new Set<string>();
    selectedFruits.forEach(selected => {
      const fruit = dryFruitsData.find(f => f.id === selected.fruitId);
      if (fruit) {
        fruit.healthBenefits.forEach(benefit => benefits.add(benefit));
      }
    });
    return Array.from(benefits);
  };

  const saveMix = () => {
    const mixData = {
      date: new Date().toLocaleDateString(),
      fruits: selectedFruits.map(selected => {
        const fruit = dryFruitsData.find(f => f.id === selected.fruitId);
        return {
          name: fruit?.name,
          quantity: selected.quantity
        };
      }),
      nutrition: getTotalNutrition()
    };
    localStorage.setItem('dailyDryFruitMix', JSON.stringify(mixData));
    alert('Your daily mix has been saved! 🎉');
  };

  const downloadPlan = () => {
    const totalNutrition = getTotalNutrition();
    const benefits = getAllBenefits();
    
    const planText = `
MY DAILY DRY FRUITS PLAN
========================
Date: ${new Date().toLocaleDateString()}

Selected Fruits:
${selectedFruits.map(selected => {
  const fruit = dryFruitsData.find(f => f.id === selected.fruitId);
  return `• ${fruit?.name} (${fruit?.tamilName}) - ${selected.quantity} piece${selected.quantity > 1 ? 's' : ''}`;
}).join('\n')}

Total Nutrition:
• Calories: ${totalNutrition.calories.toFixed(1)}
• Protein: ${totalNutrition.protein.toFixed(1)}g
• Healthy Fats: ${totalNutrition.fat.toFixed(1)}g
• Carbohydrates: ${totalNutrition.carbs.toFixed(1)}g
• Fiber: ${totalNutrition.fiber.toFixed(1)}g

Health Benefits:
${benefits.map(benefit => `• ${benefit}`).join('\n')}

Remember: Consistency is key to healthy living! 🌟
Visit our website daily for more wellness tips.
    `;

    const blob = new Blob([planText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-daily-dry-fruits-plan.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalNutrition = getTotalNutrition();
  const allBenefits = getAllBenefits();

  return (
    <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Plan Your <span className="text-green-600">Daily Mix</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create your perfect daily combination of dry fruits and track your nutritional intake!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Fruit Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Select Your Dry Fruits</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dryFruitsData.map((fruit) => {
                  const selected = selectedFruits.find(f => f.fruitId === fruit.id);
                  const quantity = selected?.quantity || 0;
                  
                  return (
                    <div key={fruit.id} className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
                      <div className="flex items-center space-x-4">
                        <img
                          src={fruit.image}
                          alt={fruit.name}
                          className="w-16 h-16 object-cover rounded-xl"
                        />
                        <div className="flex-grow">
                          <h4 className="font-bold text-gray-900">{fruit.name}</h4>
                          <p className="text-sm text-gray-600">{fruit.primaryBenefit}</p>
                          <p className="text-xs text-amber-600">{fruit.dailyAmount}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => removeFruit(fruit.id)}
                            disabled={quantity === 0}
                            className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            <Minus className="h-4 w-4 text-red-600" />
                          </button>
                          <span className="w-8 text-center font-bold text-gray-900">{quantity}</span>
                          <button
                            onClick={() => addFruit(fruit.id)}
                            className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center hover:bg-green-200 transition-colors"
                          >
                            <Plus className="h-4 w-4 text-green-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Nutrition Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <BarChart3 className="h-6 w-6 text-blue-600 mr-2" />
                <h3 className="text-xl font-bold text-gray-900">Nutrition Summary</h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Total Calories</span>
                    <span className="text-2xl font-bold text-blue-600">{totalNutrition.calories.toFixed(0)}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-green-50 p-3 rounded-xl text-center border border-green-100">
                    <p className="text-lg font-bold text-green-600">{totalNutrition.protein.toFixed(1)}g</p>
                    <p className="text-xs text-gray-600">Protein</p>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded-xl text-center border border-yellow-100">
                    <p className="text-lg font-bold text-yellow-600">{totalNutrition.fat.toFixed(1)}g</p>
                    <p className="text-xs text-gray-600">Healthy Fats</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-xl text-center border border-purple-100">
                    <p className="text-lg font-bold text-purple-600">{totalNutrition.carbs.toFixed(1)}g</p>
                    <p className="text-xs text-gray-600">Carbs</p>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-xl text-center border border-orange-100">
                    <p className="text-lg font-bold text-orange-600">{totalNutrition.fiber.toFixed(1)}g</p>
                    <p className="text-xs text-gray-600">Fiber</p>
                  </div>
                </div>
              </div>

              {allBenefits.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Your Health Benefits:</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {allBenefits.slice(0, 5).map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm text-gray-700">{benefit}</p>
                      </div>
                    ))}
                    {allBenefits.length > 5 && (
                      <p className="text-xs text-gray-500 italic">+{allBenefits.length - 5} more benefits...</p>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-3">
                <button
                  onClick={saveMix}
                  disabled={selectedFruits.length === 0}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Save className="h-5 w-5" />
                  <span>Save My Mix</span>
                </button>
                
                <button
                  onClick={downloadPlan}
                  disabled={selectedFruits.length === 0}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Download className="h-5 w-5" />
                  <span>Download Plan</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyMixPlanner;