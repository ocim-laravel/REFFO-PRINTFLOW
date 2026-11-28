import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useUiSettings } from './UiSettingsContext';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  widthClass?: string;
  closeOnBackdrop?: boolean;
}

export const ModalShell: React.FC<ModalShellProps> = ({
  open,
  onClose,
  title,
  children,
  footer,
  widthClass = 'max-w-lg',
  closeOnBackdrop,
}) => {
  const ui = useUiSettings();
  const allowBackdropClose = closeOnBackdrop ?? ui.modal_close_on_backdrop;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 overflow-y-auto"
      onMouseDown={(e) => {
        if (allowBackdropClose && e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`w-full ${widthClass} rounded-xl bg-white border border-slate-200 shadow-2xl my-8`} role="dialog" aria-modal="true">
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-200">
          <div className="min-w-0">{typeof title === 'string' ? <h3 className="text-base font-semibold text-slate-900">{title}</h3> : title}</div>
          <button type="button" onClick={onClose} className="shrink-0 rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer" aria-label="Tutup">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer ? <div className="px-5 py-4 border-t border-slate-200 bg-slate-50 rounded-b-xl">{footer}</div> : null}
      </div>
    </div>
  );
};
