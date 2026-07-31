import React from 'react';
import { X, AlertTriangle, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';

// ── Generic Modal ──────────────────────────────────────────────────────────
export const Modal: React.FC<{
  title: string;
  icon?: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
  maxW?: string;
}> = ({ title, icon, onClose, children, maxW = 'max-w-2xl' }) => (
  <div
    className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
    onClick={e => { if (e.target === e.currentTarget) onClose(); }}
  >
    <div className={`w-full ${maxW} max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl`}>
      <div className="flex items-center justify-between p-6 border-b border-slate-800 sticky top-0 bg-slate-900 rounded-t-3xl z-10">
        <h3 className="text-lg font-black text-white flex items-center gap-2">{icon}{title}</h3>
        <button onClick={onClose} className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 transition-all">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
);

// ── Confirm Delete Modal ───────────────────────────────────────────────────
export const ConfirmModal: React.FC<{
  title: string;
  message: string;
  onConfirm: () => void;
  onClose: () => void;
  loading?: boolean;
}> = ({ title, message, onConfirm, onClose, loading }) => (
  <div
    className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
    onClick={e => { if (e.target === e.currentTarget) onClose(); }}
  >
    <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-red-500/30 shadow-2xl p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-red-400" />
        </div>
        <div>
          <h3 className="font-black text-white text-base">{title}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{message}</p>
        </div>
      </div>
      <div className="flex gap-3">
        <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all">
          Bekor qilish
        </button>
        <button
          onClick={onConfirm}
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-red-500/20 transition-all"
        >
          <Trash2 className="w-4 h-4" />
          {loading ? "O'chirilmoqda..." : "O'chirish"}
        </button>
      </div>
    </div>
  </div>
);

// ── Action Confirm Modal (General purpose with customizable colors) ───────────
export const ActionConfirmModal: React.FC<{
  title: string;
  message: string;
  confirmText: string;
  icon?: React.ReactNode;
  confirmVariant?: 'danger' | 'warning' | 'success';
  onConfirm: () => void;
  onClose: () => void;
  loading?: boolean;
}> = ({ title, message, confirmText, icon, confirmVariant = 'warning', onConfirm, onClose, loading }) => {
  const btnStyle = confirmVariant === 'danger'
    ? 'bg-red-500 hover:bg-red-400 text-white shadow-red-500/20'
    : confirmVariant === 'success'
    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
    : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20';

  const iconBoxStyle = confirmVariant === 'danger'
    ? 'bg-red-500/10 border-red-500/20'
    : confirmVariant === 'success'
    ? 'bg-emerald-500/10 border-emerald-500/20'
    : 'bg-amber-500/10 border-amber-500/20';

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 space-y-5">
        <div className="flex items-center gap-3">
          {icon && (
            <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 ${iconBoxStyle}`}>
              {icon}
            </div>
          )}
          <div>
            <h3 className="font-black text-white text-base">{title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{message}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all"
          >
            Bekor qilish
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs shadow-lg transition-all disabled:opacity-50 ${btnStyle}`}
          >
            {loading ? "Bajarilmoqda..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Message Banner ─────────────────────────────────────────────────────────
export const MsgBanner: React.FC<{ type: 'success' | 'error'; text: string; onClose: () => void }> = ({ type, text, onClose }) => (
  <div className={`p-4 rounded-2xl border text-xs font-semibold flex items-center justify-between ${
    type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
    <span className="flex items-center gap-2">
      {type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}{text}
    </span>
    <button onClick={onClose}><X className="w-4 h-4" /></button>
  </div>
);
