import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { CheckCircle2, Info } from 'lucide-react'

type ToastKind = 'success' | 'info'
interface ToastState {
  id: number
  message: string
  kind: ToastKind
}

const ToastContext = createContext<(message: string, kind?: ToastKind) => void>(() => {})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const show = useCallback((message: string, kind: ToastKind = 'success') => {
    window.clearTimeout(timer.current)
    setToast({ id: Date.now(), message, kind })
    timer.current = window.setTimeout(() => setToast(null), 3200)
  }, [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[100]">
        {toast && (
          <div
            key={toast.id}
            className="glass-strong absolute left-1/2 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full px-4 py-2.5 text-sm text-fg shadow-lift"
            style={{ animation: 'toast-in 260ms ease-out both' }}
          >
            {toast.kind === 'success' ? (
              <CheckCircle2 className="size-4 shrink-0 text-accent-fg" aria-hidden />
            ) : (
              <Info className="size-4 shrink-0 text-accent-fg" aria-hidden />
            )}
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
