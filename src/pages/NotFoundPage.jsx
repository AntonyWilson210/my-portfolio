import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('Page not found — Antony Wilson S')

  return (
    <div className="container-page flex min-h-[62vh] flex-col items-start justify-center py-16">
      <p className="eyebrow">
        <Compass className="size-4" aria-hidden="true" />
        404 · Page not found
      </p>
      <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
        This route has not been built.
      </h1>
      <p className="mt-3 max-w-xl text-muted">
        The page you followed does not exist. Head back to the portfolio or jump straight to the
        project case studies.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Link to="/#home" className="btn btn-primary">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>
        <Link to="/#projects" className="btn btn-secondary">
          View projects
        </Link>
      </div>
    </div>
  )
}
