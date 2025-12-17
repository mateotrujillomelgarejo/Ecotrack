import React from 'react';
import { UserStats } from '../types';
import { Lock, Sprout, TreeDeciduous, Shield, Sword } from 'lucide-react';

interface BadgesProps {
  stats: UserStats;
}

const IconMap: Record<string, React.FC<any>> = {
  'Sprout': Sprout,
  'Tree': TreeDeciduous,
  'Shield': Shield,
  'Sword': Sword
};

const Badges: React.FC<BadgesProps> = ({ stats }) => {
  return (
    <div className="p-6 space-y-6 pb-24 animate-fade-in">
       <div className="text-center py-6">
            <h2 className="text-2xl font-bold text-gray-800">Your Achievements</h2>
            <p className="text-gray-500 text-sm mt-1">Unlock badges by earning eco-points</p>
       </div>

       <div className="grid grid-cols-2 gap-4">
          {stats.badges.map(badge => {
            const Icon = IconMap[badge.iconName] || Sprout;
            return (
                <div 
                    key={badge.id} 
                    className={`relative p-5 rounded-3xl border flex flex-col items-center text-center gap-3 transition-all ${
                        badge.unlocked 
                        ? 'bg-white border-emerald-100 shadow-lg shadow-emerald-50/50' 
                        : 'bg-gray-50 border-gray-100 opacity-70 grayscale'
                    }`}
                >
                    <div className={`p-4 rounded-full ${badge.unlocked ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-200 text-gray-400'}`}>
                        {badge.unlocked ? <Icon size={32} /> : <Lock size={32} />}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 text-sm">{badge.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">{badge.description}</p>
                    </div>
                    
                    {!badge.unlocked && (
                         <div className="absolute top-2 right-2">
                            <span className="text-[10px] font-bold bg-gray-200 text-gray-500 px-2 py-1 rounded-full">
                                {stats.totalPoints} / {badge.threshold}
                            </span>
                         </div>
                    )}
                </div>
            );
          })}
       </div>
    </div>
  );
};

export default Badges;