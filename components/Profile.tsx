
import React, { useState, useEffect } from 'react';
// Added Info icon to the lucide-react imports
import { Save, User as UserIcon, Settings, ChevronRight, Target, CheckCircle2, Scale, Zap, Ruler, Activity, Info } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileProps {
  profile: UserProfile;
  onUpdateProfile: (p: UserProfile) => void;
}

const Profile: React.FC<ProfileProps> = ({ profile, onUpdateProfile }) => {
  const [formData, setFormData] = useState(profile);
  const [showSaved, setShowSaved] = useState(false);

  // Sync internal form state if profile prop changes (e.g. from elsewhere)
  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    
    // Show success feedback
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  // BMI Calculation: Weight(kg) / (Height(m) * Height(m))
  const calculateBMI = (w: number, h: number) => {
    if (!w || !h) return 0;
    const heightInMeters = h / 100;
    return parseFloat((w / (heightInMeters * heightInMeters)).toFixed(1));
  };

  const currentBMI = calculateBMI(formData.currentWeight, formData.height);
  const targetBMI = calculateBMI(formData.targetWeight, formData.height);

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: '低体重', color: 'text-blue-500' };
    if (bmi < 25) return { label: '普通体重', color: 'text-emerald-500' };
    if (bmi < 30) return { label: '肥満(1度)', color: 'text-orange-500' };
    return { label: '肥満', color: 'text-rose-500' };
  };

  const bmiCategory = getBMICategory(currentBMI);

  return (
    <div className="space-y-6 relative pb-10">
      {/* Save Success Toast */}
      {showSaved && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-emerald-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold">
            <CheckCircle2 size={20} />
            設定を保存しました
          </div>
        </div>
      )}

      <header>
        <h2 className="text-2xl font-bold text-slate-800">プロフィールと目標</h2>
        <p className="text-slate-500">あなたの現在の身体状態と、目指すべきゴールを設定します。</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
             {/* Account & Basic Info */}
             <div className="space-y-4">
               <h3 className="font-bold text-slate-800 flex items-center gap-2 border-l-4 border-slate-300 pl-3">
                 基本情報
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">お名前</label>
                   <div className="relative">
                     <input 
                       type="text" 
                       value={formData.name}
                       onChange={e => setFormData({...formData, name: e.target.value})}
                       className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-emerald-500 font-medium text-slate-700"
                       placeholder="あなたの名前を入力"
                       required
                     />
                     <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                   </div>
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">身長 (cm)</label>
                   <div className="relative">
                     <input 
                       type="number" 
                       step="0.1"
                       value={formData.height}
                       onChange={e => setFormData({...formData, height: parseFloat(e.target.value) || 0})}
                       className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-emerald-500 font-bold"
                     />
                     <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                   </div>
                 </div>
               </div>
             </div>

             {/* Current Stats */}
             <div className="space-y-4">
               <h3 className="font-bold text-slate-800 flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
                 現在のステータス
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">現在の体重 (kg)</label>
                   <div className="relative">
                     <input 
                       type="number" 
                       step="0.1"
                       value={formData.currentWeight}
                       onChange={e => setFormData({...formData, currentWeight: parseFloat(e.target.value) || 0})}
                       className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-emerald-500 font-bold text-slate-800"
                     />
                     <Scale className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                   </div>
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">現在の体脂肪率 (%)</label>
                   <div className="relative">
                     <input 
                       type="number" 
                       step="0.1"
                       value={formData.currentBodyFat}
                       onChange={e => setFormData({...formData, currentBodyFat: parseFloat(e.target.value) || 0})}
                       className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-emerald-500 font-bold text-slate-800"
                     />
                     <Zap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                   </div>
                 </div>
                 <div className="md:col-span-2 bg-emerald-50 p-4 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                        <Activity size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase">現在のBMI（自動計算）</p>
                        <p className="text-xl font-black text-slate-800">{currentBMI}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className={`text-xs font-bold px-3 py-1 bg-white rounded-full shadow-sm ${bmiCategory.color}`}>
                         {bmiCategory.label}
                       </span>
                    </div>
                 </div>
               </div>
             </div>

             {/* Goal Stats */}
             <div className="space-y-4">
               <h3 className="font-bold text-slate-800 flex items-center gap-2 border-l-4 border-blue-500 pl-3">
                 目標設定
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">目標体重 (kg)</label>
                   <div className="relative">
                     <input 
                       type="number" 
                       step="0.1"
                       value={formData.targetWeight}
                       onChange={e => setFormData({...formData, targetWeight: parseFloat(e.target.value) || 0})}
                       className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-blue-500 font-bold text-slate-800"
                     />
                     <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                   </div>
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">目標体脂肪率 (%)</label>
                   <div className="relative">
                     <input 
                       type="number" 
                       step="0.1"
                       value={formData.targetBodyFat}
                       onChange={e => setFormData({...formData, targetBodyFat: parseFloat(e.target.value) || 0})}
                       className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-blue-500 font-bold text-slate-800"
                     />
                     <Zap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                   </div>
                 </div>
                 <div className="space-y-2 md:col-span-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">1日の目標純摂取カロリー (kcal)</label>
                   <input 
                     type="number" 
                     value={formData.dailyCalorieGoal}
                     onChange={e => setFormData({...formData, dailyCalorieGoal: parseInt(e.target.value) || 0})}
                     className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 text-emerald-600 font-bold text-2xl"
                   />
                 </div>
               </div>
             </div>

             <button 
               type="submit"
               className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-lg active:scale-[0.99] flex items-center justify-center gap-2"
             >
               <Save size={20} />
               変更を保存する
             </button>
          </form>
        </div>

        {/* Right Sidebar: Quick Summary & Preview */}
        <div className="space-y-6">
           {/* Summary Card */}
           <div className="bg-slate-900 p-8 rounded-3xl shadow-xl text-white space-y-6 relative overflow-hidden group">
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-inner">
                   <UserIcon size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold truncate max-w-[150px]">{formData.name || 'ゲスト'}</h3>
                  <p className="text-slate-400 text-[10px] tracking-widest uppercase font-bold">Health Profile</p>
                </div>
              </div>
              
              <div className="relative z-10 space-y-4 pt-4 border-t border-white/10">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 p-3 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">現在のBMI</p>
                    <p className="text-xl font-bold">{currentBMI}</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">目標BMI</p>
                    <p className="text-xl font-bold text-blue-400">{targetBMI}</p>
                  </div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl flex justify-between items-center">
                   <div>
                     <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">目標まであと</p>
                     <p className="text-2xl font-black text-emerald-400">
                        {Math.max(0, formData.currentWeight - formData.targetWeight).toFixed(1)} <span className="text-xs font-normal">kg</span>
                     </p>
                   </div>
                   <Target className="text-emerald-500/20" size={40} />
                </div>
              </div>
              
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Target size={140} />
              </div>
           </div>

           <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Info size={18} className="text-blue-500" />
                BMIについて
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed space-y-2">
                BMI（体格指数）は、[体重(kg)] ÷ [身長(m)の2乗] で算出されます。
                <br /><br />
                日本肥満学会の判定基準：
                <ul className="mt-1 space-y-1">
                  <li>・18.5未満：低体重</li>
                  <li>・18.5〜25未満：普通体重</li>
                  <li>・25〜30未満：肥満(1度)</li>
                </ul>
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
