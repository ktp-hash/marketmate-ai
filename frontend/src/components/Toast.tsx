import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-md bg-spotlight text-on-spotlight border border-spotlight-border shadow-lg transition-all duration-state-change"
    >
      <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="font-body text-body-medium">{message}</span>
    </div>
  );
}
