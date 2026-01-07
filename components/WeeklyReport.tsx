
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { Calendar, Utensils, Dumbbell, Activity, TrendingUp, Info } from 'lucide-react';
import { MealLog, ExerciseLog, UserProfile } from '../types';

interface WeeklyReportProps {
  mealLogs: MealLog[];
  exerciseLogs: ExerciseLog[];
  profile: UserProfile;
}

const WeeklyReport: React.FC<WeeklyReportProps> = ({ mealLogs, exerciseLogs, profile }) => {
  // Generate last 7 days data
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      days.push(d);
    }
    return days;
  };

  const days = getLast7Days();

  const reportData = days.map(day => {
    const nextDay = new Date(day);
    nextDay.setDate(day.getDate() + 1);

    const dayMeals = mealLogs.filter(m => m.timestamp >= day.getTime() && m.timestamp < nextDay.getTime());
    const dayExercise = exerciseLogs.filter(e => e.timestamp >= day.getTime() && e.timestamp < nextDay.getTime());

    const consumed = dayMeals.reduce((sum, m) => sum + m.calories, 0);
    const burned = dayExercise.reduce((sum, e) => sum + e.caloriesBurned, 0);
    const net = consumed - burned;

    return {
      date: day.toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' }),
      consumed,
      burned,
      net,
      fullDate: day.toLocaleDateString('ja-JP', { weekday: 'short' })
    };
  });

  const totalConsumed = reportData.reduce((sum, d) => sum + d.consumed, 0);
  const totalBurned = reportData.reduce((sum, d) => sum + d.burned, 0);
  const avgNet = Math.round(reportData.reduce((sum, d) => sum + d.net, 0) / 7);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">週間レポート</h2>
        <p className="text-slate-500">直近7日間のカロリー収支サマリーです。</p>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
            <Utensils size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">合計摂取</p>
            <p className="text-xl font-bold text-slate-800">{totalConsumed.toLocaleString()} <span className="text-sm font-normal">kcal</span></p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
            <Dumbbell size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">合計消費</p>
            <p className="text-xl font-bold text-slate-800">{totalBurned.toLocaleString()} <span className="text-sm font-normal">kcal</span></p>
          </div>
        </div>

        <div className="bg-emerald-600 p-6 rounded-3xl shadow-lg text-white flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 text-white rounded-2xl flex items-center justify-center">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-100 uppercase tracking-wider">平均純摂取</p>
            <p className="text-xl font-bold">{avgNet.toLocaleString()} <span className="text-sm font-normal">kcal / 日</span></p>
          </div>
        </div>
      </div>

      {/* Bar Chart Section */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-bold text-slate-800">カロリー比較推移</h3>
          <div className="flex gap-4 text-xs font-bold">
             <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-500"></div>摂取量</div>
             <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-500"></div>消費量</div>
          </div>
        </div>
        
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={reportData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 12}}
                dy={10}
              />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                itemStyle={{fontWeight: 'bold', fontSize: '12px'}}
              />
              <Bar dataKey="consumed" fill="#10b981" radius={[4, 4, 0, 0]} name="摂取" barSize={20} />
              <Bar dataKey="burned" fill="#3b82f6" radius={[4, 4, 0, 0]} name="消費" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-2xl shadow-sm text-emerald-500 flex-shrink-0">
             <TrendingUp size={24} />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-1">今週の分析</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {avgNet <= profile.dailyCalorieGoal 
                ? `素晴らしい！平均純摂取カロリー（${avgNet}kcal）は目標の${profile.dailyCalorieGoal}kcalを下回っています。この調子を維持しましょう。`
                : `今週は平均純摂取カロリーが目標を少し上回っています（${avgNet}kcal）。来週はもう少し運動量を増やすか、食事内容を調整してみましょう。`}
            </p>
          </div>
        </div>
      </div>

      {/* Tip of the Week */}
      <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 items-center">
         <Info size={20} className="text-blue-500 flex-shrink-0" />
         <p className="text-xs text-slate-500">
           <strong>ヒント:</strong> カロリー消費は運動だけでなく、日常生活の歩行や家事でも積み重なります。少しの工夫が大きな変化を生みます！
         </p>
      </div>
    </div>
  );
};

export default WeeklyReport;
