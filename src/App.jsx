import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ContentProvider } from './context/ContentProvider'
import { ErrorBoundary } from './components/ErrorBoundary'
import { ScrollManager } from './components/layout/ScrollManager'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { PageLoader } from './components/ui/PageLoader'
import HomePage from './pages/HomePage'

const CertificatesPage = lazy(() => import('./pages/CertificatesPage'))
const ProjectCaseStudyPage = lazy(() => import('./pages/ProjectCaseStudyPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <BrowserRouter>
      <ContentProvider>
        <ScrollManager />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="flex min-h-dvh flex-col">
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/certificates" element={<CertificatesPage />} />
                  <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </ContentProvider>
    </BrowserRouter>
  )
}
