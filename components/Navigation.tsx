import React from 'react';
import { LayoutDashboard, ListTodo, Award } from 'lucide-react';

interface NavigationProps {
  currentView: 'dashboard' | 'habits' | 'badges';
  setView: (view: 'dashboard' | 'habits' | 'badges') => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-emerald-100 shadow-lg pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        <button
          onClick={() => setView('dashboard')}
          className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
            currentView === 'dashboard' ? 'text-emerald-600' : 'text-gray-400'
          }`}
        >
          <LayoutDashboard size={24} />
          <span className="text-xs font-medium">Dashboard</span>
        </button>
        
        <button
          onClick={() => setView('habits')}
          className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
            currentView === 'habits' ? 'text-emerald-600' : 'text-gray-400'
          }`}
        >
          <div className="bg-emerald-100 p-2 rounded-2xl -mt-6 border-4 border-white shadow-sm">
             <ListTodo size={28} className={currentView === 'habits' ? 'text-emerald-600' : 'text-emerald-500'} />
          </div>
          <span className="text-xs font-medium">Log</span>
        </button>

        <button
          onClick={() => setView('badges')}
          className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
            currentView === 'badges' ? 'text-emerald-600' : 'text-gray-400'
          }`}
        >
          <Award size={24} />
          <span className="text-xs font-medium">Awards</span>
        </button>
      </div>
    </div>
  );
};

export default Navigation;