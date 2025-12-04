import React from 'react';
import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import DryFruitExplorer from './components/DryFruitExplorer';
import NutrientComparison from './components/NutrientComparison';
import DailyMixPlanner from './components/DailyMixPlanner';
import WellnessQuiz from './components/WellnessQuiz';
import LoginPage from './components/LoginPage';
import Footer from './components/Footer';
import PaymentButton from './components/PaymentButton';
import FitnessProfileSetup from './components/FitnessProfileSetup';
import FitnessDashboard from './components/FitnessDashboard';
import WorkoutPlanView from './components/WorkoutPlanView';
import DietPlanView from './components/DietPlanView';
import DryFruitRecommendations from './components/DryFruitRecommendations';
import { Dumbbell, Home } from 'lucide-react';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState('user123'); // In production, get from auth
  const [hasFitnessProfile, setHasFitnessProfile] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'fitness'>('main');
  const [fitnessView, setFitnessView] = useState<'dashboard' | 'workout' | 'diet' | 'dryfruits' | 'progress' | 'schedule'>('dashboard');

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => {
      setIsAuthenticated(true);
      // Check if user has fitness profile
      checkFitnessProfile();
    }} />;
  }

  const checkFitnessProfile = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/fitness/profile/${userId}`);
      const data = await response.json();
      setHasFitnessProfile(data.success);
    } catch (error) {
      setHasFitnessProfile(false);
    }
  };

  // Show fitness profile setup if user doesn't have one
  if (!hasFitnessProfile) {
    return (
      <FitnessProfileSetup
        userId={userId}
        onComplete={() => {
          setHasFitnessProfile(true);
          setCurrentView('fitness');
        }}
      />
    );
  }

  // Navigation between main app and fitness views
  const renderFitnessView = () => {
    switch (fitnessView) {
      case 'workout':
        return <WorkoutPlanView userId={userId} />;
      case 'diet':
        return <DietPlanView userId={userId} />;
      case 'dryfruits':
        return <DryFruitRecommendations userId={userId} />;
      default:
        return <FitnessDashboard userId={userId} onNavigate={(view) => setFitnessView(view as any)} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentView('main')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full font-semibold transition-all ${currentView === 'main'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              <Home className="w-5 h-5" />
              Nut's Basket
            </button>
            <button
              onClick={() => setCurrentView('fitness')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full font-semibold transition-all ${currentView === 'fitness'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              <Dumbbell className="w-5 h-5" />
              My Fitness
            </button>
          </div>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20">
        {currentView === 'main' ? (
          <>
            <Header />
            <HeroSection />
            <div id="explorer">
              <DryFruitExplorer />
            </div>
            <div id="comparison">
              <NutrientComparison />
            </div>
            <div id="planner">
              <DailyMixPlanner />
            </div>
            <div id="quiz">
              <WellnessQuiz />
            </div>
            <div className="text-center py-8 bg-gradient-to-r from-amber-50 to-orange-50">
              <PaymentButton amount={500} />
            </div>
            <Footer />
          </>
        ) : (
          <>
            {/* Fitness Sub-Navigation */}
            {fitnessView !== 'dashboard' && (
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4">
                <div className="max-w-7xl mx-auto">
                  <button
                    onClick={() => setFitnessView('dashboard')}
                    className="text-purple-700 hover:text-purple-900 font-medium flex items-center gap-2"
                  >
                    ← Back to Dashboard
                  </button>
                </div>
              </div>
            )}
            {renderFitnessView()}
          </>
        )}
      </div>
    </div>
  );
}

export default App;