import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Award, ChevronRight, FileText } from 'lucide-react'
import { useContent } from '../context/content'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { Reveal } from '../components/Reveal'
import { FilterTabs } from '../components/ui/FilterTabs'
import { CertificateCard } from '../components/cards/CertificateCard'
import { CertificateLightbox } from '../components/CertificateLightbox'

const PROVIDERS = [
  { key: 'all', label: 'All' },
  { key: 'NPTEL', label: 'NPTEL' },
  { key: 'IIT Bombay', label: 'IIT Bombay' },
  { key: 'Revamp Academy', label: 'Revamp Academy' },
]

export default function CertificatesPage() {
  useDocumentTitle('Certificates — Antony Wilson S')
  const { certificates } = useContent()
  const [filter, setFilter] = useState('all')
  const [activeSlug, setActiveSlug] = useState(null)

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? certificates
        : certificates.filter((certificate) => certificate.provider === filter),
    [certificates, filter],
  )

  const options = PROVIDERS.map((provider) => ({
    ...provider,
    count:
      provider.key === 'all'
        ? certificates.length
        : certificates.filter((certificate) => certificate.provider === provider.key).length,
  }))

  const activeIndex = filtered.findIndex((certificate) => certificate.slug === activeSlug)
  const activeCertificate = activeIndex >= 0 ? filtered[activeIndex] : null

  useEffect(() => {
    if (activeSlug && activeIndex === -1) setActiveSlug(null)
  }, [activeSlug, activeIndex])

  const showPrev = () => {
    if (filtered.length < 2) return
    const next = (activeIndex - 1 + filtered.length) % filtered.length
    setActiveSlug(filtered[next].slug)
  }

  const showNext = () => {
    if (filtered.length < 2) return
    const next = (activeIndex + 1) % filtered.length
    setActiveSlug(filtered[next].slug)
  }

  return (
    <>
      <div className="container-page pb-16 pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-muted">
          <Link to="/#home" className="transition hover:text-primary">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-ink">
            Certificates
          </span>
        </nav>

        <Reveal>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">
                <Award className="size-4" aria-hidden="true" />
                Certificate wall
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                Credentials, with context.
              </h1>
              <p className="mt-4 text-[0.97rem] leading-7 text-muted sm:text-base">
               Certifications and conference credentials from NPTEL, Revamp Academy, and NCIICAIT 2K25. Filter by issuer or click any card to inspect the full certificate.
              </p>
            </div>
            <Link to="/#certificates" className="btn btn-secondary self-start lg:self-auto">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to portfolio
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterTabs
            options={options}
            value={filter}
            onChange={(next) => {
              setFilter(next)
              setActiveSlug(null)
            }}
            ariaLabel="Filter certificates by provider"
          />
          <p className="text-xs font-medium text-muted" aria-live="polite">
            Showing {filtered.length} of {certificates.length} certificates
          </p>
        </div>

        <h2 className="sr-only">Certificate previews</h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((certificate, index) => (
            <Reveal key={certificate.slug} delay={index * 60}>
              <CertificateCard certificate={certificate} onOpen={() => setActiveSlug(certificate.slug)} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-surface/70 p-4 text-xs leading-5 text-muted">
          <FileText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            Certificate scans and verification URLs have not been supplied, so every preview is a
            clearly marked placeholder. Download and verify actions appear as soon as real files
            are added to the content data.
          </p>
        </div>
      </div>

      {activeCertificate ? (
        <CertificateLightbox
          certificate={activeCertificate}
          index={activeIndex}
          total={filtered.length}
          onClose={() => setActiveSlug(null)}
          onPrev={showPrev}
          onNext={showNext}
        />
      ) : null}
    </>
  )
}
