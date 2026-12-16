import { LoaderCircle } from 'lucide-react'

export function PageLoader({ label = 'Loading page…' }) {
  return (
    <div className="container-page flex min-h-[55vh] flex-col items-center justify-center gap-4 text-muted">
      <LoaderCircle className="size-8 animate-spin text-primary" aria-hidden="true" />
      <p className="text-sm font-medium" role="status" aria-live="polite">
        {label}
      </p>
    </div>
  )
}
