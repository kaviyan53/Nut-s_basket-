# AI Fitness & Nutrition Planning System

## 🚀 Quick Start

### Prerequisites
- Node.js installed
- MongoDB running
- Both frontend and backend dependencies installed

### Running the Application

The application is already running with:
```bash
npm run start:all
```

This command runs both:
- **Backend**: `http://localhost:5000` (Express + MongoDB)
- **Frontend**: `http://localhost:5173` (Vite + React)

### First Time Setup

1. **Login** to the application
2. **Complete Fitness Profile**:
   - Enter personal info (age, gender, height, weight)
   - Select fitness goal (weight loss, muscle gain, etc.)
   - Choose activity level and diet preference
   - Add any health conditions (optional)
3. **Generate Your Plan** - Automatic 7-day workout and diet plan
4. **Start Your Journey!**

---

## 📱 Features

### 🏋️ Personalized Workout Plans
- 7-day workout schedules
- Goal-specific exercises (muscle gain, weight loss, endurance, strength)
- Warm-up, main workout, and cooldown
- Sets, reps, and rest times
- Exercise descriptions and difficulty levels

### 🥗 Custom Diet Plans
- 7-day meal plans
- Calorie and macro tracking
- Dry fruit integration in every meal
- Timing recommendations
- Water intake goals

### 🌰 Dry Fruit Recommendations
- Top 5 dry fruits for your goal
- When to eat (morning, pre-workout, post-workout)
- Custom dry fruit mix creator
- Weekly schedule
- Shopping cart integration

### 📊 Progress Tracking
- Workout completion tracking
- Streak counting
- Achievement badges
- Weekly summaries

### 💪 Daily Coaching
- Motivational messages
- Fitness quotes
- Daily tips
- Personalized encouragement

---

## 🎯 Navigation

### Main App (Nut's Basket)
- Dry Fruit Explorer
- Nutrient Comparison
- Daily Mix Planner
- Wellness Quiz
- Payment Integration

### My Fitness
- **Dashboard**: Today's overview
- **Workout**: 7-day workout plan
- **Diet**: 7-day meal plan
- **Dry Fruits**: Recommendations and custom mix
- **Progress**: Track achievements

---

## 🔧 API Endpoints

### Fitness Profile
- `POST /api/fitness/profile` - Create/update profile
- `GET /api/fitness/profile/:userId` - Get profile

### Plans
- `POST /api/fitness/generate-plan` - Generate full 7-day plan
- `POST /api/fitness/daily-plan` - Get today's plan

### Dry Fruits
- `POST /api/fitness/dry-fruits` - Get recommendations
- `POST /api/fitness/custom-mix` - Create custom mix

### Progress
- `GET /api/fitness/progress/:userId` - Get progress
- `POST /api/fitness/progress/update` - Update progress

---

## 🎨 Tech Stack

### Backend
- **Node.js** + **Express**
- **MongoDB** + **Mongoose**
- Custom AI service for plan generation
- RESTful API architecture

### Frontend
- **React** + **TypeScript**
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Lucide React** for icons
- Responsive design

---

## 📝 File Structure

```
project/
├── server/
│   ├── models/
│   │   └── FitnessProfile.js       # MongoDB schemas
│   ├── controllers/
│   │   └── fitnessController.js    # API endpoints
│   ├── services/
│   │   ├── aiService.js            # Plan generation logic
│   │   └── promptTemplates.js      # AI prompt templates
│   └── routes/
│       └── fitness.js              # Route definitions
│
└── src/
    ├── components/
    │   ├── FitnessProfileSetup.tsx      # 3-step profile form
    │   ├── FitnessDashboard.tsx         # Main dashboard
    │   ├── WorkoutPlanView.tsx          # Workout display
    │   ├── DietPlanView.tsx             # Diet display
    │   └── DryFruitRecommendations.tsx  # Recommendations
    ├── types/
    │   └── fitness.ts                   # TypeScript interfaces
    └── App.tsx                          # Main app with navigation
```

---

## 🌟 Key Features

✅ **Personalized Plans** - Based on age, gender, weight, height, goals  
✅ **Smart Calculations** - BMR and calorie needs using Mifflin-St Jeor equation  
✅ **Goal-Specific** - Different plans for weight loss, muscle gain, endurance, etc.  
✅ **Dry Fruit Integration** - Recommendations in every meal  
✅ **Beautiful UI** - Gradient designs, smooth animations  
✅ **Responsive** - Works on all devices  
✅ **Progress Tracking** - Streaks, achievements, weekly summaries  
✅ **Daily Coaching** - Motivation and tips  

---

## 🔮 Future Enhancements

- Real AI integration (OpenAI, Gemini, Claude)
- Video exercise demonstrations
- Meal photos and recipes
- Progress charts and graphs
- Social sharing features
- Workout reminders
- Barcode scanner for food logging
- Integration with fitness trackers

---

## 📚 Documentation

- **Implementation Plan**: See `implementation_plan.md`
- **Walkthrough**: See `walkthrough.md`
- **Task Tracker**: See `task.md`

---

## 🎉 Enjoy Your Fitness Journey!

Your personalized health coach is ready to help you achieve your goals! 💪
