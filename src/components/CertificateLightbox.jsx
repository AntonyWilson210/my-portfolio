import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react'
import { useFocusTrap, useScrollLock } from '../hooks/useModal'

export function CertificateLightbox({ certificate, onClose, onPrev, onNext, index, total }) {
  const dialogRef = useRef(null)
  useFocusTrap(dialogRef, true)
  useScrollLock(true)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
      if (event.key === 'ArrowLeft' && onPrev) onPrev()
      if (event.key === 'ArrowRight' && onNext) onNext()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose, onPrev, onNext])

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-lightbox-title"
        aria-describedby="certificate-lightbox-meta"
        className="relative flex max-h-[min(92dvh,56rem)] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-2xl"
        tabIndex={-1}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Certificate preview</p>
          <div className="flex items-center gap-1">
            {total > 1 ? (
              <>
                <button
                  type="button"
                  className="icon-btn size-9"
                  onClick={onPrev}
                  aria-label="Previous certificate"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <span className="min-w-10 text-center text-xs tabular-nums text-muted">
                  {index + 1} / {total}
                </span>
                <button
                  type="button"
                  className="icon-btn size-9"
                  onClick={onNext}
                  aria-label="Next certificate"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
            <button
              type="button"
              className="icon-btn ml-1 size-9"
              onClick={onClose}
              aria-label="Close certificate preview"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[1.25fr_1fr]">
          <div className="flex items-center justify-center bg-slate-100 p-3 dark:bg-slate-950/60 sm:p-6">
            <img
              src={certificate.imageUrl}
              alt={certificate.imageAlt}
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
              className="h-auto max-h-[52dvh] w-full rounded-xl border border-slate-900/10 object-contain shadow-sm"
            />
          </div>

          <div className="flex flex-col p-5 sm:p-7">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {certificate.provider}
              </p>
              <h2
                id="certificate-lightbox-title"
                className="mt-2 text-xl font-bold tracking-[-0.02em] sm:text-2xl"
              >
                {certificate.title}
              </h2>
              <p id="certificate-lightbox-meta" className="mt-2 text-sm text-muted">
                Issued by {certificate.issuer} · {certificate.period}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-line bg-surface-2/70 p-3">
                  <dt className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                    Year
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">{certificate.year}</dd>
                </div>
                <div className="rounded-2xl border border-line bg-surface-2/70 p-3">
                  <dt className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                    Score
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-ink">
                    {certificate.score ?? 'Not supplied'}
                    {certificate.distinction ? (
                      <span className="chip chip-primary py-0.5">
                        <BadgeCheck className="size-3" aria-hidden="true" />
                        {certificate.distinction}
                      </span>
                    ) : null}
                  </dd>
                </div>
              </dl>

              {certificate.placeholder ? (
                <p className="mt-4 flex items-start gap-2 rounded-2xl border border-warning/30 bg-warning/10 p-3 text-xs leading-5 text-muted">
                  <FileText className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                  This is a clearly marked preview placeholder. The certificate file and scan have
                  not been supplied yet.
                </p>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              {certificate.credentialUrl ? (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary flex-1"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Verify credential
                </a>
              ) : null}
              {certificate.fileUrl ? (
                <a
                  href={certificate.fileUrl}
                  download
                  className="btn btn-primary flex-1"
                  aria-label={`Download ${certificate.title} certificate`}
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download
                </a>
              ) : (
                <p className="flex w-full items-center gap-2 rounded-2xl border border-line bg-surface-2/60 px-4 py-3 text-xs text-muted">
                  <Download className="size-4 shrink-0" aria-hidden="true" />
                  Certificate file pending — add the PDF or image to enable download.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
