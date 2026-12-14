import React from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { storeSettings, toasts, removeToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container-fixed fixed bottom-5 right-5 z-[250] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-bubble ${toast.type} pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-2xl shadow-xl border backdrop-blur-md transition-all ${
            toast.type === 'success'
              ? 'bg-emerald-950/95 border-emerald-500/40 text-white'
              : toast.type === 'warning'
                ? 'bg-amber-950/95 border-amber-400/50 text-amber-50'
                : 'bg-slate-900/95 border-slate-700 text-white'
          }`}
        >
          <div className="toast-icon mt-0.5 shrink-0 text-amber-400">
            {toast.type === 'success' && <CheckCircle2 size={18} className="text-emerald-400" />}
            {toast.type === 'warning' && <AlertCircle size={18} className="text-amber-400" />}
            {toast.type === 'info' && <Info size={18} className="text-sky-400" />}
          </div>
          <div className="toast-body flex-1 min-w-0">
            <strong className="toast-title block text-xs font-extrabold tracking-wide uppercase opacity-90">{storeSettings.storeName}</strong>
            <p className="toast-message text-xs mt-0.5 leading-snug m-0">{toast.message}</p>
          </div>
          <button
            type="button"
            className="toast-close p-1 rounded-lg hover:bg-white/10 transition-colors shrink-0"
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
