/**
 * AI Prompt Templates for Fitness Planning
 * These templates structure the AI requests for generating personalized plans
 */

const promptTemplates = {
    // User Profile Analysis
    analyzeProfile: (profile) => `
Analyze this user's fitness profile and provide recommendations:

User Details:
- Age: ${profile.personalInfo.age}
- Gender: ${profile.personalInfo.gender}
- Height: ${profile.personalInfo.height} cm
- Weight: ${profile.personalInfo.weight} kg
- BMI: ${profile.personalInfo.bmi}
- Goal: ${profile.fitnessGoal}
- Activity Level: ${profile.activityLevel}
- Diet Type: ${profile.dietPreference}
- Health Conditions: ${profile.healthConditions.join(', ') || 'None'}

Calculate:
1. Daily calorie needs based on goal
2. Recommended macronutrient split
3. Workout intensity level
4. Any precautions based on health conditions
`,

    // 7-Day Workout Plan Generation
    generateWorkoutPlan: (profile) => `
Create a personalized 7-day gym workout plan for this user:

User Profile:
- Goal: ${profile.fitnessGoal}
- Activity Level: ${profile.activityLevel}
- Age: ${profile.personalInfo.age}
- Gender: ${profile.personalInfo.gender}
- Health Conditions: ${profile.healthConditions.join(', ') || 'None'}

Requirements:
1. Each day should include warm-up (5-10 min), main workout, and cooldown (5-10 min)
2. Specify exercises with sets, reps, and rest times
3. Target different muscle groups each day
4. Include 1-2 rest/active recovery days
5. Provide tips and form cues for each day
6. Estimate calories burned per session
7. Progress from easier to harder throughout the week

Format each day with:
- Day name and focus (e.g., "Chest & Triceps")
- Warm-up exercises
- Main workout exercises with sets/reps
- Cooldown exercises
- Total duration and calories burned
- Tips for the day
`,

    // 7-Day Diet Plan Generation
    generateDietPlan: (profile, dailyCalories) => `
Create a personalized 7-day diet plan for this user:

User Profile:
- Goal: ${profile.fitnessGoal}
- Diet Type: ${profile.dietPreference}
- Daily Calorie Target: ${dailyCalories} kcal
- Activity Level: ${profile.activityLevel}
- Health Conditions: ${profile.healthConditions.join(', ') || 'None'}

Requirements:
1. Include meals: Early Morning, Breakfast, Mid-Morning Snack, Lunch, Pre-workout, Post-workout, Dinner
2. Integrate dry fruits in appropriate meals (morning, pre-workout, post-workout, snacks)
3. Provide specific food items with quantities
4. Calculate calories and macros for each meal
5. Ensure variety across the week
6. Include water intake recommendations (liters per day)
7. Provide daily tips for meal prep or nutrition

Each meal should include:
- Meal type and timing
- Food items with quantities
- Dry fruits with timing and benefits
- Calorie count
- Macro breakdown (protein, carbs, fats)
`,

    // Dry Fruit Recommendations
    generateDryFruitRecommendations: (goal) => `
Recommend the best dry fruits for someone with the goal: ${goal}

Provide:
1. Top 5 dry fruits ranked by importance for this goal
2. When to eat each (morning, pre-workout, post-workout, evening)
3. Specific benefits for the goal
4. Daily quantity recommendations
5. Why each is recommended for this specific goal

Also create a weekly dry fruit schedule showing which dry fruits to eat on each day and at what times.
`,

    // Custom Dry Fruit Mix
    generateCustomMix: (goal) => `
Create a custom dry fruit mix for the goal: ${goal}

Include:
1. 5 dry fruits with their percentages in the mix
2. Total weight suggestion (e.g., 200g)
3. Daily serving size
4. Why each dry fruit is included
5. Overall benefits of this mix
6. Best time to consume

The percentages should add up to 100%.
`,

    // Daily Coaching Message
    generateDailyCoaching: (profile, day, goal) => `
Generate a daily coaching message for day ${day} of the week.

User Goal: ${goal}
Activity Level: ${profile.activityLevel}

Include:
1. Motivational message specific to their goal
2. An inspiring fitness quote
3. A practical tip for today
4. Encouragement to stay consistent

Keep it positive, energetic, and personalized to their fitness journey.
`,

    // Progress Analysis
    analyzeProgress: (progressData) => `
Analyze this user's progress and provide recommendations:

Progress Data:
- Workouts Completed: ${progressData.totalWorkouts}
- Current Streak: ${progressData.currentStreak} days
- Weight Change: ${progressData.weightChange || 0} kg
- Average Calories: ${progressData.averageCalories}

Provide:
1. Assessment of progress
2. What's working well
3. Areas for improvement
4. Adjustments to make (if any)
5. Encouragement and next steps
`
};

export default promptTemplates;
