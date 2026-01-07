
import React, { useState } from 'react';
import { Plus, Dumbbell, Clock, Flame, History, CheckCircle2, Sparkles } from 'lucide-react';
import { ExerciseLog } from '../types';

interface ExerciseLoggerProps {
  exerciseLogs: ExerciseLog[];
  onAddExercise: (exercise: ExerciseLog) => void;
}

const ExerciseLogger: React.FC<ExerciseLoggerProps> = ({ exerciseLogs, onAddExercise }) => {
  const [type, setType] = useState('');
  const [duration, setDuration] = useState('');
  const [burned, setBurned] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!type || !burned) return;

    const newExercise: ExerciseLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      type,
      duration: parseInt(duration) || 0,
      caloriesBurned: parseInt(burned) || 0,
    };

    onAddExercise(newExercise);
    
    // Trigger Success Animation
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);

    // Reset Form
    setType('');
    setDuration('');
    setBurned('');
  };

  return (
    <div className="space-y-6 relative">
      {/* Success Animation Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-sm animate-in fade-in duration-300"></div>
          <div className="relative bg-white p-8 rounded-full shadow-2xl flex flex-col items-center gap-3 animate-in zoom-in spin-in-12 duration-500 fill-mode-forwards">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20"></div>
              <div className="bg-gradient-to-br from-emerald-500 to-blue-500 p-6 rounded-full text-white shadow-lg relative z-10">
                <CheckCircle2 size={64} />
              </div>
              <div className="absolute -top-4 -right-4 text-amber-400 animate-bounce">
                <Sparkles size={32} />
              </div>
            </div>
            <div className="text-center animate-in slide-in-from-bottom-4 duration-700 delay-200">
               <h4 className="text-2xl font-black text-slate-800">Great Work!</h4>
               <p className="text-slate-500 font-bold">記録を保存しました</p>
            </div>
          </div>
        </div>
      )}

      <header>
        <h2 className="text-2xl font-bold text-slate-800">運動を記録する</h2>
        <p className="text-slate-500">今日行ったアクティビティを記録しましょう。</p>
      </header>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <form onSubmit={handleAddExercise} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 ml-1">運動の種類</label>
            <div className="relative">
              <input
                type="text"
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="例：ウォーキング、ジョギング、筋トレ"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-blue-500 text-slate-700"
                required
              />
              <Dumbbell className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 ml-1">時間 (分)</label>
              <div className="relative">
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="30"
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-blue-500"
                />
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 ml-1">消費カロリー (kcal)</label>
              <div className="relative">
                <input
                  type="number"
                  value={burned}
                  onChange={(e) => setBurned(e.target.value)}
                  placeholder="200"
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-blue-500"
                  required
                />
                <Flame className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-blue-500 text-white rounded-2xl font-bold shadow-md hover:bg-blue-600 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <Plus size={20} />
            運動を記録する
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 px-2">
          <History size={18} className="text-slate-400" />
          <h3 className="font-bold text-slate-800">記録履歴</h3>
        </div>
        
        {exerciseLogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exerciseLogs.map((ex) => (
              <div key={ex.id} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-blue-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
                    <Dumbbell size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{ex.type}</p>
                    <p className="text-xs text-slate-400">
                      {new Date(ex.timestamp).toLocaleDateString('ja-JP')} ・ {ex.duration} 分
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-600">-{ex.caloriesBurned}<span className="text-[10px] font-normal ml-0.5">kcal</span></p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/50 border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center text-slate-400">
             <p>運動記録がありません</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExerciseLogger;
