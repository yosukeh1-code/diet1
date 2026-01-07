
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Utensils, 
  LineChart, 
  User, 
  Plus,
  Activity,
  Calendar,
  Dumbbell,
  BarChart3
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import MealLogger from './components/MealLogger';
import ExerciseLogger from './components/ExerciseLogger';
import WeightTracker from './components/WeightTracker';
import Profile from './components/Profile';
import WeeklyReport from './components/WeeklyReport';
import { MealLog, ExerciseLog, WeightLog, UserProfile } from './types';

const App: React.FC = () => {
  const [mealLogs, setMealLogs] = useState<MealLog[]>(() => {
    const saved = localStorage.getItem('mealLogs');
    return saved ? JSON.parse(saved) : [];
  });

  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog[]>(() => {
    const saved = localStorage.getItem('exerciseLogs');
    return saved ? JSON.parse(saved) : [];
  });

  const [weightLogs, setWeightLogs] = useState<WeightLog[]>(() => {
    const saved = localStorage.getItem('weightLogs');
    const initialData = [
      { timestamp: Date.now() - 86400000 * 7, weight: 70.5, bodyFat: 22.1 },
      { timestamp: Date.now() - 86400000 * 3, weight: 70.1, bodyFat: 21.8 },
      { timestamp: Date.now(), weight: 69.8, bodyFat: 21.5 },
    ];
    return saved ? JSON.parse(saved) : initialData;
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : {
      name: 'ゲストユーザー',
      targetWeight: 65,
      targetBodyFat: 18,
      currentWeight: 69.8,
      currentBodyFat: 21.5,
      dailyCalorieGoal: 1800,
      height: 170,
      gender: 'male',
      birthDate: '1990-01-01'
    };
  });

  useEffect(() => {
    localStorage.setItem('mealLogs', JSON.stringify(mealLogs));
  }, [mealLogs]);

  useEffect(() => {
    localStorage.setItem('exerciseLogs', JSON.stringify(exerciseLogs));
  }, [exerciseLogs]);

  useEffect(() => {
    localStorage.setItem('weightLogs', JSON.stringify(weightLogs));
    if (weightLogs.length > 0) {
      const latest = weightLogs[weightLogs.length - 1];
      setProfile(prev => ({ 
        ...prev, 
        currentWeight: latest.weight,
        currentBodyFat: latest.bodyFat || prev.currentBodyFat
      }));
    }
  }, [weightLogs]);

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
  }, [profile]);

  const addMeal = (meal: MealLog) => {
    setMealLogs(prev => [meal, ...prev]);
  };

  const updateMeal = (updatedMeal: MealLog) => {
    setMealLogs(prev => prev.map(m => m.id === updatedMeal.id ? updatedMeal : m));
  };

  const deleteMeal = (id: string) => {
    // 削除の確認はコンポーネント側で行うように変更
    setMealLogs(prev => prev.filter(m => m.id !== id));
  };

  const addExercise = (exercise: ExerciseLog) => {
    setExerciseLogs(prev => [exercise, ...prev]);
  };

  const addWeight = (weight: number, bodyFat?: number) => {
    setWeightLogs(prev => [...prev, { timestamp: Date.now(), weight, bodyFat }]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col pb-20 md:pb-0 md:pl-64">
        <aside className="hidden md:flex flex-col w-64 bg-white border-r fixed left-0 top-0 h-full p-6 space-y-8 z-30">
          <div className="flex items-center gap-2 px-2">
            <div className="bg-emerald-500 p-2 rounded-xl text-white">
              <Activity size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800">FitTracker</h1>
          </div>
          <nav className="flex flex-col gap-2">
            <NavItem to="/" icon={<Home size={20} />} label="ダッシュボード" />
            <NavItem to="/report" icon={<BarChart3 size={20} />} label="レポート" />
            <NavItem to="/meals" icon={<Utensils size={20} />} label="食事記録" />
            <NavItem to="/exercise" icon={<Dumbbell size={20} />} label="運動記録" />
            <NavItem to="/weight" icon={<LineChart size={20} />} label="体重・体組成" />
            <NavItem to="/profile" icon={<User size={20} />} label="プロフィール" />
          </nav>
        </aside>

        <header className="md:hidden bg-white border-b px-4 py-3 sticky top-0 z-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500 p-1.5 rounded-lg text-white">
              <Activity size={20} />
            </div>
            <span className="font-bold text-lg text-slate-800">FitTracker</span>
          </div>
          <button className="p-1 text-slate-500">
             <Calendar size={20} />
          </button>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Dashboard profile={profile} mealLogs={mealLogs} exerciseLogs={exerciseLogs} weightLogs={weightLogs} />} />
            <Route path="/report" element={<WeeklyReport mealLogs={mealLogs} exerciseLogs={exerciseLogs} profile={profile} />} />
            <Route path="/meals" element={<MealLogger mealLogs={mealLogs} onAddMeal={addMeal} onUpdateMeal={updateMeal} onDeleteMeal={deleteMeal} />} />
            <Route path="/exercise" element={<ExerciseLogger exerciseLogs={exerciseLogs} onAddExercise={addExercise} />} />
            <Route path="/weight" element={<WeightTracker weightLogs={weightLogs} onAddWeight={addWeight} />} />
            <Route path="/profile" element={<Profile profile={profile} onUpdateProfile={setProfile} />} />
          </Routes>
        </main>

        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 px-2 z-30">
          <MobileNavItem to="/" icon={<Home size={24} />} label="ホーム" />
          <MobileNavItem to="/report" icon={<BarChart3 size={24} />} label="レポート" />
          <MobileNavItem to="/meals" icon={<Utensils size={24} />} label="食事" />
          <MobileNavItem to="/exercise" icon={<Dumbbell size={24} />} label="運動" />
          <MobileNavItem to="/profile" icon={<User size={24} />} label="設定" />
        </nav>
      </div>
    </Router>
  );
};

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        isActive 
          ? 'bg-emerald-50 text-emerald-600 font-semibold' 
          : 'text-slate-500 hover:bg-slate-50'
      }`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

const MobileNavItem: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`flex flex-col items-center gap-1 flex-1 transition-all ${
        isActive ? 'text-emerald-600' : 'text-slate-400'
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
};

export default App;
