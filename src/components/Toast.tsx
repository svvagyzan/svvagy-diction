import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center justify-between gap-2.5 rounded-lg border p-3 text-xs shadow-2xl transition-all animate-in slide-in-from-bottom-3 ${
            t.type === 'success'
              ? 'border-emerald-900 bg-[#0d1612] text-emerald-300'
              : t.type === 'error'
              ? 'border-red-900 bg-[#160d0d] text-red-300'
              : 'border-[#262626] bg-[#121212] text-gray-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {t.type === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
            {t.type === 'error' && <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />}
            {t.type === 'info' && <Info className="h-4 w-4 text-blue-400 shrink-0" />}
            <span className="font-medium">{t.message}</span>
          </div>
          <button
            onClick={() => onDismiss(t.id)}
            className="rounded p-1 text-gray-500 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};