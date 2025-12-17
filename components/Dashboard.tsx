import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { UserStats, DailyLog } from '../types';
import { getPlanetFact } from '../services/geminiService';
import { Loader2, Globe, TrendingUp, Calendar } from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  logs: Record<string, DailyLog>;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, logs }) => {
  const [fact, setFact] = useState<{ fact: string; metric: string } | null>(null);
  const [loadingFact, setLoadingFact] = useState(true);

  useEffect(() => {
    // Generate planet fact on mount
    const fetchFact = async () => {
      const data = await getPlanetFact();
      setFact(data);
      setLoadingFact(false);
    };
    fetchFact();
  }, []);

  // Prepare chart data (Last 7 days)
  const chartData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayLog = logs[dateStr];
    // Calculate daily score
    let score = 0;
    if (dayLog) {
         // Note: In a real app we'd sum habit points. Here we approximate from the log object if stored, 
         // or we'd need to look up HABITS constants. For demo, using pre-calculated totalPoints in log.
         score = dayLog.totalPoints || 0;
    }
    
    chartData.push({
      name: d.toLocaleDateString('en-US', { weekday: 'short' }),
      score: score
    });
  }

  return (
    <div className="p-6 space-y-6 pb-24 animate-fade-in">
      {/* Welcome & Streak */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-xl shadow-emerald-200">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-emerald-100 text-sm font-medium mb-1">Total Impact</p>
                <h2 className="text-4xl font-bold">{stats.totalPoints} <span className="text-lg opacity-80 font-normal">pts</span></h2>
            </div>
            <div className="flex flex-col items-center bg-white/10 backdrop-blur-sm p-3 rounded-2xl border border-white/20">
                <span className="text-2xl font-bold">🔥 {stats.currentStreak}</span>
                <span className="text-xs text-emerald-100">Day Streak</span>
            </div>
        </div>
      </div>

      {/* AI Planet Fact */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
            <Globe size={120} />
        </div>
        <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
            <Globe size={14} className="text-blue-500"/> Planet Pulse
        </h3>
        
        {loadingFact ? (
          <div className="flex items-center gap-2 text-gray-400 py-4">
            <Loader2 className="animate-spin" size={20} />
            <span className="text-sm">Connecting to satellite data...</span>
          </div>
        ) : (
          <div>
             <div className="text-3xl font-bold text-gray-800 mb-2">{fact?.metric}</div>
             <p className="text-gray-600 text-sm leading-relaxed">{fact?.fact}</p>
          </div>
        )}
      </div>

      {/* Weekly Progress Chart */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-gray-800 text-sm font-bold mb-6 flex items-center gap-2">
            <TrendingUp size={16} className="text-emerald-500"/> Weekly Activity
        </h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9ca3af', fontSize: 12}}
                dy={10}
              />
              <Tooltip 
                cursor={{fill: '#f0fdf4'}}
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="score" radius={[6, 6, 6, 6]} barSize={32}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.score > 0 ? '#10b981' : '#e5e7eb'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;