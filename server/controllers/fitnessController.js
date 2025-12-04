import { FitnessProfile, WorkoutPlan, DietPlan, DryFruitRecommendation, ProgressTracking } from '../models/FitnessProfile.js';
import aiService from '../services/aiService.js';

/**
 * Fitness Controller
 * Handles all fitness-related API endpoints
 */

// Create or update fitness profile
export const createOrUpdateProfile = async (req, res) => {
    try {
        const {
            userId,
            personalInfo,
            fitnessGoal,
            activityLevel,
            dietPreference,
            healthConditions
        } = req.body;

        // Validation
        if (!userId || !personalInfo || !fitnessGoal || !activityLevel || !dietPreference) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Check if profile exists
        let profile = await FitnessProfile.findOne({ userId });

        if (profile) {
            // Update existing profile
            profile.personalInfo = personalInfo;
            profile.fitnessGoal = fitnessGoal;
            profile.activityLevel = activityLevel;
            profile.dietPreference = dietPreference;
            profile.healthConditions = healthConditions || [];
            await profile.save();
        } else {
            // Create new profile
            profile = new FitnessProfile({
                userId,
                personalInfo,
                fitnessGoal,
                activityLevel,
                dietPreference,
                healthConditions: healthConditions || []
            });
            await profile.save();

            // Initialize progress tracking
            const progressTracking = new ProgressTracking({
                userId,
                weeklyData: [],
                currentStreak: 0,
                longestStreak: 0,
                totalWorkouts: 0,
                achievements: []
            });
            await progressTracking.save();
        }

        // Calculate daily calories
        const dailyCalories = aiService.calculateDailyCalories(profile);
        profile.personalInfo.dailyCalories = dailyCalories;
        await profile.save();

        res.json({
            success: true,
            message: 'Profile saved successfully',
            profile: {
                ...profile.toObject(),
                dailyCalories
            }
        });
    } catch (error) {
        console.error('Error creating/updating profile:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get fitness profile
export const getProfile = async (req, res) => {
    try {
        const { userId } = req.params;

        const profile = await FitnessProfile.findOne({ userId });

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }

        res.json({
            success: true,
            profile
        });
    } catch (error) {
        console.error('Error fetching profile:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Generate full 7-day plan (workout + diet + dry fruits)
export const generateFullPlan = async (req, res) => {
    try {
        const { userId, regenerate } = req.body;

        // Get user profile
        const profile = await FitnessProfile.findOne({ userId });
        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found. Please create a profile first.'
            });
        }

        // Check if plans already exist and regenerate is not requested
        if (!regenerate && profile.currentPlan && profile.currentPlan.workoutPlanId) {
            const existingWorkoutPlan = await WorkoutPlan.findById(profile.currentPlan.workoutPlanId);
            const existingDietPlan = await DietPlan.findById(profile.currentPlan.dietPlanId);
            const existingDryFruitRec = await DryFruitRecommendation.findById(profile.currentPlan.dryFruitRecommendationId);

            if (existingWorkoutPlan && existingDietPlan && existingDryFruitRec) {
                return res.json({
                    success: true,
                    message: 'Existing plan retrieved',
                    workoutPlan: existingWorkoutPlan,
                    dietPlan: existingDietPlan,
                    dryFruitRecommendations: existingDryFruitRec
                });
            }
        }

        // Calculate daily calories
        const dailyCalories = aiService.calculateDailyCalories(profile);

        // Generate workout plan
        const workoutPlanData = aiService.generateWorkoutPlan(profile);
        const workoutPlan = new WorkoutPlan(workoutPlanData);
        await workoutPlan.save();

        // Generate diet plan
        const dietPlanData = aiService.generateDietPlan(profile, dailyCalories);
        const dietPlan = new DietPlan(dietPlanData);
        await dietPlan.save();

        // Generate dry fruit recommendations
        const dryFruitRecData = aiService.generateDryFruitRecommendations(profile.fitnessGoal);
        dryFruitRecData.userId = userId;
        const dryFruitRec = new DryFruitRecommendation(dryFruitRecData);
        await dryFruitRec.save();

        // Update profile with plan references
        profile.currentPlan = {
            workoutPlanId: workoutPlan._id,
            dietPlanId: dietPlan._id,
            dryFruitRecommendationId: dryFruitRec._id,
            generatedAt: new Date()
        };
        await profile.save();

        res.json({
            success: true,
            message: 'Full plan generated successfully',
            workoutPlan,
            dietPlan,
            dryFruitRecommendations: dryFruitRec
        });
    } catch (error) {
        console.error('Error generating plan:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get daily plan
export const getDailyPlan = async (req, res) => {
    try {
        const { userId, dayNumber } = req.body;
        const day = dayNumber || new Date().getDay() || 7; // 1-7, Sunday = 7

        // Get user profile
        const profile = await FitnessProfile.findOne({ userId });
        if (!profile || !profile.currentPlan) {
            return res.status(404).json({
                success: false,
                message: 'No plan found. Please generate a plan first.'
            });
        }

        // Get workout and diet for the day
        const workoutPlan = await WorkoutPlan.findById(profile.currentPlan.workoutPlanId);
        const dietPlan = await DietPlan.findById(profile.currentPlan.dietPlanId);
        const dryFruitRec = await DryFruitRecommendation.findById(profile.currentPlan.dryFruitRecommendationId);

        if (!workoutPlan || !dietPlan) {
            return res.status(404).json({
                success: false,
                message: 'Plan data not found'
            });
        }

        const dayWorkout = workoutPlan.weekPlan.find(w => w.day === day);
        const dayDiet = dietPlan.weekPlan.find(d => d.day === day);
        const daySchedule = dryFruitRec?.weeklySchedule?.get(`day${day}`) || {};

        // Generate daily coaching
        const motivation = aiService.generateDailyCoaching(profile, day);

        // Get progress tracking
        const progress = await ProgressTracking.findOne({ userId });

        const dailyCoaching = {
            userId,
            date: new Date(),
            dayOfWeek: day,
            workout: dayWorkout,
            diet: dayDiet,
            dryFruits: Object.values(daySchedule).flat(),
            motivation,
            goals: {
                workoutCompleted: false,
                caloriesTarget: dietPlan.dailyCalories,
                waterTarget: dayDiet?.waterIntake || 3.5,
                stepsTarget: 10000,
                dryFruitsConsumed: []
            },
            progress: {
                caloriesConsumed: 0,
                waterConsumed: 0,
                stepsCompleted: 0,
                workoutsCompleted: progress?.totalWorkouts || 0,
                streak: progress?.currentStreak || 0,
                weekProgress: Math.round((day / 7) * 100)
            }
        };

        res.json({
            success: true,
            dailyCoaching
        });
    } catch (error) {
        console.error('Error getting daily plan:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get dry fruit recommendations
export const getDryFruitRecommendations = async (req, res) => {
    try {
        const { userId } = req.body;

        const profile = await FitnessProfile.findOne({ userId });
        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }

        let dryFruitRec;

        if (profile.currentPlan && profile.currentPlan.dryFruitRecommendationId) {
            dryFruitRec = await DryFruitRecommendation.findById(profile.currentPlan.dryFruitRecommendationId);
        }

        if (!dryFruitRec) {
            // Generate new recommendations
            const recData = aiService.generateDryFruitRecommendations(profile.fitnessGoal);
            recData.userId = userId;
            dryFruitRec = new DryFruitRecommendation(recData);
            await dryFruitRec.save();

            // Update profile
            if (!profile.currentPlan) {
                profile.currentPlan = {};
            }
            profile.currentPlan.dryFruitRecommendationId = dryFruitRec._id;
            await profile.save();
        }

        res.json({
            success: true,
            recommendations: dryFruitRec
        });
    } catch (error) {
        console.error('Error getting dry fruit recommendations:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Create custom dry fruit mix
export const createCustomMix = async (req, res) => {
    try {
        const { userId, goal } = req.body;

        const customMix = aiService.generateCustomMix(goal || 'general_fitness');

        res.json({
            success: true,
            customMix
        });
    } catch (error) {
        console.error('Error creating custom mix:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get progress tracking
export const getProgress = async (req, res) => {
    try {
        const { userId } = req.params;

        let progress = await ProgressTracking.findOne({ userId });

        if (!progress) {
            // Create new progress tracking
            progress = new ProgressTracking({
                userId,
                weeklyData: [],
                currentStreak: 0,
                longestStreak: 0,
                totalWorkouts: 0,
                achievements: []
            });
            await progress.save();
        }

        res.json({
            success: true,
            progress
        });
    } catch (error) {
        console.error('Error getting progress:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update progress (workout completed, etc.)
export const updateProgress = async (req, res) => {
    try {
        const { userId, workoutCompleted, weight, measurements } = req.body;

        let progress = await ProgressTracking.findOne({ userId });

        if (!progress) {
            return res.status(404).json({
                success: false,
                message: 'Progress tracking not found'
            });
        }

        if (workoutCompleted) {
            progress.totalWorkouts += 1;
            progress.currentStreak += 1;
            if (progress.currentStreak > progress.longestStreak) {
                progress.longestStreak = progress.currentStreak;
            }
        }

        // Update weekly data
        const currentWeek = progress.weeklyData.length || 0;
        if (progress.weeklyData.length === 0 ||
            new Date() - new Date(progress.weeklyData[currentWeek - 1]?.endDate) > 7 * 24 * 60 * 60 * 1000) {
            // Start new week
            progress.weeklyData.push({
                weekNumber: currentWeek + 1,
                startDate: new Date(),
                endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                workoutsCompleted: workoutCompleted ? 1 : 0,
                averageCalories: 0,
                weightChange: 0,
                measurements: measurements || {},
                notes: ''
            });
        } else {
            // Update current week
            if (workoutCompleted) {
                progress.weeklyData[currentWeek - 1].workoutsCompleted += 1;
            }
            if (weight) {
                progress.weeklyData[currentWeek - 1].weightChange = weight;
            }
            if (measurements) {
                progress.weeklyData[currentWeek - 1].measurements = measurements;
            }
        }

        await progress.save();

        res.json({
            success: true,
            message: 'Progress updated',
            progress
        });
    } catch (error) {
        console.error('Error updating progress:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};


export default {
    createOrUpdateProfile,
    getProfile,
    generateFullPlan,
    getDailyPlan,
    getDryFruitRecommendations,
    createCustomMix,
    getProgress,
    updateProgress
};
