import { create } from 'zustand';
import { cn } from '@/shared/lib/cn';
import styles from './Toast.module.css';

export type ToastTone = 'info' | 'success' | 'danger';
interface ToastItem {
  id: number;
  text: string;
  tone: ToastTone;
}

interface ToastState {
  items: ToastItem[];
  show: (text: string, tone?: ToastTone) => void;
  dismiss: (id: number) => void;
}

let seq = 0;

export const useToastStore = create<ToastState>((set, get) => ({
  items: [],
  show: (text, tone = 'info') => {
    const id = ++seq;
    set((state) => ({ items: [...state.items, { id, text, tone }] }));
    setTimeout(() => get().dismiss(id), 5000);
  },
  dismiss: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
}));

export const toast = {
  info: (text: string) => useToastStore.getState().show(text, 'info'),
  success: (text: string) => useToastStore.getState().show(text, 'success'),
  error: (text: string) => useToastStore.getState().show(text, 'danger'),
};

export function ToastViewport() {
  const items = useToastStore((state) => state.items);
  return (
    <div className={styles.viewport} role="status" aria-live="polite">
      {items.map((item) => (
        <div key={item.id} className={cn(styles.toast, styles[item.tone])}>
          {item.text}
        </div>
      ))}
    </div>
  );
}
