import React, { useEffect } from 'react';
import { X, CheckCircle, Award, Info } from 'lucide-react';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'badge' | 'info';
}

interface ToastProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

const ToastContainer: React.FC<ToastProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 flex flex-col gap-2 w-full max-w-sm px-4 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} removeToast={removeToast} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; removeToast: (id: string) => void }> = ({ toast, removeToast }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      removeToast(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, removeToast]);

  const styles = {
    success: { bg: 'bg-emerald-600', icon: CheckCircle },
    badge: { bg: 'bg-amber-500', icon: Award },
    info: { bg: 'bg-blue-600', icon: Info }
  };

  const Style = styles[toast.type];
  const Icon = Style.icon;

  return (
    <div className={`${Style.bg} text-white px-4 py-3 rounded-2xl shadow-xl shadow-black/10 flex items-center gap-3 pointer-events-auto animate-in fade-in slide-in-from-top-5 duration-300`}>
      <Icon size={20} className="shrink-0" />
      <span className="font-medium text-sm flex-1">{toast.message}</span>
      <button onClick={() => removeToast(toast.id)} className="opacity-80 hover:opacity-100 p-1">
        <X size={16} />
      </button>
    </div>
  );
};

export default ToastContainer;