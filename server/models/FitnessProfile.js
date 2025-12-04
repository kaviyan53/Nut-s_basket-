import mongoose from 'mongoose';

const fitnessProfileSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    personalInfo: {
        age: {
            type: Number,
            required: true,
            min: 13,
            max: 100
        },
        gender: {
            type: String,
            required: true,
            enum: ['male', 'female', 'other']
        },
        height: {
            type: Number,
            required: true,
            min: 100,
            max: 250
        },
        weight: {
            type: Number,
            required: true,
            min: 30,
            max: 300
        },
        bmi: Number,
        dailyCalories: Number
    },
    fitnessGoal: {
        type: String,
        required: true,
        enum: ['weight_loss', 'muscle_gain', 'general_fitness', 'endurance', 'strength']
    },
    activityLevel: {
        type: String,
        required: true,
        enum: ['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extremely_active']
    },
    dietPreference: {
        type: String,
        required: true,
        enum: ['vegetarian', 'non_vegetarian', 'vegan', 'pescatarian']
    },
    healthConditions: [{
        type: String
    }],
    currentPlan: {
        workoutPlanId: mongoose.Schema.Types.ObjectId,
        dietPlanId: mongoose.Schema.Types.ObjectId,
        dryFruitRecommendationId: mongoose.Schema.Types.ObjectId,
        generatedAt: Date
    }
}, {
    timestamps: true
});

// Calculate BMI before saving
fitnessProfileSchema.pre('save', function (next) {
    if (this.personalInfo.height && this.personalInfo.weight) {
        const heightInMeters = this.personalInfo.height / 100;
        this.personalInfo.bmi = parseFloat(
            (this.personalInfo.weight / (heightInMeters * heightInMeters)).toFixed(2)
        );
    }
    next();
});

const workoutPlanSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    weekPlan: [{
        day: Number,
        dayName: String,
        focus: String,
        warmup: [{
            name: String,
            duration: Number,
            description: String,
            targetMuscles: [String],
            difficulty: String
        }],
        mainWorkout: [{
            name: String,
            sets: Number,
            reps: String,
            duration: Number,
            restTime: Number,
            description: String,
            targetMuscles: [String],
            difficulty: String
        }],
        cooldown: [{
            name: String,
            duration: Number,
            description: String,
            targetMuscles: [String],
            difficulty: String
        }],
        totalDuration: Number,
        caloriesBurned: Number,
        tips: [String]
    }],
    goal: {
        type: String,
        required: true
    },
    weekNumber: {
        type: Number,
        default: 1
    },
    generatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const dietPlanSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    weekPlan: [{
        day: Number,
        dayName: String,
        meals: [{
            mealType: String,
            time: String,
            items: [{
                name: String,
                quantity: String,
                calories: Number,
                protein: Number,
                carbs: Number,
                fats: Number
            }],
            calories: Number,
            dryFruits: [{
                name: String,
                id: String,
                quantity: String,
                timing: String,
                benefit: String
            }]
        }],
        totalCalories: Number,
        macros: {
            protein: Number,
            carbs: Number,
            fats: Number
        },
        waterIntake: Number,
        tips: [String]
    }],
    goal: {
        type: String,
        required: true
    },
    dietType: {
        type: String,
        required: true
    },
    dailyCalories: Number,
    weekNumber: {
        type: Number,
        default: 1
    },
    generatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const dryFruitRecommendationSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    goal: {
        type: String,
        required: true
    },
    recommendations: [{
        id: String,
        name: String,
        rank: Number,
        timing: [String],
        benefits: [String],
        dailyQuantity: String,
        whenToEat: String,
        whyRecommended: String
    }],
    customMix: {
        name: String,
        ingredients: [{
            id: String,
            name: String,
            percentage: Number,
            weight: String,
            reason: String
        }],
        totalWeight: String,
        dailyServing: String,
        benefits: [String],
        bestFor: String
    },
    weeklySchedule: {
        type: Map,
        of: {
            morning: [String],
            preWorkout: [String],
            postWorkout: [String],
            evening: [String]
        }
    },
    generatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const progressTrackingSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    weeklyData: [{
        weekNumber: Number,
        startDate: Date,
        endDate: Date,
        workoutsCompleted: Number,
        averageCalories: Number,
        weightChange: Number,
        measurements: {
            weight: Number,
            chest: Number,
            waist: Number,
            hips: Number,
            arms: Number,
            thighs: Number
        },
        notes: String
    }],
    currentStreak: {
        type: Number,
        default: 0
    },
    longestStreak: {
        type: Number,
        default: 0
    },
    totalWorkouts: {
        type: Number,
        default: 0
    },
    achievements: [{
        id: String,
        name: String,
        description: String,
        icon: String,
        unlockedAt: Date,
        category: String
    }]
}, {
    timestamps: true
});


export const FitnessProfile = mongoose.model('FitnessProfile', fitnessProfileSchema);
export const WorkoutPlan = mongoose.model('WorkoutPlan', workoutPlanSchema);
export const DietPlan = mongoose.model('DietPlan', dietPlanSchema);
export const DryFruitRecommendation = mongoose.model('DryFruitRecommendation', dryFruitRecommendationSchema);
export const ProgressTracking = mongoose.model('ProgressTracking', progressTrackingSchema);

export default {
    FitnessProfile,
    WorkoutPlan,
    DietPlan,
    DryFruitRecommendation,
    ProgressTracking
};
