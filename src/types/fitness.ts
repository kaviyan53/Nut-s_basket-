// Fitness Profile Types
export interface FitnessProfile {
    userId: string;
    personalInfo: PersonalInfo;
    fitnessGoal: FitnessGoal;
    activityLevel: ActivityLevel;
    dietPreference: DietPreference;
    healthConditions: string[];
    createdAt: Date;
    updatedAt: Date;
}

export interface PersonalInfo {
    age: number;
    gender: 'male' | 'female' | 'other';
    height: number; // in cm
    weight: number; // in kg
    bmi?: number;
    dailyCalories?: number;
}

export type FitnessGoal = 'weight_loss' | 'muscle_gain' | 'general_fitness' | 'endurance' | 'strength';

export type ActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';

export type DietPreference = 'vegetarian' | 'non_vegetarian' | 'vegan' | 'pescatarian';

// Workout Plan Types
export interface WorkoutPlan {
    userId: string;
    weekPlan: DayWorkout[];
    generatedAt: Date;
    goal: FitnessGoal;
    weekNumber: number;
}

export interface DayWorkout {
    day: number; // 1-7
    dayName: string;
    focus: string; // e.g., "Chest & Triceps", "Legs", "Rest"
    warmup: Exercise[];
    mainWorkout: Exercise[];
    cooldown: Exercise[];
    totalDuration: number; // in minutes
    caloriesBurned: number;
    tips: string[];
}

export interface Exercise {
    name: string;
    sets?: number;
    reps?: string; // e.g., "10-12" or "30 seconds"
    duration?: number; // in minutes
    restTime?: number; // in seconds
    description: string;
    targetMuscles: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced';
}

// Diet Plan Types
export interface DietPlan {
    userId: string;
    weekPlan: DayDiet[];
    generatedAt: Date;
    goal: FitnessGoal;
    dietType: DietPreference;
    dailyCalories: number;
    weekNumber: number;
}

export interface DayDiet {
    day: number; // 1-7
    dayName: string;
    meals: Meal[];
    totalCalories: number;
    macros: Macros;
    waterIntake: number; // in liters
    tips: string[];
}

export interface Meal {
    mealType: MealType;
    time: string;
    items: FoodItem[];
    calories: number;
    dryFruits?: DryFruitServing[];
}

export type MealType =
    | 'early_morning'
    | 'breakfast'
    | 'mid_morning_snack'
    | 'lunch'
    | 'pre_workout'
    | 'post_workout'
    | 'evening_snack'
    | 'dinner';

export interface FoodItem {
    name: string;
    quantity: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
}

export interface DryFruitServing {
    name: string;
    id: string; // matches dryFruitsData id
    quantity: string;
    timing: string;
    benefit: string;
}

export interface Macros {
    protein: number; // in grams
    carbs: number; // in grams
    fats: number; // in grams
}

// Dry Fruit Recommendation Types
export interface DryFruitRecommendation {
    userId: string;
    goal: FitnessGoal;
    recommendations: DryFruitSuggestion[];
    customMix?: CustomDryFruitMix;
    weeklySchedule: WeeklyDryFruitSchedule;
    generatedAt: Date;
}

export interface DryFruitSuggestion {
    id: string;
    name: string;
    rank: number; // 1-5
    timing: string[];
    benefits: string[];
    dailyQuantity: string;
    whenToEat: string;
    whyRecommended: string;
}

export interface CustomDryFruitMix {
    name: string;
    ingredients: MixIngredient[];
    totalWeight: string;
    dailyServing: string;
    benefits: string[];
    bestFor: string;
}

export interface MixIngredient {
    id: string;
    name: string;
    percentage: number;
    weight: string;
    reason: string;
}

export interface WeeklyDryFruitSchedule {
    [key: string]: { // day1, day2, etc.
        morning: string[];
        preWorkout: string[];
        postWorkout: string[];
        evening: string[];
    };
}

// Daily Coaching Types
export interface DailyCoaching {
    userId: string;
    date: Date;
    dayOfWeek: number;
    workout: DayWorkout;
    diet: DayDiet;
    dryFruits: string[];
    motivation: MotivationMessage;
    goals: DailyGoals;
    progress: DailyProgress;
}

export interface MotivationMessage {
    message: string;
    quote: string;
    tip: string;
    encouragement: string;
}

export interface DailyGoals {
    workoutCompleted: boolean;
    caloriesTarget: number;
    waterTarget: number; // in liters
    stepsTarget: number;
    dryFruitsConsumed: string[];
}

export interface DailyProgress {
    caloriesConsumed: number;
    waterConsumed: number;
    stepsCompleted: number;
    workoutsCompleted: number;
    streak: number; // consecutive days
    weekProgress: number; // percentage
}

// Progress Tracking Types
export interface ProgressTracking {
    userId: string;
    weeklyData: WeeklyProgress[];
    currentStreak: number;
    longestStreak: number;
    totalWorkouts: number;
    achievements: Achievement[];
}

export interface WeeklyProgress {
    weekNumber: number;
    startDate: Date;
    endDate: Date;
    workoutsCompleted: number;
    averageCalories: number;
    weightChange: number; // in kg
    measurements?: BodyMeasurements;
    notes: string;
}

export interface BodyMeasurements {
    weight: number;
    chest?: number;
    waist?: number;
    hips?: number;
    arms?: number;
    thighs?: number;
}

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt: Date;
    category: 'workout' | 'diet' | 'streak' | 'goal';
}

// API Request/Response Types
export interface GeneratePlanRequest {
    userId: string;
    regenerate?: boolean;
}

export interface GeneratePlanResponse {
    success: boolean;
    workoutPlan: WorkoutPlan;
    dietPlan: DietPlan;
    dryFruitRecommendations: DryFruitRecommendation;
    message: string;
}

export interface DailyPlanRequest {
    userId: string;
    date?: Date;
}

export interface DailyPlanResponse {
    success: boolean;
    dailyCoaching: DailyCoaching;
    message: string;
}
