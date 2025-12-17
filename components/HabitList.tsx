import React, { useState, useEffect } from 'react';
import { HABITS } from '../constants';
import { Habit, Category } from '../types';
import { Bike, Zap, Droplet, Trash2, ShoppingBag, Leaf, Coffee, Sun, CheckCircle2, Circle, Sparkles, Loader2 } from 'lucide-react';
import { analyzeHabits, getDailyEcoTip } from '../services/geminiService';

interface HabitListProps {
  completedIds: string[];
  toggleHabit: (habit: Habit) => void;
  date: string;
}

const IconMap: Record<string, React.FC<any>> = {
  'Bike': Bike, 'Bus': Bike, 'Zap': Zap, 'Droplet': Droplet, 'Trash2': Trash2,
  'ShoppingBag': ShoppingBag, 'Leaf': Leaf, 'Coffee': Coffee, 'Sun': Sun
};

const HabitList: React.FC<HabitListProps> = ({ completedIds, toggleHabit, date }) => {
  const [filter, setFilter] = useState<string>('All');
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dailyTip, setDailyTip] = useState<string>("");

  const categories = ['All', ...Object.values(Category)];

  const filteredHabits = filter === 'All' 
    ? HABITS 
    : HABITS.filter(h => h.category === filter);

  useEffect(() => {
     // Fetch a tip when component mounts
     getDailyEcoTip().then(setDailyTip);
  }, []);

  const handleAnalyze = async () => {
    if (completedIds.length === 0) return;
    setIsAnalyzing(true);
    const names = HABITS.filter(h => completedIds.includes(h.id)).map(h => h.name);
    const feedback = await analyzeHabits(names);
    setAiAnalysis(feedback);
    setIsAnalyzing(false);
  }

  return (
    <div className="p-6 pb-32 animate-fade-in space-y-6">
      
      {/* Date Header */}
      <div className="flex justify-between items-end">
        <div>
            <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Log Activity</p>
            <h2 className="text-2xl font-bold text-gray-800">{new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric'})}</h2>
        </div>
      </div>

      {/* AI Coach Card */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
        <div className="flex gap-3">
            <div className="bg-indigo-100 p-2 rounded-full h-fit">
                <Sparkles size={18} className="text-indigo-600" />
            </div>
            <div>
                <h4 className="font-semibold text-indigo-900 text-sm">Eco Coach</h4>
                <p className="text-indigo-700 text-sm mt-1 leading-snug">
                    {dailyTip || "Loading daily inspiration..."}
                </p>
            </div>
        </div>
        {completedIds.length > 0 && !aiAnalysis && (
            <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="mt-3 text-xs font-bold text-indigo-600 bg-white px-3 py-2 rounded-lg w-full shadow-sm flex justify-center items-center gap-2"
            >
                {isAnalyzing ? <Loader2 className="animate-spin" size={14}/> : <Sparkles size={14}/>}
                Analyze my impact today
            </button>
        )}
        {aiAnalysis && (
            <div className="mt-3 bg-white p-3 rounded-lg text-sm text-indigo-800 animate-in fade-in slide-in-from-top-2">
                "{aiAnalysis}"
            </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              filter === cat 
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200' 
                : 'bg-white text-gray-500 border border-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Habits List */}
      <div className="space-y-3">
        {filteredHabits.map(habit => {
          const Icon = IconMap[habit.iconName] || Leaf;
          const isCompleted = completedIds.includes(habit.id);

          return (
            <div 
              key={habit.id}
              onClick={() => toggleHabit(habit)}
              className={`group flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isCompleted 
                  ? 'bg-emerald-50 border-emerald-200 shadow-sm' 
                  : 'bg-white border-gray-100 hover:border-emerald-200 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl transition-colors ${
                    isCompleted ? 'bg-emerald-200 text-emerald-800' : 'bg-gray-100 text-gray-400 group-hover:bg-emerald-50 group-hover:text-emerald-500'
                }`}>
                  <Icon size={20} />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm transition-colors ${isCompleted ? 'text-emerald-900' : 'text-gray-700'}`}>
                    {habit.name}
                  </h4>
                  <p className="text-xs text-emerald-600 font-medium">+{habit.points} pts</p>
                </div>
              </div>
              
              <div className="text-emerald-500">
                {isCompleted ? <CheckCircle2 size={24} className="fill-emerald-500 text-white" /> : <Circle size={24} className="text-gray-200" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HabitList;