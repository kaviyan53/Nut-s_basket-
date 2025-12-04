import React, { useState, useEffect } from 'react';
import { Trophy, Star, Target, Calendar, Award, Zap } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  color: string;
}

const AchievementsSection: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: 'explorer',
      title: 'Fruit Explorer',
      description: 'Explore all 9 dry fruits',
      icon: Star,
      progress: 0,
      maxProgress: 9,
      unlocked: false,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'quiz-master',
      title: 'Quiz Master',
      description: 'Score 100% on the wellness quiz',
      icon: Trophy,
      progress: 0,
      maxProgress: 8,
      unlocked: false,
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      id: 'planner',
      title: 'Daily Planner',
      description: 'Create 5 different daily mixes',
      icon: Target,
      progress: 0,
      maxProgress: 5,
      unlocked: false,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'consistent',
      title: 'Consistency Champion',
      description: 'Visit the site 7 days in a row',
      icon: Calendar,
      progress: 1,
      maxProgress: 7,
      unlocked: false,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'health-guru',
      title: 'Health Guru',
      description: 'Complete all interactive features',
      icon: Award,
      progress: 0,
      maxProgress: 4,
      unlocked: false,
      color: 'from-pink-500 to-pink-600'
    },
    {
      id: 'speed-learner',
      title: 'Speed Learner',
      description: 'Complete quiz in under 2 minutes',
      icon: Zap,
      progress: 0,
      maxProgress: 1,
      unlocked: false,
      color: 'from-orange-500 to-orange-600'
    }
  ]);

  const [totalPoints, setTotalPoints] = useState(150);
  const [level, setLevel] = useState(2);
  const [nextLevelPoints, setNextLevelPoints] = useState(200);

  useEffect(() => {
    // Load achievements from localStorage
    const savedAchievements = localStorage.getItem('dryFruitAchievements');
    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    }

    const savedPoints = localStorage.getItem('dryFruitPoints');
    if (savedPoints) {
      setTotalPoints(parseInt(savedPoints));
    }
  }, []);

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const progressPercentage = (totalPoints / nextLevelPoints) * 100;

  return (
    <section className="py-16 bg-gradient-to-br from-indigo-50 to-purple-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Your Wellness <span className="text-indigo-600">Journey</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track your progress, unlock achievements, and celebrate your healthy lifestyle milestones!
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Level {level}</h3>
                <p className="text-gray-600">Wellness Enthusiast</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center">
                <Trophy className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="mb-2">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>{totalPoints} XP</span>
                <span>{nextLevelPoints} XP</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{unlockedCount}/6</h3>
                <p className="text-gray-600">Achievements Unlocked</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center">
                <Award className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="text-sm text-gray-600">
              {unlockedCount === 6 ? "🎉 All achievements unlocked!" : `${6 - unlockedCount} more to unlock`}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">7 Days</h3>
                <p className="text-gray-600">Current Streak</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                <Zap className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Keep it up! 🔥
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            const progressPercent = (achievement.progress / achievement.maxProgress) * 100;
            
            return (
              <div
                key={achievement.id}
                className={`bg-white rounded-3xl shadow-lg p-6 border transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                  achievement.unlocked 
                    ? 'border-green-200 bg-gradient-to-br from-green-50 to-emerald-50' 
                    : 'border-gray-100'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    achievement.unlocked 
                      ? `bg-gradient-to-br ${achievement.color}` 
                      : 'bg-gray-100'
                  }`}>
                    <Icon className={`h-7 w-7 ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`} />
                  </div>
                  {achievement.unlocked && (
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                      Unlocked!
                    </div>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600 mb-4">{achievement.description}</p>
                
                <div className="mb-2">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>{achievement.progress}/{achievement.maxProgress}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        achievement.unlocked 
                          ? `bg-gradient-to-r ${achievement.color}` 
                          : 'bg-gray-300'
                      }`}
                      style={{ width: `${Math.min(progressPercent, 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                {achievement.unlocked && (
                  <div className="text-center mt-4">
                    <span className="text-2xl">🎉</span>
                    <p className="text-sm text-green-600 font-semibold mt-1">+50 XP Earned!</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Motivational Section */}
        <div className="mt-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Keep Going! You're Doing Amazing! 🌟</h3>
          <p className="text-lg mb-6 opacity-90">
            Every small step towards better health counts. Your consistency is building lifelong healthy habits!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="font-semibold">🎯 Daily Goal: Complete</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="font-semibold">🔥 Streak: 7 Days</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="font-semibold">⭐ Next Reward: 50 XP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;