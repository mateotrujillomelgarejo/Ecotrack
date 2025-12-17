import { Category, Habit, Badge } from './types';
import { Leaf, Bike, Zap, Droplet, Trash2, ShoppingBag, Coffee, Sun } from 'lucide-react';

export const HABITS: Habit[] = [
  { id: 'h1', name: 'Bike/Walk to Work', points: 20, category: Category.TRANSPORT, iconName: 'Bike' },
  { id: 'h2', name: 'Used Public Transit', points: 10, category: Category.TRANSPORT, iconName: 'Bus' },
  { id: 'h3', name: 'Turned off unused lights', points: 5, category: Category.ENERGY, iconName: 'Zap' },
  { id: 'h4', name: 'Short Shower (<5 min)', points: 15, category: Category.WATER, iconName: 'Droplet' },
  { id: 'h5', name: 'Recycled correctly', points: 10, category: Category.WASTE, iconName: 'Trash2' },
  { id: 'h6', name: 'Used reusable bag', points: 5, category: Category.WASTE, iconName: 'ShoppingBag' },
  { id: 'h7', name: 'Plant-based meal', points: 25, category: Category.LIFESTYLE, iconName: 'Leaf' },
  { id: 'h8', name: 'No single-use plastics', points: 15, category: Category.WASTE, iconName: 'Coffee' },
  { id: 'h9', name: 'Air dried clothes', points: 20, category: Category.ENERGY, iconName: 'Sun' },
];

export const BADGES: Badge[] = [
  { id: 'b1', name: 'Sprout', description: 'Earn your first 50 points', iconName: 'Sprout', unlocked: false, threshold: 50 },
  { id: 'b2', name: 'Tree Hugger', description: 'Earn 200 points', iconName: 'Tree', unlocked: false, threshold: 200 },
  { id: 'b3', name: 'Planet Guardian', description: 'Earn 1000 points', iconName: 'Shield', unlocked: false, threshold: 1000 },
  { id: 'b4', name: 'Eco Warrior', description: 'Earn 5000 points', iconName: 'Sword', unlocked: false, threshold: 5000 },
];
