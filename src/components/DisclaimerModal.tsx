import React from 'react';
import { ShieldAlert, CheckCircle2, PhoneCall, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const DisclaimerModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-md animate-fadeIn">
      <div className="glass-card rounded-3xl max-w-md w-full p-6 shadow-2xl border border-white/60 dark:border-white/20 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl glass-pill text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Medical Disclaimer
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Please review before using Vitalis AI
            </p>
          </div>
        </div>

        {/* Disclaimer Text Points */}
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
          <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p>
              <strong>Educational Purpose Only:</strong> Vitalis AI provides general health, fitness, nutrition, and wellness information. It does not provide medical diagnoses or prescriptions.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-teal-500/5 border border-teal-500/10 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
            <p>
              <strong>Consult Professionals:</strong> Always seek advice from a qualified doctor, physician, or licensed healthcare specialist for any symptoms or medical conditions.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-800 dark:text-rose-200 flex items-start gap-2">
            <PhoneCall className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <p>
              <strong>Immediate Emergency:</strong> In case of severe chest pain, extreme dyspnea, heavy bleeding, or loss of consciousness, call <strong>911 / 112</strong> or visit the nearest emergency room immediately.
            </p>
          </div>
        </div>

        {/* Accept Button */}
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-xs shadow-lg shadow-indigo-500/25 hover:scale-[1.02] transition-all"
        >
          I Understand & Agree
        </button>
      </div>
    </div>
  );
};
