
import React, { useState } from 'react';
import { Plus, Utensils, Trash2, Edit2, X, Check, AlertCircle } from 'lucide-react';
import { MealLog } from '../types';

interface MealLoggerProps {
  mealLogs: MealLog[];
  onAddMeal: (meal: MealLog) => void;
  onUpdateMeal: (meal: MealLog) => void;
  onDeleteMeal: (id: string) => void;
}

const MealLogger: React.FC<MealLoggerProps> = ({ mealLogs, onAddMeal, onUpdateMeal, onDeleteMeal }) => {
  const [description, setDescription] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [fat, setFat] = useState('');
  const [carbs, setCarbs] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<MealLog | null>(null);

  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !calories) return;

    const newMeal: MealLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      description,
      calories: parseInt(calories) || 0,
      protein: parseFloat(protein) || 0,
      fat: parseFloat(fat) || 0,
      carbs: parseFloat(carbs) || 0,
    };

    onAddMeal(newMeal);
    setDescription('');
    setCalories('');
    setProtein('');
    setFat('');
    setCarbs('');
  };

  const startEditing = (meal: MealLog) => {
    setEditingId(meal.id);
    setConfirmDeleteId(null);
    setEditForm({ ...meal });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const handleUpdateMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (editForm) {
      onUpdateMeal(editForm);
      setEditingId(null);
      setEditForm(null);
    }
  };

  const executeDelete = (id: string) => {
    onDeleteMeal(id);
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">食事を記録する</h2>
        <p className="text-slate-500">食べたものと栄養素をマニュアル入力で管理します。</p>
      </header>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <form onSubmit={handleAddMeal} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500">食事内容</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="例：鶏胸肉のサラダ、玄米"
              className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 text-slate-700"
              required
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">エネルギー (kcal)</label>
              <input
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">タンパク質 (g)</label>
              <input
                type="number"
                step="0.1"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">脂質 (g)</label>
              <input
                type="number"
                step="0.1"
                value={fat}
                onChange={(e) => setFat(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">炭水化物 (g)</label>
              <input
                type="number"
                step="0.1"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold shadow-md hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
          >
            <Plus size={20} />
            食事を記録する
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 px-2 flex items-center gap-2">
          <Utensils size={18} className="text-slate-400" />
          最近の履歴
        </h3>
        {mealLogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mealLogs.map((meal) => (
              <div key={meal.id} className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col gap-3 group relative overflow-hidden transition-all hover:border-emerald-200 min-h-[140px]">
                {editingId === meal.id && editForm ? (
                  // Edit Mode View
                  <form onSubmit={handleUpdateMeal} className="space-y-3 p-1">
                    <input
                      type="text"
                      value={editForm.description}
                      onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                      className="w-full bg-slate-50 border-none rounded-xl p-2 text-sm font-bold focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">カロリー</label>
                        <input
                          type="number"
                          value={editForm.calories}
                          onChange={(e) => setEditForm({...editForm, calories: parseInt(e.target.value) || 0})}
                          className="w-full bg-slate-50 border-none rounded-lg p-1.5 text-xs focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">P (g)</label>
                        <input
                          type="number"
                          step="0.1"
                          value={editForm.protein}
                          onChange={(e) => setEditForm({...editForm, protein: parseFloat(e.target.value) || 0})}
                          className="w-full bg-slate-50 border-none rounded-lg p-1.5 text-xs focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">F (g)</label>
                        <input
                          type="number"
                          step="0.1"
                          value={editForm.fat}
                          onChange={(e) => setEditForm({...editForm, fat: parseFloat(e.target.value) || 0})}
                          className="w-full bg-slate-50 border-none rounded-lg p-1.5 text-xs focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">C (g)</label>
                        <input
                          type="number"
                          step="0.1"
                          value={editForm.carbs}
                          onChange={(e) => setEditForm({...editForm, carbs: parseFloat(e.target.value) || 0})}
                          className="w-full bg-slate-50 border-none rounded-lg p-1.5 text-xs focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end mt-2">
                       <button 
                         type="button" 
                         onClick={cancelEditing} 
                         className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold"
                       >
                         <X size={14} /> 閉じる
                       </button>
                       <button 
                         type="submit" 
                         className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-bold"
                       >
                         <Check size={14} /> 保存
                       </button>
                    </div>
                  </form>
                ) : confirmDeleteId === meal.id ? (
                  // Inline Delete Confirmation
                  <div className="flex flex-col items-center justify-center h-full gap-4 py-4 animate-in zoom-in-95 duration-200">
                    <div className="text-rose-500 flex items-center gap-2 font-bold">
                       <AlertCircle size={20} />
                       <span>削除しますか？</span>
                    </div>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-6 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm hover:bg-slate-200 transition-colors"
                      >
                        いいえ
                      </button>
                      <button 
                        onClick={() => executeDelete(meal.id)}
                        className="px-6 py-2 rounded-xl bg-rose-500 text-white font-bold text-sm hover:bg-rose-600 transition-colors shadow-sm"
                      >
                        はい、削除
                      </button>
                    </div>
                  </div>
                ) : (
                  // Normal View Mode
                  <>
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-slate-300">
                          <Utensils size={20} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-slate-800 text-sm line-clamp-1">{meal.description}</p>
                          <p className="text-[10px] text-slate-400">
                            {new Date(meal.timestamp).toLocaleTimeString('ja-JP', {hour: '2-digit', minute:'2-digit'})}
                          </p>
                        </div>
                      </div>
                      
                      {/* Action Buttons: Always visible icons for mobile, hover effect for desktop */}
                      <div className="flex gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                         <button 
                           onClick={() => startEditing(meal)}
                           className="p-2.5 bg-slate-50 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-xl transition-all"
                           title="編集"
                         >
                           <Edit2 size={16} />
                         </button>
                         <button 
                           onClick={() => setConfirmDeleteId(meal.id)}
                           className="p-2.5 bg-slate-50 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                           title="削除"
                         >
                           <Trash2 size={16} />
                         </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-auto">
                        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full">{meal.calories}kcal</span>
                        <span className="text-[10px] font-bold bg-slate-50 text-slate-500 px-2 py-1 rounded-full border border-slate-100">P:{meal.protein}g</span>
                        <span className="text-[10px] font-bold bg-slate-50 text-slate-500 px-2 py-1 rounded-full border border-slate-100">F:{meal.fat}g</span>
                        <span className="text-[10px] font-bold bg-slate-50 text-slate-500 px-2 py-1 rounded-full border border-slate-100">C:{meal.carbs}g</span>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/50 border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center text-slate-400">
             <p>食事の記録がありません</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealLogger;
