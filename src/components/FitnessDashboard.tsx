import React, { useState, useEffect } from 'react';
import { Calendar, Dumbbell, Apple, TrendingUp, Droplets, Footprints, Award } from 'lucide-react';

interface Props {
    userId: string;
    onNavigate: (view: string) => void;
}

const FitnessDashboard: React.FC<Props> = ({ userId, onNavigate }) => {
    const [dailyPlan, setDailyPlan] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDailyPlan();
    }, [userId]);

    const fetchDailyPlan = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/fitness/daily-plan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId })
            });
            const data = await response.json();
            if (data.success) {
                setDailyPlan(data.dailyCoaching);
            }
        } catch (error) {
            console.error('Error fetching daily plan:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading your fitness plan...</p>
                </div>
            </div>
        );
    }

    const { workout, diet, motivation, goals, progress } = dailyPlan || {};

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-3xl p-8 text-white mb-6 shadow-xl">
                    <h1 className="text-4xl font-bold mb-2">Your Fitness Dashboard</h1>
                    <p className="text-purple-100 text-lg">{motivation?.message}</p>
                    <div className="mt-4 p-4 bg-white/20 rounded-xl backdrop-blur-sm">
                        <p className="italic">"{motivation?.quote}"</p>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <StatCard icon={<Dumbbell />} label="Workouts" value={progress?.workoutsCompleted || 0} color="purple" />
                    <StatCard icon={<Award />} label="Streak" value={`${progress?.streak || 0} days`} color="pink" />
                    <StatCard icon={<Droplets />} label="Water Goal" value={`${goals?.waterTarget || 3.5}L`} color="blue" />
                    <StatCard icon={<Footprints />} label="Steps Goal" value={goals?.stepsTarget || 10000} color="orange" />
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Today's Workout */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                <Dumbbell className="text-purple-600" />
                                Today's Workout
                            </h2>
                            <button
                                onClick={() => onNavigate('workout')}
                                className="text-purple-600 hover:text-purple-700 font-medium"
                            >
                                View Full Plan →
                            </button>
                        </div>
                        <div className="space-y-3">
                            <div className="p-4 bg-purple-50 rounded-xl">
                                <h3 className="font-bold text-lg text-purple-900">{workout?.focus}</h3>
                                <p className="text-sm text-purple-600 mt-1">
                                    {workout?.totalDuration} min • {workout?.caloriesBurned} cal
                                </p>
                            </div>
                            {workout?.mainWorkout?.slice(0, 3).map((exercise: any, idx: number) => (
                                <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                                    <p className="font-medium">{exercise.name}</p>
                                    <p className="text-sm text-gray-600">
                                        {exercise.sets} sets × {exercise.reps} reps
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Today's Diet */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                <Apple className="text-pink-600" />
                                Today's Meals
                            </h2>
                            <button
                                onClick={() => onNavigate('diet')}
                                className="text-pink-600 hover:text-pink-700 font-medium"
                            >
                                View Full Plan →
                            </button>
                        </div>
                        <div className="space-y-3">
                            <div className="p-4 bg-pink-50 rounded-xl">
                                <h3 className="font-bold text-lg text-pink-900">Daily Calories</h3>
                                <p className="text-3xl font-bold text-pink-600 mt-1">{diet?.totalCalories}</p>
                            </div>
                            {diet?.meals?.slice(0, 4).map((meal: any, idx: number) => (
                                <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-medium capitalize">{meal.mealType.replace(/_/g, ' ')}</p>
                                            <p className="text-sm text-gray-600">{meal.time}</p>
                                        </div>
                                        <span className="text-sm font-medium text-pink-600">{meal.calories} cal</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Navigation Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <NavCard
                        title="Dry Fruits Guide"
                        description="Personalized recommendations"
                        icon="🌰"
                        color="from-amber-500 to-orange-500"
                        onClick={() => onNavigate('dryfruits')}
                    />
                    <NavCard
                        title="Progress Tracking"
                        description="See your achievements"
                        icon="📊"
                        color="from-green-500 to-teal-500"
                        onClick={() => onNavigate('progress')}
                    />
                    <NavCard
                        title="Weekly Schedule"
                        description="View full 7-day plan"
                        icon="📅"
                        color="from-blue-500 to-purple-500"
                        onClick={() => onNavigate('schedule')}
                    />
                </div>

                {/* Motivation Tip */}
                <div className="mt-6 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 border-2 border-orange-200">
                    <h3 className="font-bold text-orange-900 mb-2">💡 Today's Tip</h3>
                    <p className="text-orange-800">{motivation?.tip}</p>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color }: any) => (
    <div className={`bg-white rounded-xl p-6 shadow-lg border-l-4 border-${color}-500`}>
        <div className={`text-${color}-600 mb-2`}>{icon}</div>
        <p className="text-gray-600 text-sm">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
);

const NavCard = ({ title, description, icon, color, onClick }: any) => (
    <button
        onClick={onClick}
        className={`bg-gradient-to-br ${color} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 text-left`}
    >
        <div className="text-4xl mb-3">{icon}</div>
        <h3 className="font-bold text-lg mb-1">{title}</h3>
        <p className="text-white/90 text-sm">{description}</p>
    </button>
);

export default FitnessDashboard;
