import { Link } from 'react-router-dom'
import { BadgeCheck, Eye, FileImage } from 'lucide-react'

const content = (certificate, meta) => (
  <>
    <div className="relative overflow-hidden bg-surface-2">
      <img
        src={certificate.imageUrl}
        alt={certificate.imageAlt}
        width="1200"
        height="900"
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.025]"
      />
      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur">
        <FileImage className="size-3" aria-hidden="true" />
        Preview
      </span>
      {certificate.score ? (
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-900 shadow-sm">
          {certificate.distinction ? `${certificate.distinction} · ` : ''}
          {certificate.score}
        </span>
      ) : null}
    </div>
    <div className="p-4 sm:p-5">
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-primary">
        {certificate.provider}
      </p>
      <h3 className="mt-1.5 line-clamp-2 text-[0.98rem] font-bold leading-6 tracking-[-0.01em] text-ink">
        {certificate.title}
      </h3>
      <p className="mt-1 text-xs leading-5 text-muted">
        {certificate.issuer} · {certificate.period}
      </p>
      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
        {meta.onOpen ? (
          <>
            <Eye className="size-3.5" aria-hidden="true" />
            Open certificate
          </>
        ) : (
          <>
            <BadgeCheck className="size-3.5" aria-hidden="true" />
            View all certificates
          </>
        )}
      </span>
    </div>
  </>
)

export function CertificateCard({ certificate, onOpen }) {
  if (onOpen) {
    return (
      <button
        type="button"
        onClick={() => onOpen(certificate)}
        className="card card-hover group block w-full overflow-hidden text-left"
      >
        {content(certificate, { onOpen: true })}
      </button>
    )
  }

  return (
    <Link
      to="/certificates"
      className="card card-hover group block overflow-hidden"
    >
      {content(certificate, { onOpen: false })}
    </Link>
  )
}
