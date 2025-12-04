import React, { useState, useEffect } from 'react';
import { Apple, Coffee, Sun, Moon } from 'lucide-react';

interface Props {
    userId: string;
}

const DietPlanView: React.FC<Props> = ({ userId }) => {
    const [dietPlan, setDietPlan] = useState<any>(null);
    const [selectedDay, setSelectedDay] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDietPlan();
    }, [userId]);

    const fetchDietPlan = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/fitness/generate-plan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId })
            });
            const data = await response.json();
            if (data.success) {
                setDietPlan(data.dietPlan);
            }
        } catch (error) {
            console.error('Error fetching diet plan:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex items-center justify-center p-12"><div className="animate-spin w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full"></div></div>;
    }

    const currentDay = dietPlan?.weekPlan?.find((d: any) => d.day === selectedDay);

    const getMealIcon = (mealType: string) => {
        if (mealType.includes('breakfast')) return <Sun className="w-5 h-5" />;
        if (mealType.includes('lunch')) return <Apple className="w-5 h-5" />;
        if (mealType.includes('dinner')) return <Moon className="w-5 h-5" />;
        return <Coffee className="w-5 h-5" />;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-green-600 to-teal-600 p-8 text-white">
                        <h1 className="text-3xl font-bold flex items-center gap-3">
                            <Apple className="w-8 h-8" />
                            7-Day Diet Plan
                        </h1>
                        <p className="text-green-100 mt-2">Daily Calories: {dietPlan?.dailyCalories} kcal</p>
                    </div>

                    {/* Day Selector */}
                    <div className="p-6 bg-gray-50 border-b">
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {dietPlan?.weekPlan?.map((day: any) => (
                                <button
                                    key={day.day}
                                    onClick={() => setSelectedDay(day.day)}
                                    className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${selectedDay === day.day
                                            ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-lg'
                                            : 'bg-white text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    {day.dayName}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Diet Details */}
                    <div className="p-8">
                        <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-4 bg-green-50 rounded-xl text-center">
                                <p className="text-sm text-gray-600">Total Calories</p>
                                <p className="text-2xl font-bold text-green-600">{currentDay?.totalCalories}</p>
                            </div>
                            <div className="p-4 bg-blue-50 rounded-xl text-center">
                                <p className="text-sm text-gray-600">Protein</p>
                                <p className="text-2xl font-bold text-blue-600">{currentDay?.macros?.protein}g</p>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-xl text-center">
                                <p className="text-sm text-gray-600">Water Intake</p>
                                <p className="text-2xl font-bold text-purple-600">{currentDay?.waterIntake}L</p>
                            </div>
                        </div>

                        {/* Meals */}
                        <div className="space-y-4">
                            {currentDay?.meals?.map((meal: any, idx: number) => (
                                <div key={idx} className="p-5 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl border-l-4 border-green-500">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2">
                                            {getMealIcon(meal.mealType)}
                                            <div>
                                                <h3 className="font-bold text-lg capitalize">{meal.mealType.replace(/_/g, ' ')}</h3>
                                                <p className="text-sm text-gray-600">{meal.time}</p>
                                            </div>
                                        </div>
                                        <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm font-medium">
                                            {meal.calories} cal
                                        </span>
                                    </div>

                                    {/* Food Items */}
                                    <div className="space-y-2 mb-3">
                                        {meal.items?.map((item: any, itemIdx: number) => (
                                            <div key={itemIdx} className="flex justify-between text-sm">
                                                <span>{item.name} ({item.quantity})</span>
                                                <span className="text-gray-600">{item.calories} cal</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Dry Fruits */}
                                    {meal.dryFruits?.length > 0 && (
                                        <div className="pt-3 border-t border-green-200">
                                            <p className="text-sm font-medium text-green-900 mb-2">🌰 Dry Fruits:</p>
                                            {meal.dryFruits.map((df: any, dfIdx: number) => (
                                                <div key={dfIdx} className="text-sm text-green-700 flex justify-between">
                                                    <span>{df.name} ({df.quantity})</span>
                                                    <span className="text-xs text-gray-600">{df.benefit}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Tips */}
                        {currentDay?.tips?.length > 0 && (
                            <div className="mt-6 p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
                                <h3 className="font-bold text-yellow-900 mb-2">💡 Nutrition Tips</h3>
                                <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800">
                                    {currentDay.tips.map((tip: string, idx: number) => (
                                        <li key={idx}>{tip}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DietPlanView;
