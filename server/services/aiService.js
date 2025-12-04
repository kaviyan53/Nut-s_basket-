import promptTemplates from './promptTemplates.js';

/**
 * AI Service for Fitness Planning
 * Mock implementation that generates structured plans based on user profiles
 * Can be replaced with real AI API (OpenAI, Gemini, Claude) in production
 */

class AIService {
    // Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor Equation
    calculateBMR(profile) {
        const { age, gender, height, weight } = profile.personalInfo;

        if (gender === 'male') {
            return 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            return 10 * weight + 6.25 * height - 5 * age - 161;
        }
    }

    // Calculate daily calorie needs based on activity level
    calculateDailyCalories(profile) {
        const bmr = this.calculateBMR(profile);
        const activityMultipliers = {
            sedentary: 1.2,
            lightly_active: 1.375,
            moderately_active: 1.55,
            very_active: 1.725,
            extremely_active: 1.9
        };

        let calories = bmr * activityMultipliers[profile.activityLevel];

        // Adjust based on goal
        if (profile.fitnessGoal === 'weight_loss') {
            calories -= 500; // 500 calorie deficit
        } else if (profile.fitnessGoal === 'muscle_gain') {
            calories += 300; // 300 calorie surplus
        }

        return Math.round(calories);
    }

    // Generate 7-day workout plan
    generateWorkoutPlan(profile) {
        const workoutTemplates = this.getWorkoutTemplates(profile.fitnessGoal);

        return {
            userId: profile.userId,
            goal: profile.fitnessGoal,
            weekNumber: 1,
            weekPlan: workoutTemplates,
            generatedAt: new Date()
        };
    }

    // Get workout templates based on goal
    getWorkoutTemplates(goal) {
        const templates = {
            muscle_gain: this.getMuscleGainWorkouts(),
            weight_loss: this.getWeightLossWorkouts(),
            general_fitness: this.getGeneralFitnessWorkouts(),
            endurance: this.getEnduranceWorkouts(),
            strength: this.getStrengthWorkouts()
        };

        return templates[goal] || templates.general_fitness;
    }

