import { DailyLog, UserStats, Badge } from '../types';
import { BADGES } from '../constants';

const LOGS_KEY = 'ecotrack_logs';
const STATS_KEY = 'ecotrack_stats';

export const getDailyLogs = (): Record<string, DailyLog> => {
  const data = localStorage.getItem(LOGS_KEY);
  return data ? JSON.parse(data) : {};
};

export const saveDailyLog = (log: DailyLog) => {
  const logs = getDailyLogs();
  logs[log.date] = log;
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
};

export const getUserStats = (): UserStats => {
  const data = localStorage.getItem(STATS_KEY);
  if (data) {
    return JSON.parse(data);
  }
  return {
    totalPoints: 0,
    currentStreak: 0,
    badges: BADGES
  };
};

export const saveUserStats = (stats: UserStats) => {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

export const calculateStats = (): UserStats => {
  const logs = getDailyLogs();
  const sortedDates = Object.keys(logs).sort();
  
  let totalPoints = 0;
  let streak = 0;
  
  // Calculate total points
  Object.values(logs).forEach(log => {
    if (log.totalPoints) {
      totalPoints += log.totalPoints;
    }
  });

  // Calculate Streak (Simplified)
  const today = new Date().toISOString().split('T')[0];
  let checkDate = new Date();
  
  while (true) {
    const dateStr = checkDate.toISOString().split('T')[0];
    if (logs[dateStr] && logs[dateStr].completedHabitIds.length > 0) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      if (dateStr !== today) { // If it's today and we haven't done anything yet, don't break streak from yesterday
          break;
      } else {
          checkDate.setDate(checkDate.getDate() - 1);
      }
    }
  }

  // Update badges
  const currentStats = getUserStats();
  const newBadges = currentStats.badges.map(badge => {
    if (!badge.unlocked && totalPoints >= badge.threshold) {
      return { ...badge, unlocked: true };
    }
    return badge;
  });

  const newStats = {
    totalPoints, // This needs to be passed in or calculated from logs
    currentStreak: streak,
    badges: newBadges
  };
  
  return newStats;
};