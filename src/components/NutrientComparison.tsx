import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { dryFruitsData } from '../data/dryFruits';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const NutrientComparison: React.FC = () => {
  const [fruit1, setFruit1] = useState(dryFruitsData[0].id);
  const [fruit2, setFruit2] = useState(dryFruitsData[1].id);

  const getFruitData = (fruitId: string) => {
    return dryFruitsData.find(fruit => fruit.id === fruitId)!;
  };

  const fruit1Data = getFruitData(fruit1);
  const fruit2Data = getFruitData(fruit2);

  const chartData = {
    labels: ['Calories', 'Protein (g)', 'Fat (g)', 'Carbs (g)', 'Fiber (g)'],
    datasets: [
      {
        label: fruit1Data.name,
        data: [
          fruit1Data.nutritionFacts.calories,
          fruit1Data.nutritionFacts.protein,
          fruit1Data.nutritionFacts.fat,
          fruit1Data.nutritionFacts.carbs,
          fruit1Data.nutritionFacts.fiber
        ],
        backgroundColor: 'rgba(245, 158, 11, 0.8)',
        borderColor: 'rgba(245, 158, 11, 1)',
        borderWidth: 2,
      },
      {
        label: fruit2Data.name,
        data: [
          fruit2Data.nutritionFacts.calories,
          fruit2Data.nutritionFacts.protein,
          fruit2Data.nutritionFacts.fat,
          fruit2Data.nutritionFacts.carbs,
          fruit2Data.nutritionFacts.fiber
        ],
        backgroundColor: 'rgba(249, 115, 22, 0.8)',
        borderColor: 'rgba(249, 115, 22, 1)',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          font: {
            size: 14,
            weight: 'bold'
          }
        }
      },
      title: {
        display: true,
        text: 'Nutritional Comparison (per piece)',
        font: {
          size: 18,
          weight: 'bold'
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        }
      },
      x: {
        grid: {
          display: false,
        }
      }
    },
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Nutrient <span className="text-blue-600">Comparison Tool</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Compare the nutritional values of your favorite dry fruits and make informed choices for your health!
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select First Dry Fruit
              </label>
              <select
                value={fruit1}
                onChange={(e) => setFruit1(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-200"
              >
                {dryFruitsData.map((fruit) => (
                  <option key={fruit.id} value={fruit.id}>
                    {fruit.name} - {fruit.primaryBenefit}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Second Dry Fruit
              </label>
              <select
                value={fruit2}
                onChange={(e) => setFruit2(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
              >
                {dryFruitsData.map((fruit) => (
                  <option key={fruit.id} value={fruit.id}>
                    {fruit.name} - {fruit.primaryBenefit}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-8">
            <div className="h-96">
              <Bar data={chartData} options={options} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Fruit 1 Details */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-6 rounded-2xl border-2 border-amber-200">
              <div className="flex items-center mb-4">
                <img
                  src={fruit1Data.image}
                  alt={fruit1Data.name}
                  className="w-16 h-16 object-cover rounded-xl mr-4"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{fruit1Data.name}</h3>
                  <p className="text-amber-600 font-medium">{fruit1Data.primaryBenefit}</p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-800">Key Vitamins & Minerals:</h4>
                <div className="flex flex-wrap gap-2">
                  {[...fruit1Data.nutritionFacts.vitamins, ...fruit1Data.nutritionFacts.minerals].map((nutrient, index) => (
                    <span key={index} className="bg-white px-3 py-1 rounded-full text-sm font-medium text-amber-700 border border-amber-200">
                      {nutrient}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Fruit 2 Details */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border-2 border-orange-200">
              <div className="flex items-center mb-4">
                <img
                  src={fruit2Data.image}
                  alt={fruit2Data.name}
                  className="w-16 h-16 object-cover rounded-xl mr-4"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{fruit2Data.name}</h3>
                  <p className="text-orange-600 font-medium">{fruit2Data.primaryBenefit}</p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-800">Key Vitamins & Minerals:</h4>
                <div className="flex flex-wrap gap-2">
                  {[...fruit2Data.nutritionFacts.vitamins, ...fruit2Data.nutritionFacts.minerals].map((nutrient, index) => (
                    <span key={index} className="bg-white px-3 py-1 rounded-full text-sm font-medium text-orange-700 border border-orange-200">
                      {nutrient}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
            <h4 className="text-lg font-bold text-gray-900 mb-3">💡 Comparison Insights</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <strong>Higher in Calories:</strong> {fruit1Data.nutritionFacts.calories > fruit2Data.nutritionFacts.calories ? fruit1Data.name : fruit2Data.name}
              </div>
              <div>
                <strong>Higher in Protein:</strong> {fruit1Data.nutritionFacts.protein > fruit2Data.nutritionFacts.protein ? fruit1Data.name : fruit2Data.name}
              </div>
              <div>
                <strong>Higher in Fiber:</strong> {fruit1Data.nutritionFacts.fiber > fruit2Data.nutritionFacts.fiber ? fruit1Data.name : fruit2Data.name}
              </div>
              <div>
                <strong>Higher in Healthy Fats:</strong> {fruit1Data.nutritionFacts.fat > fruit2Data.nutritionFacts.fat ? fruit1Data.name : fruit2Data.name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutrientComparison;