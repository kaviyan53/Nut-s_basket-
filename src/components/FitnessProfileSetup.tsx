import React, { useState } from 'react';
import { User, Target, Activity, Utensils, Heart } from 'lucide-react';

interface PersonalInfo {
    age: number;
    gender: 'male' | 'female' | 'other';
    height: number;
    weight: number;
}

interface FitnessProfileData {
    personalInfo: PersonalInfo;
    fitnessGoal: string;
    activityLevel: string;
    dietPreference: string;
    healthConditions: string[];
}

interface Props {
    userId: string;
    onComplete: (profile: FitnessProfileData) => void;
}

const FitnessProfileSetup: React.FC<Props> = ({ userId, onComplete }) => {
    const [step, setStep] = useState(1);
    const [profile, setProfile] = useState<FitnessProfileData>({
        personalInfo: {
            age: 25,
            gender: 'male',
            height: 170,
            weight: 70
        },
        fitnessGoal: 'general_fitness',
        activityLevel: 'moderately_active',
        dietPreference: 'vegetarian',
        healthConditions: []
    });

    const [healthCondition, setHealthCondition] = useState('');

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
    };

    const handlePrevious = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/fitness/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, ...profile })
            });

            const data = await response.json();
            if (data.success) {
                onComplete(profile);
            }
        } catch (error) {
            console.error('Error saving profile:', error);
        }
    };

    const addHealthCondition = () => {
        if (healthCondition.trim()) {
            setProfile({
                ...profile,
                healthConditions: [...profile.healthConditions, healthCondition.trim()]
            });
            setHealthCondition('');
        }
    };

    const removeHealthCondition = (index: number) => {
        setProfile({
            ...profile,
            healthConditions: profile.healthConditions.filter((_, i) => i !== index)
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center p-4">
            <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 p-8 text-white">
                    <h1 className="text-3xl font-bold mb-2">Create Your Fitness Profile</h1>
                    <p className="text-purple-100">Let's personalize your health journey</p>

                    {/* Progress Bar */}
                    <div className="mt-6 flex gap-2">
                        {[1, 2, 3].map((s) => (
                            <div
                                key={s}
                                className={`h-2 flex-1 rounded-full transition-all duration-300 ${s <= step ? 'bg-white' : 'bg-white/30'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Form Content */}
                <div className="p-8">
                    {/* Step 1: Personal Info */}
                    {step === 1 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-purple-100 rounded-full">
                                    <User className="w-6 h-6 text-purple-600" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800">Personal Information</h2>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Age
                                    </label>
                                    <input
                                        type="number"
                                        value={profile.personalInfo.age}
                                        onChange={(e) =>
                                            setProfile({
                                                ...profile,
                                                personalInfo: { ...profile.personalInfo, age: parseInt(e.target.value) }
                                            })
                                        }
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                                        min="13"
                                        max="100"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Gender
                                    </label>
                                    <select
                                        value={profile.personalInfo.gender}
                                        onChange={(e) =>
                                            setProfile({
                                                ...profile,
                                                personalInfo: {
                                                    ...profile.personalInfo,
                                                    gender: e.target.value as 'male' | 'female' | 'other'
                                                }
                                            })
                                        }
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                                    >
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Height (cm)
                                    </label>
                                    <input
                                        type="number"
                                        value={profile.personalInfo.height}
                                        onChange={(e) =>
                                            setProfile({
                                                ...profile,
                                                personalInfo: { ...profile.personalInfo, height: parseInt(e.target.value) }
                                            })
                                        }
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                                        min="100"
                                        max="250"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Weight (kg)
                                    </label>
                                    <input
                                        type="number"
                                        value={profile.personalInfo.weight}
                                        onChange={(e) =>
                                            setProfile({
                                                ...profile,
                                                personalInfo: { ...profile.personalInfo, weight: parseInt(e.target.value) }
                                            })
                                        }
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                                        min="30"
                                        max="300"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Goals & Activity */}
                    {step === 2 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-pink-100 rounded-full">
                                    <Target className="w-6 h-6 text-pink-600" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800">Goals & Activity</h2>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Fitness Goal
                                </label>
                                <div className="grid grid-cols-1 gap-3">
                                    {[
                                        { value: 'weight_loss', label: 'Weight Loss', icon: '🔥' },
                                        { value: 'muscle_gain', label: 'Muscle Gain', icon: '💪' },
                                        { value: 'general_fitness', label: 'General Fitness', icon: '🏃' },
                                        { value: 'endurance', label: 'Endurance', icon: '⚡' },
                                        { value: 'strength', label: 'Strength', icon: '🏋️' }
                                    ].map((goal) => (
                                        <button
                                            key={goal.value}
                                            onClick={() => setProfile({ ...profile, fitnessGoal: goal.value })}
                                            className={`p-4 rounded-xl border-2 transition-all text-left flex items-center gap-3 ${profile.fitnessGoal === goal.value
                                                    ? 'border-pink-500 bg-pink-50'
                                                    : 'border-gray-200 hover:border-pink-300'
                                                }`}
                                        >
                                            <span className="text-2xl">{goal.icon}</span>
                                            <span className="font-medium">{goal.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Activity Level
                                </label>
                                <select
                                    value={profile.activityLevel}
                                    onChange={(e) => setProfile({ ...profile, activityLevel: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors"
                                >
                                    <option value="sedentary">Sedentary (Little or no exercise)</option>
                                    <option value="lightly_active">Lightly Active (1-3 days/week)</option>
                                    <option value="moderately_active">Moderately Active (3-5 days/week)</option>
                                    <option value="very_active">Very Active (6-7 days/week)</option>
                                    <option value="extremely_active">Extremely Active (Athlete)</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Diet & Health */}
                    {step === 3 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-orange-100 rounded-full">
                                    <Utensils className="w-6 h-6 text-orange-600" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800">Diet & Health</h2>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Diet Preference
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { value: 'vegetarian', label: 'Vegetarian', icon: '🥗' },
                                        { value: 'non_vegetarian', label: 'Non-Vegetarian', icon: '🍗' },
                                        { value: 'vegan', label: 'Vegan', icon: '🌱' },
                                        { value: 'pescatarian', label: 'Pescatarian', icon: '🐟' }
                                    ].map((diet) => (
                                        <button
                                            key={diet.value}
                                            onClick={() => setProfile({ ...profile, dietPreference: diet.value })}
                                            className={`p-4 rounded-xl border-2 transition-all text-left flex items-center gap-3 ${profile.dietPreference === diet.value
                                                    ? 'border-orange-500 bg-orange-50'
                                                    : 'border-gray-200 hover:border-orange-300'
                                                }`}
                                        >
                                            <span className="text-2xl">{diet.icon}</span>
                                            <span className="font-medium text-sm">{diet.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Health Conditions (Optional)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={healthCondition}
                                        onChange={(e) => setHealthCondition(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && addHealthCondition()}
                                        placeholder="e.g., Diabetes, Hypertension"
                                        className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                                    />
                                    <button
                                        onClick={addHealthCondition}
                                        className="px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors font-medium"
                                    >
                                        Add
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {profile.healthConditions.map((condition, index) => (
                                        <span
                                            key={index}
                                            className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm flex items-center gap-2"
                                        >
                                            {condition}
                                            <button
                                                onClick={() => removeHealthCondition(index)}
                                                className="hover:text-orange-900"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                        <button
                            onClick={handlePrevious}
                            disabled={step === 1}
                            className={`px-6 py-3 rounded-xl font-medium transition-all ${step === 1
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Previous
                        </button>

                        {step < 3 ? (
                            <button
                                onClick={handleNext}
                                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                            >
                                Next
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center gap-2"
                            >
                                <Heart className="w-5 h-5" />
                                Complete Profile
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
        </div>
    );
};

export default FitnessProfileSetup;
