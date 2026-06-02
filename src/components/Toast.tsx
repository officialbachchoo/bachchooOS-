import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { FeedbackMessage } from '../types';

interface ToastProps {
  message: FeedbackMessage;
  onClose: (id: string) => void;
  key?: string;
}

export default function Toast({ message, onClose }: ToastProps) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border p-4.5 shadow-lg backdrop-blur-md animate-in slide-in-from-bottom duration-200 z-50 pointer-events-auto w-full max-w-sm ${
        message.type === 'success'
          ? 'bg-emerald-50/90 border-emerald-250 text-emerald-800 dark:bg-emerald-950/90 dark:border-emerald-990/50 dark:text-emerald-400'
          : message.type === 'error'
          ? 'bg-rose-50/90 border-rose-250 text-rose-800 dark:bg-rose-950/90 dark:border-rose-990/50 dark:text-rose-400'
          : 'bg-blue-50/90 border-blue-250 text-blue-800 dark:bg-blue-950/90 dark:border-blue-990/50 dark:text-blue-400'
      }`}
      id={`toast-panel-${message.id}`}
    >
      <div className="flex-shrink-0">
        {message.type === 'success' && <CheckCircle className="h-5 w-5 text-emerald-500" />}
        {message.type === 'error' && <AlertCircle className="h-5 w-5 text-rose-500" />}
        {message.type === 'info' && <Info className="h-5 w-5 text-blue-500" />}
      </div>
      
      <div className="flex-auto text-xs sm:text-sm font-semibold leading-tight">
        {message.text}
      </div>

      <button
        onClick={() => onClose(message.id)}
        className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-250 transition-colors p-0.5 rounded-md hover:bg-black/5"
        aria-label="Dismiss toast"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
