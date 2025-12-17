import React, { useState, useEffect } from 'react';
import { Leaf, Bell, BellRing } from 'lucide-react';

interface HeaderProps {
    logsToday?: boolean;
}

const Header: React.FC<HeaderProps> = ({ logsToday = false }) => {
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (!('Notification' in window)) {
      alert("Browser does not support notifications");
      return;
    }
    const result = await Notification.requestPermission();
    setPermission(result);
    if (result === 'granted') {
       new Notification("EcoTrack", { body: "Notifications enabled! We'll help you stay green." });
    }
  };

  // Smart Reminder: If enabled and nothing logged today, remind shortly after opening
  useEffect(() => {
     if (permission === 'granted' && !logsToday) {
         const reminded = sessionStorage.getItem('eco_reminded');
         if (!reminded) {
             const timer = setTimeout(() => {
                 new Notification("Log your habits!", { body: "You haven't recorded any eco-actions today yet." });
                 sessionStorage.setItem('eco_reminded', 'true');
             }, 10000); // 10 seconds after load
             return () => clearTimeout(timer);
         }
     }
  }, [permission, logsToday]);

  return (
    <header className="bg-white px-6 py-4 flex items-center justify-between sticky top-0 z-10 border-b border-gray-100/50 backdrop-blur-md bg-white/80">
      <div className="flex items-center gap-2">
        <div className="bg-emerald-500 p-2 rounded-xl">
            <Leaf className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">EcoTrack</h1>
      </div>
      
      <div className="flex items-center gap-3">
         <button 
           onClick={requestPermission}
           className={`p-2 rounded-full transition-colors ${permission === 'granted' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-50 text-gray-400'}`}
         >
            {permission === 'granted' ? <BellRing size={20} /> : <Bell size={20} />}
         </button>
      </div>
    </header>
  );
};

export default Header;