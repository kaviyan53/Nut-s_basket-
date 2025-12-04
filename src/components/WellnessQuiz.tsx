import React, { useState } from 'react';
import { ChevronRight, RotateCcw, Trophy, Brain } from 'lucide-react';
import { quizQuestions } from '../data/quizData';

const WellnessQuiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 500);
    } else {
      // Calculate score
      let correctAnswers = 0;
      quizQuestions.forEach((question, index) => {
        if (newAnswers[index] === question.correctAnswer) {
          correctAnswers++;
        }
      });
      setScore(correctAnswers);
      setTimeout(() => {
        setShowResults(true);
      }, 500);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setScore(0);
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 80) {
      return {
        title: "🏆 Dry Fruit Expert!",
        message: "Outstanding! You're a true wellness champion with excellent knowledge about dry fruits.",
        color: "text-yellow-600"
      };
    } else if (percentage >= 60) {
      return {
        title: "🌟 Well Done!",
        message: "Great job! You have solid knowledge about dry fruits and their health benefits.",
        color: "text-green-600"
      };
    } else if (percentage >= 40) {
      return {
        title: "📚 Good Start!",
        message: "Not bad! Keep exploring our content to learn more about the amazing world of dry fruits.",
        color: "text-blue-600"
      };
    } else {
      return {
        title: "🌱 Keep Learning!",
        message: "There's so much to discover! Explore our dry fruit guide to boost your wellness knowledge.",
        color: "text-purple-600"
      };
    }
  };

  if (showResults) {
    const scoreData = getScoreMessage();
    
    return (
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center border border-purple-100">
            <Trophy className="h-20 w-20 mx-auto mb-6 text-yellow-500" />
            <h2 className={`text-3xl font-bold mb-4 ${scoreData.color}`}>
              {scoreData.title}
            </h2>
            <div className="text-6xl font-bold text-gray-800 mb-4">
              {score}/{quizQuestions.length}
            </div>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {scoreData.message}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">What You've Learned:</h3>
                <div className="text-left space-y-2">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Daily recommended portions</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Health benefits of each fruit</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Nutritional powerhouses</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Your Next Steps:</h3>
                <div className="text-left space-y-2">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Create your daily mix plan</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Try nutrient comparison tool</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Explore recipe ideas</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={resetQuiz}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 flex items-center space-x-2 mx-auto"
            >
              <RotateCcw className="h-5 w-5" />
              <span>Take Quiz Again</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-8 w-8 text-purple-600 mr-3" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Wellness <span className="text-purple-600">Quiz</span>
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Test your knowledge about dry fruits and discover new health insights!
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-purple-100">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-600">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </span>
              <span className="text-sm font-semibold text-purple-600">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              {question.question}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left hover:shadow-lg transform hover:scale-105 ${
                    selectedAnswers[currentQuestion] === index
                      ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-300'
                      : 'bg-gray-50 border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">{option}</span>
                    <ChevronRight className="h-5 w-5 text-purple-600" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Question explanation after selection */}
          {selectedAnswers[currentQuestion] !== undefined && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200 mb-4">
              <h4 className="font-bold text-gray-900 mb-2">
                {selectedAnswers[currentQuestion] === question.correctAnswer ? '✅ Correct!' : '❌ Not quite right.'}
              </h4>
              <p className="text-gray-700">
                <strong>Explanation:</strong> {question.explanation}
              </p>
            </div>
          )}

          <div className="text-center">
            <p className="text-gray-500 italic">
              💡 Each question helps you build better dry fruit habits for optimal health!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WellnessQuiz;