    getMuscleGainWorkouts() {
        return [
            {
                day: 1,
                dayName: 'Monday',
                focus: 'Chest & Triceps',
                warmup: [
                    { name: 'Arm Circles', duration: 2, description: 'Large circular motions', targetMuscles: ['Shoulders'], difficulty: 'beginner' },
                    { name: 'Light Cardio', duration: 5, description: 'Treadmill or cycling', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Bench Press', sets: 4, reps: '8-10', restTime: 90, description: 'Flat barbell bench press', targetMuscles: ['Chest', 'Triceps'], difficulty: 'intermediate' },
                    { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', restTime: 60, description: 'Upper chest focus', targetMuscles: ['Upper Chest'], difficulty: 'intermediate' },
                    { name: 'Cable Flyes', sets: 3, reps: '12-15', restTime: 45, description: 'Chest isolation', targetMuscles: ['Chest'], difficulty: 'beginner' },
                    { name: 'Tricep Dips', sets: 3, reps: '10-12', restTime: 60, description: 'Bodyweight or weighted', targetMuscles: ['Triceps'], difficulty: 'intermediate' },
                    { name: 'Overhead Tricep Extension', sets: 3, reps: '12-15', restTime: 45, description: 'Dumbbell or cable', targetMuscles: ['Triceps'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Chest Stretch', duration: 3, description: 'Doorway stretch', targetMuscles: ['Chest'], difficulty: 'beginner' },
                    { name: 'Tricep Stretch', duration: 2, description: 'Overhead arm stretch', targetMuscles: ['Triceps'], difficulty: 'beginner' }
                ],
                totalDuration: 60,
                caloriesBurned: 350,
                tips: ['Focus on controlled movements', 'Keep core engaged', 'Don\'t lock elbows']
            },
            {
                day: 2,
                dayName: 'Tuesday',
                focus: 'Back & Biceps',
                warmup: [
                    { name: 'Band Pull-Aparts', duration: 3, description: 'Shoulder activation', targetMuscles: ['Upper Back'], difficulty: 'beginner' },
                    { name: 'Rowing Machine', duration: 5, description: 'Light warmup', targetMuscles: ['Back'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Deadlifts', sets: 4, reps: '6-8', restTime: 120, description: 'Conventional deadlift', targetMuscles: ['Back', 'Legs'], difficulty: 'advanced' },
                    { name: 'Pull-Ups', sets: 3, reps: '8-10', restTime: 90, description: 'Wide grip', targetMuscles: ['Lats', 'Biceps'], difficulty: 'intermediate' },
                    { name: 'Barbell Rows', sets: 4, reps: '10-12', restTime: 60, description: 'Bent over rows', targetMuscles: ['Mid Back'], difficulty: 'intermediate' },
                    { name: 'Barbell Curls', sets: 3, reps: '10-12', restTime: 45, description: 'Standing curls', targetMuscles: ['Biceps'], difficulty: 'beginner' },
                    { name: 'Hammer Curls', sets: 3, reps: '12-15', restTime: 45, description: 'Dumbbell hammer grip', targetMuscles: ['Biceps', 'Forearms'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Cat-Cow Stretch', duration: 3, description: 'Spinal mobility', targetMuscles: ['Back'], difficulty: 'beginner' },
                    { name: 'Bicep Stretch', duration: 2, description: 'Wall stretch', targetMuscles: ['Biceps'], difficulty: 'beginner' }
                ],
                totalDuration: 65,
                caloriesBurned: 380,
                tips: ['Maintain neutral spine', 'Pull with elbows, not hands', 'Control the negative']
            },
            {
                day: 3,
                dayName: 'Wednesday',
                focus: 'Rest / Active Recovery',
                warmup: [],
                mainWorkout: [
                    { name: 'Light Walking', duration: 30, description: 'Easy pace', targetMuscles: ['Legs'], difficulty: 'beginner' },
                    { name: 'Stretching Routine', duration: 15, description: 'Full body flexibility', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                cooldown: [],
                totalDuration: 45,
                caloriesBurned: 150,
                tips: ['Stay active but don\'t overdo it', 'Focus on recovery', 'Hydrate well']
            },
            {
                day: 4,
                dayName: 'Thursday',
                focus: 'Legs & Shoulders',
                warmup: [
                    { name: 'Leg Swings', duration: 3, description: 'Dynamic leg mobility', targetMuscles: ['Legs'], difficulty: 'beginner' },
                    { name: 'Bodyweight Squats', duration: 3, description: 'Activation', targetMuscles: ['Legs'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Squats', sets: 4, reps: '8-10', restTime: 120, description: 'Barbell back squat', targetMuscles: ['Quads', 'Glutes'], difficulty: 'intermediate' },
                    { name: 'Romanian Deadlifts', sets: 3, reps: '10-12', restTime: 90, description: 'Hamstring focus', targetMuscles: ['Hamstrings'], difficulty: 'intermediate' },
                    { name: 'Leg Press', sets: 3, reps: '12-15', restTime: 60, description: 'Machine leg press', targetMuscles: ['Quads'], difficulty: 'beginner' },
                    { name: 'Shoulder Press', sets: 4, reps: '10-12', restTime: 60, description: 'Overhead barbell press', targetMuscles: ['Shoulders'], difficulty: 'intermediate' },
                    { name: 'Lateral Raises', sets: 3, reps: '12-15', restTime: 45, description: 'Dumbbell side raises', targetMuscles: ['Shoulders'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Quad Stretch', duration: 3, description: 'Standing quad stretch', targetMuscles: ['Quads'], difficulty: 'beginner' },
                    { name: 'Hamstring Stretch', duration: 3, description: 'Seated stretch', targetMuscles: ['Hamstrings'], difficulty: 'beginner' }
                ],
                totalDuration: 70,
                caloriesBurned: 420,
                tips: ['Keep knees aligned with toes', 'Full range of motion', 'Breathe properly']
            },
            {
                day: 5,
                dayName: 'Friday',
                focus: 'Arms & Abs',
                warmup: [
                    { name: 'Arm Rotations', duration: 2, description: 'Shoulder warmup', targetMuscles: ['Shoulders'], difficulty: 'beginner' },
                    { name: 'Plank Hold', duration: 3, description: 'Core activation', targetMuscles: ['Core'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Close-Grip Bench Press', sets: 4, reps: '10-12', restTime: 60, description: 'Tricep focus', targetMuscles: ['Triceps'], difficulty: 'intermediate' },
                    { name: 'Preacher Curls', sets: 4, reps: '10-12', restTime: 60, description: 'Bicep isolation', targetMuscles: ['Biceps'], difficulty: 'intermediate' },
                    { name: 'Cable Pushdowns', sets: 3, reps: '12-15', restTime: 45, description: 'Tricep cable work', targetMuscles: ['Triceps'], difficulty: 'beginner' },
                    { name: 'Concentration Curls', sets: 3, reps: '12-15', restTime: 45, description: 'Single arm focus', targetMuscles: ['Biceps'], difficulty: 'beginner' },
                    { name: 'Hanging Leg Raises', sets: 3, reps: '12-15', restTime: 60, description: 'Lower abs', targetMuscles: ['Abs'], difficulty: 'intermediate' },
                    { name: 'Russian Twists', sets: 3, reps: '20', restTime: 45, description: 'Obliques', targetMuscles: ['Obliques'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Arm Stretches', duration: 3, description: 'Full arm stretch', targetMuscles: ['Arms'], difficulty: 'beginner' },
                    { name: 'Core Stretch', duration: 2, description: 'Cobra pose', targetMuscles: ['Abs'], difficulty: 'beginner' }
                ],
                totalDuration: 55,
                caloriesBurned: 320,
                tips: ['Squeeze at peak contraction', 'Avoid swinging', 'Control the tempo']
            },
            {
                day: 6,
                dayName: 'Saturday',
                focus: 'Full Body / Functional',
                warmup: [
                    { name: 'Jump Rope', duration: 5, description: 'Cardio warmup', targetMuscles: ['Full Body'], difficulty: 'beginner' },
                    { name: 'Dynamic Stretches', duration: 3, description: 'Full body mobility', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Clean and Press', sets: 3, reps: '8-10', restTime: 90, description: 'Olympic lift variation', targetMuscles: ['Full Body'], difficulty: 'advanced' },
                    { name: 'Kettlebell Swings', sets: 3, reps: '15-20', restTime: 60, description: 'Hip hinge movement', targetMuscles: ['Glutes', 'Back'], difficulty: 'intermediate' },
                    { name: 'Box Jumps', sets: 3, reps: '10-12', restTime: 60, description: 'Explosive power', targetMuscles: ['Legs'], difficulty: 'intermediate' },
                    { name: 'Battle Ropes', sets: 3, duration: 30, restTime: 60, description: 'Cardio and arms', targetMuscles: ['Arms', 'Core'], difficulty: 'intermediate' }
                ],
                cooldown: [
                    { name: 'Full Body Stretch', duration: 5, description: 'Complete stretching routine', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                totalDuration: 50,
                caloriesBurned: 400,
                tips: ['Focus on form over weight', 'Explosive movements', 'High intensity']
            },
            {
                day: 7,
                dayName: 'Sunday',
                focus: 'Rest Day',
                warmup: [],
                mainWorkout: [
                    { name: 'Yoga or Meditation', duration: 20, description: 'Mental and physical recovery', targetMuscles: ['Full Body'], difficulty: 'beginner' },
                    { name: 'Light Stretching', duration: 15, description: 'Flexibility work', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                cooldown: [],
                totalDuration: 35,
                caloriesBurned: 100,
                tips: ['Complete rest is important', 'Prepare for next week', 'Meal prep if possible']
            }
        ];
    }

    getWeightLossWorkouts() {
        return [
            {
                day: 1,
                dayName: 'Monday',
                focus: 'HIIT Cardio & Core',
                warmup: [
                    { name: 'Jumping Jacks', duration: 3, description: 'Full body warmup', targetMuscles: ['Full Body'], difficulty: 'beginner' },
                    { name: 'High Knees', duration: 2, description: 'Cardio activation', targetMuscles: ['Legs'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Burpees', sets: 4, reps: '15', restTime: 60, description: 'Full body explosive', targetMuscles: ['Full Body'], difficulty: 'intermediate' },
                    { name: 'Mountain Climbers', sets: 4, reps: '30', restTime: 45, description: 'Cardio and core', targetMuscles: ['Core', 'Shoulders'], difficulty: 'beginner' },
                    { name: 'Jump Squats', sets: 3, reps: '20', restTime: 60, description: 'Explosive leg work', targetMuscles: ['Legs'], difficulty: 'intermediate' },
                    { name: 'Plank', sets: 3, duration: 60, restTime: 45, description: 'Core stability', targetMuscles: ['Core'], difficulty: 'beginner' },
                    { name: 'Bicycle Crunches', sets: 3, reps: '30', restTime: 30, description: 'Ab work', targetMuscles: ['Abs'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Walking', duration: 5, description: 'Cool down walk', targetMuscles: ['Legs'], difficulty: 'beginner' },
                    { name: 'Stretching', duration: 5, description: 'Full body stretch', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                totalDuration: 45,
                caloriesBurned: 450,
                tips: ['Keep heart rate elevated', 'Minimal rest between sets', 'Stay hydrated']
            },
            {
                day: 2,
                dayName: 'Tuesday',
                focus: 'Strength Training - Upper Body',
                warmup: [
                    { name: 'Arm Circles', duration: 2, description: 'Shoulder warmup', targetMuscles: ['Shoulders'], difficulty: 'beginner' },
                    { name: 'Light Cardio', duration: 5, description: 'Treadmill or bike', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Push-Ups', sets: 4, reps: '15-20', restTime: 60, description: 'Chest and triceps', targetMuscles: ['Chest', 'Triceps'], difficulty: 'beginner' },
                    { name: 'Dumbbell Rows', sets: 3, reps: '12-15', restTime: 60, description: 'Back work', targetMuscles: ['Back'], difficulty: 'beginner' },
                    { name: 'Shoulder Press', sets: 3, reps: '12-15', restTime: 60, description: 'Overhead press', targetMuscles: ['Shoulders'], difficulty: 'intermediate' },
                    { name: 'Tricep Dips', sets: 3, reps: '12-15', restTime: 45, description: 'Tricep isolation', targetMuscles: ['Triceps'], difficulty: 'beginner' },
                    { name: 'Bicep Curls', sets: 3, reps: '15', restTime: 45, description: 'Arm work', targetMuscles: ['Biceps'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Upper Body Stretch', duration: 5, description: 'Arms and chest', targetMuscles: ['Upper Body'], difficulty: 'beginner' }
                ],
                totalDuration: 50,
                caloriesBurned: 320,
                tips: ['Focus on muscle engagement', 'Controlled movements', 'Proper form over speed']
            },
            {
                day: 3,
                dayName: 'Wednesday',
                focus: 'Cardio - Running/Cycling',
                warmup: [
                    { name: 'Dynamic Stretches', duration: 5, description: 'Leg mobility', targetMuscles: ['Legs'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Steady State Cardio', duration: 40, description: 'Running, cycling, or elliptical', targetMuscles: ['Legs', 'Cardio'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Cool Down Walk', duration: 5, description: 'Slow pace', targetMuscles: ['Legs'], difficulty: 'beginner' },
                    { name: 'Leg Stretches', duration: 5, description: 'Full leg stretch', targetMuscles: ['Legs'], difficulty: 'beginner' }
                ],
                totalDuration: 55,
                caloriesBurned: 500,
                tips: ['Maintain steady pace', 'Focus on breathing', 'Stay in fat-burning zone']
            },
            {
                day: 4,
                dayName: 'Thursday',
                focus: 'Strength Training - Lower Body',
                warmup: [
                    { name: 'Leg Swings', duration: 3, description: 'Hip mobility', targetMuscles: ['Legs'], difficulty: 'beginner' },
                    { name: 'Bodyweight Squats', duration: 3, description: 'Activation', targetMuscles: ['Legs'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Goblet Squats', sets: 4, reps: '15', restTime: 60, description: 'Dumbbell squats', targetMuscles: ['Quads', 'Glutes'], difficulty: 'beginner' },
                    { name: 'Lunges', sets: 3, reps: '12 each leg', restTime: 60, description: 'Walking or stationary', targetMuscles: ['Legs'], difficulty: 'beginner' },
                    { name: 'Deadlifts', sets: 3, reps: '12', restTime: 90, description: 'Romanian or conventional', targetMuscles: ['Hamstrings', 'Back'], difficulty: 'intermediate' },
                    { name: 'Leg Press', sets: 3, reps: '15', restTime: 60, description: 'Machine work', targetMuscles: ['Quads'], difficulty: 'beginner' },
                    { name: 'Calf Raises', sets: 3, reps: '20', restTime: 30, description: 'Standing raises', targetMuscles: ['Calves'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Leg Stretches', duration: 5, description: 'Full lower body', targetMuscles: ['Legs'], difficulty: 'beginner' }
                ],
                totalDuration: 55,
                caloriesBurned: 380,
                tips: ['Keep core tight', 'Full range of motion', 'Control the descent']
            },
            {
                day: 5,
                dayName: 'Friday',
                focus: 'HIIT & Abs',
                warmup: [
                    { name: 'Jump Rope', duration: 5, description: 'Cardio warmup', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                mainWorkout: [
                    { name: 'Sprint Intervals', sets: 8, duration: 30, restTime: 30, description: '30 sec sprint, 30 sec rest', targetMuscles: ['Legs'], difficulty: 'intermediate' },
                    { name: 'Plank Variations', sets: 3, duration: 45, restTime: 30, description: 'Side planks, regular', targetMuscles: ['Core'], difficulty: 'beginner' },
                    { name: 'Russian Twists', sets: 3, reps: '30', restTime: 30, description: 'Weighted or bodyweight', targetMuscles: ['Obliques'], difficulty: 'beginner' },
                    { name: 'Leg Raises', sets: 3, reps: '15', restTime: 30, description: 'Lower ab focus', targetMuscles: ['Abs'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Walking', duration: 5, description: 'Recovery walk', targetMuscles: ['Legs'], difficulty: 'beginner' },
                    { name: 'Core Stretch', duration: 3, description: 'Ab and back stretch', targetMuscles: ['Core'], difficulty: 'beginner' }
                ],
                totalDuration: 45,
                caloriesBurned: 480,
                tips: ['Maximum effort on sprints', 'Focus on core engagement', 'Breathe through exercises']
            },
            {
                day: 6,
                dayName: 'Saturday',
                focus: 'Active Recovery - Yoga/Walking',
                warmup: [],
                mainWorkout: [
                    { name: 'Yoga Flow', duration: 30, description: 'Vinyasa or Hatha', targetMuscles: ['Full Body'], difficulty: 'beginner' },
                    { name: 'Walking', duration: 30, description: 'Moderate pace', targetMuscles: ['Legs'], difficulty: 'beginner' }
                ],
                cooldown: [
                    { name: 'Meditation', duration: 10, description: 'Mindfulness practice', targetMuscles: ['Mind'], difficulty: 'beginner' }
                ],
                totalDuration: 70,
                caloriesBurned: 250,
                tips: ['Focus on recovery', 'Gentle movements', 'Listen to your body']
            },
            {
                day: 7,
                dayName: 'Sunday',
                focus: 'Rest Day',
                warmup: [],
                mainWorkout: [
                    { name: 'Light Stretching', duration: 20, description: 'Full body flexibility', targetMuscles: ['Full Body'], difficulty: 'beginner' }
                ],
                cooldown: [],
                totalDuration: 20,
                caloriesBurned: 80,
                tips: ['Complete rest', 'Meal prep for the week', 'Hydrate well']
            }
        ];
    }

    getGeneralFitnessWorkouts() {
        // Balanced approach combining strength and cardio
        return this.getWeightLossWorkouts(); // Similar structure
    }

    getEnduranceWorkouts() {
        // More cardio-focused
        return this.getWeightLossWorkouts(); // Similar structure with more cardio
    }

    getStrengthWorkouts() {
        // More strength-focused
        return this.getMuscleGainWorkouts(); // Similar structure
    }

    // Generate diet plan
    generateDietPlan(profile, dailyCalories) {
        const dietTemplates = this.getDietTemplates(profile.fitnessGoal, profile.dietPreference, dailyCalories);

        return {
            userId: profile.userId,
            goal: profile.fitnessGoal,
            dietType: profile.dietPreference,
            dailyCalories,
            weekNumber: 1,
            weekPlan: dietTemplates,
            generatedAt: new Date()
        };
    }

    getDietTemplates(goal, dietType, dailyCalories) {
        // This is a simplified version - in production, this would be much more detailed
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

        return days.map((dayName, index) => ({
            day: index + 1,
            dayName,
            meals: this.generateDayMeals(goal, dietType, dailyCalories),
            totalCalories: dailyCalories,
            macros: this.calculateMacros(goal, dailyCalories),
            waterIntake: 3.5,
            tips: this.getDietTips(goal, index + 1)
        }));
    }

    generateDayMeals(goal, dietType, dailyCalories) {
        // Simplified meal generation
        const mealDistribution = {
            early_morning: 0.05,
            breakfast: 0.25,
            mid_morning_snack: 0.10,
            lunch: 0.30,
            pre_workout: 0.05,
            post_workout: 0.10,
            dinner: 0.15
        };

        const meals = [];
        for (const [mealType, percentage] of Object.entries(mealDistribution)) {
            const mealCalories = Math.round(dailyCalories * percentage);
            meals.push({
                mealType,
                time: this.getMealTime(mealType),
                items: this.getMealItems(mealType, dietType, mealCalories),
                calories: mealCalories,
                dryFruits: this.getDryFruitsForMeal(mealType, goal)
            });
        }

        return meals;
    }

    getMealTime(mealType) {
        const times = {
            early_morning: '6:00 AM',
            breakfast: '8:00 AM',
            mid_morning_snack: '11:00 AM',
            lunch: '1:00 PM',
            pre_workout: '4:00 PM',
            post_workout: '6:00 PM',
            dinner: '8:00 PM'
        };
        return times[mealType];
    }

    getMealItems(mealType, dietType, calories) {
        // Simplified - would be much more detailed in production
        const proteinRatio = 0.30;
        const carbRatio = 0.45;
        const fatRatio = 0.25;

        return [{
            name: `${mealType} meal`,
            quantity: '1 serving',
            calories,
            protein: Math.round((calories * proteinRatio) / 4),
            carbs: Math.round((calories * carbRatio) / 4),
            fats: Math.round((calories * fatRatio) / 9)
        }];
    }

    getDryFruitsForMeal(mealType, goal) {
        const dryFruitMap = {
            early_morning: [{ name: 'Almonds', id: 'almonds', quantity: '5 pieces', timing: 'Soaked overnight', benefit: 'Brain boost' }],
            breakfast: [{ name: 'Dates', id: 'dates', quantity: '2 pieces', timing: 'With breakfast', benefit: 'Natural energy' }],
            mid_morning_snack: [{ name: 'Walnuts', id: 'walnuts', quantity: '3 pieces', timing: 'Mid-morning', benefit: 'Omega-3' }],
            pre_workout: [{ name: 'Raisins', id: 'raisins', quantity: '10 pieces', timing: '30 min before workout', benefit: 'Quick energy' }],
            post_workout: [{ name: 'Cashews', id: 'cashews', quantity: '5 pieces', timing: 'Post-workout', benefit: 'Recovery' }],
            evening_snack: [{ name: 'Pistachios', id: 'pistachios', quantity: '10 pieces', timing: 'Evening', benefit: 'Protein' }]
        };

        return dryFruitMap[mealType] || [];
    }

    calculateMacros(goal, calories) {
        const macroRatios = {
            weight_loss: { protein: 0.35, carbs: 0.35, fats: 0.30 },
            muscle_gain: { protein: 0.30, carbs: 0.45, fats: 0.25 },
            general_fitness: { protein: 0.30, carbs: 0.40, fats: 0.30 },
            endurance: { protein: 0.25, carbs: 0.50, fats: 0.25 },
            strength: { protein: 0.35, carbs: 0.40, fats: 0.25 }
        };

        const ratios = macroRatios[goal];
        return {
            protein: Math.round((calories * ratios.protein) / 4),
            carbs: Math.round((calories * ratios.carbs) / 4),
            fats: Math.round((calories * ratios.fats) / 9)
        };
    }

    getDietTips(goal, day) {
        const tips = [
            'Drink water before meals',
            'Eat slowly and mindfully',
            'Prepare meals in advance',
            'Include variety in your diet',
            'Don\'t skip meals',
            'Listen to your hunger cues',
            'Stay consistent with meal times'
        ];
        return [tips[day % tips.length]];
    }

    // Generate dry fruit recommendations
    generateDryFruitRecommendations(goal) {
        const recommendations = this.getDryFruitsByGoal(goal);

        return {
            goal,
            recommendations,
            customMix: this.generateCustomMix(goal),
            weeklySchedule: this.generateWeeklyDryFruitSchedule(recommendations),
            generatedAt: new Date()
        };
    }

    getDryFruitsByGoal(goal) {
        const goalMappings = {
            weight_loss: [
                { id: 'almonds', name: 'Almonds', rank: 1, timing: ['Morning', 'Snack'], benefits: ['Boosts metabolism', 'Keeps you full'], dailyQuantity: '8-10 pieces', whenToEat: 'Morning or mid-day snack', whyRecommended: 'High in protein and fiber, helps control appetite' },
                { id: 'walnuts', name: 'Walnuts', rank: 2, timing: ['Evening'], benefits: ['Omega-3 fatty acids', 'Reduces inflammation'], dailyQuantity: '4-5 pieces', whenToEat: 'Evening snack', whyRecommended: 'Healthy fats support weight loss' },
                { id: 'figs', name: 'Figs', rank: 3, timing: ['Morning'], benefits: ['High fiber', 'Aids digestion'], dailyQuantity: '2-3 pieces', whenToEat: 'After breakfast', whyRecommended: 'Natural laxative, helps with digestion' },
                { id: 'pistachios', name: 'Pistachios', rank: 4, timing: ['Snack'], benefits: ['Protein rich', 'Low calorie'], dailyQuantity: '15-20 pieces', whenToEat: 'Afternoon snack', whyRecommended: 'Satisfying snack with fewer calories' },
                { id: 'apricots', name: 'Apricots', rank: 5, timing: ['Morning'], benefits: ['Low calorie', 'Vitamin A'], dailyQuantity: '4-5 pieces', whenToEat: 'Morning snack', whyRecommended: 'Sweet taste with minimal calories' }
            ],
            muscle_gain: [
                { id: 'almonds', name: 'Almonds', rank: 1, timing: ['Morning', 'Post-workout'], benefits: ['High protein', 'Healthy fats'], dailyQuantity: '10-12 pieces', whenToEat: 'Morning and post-workout', whyRecommended: 'Excellent protein source for muscle building' },
                { id: 'cashews', name: 'Cashews', rank: 2, timing: ['Pre-workout', 'Post-workout'], benefits: ['Energy dense', 'Magnesium'], dailyQuantity: '8-10 pieces', whenToEat: 'Around workout times', whyRecommended: 'Provides energy and aids muscle recovery' },
                { id: 'pistachios', name: 'Pistachios', rank: 3, timing: ['Snack', 'Post-workout'], benefits: ['Complete protein', 'BCAAs'], dailyQuantity: '15-20 pieces', whenToEat: 'Post-workout snack', whyRecommended: 'Contains all essential amino acids' },
                { id: 'dates', name: 'Dates', rank: 4, timing: ['Pre-workout'], benefits: ['Quick energy', 'Natural sugars'], dailyQuantity: '3-4 pieces', whenToEat: '30 minutes before workout', whyRecommended: 'Fast-acting carbs for energy' },
                { id: 'raisins', name: 'Raisins', rank: 5, timing: ['Pre-workout'], benefits: ['Iron', 'Quick carbs'], dailyQuantity: '15-20 pieces', whenToEat: 'Pre-workout', whyRecommended: 'Boosts energy and endurance' }
            ],
            general_fitness: [
                { id: 'almonds', name: 'Almonds', rank: 1, timing: ['Morning'], benefits: ['Overall health', 'Brain function'], dailyQuantity: '8-10 pieces', whenToEat: 'Morning', whyRecommended: 'Well-rounded nutritional profile' },
                { id: 'walnuts', name: 'Walnuts', rank: 2, timing: ['Evening'], benefits: ['Heart health', 'Omega-3'], dailyQuantity: '4-5 pieces', whenToEat: 'Evening', whyRecommended: 'Supports cardiovascular health' },
                { id: 'dates', name: 'Dates', rank: 3, timing: ['Morning'], benefits: ['Natural energy', 'Fiber'], dailyQuantity: '2-3 pieces', whenToEat: 'Morning', whyRecommended: 'Natural sweetener and energy source' },
                { id: 'cashews', name: 'Cashews', rank: 4, timing: ['Snack'], benefits: ['Minerals', 'Energy'], dailyQuantity: '6-8 pieces', whenToEat: 'Afternoon snack', whyRecommended: 'Good source of minerals' },
                { id: 'raisins', name: 'Raisins', rank: 5, timing: ['Snack'], benefits: ['Iron', 'Antioxidants'], dailyQuantity: '10-15 pieces', whenToEat: 'Snack time', whyRecommended: 'Prevents anemia, boosts immunity' }
            ]
        };

        return goalMappings[goal] || goalMappings.general_fitness;
    }

    generateCustomMix(goal) {
        const mixes = {
            weight_loss: {
                name: 'Weight Loss Power Mix',
                ingredients: [
                    { id: 'almonds', name: 'Almonds', percentage: 30, weight: '60g', reason: 'High protein, keeps you full' },
                    { id: 'walnuts', name: 'Walnuts', percentage: 25, weight: '50g', reason: 'Omega-3 for metabolism' },
                    { id: 'figs', name: 'Figs', percentage: 20, weight: '40g', reason: 'Fiber for digestion' },
                    { id: 'pistachios', name: 'Pistachios', percentage: 15, weight: '30g', reason: 'Low calorie protein' },
                    { id: 'apricots', name: 'Apricots', percentage: 10, weight: '20g', reason: 'Sweet with low calories' }
                ],
                totalWeight: '200g',
                dailyServing: '30-40g (small handful)',
                benefits: ['Supports weight loss', 'Boosts metabolism', 'Controls appetite', 'Provides sustained energy'],
                bestFor: 'Morning snack or between meals'
            },
            muscle_gain: {
                name: 'Muscle Builder Mix',
                ingredients: [
                    { id: 'almonds', name: 'Almonds', percentage: 30, weight: '60g', reason: 'High quality protein' },
                    { id: 'cashews', name: 'Cashews', percentage: 25, weight: '50g', reason: 'Energy and minerals' },
                    { id: 'pistachios', name: 'Pistachios', percentage: 20, weight: '40g', reason: 'Complete protein source' },
                    { id: 'dates', name: 'Dates', percentage: 15, weight: '30g', reason: 'Quick energy for workouts' },
                    { id: 'raisins', name: 'Raisins', percentage: 10, weight: '20g', reason: 'Iron and quick carbs' }
                ],
                totalWeight: '200g',
                dailyServing: '40-50g (around workout times)',
                benefits: ['Supports muscle growth', 'Provides workout energy', 'Aids recovery', 'Complete amino acid profile'],
                bestFor: 'Pre and post-workout'
            },
            general_fitness: {
                name: 'Balanced Wellness Mix',
                ingredients: [
                    { id: 'almonds', name: 'Almonds', percentage: 25, weight: '50g', reason: 'Overall nutrition' },
                    { id: 'walnuts', name: 'Walnuts', percentage: 20, weight: '40g', reason: 'Heart and brain health' },
                    { id: 'cashews', name: 'Cashews', percentage: 20, weight: '40g', reason: 'Energy and minerals' },
                    { id: 'dates', name: 'Dates', percentage: 20, weight: '40g', reason: 'Natural sweetness' },
                    { id: 'raisins', name: 'Raisins', percentage: 15, weight: '30g', reason: 'Iron and antioxidants' }
                ],
                totalWeight: '200g',
                dailyServing: '30-40g daily',
                benefits: ['Balanced nutrition', 'Supports overall health', 'Natural energy', 'Heart healthy'],
                bestFor: 'Anytime snack'
            }
        };

        return mixes[goal] || mixes.general_fitness;
    }

    generateWeeklyDryFruitSchedule(recommendations) {
        const schedule = {};
        const days = ['day1', 'day2', 'day3', 'day4', 'day5', 'day6', 'day7'];

        days.forEach((day, index) => {
            schedule[day] = {
                morning: [recommendations[0]?.name || 'Almonds'],
                preWorkout: [recommendations[3]?.name || 'Dates'],
                postWorkout: [recommendations[1]?.name || 'Cashews'],
                evening: [recommendations[2]?.name || 'Walnuts']
            };
        });

        return schedule;
    }

    // Generate daily coaching message
    generateDailyCoaching(profile, dayNumber) {
        const motivationalMessages = [
            'You\'re doing amazing! Every workout counts.',
            'Consistency is key. Keep pushing forward!',
            'Your future self will thank you for today\'s effort.',
            'Strong body, strong mind. You\'ve got this!',
            'Progress, not perfection. Keep going!',
            'Believe in yourself. You\'re stronger than you think.',
            'One day at a time. You\'re building something great!'
        ];

        const quotes = [
            '"The only bad workout is the one that didn\'t happen."',
            '"Your body can stand almost anything. It\'s your mind you have to convince."',
            '"Take care of your body. It\'s the only place you have to live."',
            '"Fitness is not about being better than someone else. It\'s about being better than you used to be."',
            '"The pain you feel today will be the strength you feel tomorrow."',
            '"Don\'t wish for it, work for it."',
            '"Success starts with self-discipline."'
        ];

        const tips = [
            'Drink a glass of water first thing in the morning',
            'Prepare your gym bag the night before',
            'Track your progress with photos and measurements',
            'Get 7-8 hours of quality sleep',
            'Eat protein with every meal',
            'Stay consistent with your meal times',
            'Focus on form over weight'
        ];

        return {
            message: motivationalMessages[dayNumber % motivationalMessages.length],
            quote: quotes[dayNumber % quotes.length],
            tip: tips[dayNumber % tips.length],
            encouragement: `Day ${dayNumber} - You're building a healthier, stronger you!`
        };
    }
}


export default new AIService();
