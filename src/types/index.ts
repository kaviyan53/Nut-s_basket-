export interface DryFruit {
  id: string;
  name: string;
  tamilName: string;
  image: string;
  dailyAmount: string;
  primaryBenefit: string;
  description: string;
  nutritionFacts: {
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
    fiber: number;
    vitamins: string[];
    minerals: string[];
  };
  healthBenefits: string[];
  recipes: string[];
  funFacts: string[];
  bestTimeToEat: string;
  storageTime: string;
}

export interface DailyMix {
  fruits: { fruitId: string; quantity: number }[];
  totalCalories: number;
  totalProtein: number;
  totalFat: number;
  totalCarbs: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}