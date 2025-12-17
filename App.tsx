import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import HabitList from './components/HabitList';
import Badges from './components/Badges';
import ToastContainer, { ToastMessage } from './components/Toast';
import { DailyLog, UserStats, Habit } from './types';
import { getDailyLogs, saveDailyLog, getUserStats, saveUserStats, calculateStats } from './services/storageService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'habits' | 'badges'>('dashboard');
  const [logs, setLogs] = useState<Record<string, DailyLog>>({});
  const [stats, setStats] = useState<UserStats>({ totalPoints: 0, currentStreak: 0, badges: [] });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  
  // Track previous stats to detect badge unlocks
  const prevStatsRef = useRef<UserStats>(stats);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    // Load data on mount
    const loadedLogs = getDailyLogs();
    setLogs(loadedLogs);
    
    // Ensure today has an entry in state
    if (!loadedLogs[today]) {
        setLogs(prev => ({
            ...prev,
            [today]: { date: today, completedHabitIds: [], totalPoints: 0 }
        }));
    }

    const loadedStats = getUserStats();
    setStats(loadedStats);
    prevStatsRef.current = loadedStats;
    
    // Initial calculation
    const calculated = calculateStats();
    setStats(calculated);
    saveUserStats(calculated);
  }, []); 

  // Toast Helper Functions
  const addToast = (message: string, type: 'success' | 'badge' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleToggleHabit = (habit: Habit) => {
    // Optimistic UI update: Show toast immediately if we are marking as done
    const isCompleted = logs[today]?.completedHabitIds.includes(habit.id);
    if (!isCompleted) {
        addToast(`Recorded: ${habit.name} (+${habit.points})`, 'success');
    }

    setLogs(prevLogs => {
      const currentLog = prevLogs[today] || { date: today, completedHabitIds: [], totalPoints: 0 };
      const currentCompleted = currentLog.completedHabitIds;
      const alreadyDone = currentCompleted.includes(habit.id);
      
      let newCompletedIds: string[];
      let pointsChange = 0;

      if (alreadyDone) {
        newCompletedIds = currentCompleted.filter(id => id !== habit.id);
        pointsChange = -habit.points;
      } else {
        newCompletedIds = [...currentCompleted, habit.id];
        pointsChange = habit.points;
      }

      const newLog = {
        ...currentLog,
        completedHabitIds: newCompletedIds,
        totalPoints: Math.max(0, (currentLog.totalPoints || 0) + pointsChange)
      };

      const newLogs = { ...prevLogs, [today]: newLog };
      saveDailyLog(newLog);

      return newLogs;
    });
  };

  // Recalculate stats when logs change, and check for new badges
  useEffect(() => {
     const newStats = calculateStats();
     
     // Detect newly unlocked badges by comparing with ref
     const oldBadges = prevStatsRef.current.badges;
     const newBadges = newStats.badges;
     
     newBadges.forEach(badge => {
         const oldBadge = oldBadges.find(b => b.id === badge.id);
         // If unlocked now but wasn't before (and we have loaded initial stats correctly)
         if (badge.unlocked && !oldBadge?.unlocked && prevStatsRef.current.totalPoints > 0) {
             addToast(`Achievement Unlocked: ${badge.name}!`, 'badge');
         }
     });

     setStats(newStats);
     saveUserStats(newStats);
     prevStatsRef.current = newStats;
  }, [logs]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] max-w-md mx-auto shadow-2xl overflow-hidden relative">
      <Header logsToday={!!logs[today]?.completedHabitIds.length} />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      <main className="h-full">
        {currentView === 'dashboard' && (
          <Dashboard stats={stats} logs={logs} />
        )}
        
        {currentView === 'habits' && (
          <HabitList 
            completedIds={logs[today]?.completedHabitIds || []} 
            toggleHabit={handleToggleHabit}
            date={today}
          />
        )}

        {currentView === 'badges' && (
          <Badges stats={stats} />
        )}
      </main>

      <Navigation currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;