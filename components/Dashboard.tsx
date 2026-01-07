
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, Flame, Droplets, Beef, Utensils, Target, Info, Dumbbell, AlertTriangle, Activity } from 'lucide-react';
import { UserProfile, MealLog, ExerciseLog, WeightLog } from '../types';

interface DashboardProps {
  profile: UserProfile;
  mealLogs: MealLog[];
  exerciseLogs: ExerciseLog[];
  weightLogs: WeightLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ profile, mealLogs, exerciseLogs, weightLogs }) => {
  const [chartType, setChartType] = useState<'weight' | 'bodyFat'>('weight');
  const today = new Date().setHours(0, 0, 0, 0);
  
  const todayMeals = mealLogs.filter(m => m.timestamp >= today);
  const todayExercise = exerciseLogs.filter(e => e.timestamp >= today);
  
  const consumedCalories = todayMeals.reduce((acc, m) => acc + m.calories, 0);
  const burnedCalories = todayExercise.reduce((acc, e) => acc + e.caloriesBurned, 0);
  const netCalories = consumedCalories - burnedCalories;
  
  // カロリーオーバーの判定
  const isOverGoal = netCalories > profile.dailyCalorieGoal;
  const remainingCalories = profile.dailyCalorieGoal - netCalories;
  const caloriePercent = Math.min(100, (netCalories / profile.dailyCalorieGoal) * 100);

  const protein = todayMeals.reduce((acc, m) => acc + m.protein, 0);
  const fat = todayMeals.reduce((acc, m) => acc + m.fat, 0);
  const carbs = todayMeals.reduce((acc, m) => acc + m.carbs, 0);

  // BMIの計算
  const calculateBMI = (w: number, h: number) => {
    if (!w || !h) return 0;
    const hMeter = h / 100;
    return parseFloat((w / (hMeter * hMeter)).toFixed(1));
  };
  const currentBMI = calculateBMI(profile.currentWeight, profile.height);

  const chartData = weightLogs.slice(-14).map(w => ({
    date: new Date(w.timestamp).toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' }),
    weight: w.weight,
    bodyFat: w.bodyFat
  }));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-slate-800">こんにちは、{profile.name}さん！</h2>
        <p className="text-slate-500">設定した目標：{profile.targetWeight}kg / {profile.dailyCalorieGoal}kcal</p>
      </header>

      {/* Calories Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 col-span-1 md:col-span-2 flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-40 h-40 flex-shrink-0">
             <svg className="w-full h-full -rotate-90">
                <circle cx="80" cy="80" r="70" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                <circle 
                  cx="80" cy="80" r="70" fill="transparent" 
                  stroke={isOverGoal ? "#f43f5e" : "#10b981"} 
                  strokeWidth="12" 
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * Math.max(0, Math.min(100, caloriePercent))) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-3xl font-black ${isOverGoal ? 'text-rose-500' : 'text-slate-800'}`}>{netCalories}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Net kcal</span>
             </div>
          </div>
          <div className="flex-1 space-y-4 w-full">
            <div className="grid grid-cols-2 gap-4 mb-2">
              <div className="p-3 bg-emerald-50 rounded-2xl">
                 <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">食事摂取</p>
                 <p className="text-lg font-bold text-emerald-700">+{consumedCalories} <span className="text-[10px] font-normal text-emerald-500">kcal</span></p>
              </div>
              <div className="p-3 bg-blue-50 rounded-2xl">
                 <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">運動消費</p>
                 <p className="text-lg font-bold text-blue-700">-{burnedCalories} <span className="text-[10px] font-normal text-blue-500">kcal</span></p>
              </div>
            </div>
            <div className="flex justify-between items-end border-t border-slate-50 pt-3">
               <div>
                 <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{isOverGoal ? 'オーバー分' : '残りの許容量'}</p>
                 <p className={`text-2xl font-black ${isOverGoal ? 'text-rose-500' : 'text-slate-800'}`}>
                   {Math.abs(remainingCalories)} <span className="text-sm font-normal text-slate-500">kcal</span>
                   {isOverGoal && <AlertTriangle size={16} className="inline ml-1 mb-1" />}
                 </p>
               </div>
               <div className="text-right">
                 <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">目標設定値</p>
                 <p className="font-semibold text-slate-700">{profile.dailyCalorieGoal} kcal</p>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-3xl shadow-xl text-white space-y-5 relative overflow-hidden">
           <div className="relative z-10 space-y-4">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-0.5">目標体重まで</p>
                 <h3 className="text-3xl font-black text-emerald-400">
                    {(profile.currentWeight - profile.targetWeight).toFixed(1)} <span className="text-lg font-normal">kg</span>
                 </h3>
               </div>
               <div className="p-2 bg-emerald-500/20 rounded-xl text-emerald-400">
                  <Target size={20} />
               </div>
             </div>

             <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-3 rounded-2xl">
                   <p className="text-slate-500 text-[9px] font-bold uppercase tracking-wider mb-1">現在のBMI</p>
                   <p className="text-xl font-bold">{currentBMI}</p>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl">
                   <p className="text-slate-500 text-[9px] font-bold uppercase tracking-wider mb-1">現在の体脂肪率</p>
                   <p className="text-xl font-bold text-blue-400">{profile.currentBodyFat}<span className="text-xs ml-0.5">%</span></p>
                </div>
             </div>
             
             <div className="pt-2">
                <p className="text-slate-500 text-[9px] font-bold uppercase tracking-wider mb-1">現在の体重</p>
                <div className="flex items-baseline gap-1">
                   <span className="text-2xl font-bold">{profile.currentWeight}</span>
                   <span className="text-xs text-slate-500">kg</span>
                </div>
             </div>
           </div>
           <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Macros View */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
           <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
             <Activity size={18} className="text-emerald-500" />
             本日のPFCバランス
           </h3>
           <div className="grid grid-cols-3 gap-4">
               <MacroCard icon={<Beef size={16} className="text-orange-500" />} label="タンパク質" value={protein} unit="g" color="bg-orange-50" />
               <MacroCard icon={<Droplets size={16} className="text-blue-500" />} label="脂質" value={fat} unit="g" color="bg-blue-50" />
               <MacroCard icon={<Flame size={16} className="text-amber-500" />} label="炭水化物" value={carbs} unit="g" color="bg-amber-50" />
           </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-slate-800 flex items-center gap-2">
               <Dumbbell size={18} className="text-blue-500" />
               最近の運動
             </h3>
             <Link to="/exercise" className="text-emerald-600 text-xs font-bold hover:underline">すべて表示</Link>
           </div>
           <div className="space-y-3">
             {todayExercise.length > 0 ? todayExercise.slice(0, 3).map(ex => (
               <div key={ex.id} className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <Dumbbell size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800">{ex.type}</p>
                    <p className="text-[10px] text-slate-400">{ex.duration} 分のワークアウト</p>
                  </div>
                  <p className="text-sm font-black text-blue-600">-{ex.caloriesBurned} kcal</p>
               </div>
             )) : (
               <div className="flex flex-col items-center justify-center py-6 text-slate-300">
                  <Activity size={32} className="mb-2 opacity-20" />
                  <p className="text-xs italic">今日の運動記録はありません</p>
               </div>
             )}
           </div>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h3 className="font-bold text-slate-800">進捗状況</h3>
            <p className="text-sm text-slate-400">直近14日間の推移</p>
          </div>
          <div className="flex bg-slate-50 p-1 rounded-xl">
             <button 
               onClick={() => setChartType('weight')}
               className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${chartType === 'weight' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500'}`}
             >
               体重
             </button>
             <button 
               onClick={() => setChartType('bodyFat')}
               className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${chartType === 'bodyFat' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500'}`}
             >
               体脂肪
             </button>
          </div>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip 
                contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'}}
              />
              <Area 
                type="monotone" 
                dataKey={chartType} 
                stroke="#10b981" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorPrimary)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const MacroCard: React.FC<{ icon: React.ReactNode; label: string; value: number; unit: string; color: string }> = ({ icon, label, value, unit, color }) => (
  <div className={`${color} p-4 rounded-2xl flex flex-col gap-1 hover:scale-[1.02] transition-transform`}>
    <div className="flex items-center gap-1.5 mb-1">
       {icon}
       <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{label}</span>
    </div>
    <p className="text-xl font-black text-slate-800">{value.toFixed(1)}<span className="text-[10px] font-normal text-slate-400 ml-0.5">{unit}</span></p>
  </div>
);

export default Dashboard;
