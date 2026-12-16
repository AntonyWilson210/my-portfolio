import { Link } from 'react-router-dom'
import { ArrowRight, Award } from 'lucide-react'
import { useContent } from '../context/content'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { CertificateCard } from '../components/cards/CertificateCard'

export function CertificatesPreview() {
  const { certificates } = useContent()
  const featured = certificates.filter((certificate) => certificate.featured).slice(0, 3)

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="section-pad">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              id="certificates-title"
              eyebrow="Certificates"
              title="Proof of the learning loop."
              description="Selected NPTEL, IIT Bombay Spoken Tutorial and Revamp Academy credentials. Open the full wall to filter and inspect each one."
            />
          </Reveal>
          <Reveal delay={80} className="shrink-0">
            <Link to="/certificates" className="btn btn-secondary">
              <Award className="size-4" aria-hidden="true" />
              View all {certificates.length} certificates
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((certificate, index) => (
            <Reveal key={certificate.slug} delay={index * 70}>
              <CertificateCard certificate={certificate} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-5 text-xs leading-5 text-muted">
            Certificate images are clearly marked preview placeholders until the owner supplies
            scans. Provider, issuer and score details are real; no credential URLs are fabricated.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
