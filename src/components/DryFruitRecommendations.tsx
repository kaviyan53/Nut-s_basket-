import { useState, useEffect } from 'react';
import { Clock, TrendingUp, ShoppingCart } from 'lucide-react';

interface Props {
    userId: string;
    onAddToCart?: (dryFruitId: string) => void;
}

const DryFruitRecommendations: React.FC<Props> = ({ userId, onAddToCart }) => {
    const [recommendations, setRecommendations] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [showCustomMix, setShowCustomMix] = useState(false);

    useEffect(() => {
        fetchRecommendations();
    }, [userId]);

    const fetchRecommendations = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/fitness/dry-fruits', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId })
            });
            const data = await response.json();
            if (data.success) {
                setRecommendations(data.recommendations);
            }
        } catch (error) {
            console.error('Error fetching recommendations:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        // The provided change snippet seems to have a syntax error.
        // Assuming the intent was to replace the loading spinner with a FitnessDashboard component.
        // However, `FitnessDashboard` and `setFitnessView` are not defined in this component.
        // To maintain syntactical correctness and avoid introducing new undefined variables,
        // I will keep the original loading spinner.
        // If you intended to replace this with a different component or add state,
        // please provide the full context or component definition.
        return <div className="flex items-center justify-center p-12"><div className="animate-spin w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full"></div></div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-6">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-8 text-white">
                        <h1 className="text-3xl font-bold flex items-center gap-3">
                            🌰 Dry Fruit Recommendations
                        </h1>
                        <p className="text-amber-100 mt-2">Personalized for your goal: {recommendations?.goal?.replace(/_/g, ' ')}</p>
                    </div>

                    {/* Top Recommendations */}
                    <div className="p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Top 5 Recommendations</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {recommendations?.recommendations?.map((rec: any) => (
                                <div key={rec.id} className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200 hover:shadow-lg transition-all">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-10 h-10 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold">
                                                #{rec.rank}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg">{rec.name}</h3>
                                                <p className="text-sm text-gray-600">{rec.dailyQuantity}</p>
                                            </div>
                                        </div>
                                        {onAddToCart && (
                                            <button
                                                onClick={() => onAddToCart(rec.id)}
                                                className="p-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                                            >
                                                <ShoppingCart className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="space-y-2 mb-3">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Clock className="w-4 h-4 text-amber-600" />
                                            <span className="text-gray-700">{rec.whenToEat}</span>
                                        </div>
                                        <div className="flex items-start gap-2 text-sm">
                                            <TrendingUp className="w-4 h-4 text-green-600 mt-1" />
                                            <span className="text-gray-700">{rec.whyRecommended}</span>
                                        </div>
                                    </div>

                                    <div className="pt-3 border-t border-amber-200">
                                        <p className="text-sm font-medium text-amber-900 mb-1">Benefits:</p>
                                        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                                            {rec.benefits?.map((benefit: string, idx: number) => (
                                                <li key={idx}>{benefit}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Custom Mix */}
                {recommendations?.customMix && (
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-bold">🎁 {recommendations.customMix.name}</h2>
                                <p className="text-purple-100 text-sm mt-1">{recommendations.customMix.bestFor}</p>
                            </div>
                            <button
                                onClick={() => setShowCustomMix(!showCustomMix)}
                                className="px-6 py-2 bg-white text-purple-600 rounded-lg font-medium hover:bg-purple-50 transition-colors"
                            >
                                {showCustomMix ? 'Hide' : 'View'} Details
                            </button>
                        </div>

                        {showCustomMix && (
                            <div className="p-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-3">Mix Composition</h3>
                                        <div className="space-y-2">
                                            {recommendations.customMix.ingredients?.map((ing: any, idx: number) => (
                                                <div key={idx} className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                                                    <div>
                                                        <p className="font-medium">{ing.name}</p>
                                                        <p className="text-sm text-gray-600">{ing.reason}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-bold text-purple-600">{ing.percentage}%</p>
                                                        <p className="text-xs text-gray-600">{ing.weight}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-3">Mix Benefits</h3>
                                        <div className="p-4 bg-pink-50 rounded-lg mb-4">
                                            <p className="text-sm text-gray-600 mb-1">Total Weight</p>
                                            <p className="text-2xl font-bold text-pink-600">{recommendations.customMix.totalWeight}</p>
                                        </div>
                                        <div className="p-4 bg-purple-50 rounded-lg mb-4">
                                            <p className="text-sm text-gray-600 mb-1">Daily Serving</p>
                                            <p className="text-xl font-bold text-purple-600">{recommendations.customMix.dailyServing}</p>
                                        </div>
                                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                                            {recommendations.customMix.benefits?.map((benefit: string, idx: number) => (
                                                <li key={idx}>{benefit}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:shadow-lg transition-all">
                                    🛒 Order Custom Mix
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Weekly Schedule */}
                {recommendations?.weeklySchedule && (
                    <div className="mt-6 bg-white rounded-3xl shadow-2xl overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-6 text-white">
                            <h2 className="text-2xl font-bold">📅 Weekly Dry Fruit Schedule</h2>
                        </div>
                        <div className="p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {Object.entries(recommendations.weeklySchedule).map(([day, schedule]: [string, any]) => (
                                    <div key={day} className="p-4 bg-blue-50 rounded-xl">
                                        <h3 className="font-bold text-blue-900 mb-3 capitalize">{day.replace('day', 'Day ')}</h3>
                                        <div className="space-y-2 text-sm">
                                            <div>
                                                <p className="font-medium text-gray-700">Morning:</p>
                                                <p className="text-gray-600">{schedule.morning?.join(', ')}</p>
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-700">Pre-Workout:</p>
                                                <p className="text-gray-600">{schedule.preWorkout?.join(', ')}</p>
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-700">Post-Workout:</p>
                                                <p className="text-gray-600">{schedule.postWorkout?.join(', ')}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DryFruitRecommendations;
