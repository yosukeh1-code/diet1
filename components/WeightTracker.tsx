
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, LineChart as ChartIcon, ChevronRight, Scale, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { WeightLog } from '../types';

interface WeightTrackerProps {
  weightLogs: WeightLog[];
  onAddWeight: (weight: number, bodyFat?: number) => void;
}

const WeightTracker: React.FC<WeightTrackerProps> = ({ weightLogs, onAddWeight }) => {
  const [newWeight, setNewWeight] = useState('');
  const [newFat, setNewFat] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const weightVal = parseFloat(newWeight);
    const fatVal = parseFloat(newFat);
    if (!isNaN(weightVal) && weightVal > 0) {
      onAddWeight(weightVal, isNaN(fatVal) ? undefined : fatVal);
      setNewWeight('');
      setNewFat('');
    }
  };

  const chartData = weightLogs.map(w => ({
    date: new Date(w.timestamp).toLocaleDateString('ja-JP', { month: '2-digit', day: '2-digit' }),
    weight: w.weight,
    bodyFat: w.bodyFat
  }));

  const latest = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1] : null;

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">体重・体組成の記録</h2>
        <p className="text-slate-500">毎日の記録が、理想の体への近道です。</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Input Card */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 md:col-span-2">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-6 tracking-wider flex items-center gap-2">
            <Plus size={16} /> 今日の数値を記録
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div className="space-y-2">
               <label className="text-xs font-bold text-slate-500 ml-1">体重 (kg)</label>
               <div className="relative">
                 <input 
                   type="number" 
                   step="0.1"
                   value={newWeight}
                   onChange={(e) => setNewWeight(e.target.value)}
                   placeholder="0.0"
                   className="w-full text-2xl font-bold p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500"
                 />
                 <Scale size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" />
               </div>
             </div>
             <div className="space-y-2">
               <label className="text-xs font-bold text-slate-500 ml-1">体脂肪率 (%)</label>
               <div className="relative">
                 <input 
                   type="number" 
                   step="0.1"
                   value={newFat}
                   onChange={(e) => setNewFat(e.target.value)}
                   placeholder="0.0"
                   className="w-full text-2xl font-bold p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500"
                 />
                 <Zap size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" />
               </div>
             </div>
             <button 
               type="submit"
               disabled={!newWeight}
               className="sm:col-span-2 w-full bg-slate-800 text-white py-4 rounded-2xl font-bold hover:bg-slate-900 transition-all disabled:opacity-50 shadow-md active:scale-[0.98]"
             >
               記録を保存
             </button>
          </form>
        </div>

        {/* Current Info */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-6">
           <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-2 tracking-wider">最新の記録</p>
              <div className="flex flex-col gap-1">
                <p className="text-3xl font-bold text-slate-800">{latest?.weight || '--'} <span className="text-lg font-normal text-slate-400">kg</span></p>
                <p className="text-xl font-bold text-slate-600">{latest?.bodyFat || '--'} <span className="text-sm font-normal text-slate-400">% (体脂肪)</span></p>
              </div>
           </div>
           <div className="pt-4 border-t border-slate-50">
              <p className="text-xs text-slate-400 mb-2">最終更新: {latest ? new Date(latest.timestamp).toLocaleDateString() : '未記録'}</p>
              <Link to="/profile" className="flex items-center text-emerald-600 text-sm font-bold hover:underline">
                目標設定を編集 <ChevronRight size={16} />
              </Link>
           </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="font-bold text-slate-800 mb-8">推移チャート</h3>
        <div className="h-80 w-full">
           {weightLogs.length > 0 ? (
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={chartData}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                 <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={['auto', 'auto']} />
                 <Tooltip 
                   contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'}}
                 />
                 <Line 
                   type="monotone" 
                   dataKey="weight" 
                   stroke="#10b981" 
                   strokeWidth={4} 
                   dot={{r: 6, fill: '#10b981', strokeWidth: 3, stroke: '#fff'}} 
                   activeDot={{r: 8}}
                 />
                 <Line 
                   type="monotone" 
                   dataKey="bodyFat" 
                   stroke="#3b82f6" 
                   strokeWidth={2} 
                   strokeDasharray="5 5"
                   dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} 
                 />
               </LineChart>
             </ResponsiveContainer>
           ) : (
             <div className="h-full flex items-center justify-center text-slate-400 italic">データがありません</div>
           )}
        </div>
      </div>
    </div>
  );
};

export default WeightTracker;
