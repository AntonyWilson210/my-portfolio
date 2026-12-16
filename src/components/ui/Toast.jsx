import { useEffect } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(onClose, 8000)
    return () => window.clearTimeout(timer)
  }, [toast, onClose])

  if (!toast) return null
  const isError = toast.tone === 'error'
  const Icon = isError ? AlertCircle : CheckCircle2

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-5 z-[80] mx-auto flex max-w-md items-start gap-3 rounded-2xl border bg-surface p-4 shadow-lift sm:left-auto sm:right-6 sm:mx-0"
      style={{ borderColor: isError ? 'var(--c-danger)' : 'var(--c-primary)' }}
    >
      <Icon
        className={isError ? 'mt-0.5 size-5 shrink-0 text-danger' : 'mt-0.5 size-5 shrink-0 text-primary'}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{toast.title}</p>
        {toast.message ? <p className="mt-1 text-sm leading-5 text-muted">{toast.message}</p> : null}
      </div>
      <button
        type="button"
        onClick={onClose}
        className="icon-btn -mr-1 -mt-1 size-8 shrink-0"
        aria-label="Dismiss notification"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
