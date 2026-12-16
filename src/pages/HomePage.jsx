import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Skills } from '../sections/Skills'
import { Projects } from '../sections/Projects'
import { Journey } from '../sections/Journey'
import { CertificatesPreview } from '../sections/CertificatesPreview'
import { Contact } from '../sections/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <CertificatesPreview />
      <Contact />
    </>
  )
}
