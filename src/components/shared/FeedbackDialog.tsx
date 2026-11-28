import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { ModalShell } from './ModalShell';

export type FeedbackType = 'success' | 'error' | 'info' | 'warning';

interface FeedbackDialogProps {
  open: boolean;
  type: FeedbackType;
  title?: string;
  message: string;
  onClose: () => void;
}

const config: Record<FeedbackType, { icon: React.ReactNode; title: string; accent: string; button: string }> = {
  success: {
    icon: <CheckCircle2 className="h-6 w-6 text-emerald-600" />,
    title: 'Berhasil',
    accent: 'bg-emerald-50 border-emerald-200',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  error: {
    icon: <AlertCircle className="h-6 w-6 text-rose-600" />,
    title: 'Gagal',
    accent: 'bg-rose-50 border-rose-200',
    button: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  info: {
    icon: <Info className="h-6 w-6 text-blue-600" />,
    title: 'Informasi',
    accent: 'bg-blue-50 border-blue-200',
    button: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  warning: {
    icon: <AlertTriangle className="h-6 w-6 text-amber-600" />,
    title: 'Perhatian',
    accent: 'bg-amber-50 border-amber-200',
    button: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
};

export const FeedbackDialog: React.FC<FeedbackDialogProps> = ({ open, type, title, message, onClose }) => {
  const c = config[type];
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={title ?? c.title}
      widthClass="max-w-md"
      footer={
        <div className="flex justify-end">
          <button type="button" onClick={onClose} className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${c.button}`}>
            OK
          </button>
        </div>
      }
    >
      <div className={`flex items-start gap-3 rounded-lg border p-3 ${c.accent}`}>
        <div className="shrink-0 mt-0.5">{c.icon}</div>
        <p className="text-sm text-slate-800 whitespace-pre-wrap">{message}</p>
      </div>
    </ModalShell>
  );
};
