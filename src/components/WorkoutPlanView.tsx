import React, { useState, useEffect } from 'react';
import { Dumbbell, Calendar, Clock, Flame, Target } from 'lucide-react';

interface Props {
    userId: string;
}

const WorkoutPlanView: React.FC<Props> = ({ userId }) => {
    const [workoutPlan, setWorkoutPlan] = useState<any>(null);
    const [selectedDay, setSelectedDay] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchWorkoutPlan();
    }, [userId]);

    const fetchWorkoutPlan = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/fitness/generate-plan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId })
            });
            const data = await response.json();
            if (data.success) {
                setWorkoutPlan(data.workoutPlan);
            }
        } catch (error) {
            console.error('Error fetching workout plan:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex items-center justify-center p-12"><div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"></div></div>;
    }

    const currentDay = workoutPlan?.weekPlan?.find((d: any) => d.day === selectedDay);

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
                        <h1 className="text-3xl font-bold flex items-center gap-3">
                            <Dumbbell className="w-8 h-8" />
                            7-Day Workout Plan
                        </h1>
                        <p className="text-purple-100 mt-2">Goal: {workoutPlan?.goal?.replace(/_/g, ' ')}</p>
                    </div>

                    {/* Day Selector */}
                    <div className="p-6 bg-gray-50 border-b">
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {workoutPlan?.weekPlan?.map((day: any) => (
                                <button
                                    key={day.day}
                                    onClick={() => setSelectedDay(day.day)}
                                    className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${selectedDay === day.day
                                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                                            : 'bg-white text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    {day.dayName}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Workout Details */}
                    <div className="p-8">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">{currentDay?.focus}</h2>
                            <div className="flex gap-4 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {currentDay?.totalDuration} min
                                </span>
                                <span className="flex items-center gap-1">
                                    <Flame className="w-4 h-4" />
                                    {currentDay?.caloriesBurned} cal
                                </span>
                            </div>
                        </div>

                        {/* Warmup */}
                        {currentDay?.warmup?.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-purple-900 mb-3">🔥 Warm-up</h3>
                                <div className="space-y-2">
                                    {currentDay.warmup.map((exercise: any, idx: number) => (
                                        <div key={idx} className="p-4 bg-purple-50 rounded-xl">
                                            <p className="font-medium">{exercise.name}</p>
                                            <p className="text-sm text-gray-600">{exercise.duration} min • {exercise.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Main Workout */}
                        {currentDay?.mainWorkout?.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-pink-900 mb-3">💪 Main Workout</h3>
                                <div className="space-y-3">
                                    {currentDay.mainWorkout.map((exercise: any, idx: number) => (
                                        <div key={idx} className="p-4 bg-pink-50 rounded-xl border-l-4 border-pink-500">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-bold text-lg">{exercise.name}</p>
                                                    <p className="text-sm text-gray-600 mt-1">{exercise.description}</p>
                                                    <div className="flex gap-4 mt-2 text-sm">
                                                        {exercise.sets && <span className="font-medium">{exercise.sets} sets</span>}
                                                        {exercise.reps && <span className="font-medium">{exercise.reps} reps</span>}
                                                        {exercise.restTime && <span className="text-gray-600">Rest: {exercise.restTime}s</span>}
                                                    </div>
                                                </div>
                                                <span className="px-3 py-1 bg-pink-200 text-pink-800 rounded-full text-xs font-medium">
                                                    {exercise.difficulty}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Cooldown */}
                        {currentDay?.cooldown?.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-blue-900 mb-3">❄️ Cool-down</h3>
                                <div className="space-y-2">
                                    {currentDay.cooldown.map((exercise: any, idx: number) => (
                                        <div key={idx} className="p-4 bg-blue-50 rounded-xl">
                                            <p className="font-medium">{exercise.name}</p>
                                            <p className="text-sm text-gray-600">{exercise.duration} min • {exercise.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Tips */}
                        {currentDay?.tips?.length > 0 && (
                            <div className="p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
                                <h3 className="font-bold text-yellow-900 mb-2">💡 Tips</h3>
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

export default WorkoutPlanView;
