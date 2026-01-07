
export interface MealLog {
  id: string;
  timestamp: number;
  description: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  imageUrl?: string;
}

export interface ExerciseLog {
  id: string;
  timestamp: number;
  type: string;
  duration: number; // minutes
  caloriesBurned: number;
}

export interface WeightLog {
  timestamp: number;
  weight: number;
  bodyFat?: number;
}

export interface UserProfile {
  name: string;
  targetWeight: number;
  targetBodyFat: number;
  currentWeight: number;
  currentBodyFat: number;
  dailyCalorieGoal: number;
  height: number;
  gender: 'male' | 'female' | 'other';
  birthDate: string;
}
