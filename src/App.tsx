import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Navbar } from './components/Navbar'
import { ProjectModal } from './components/ProjectModal'
import { findProject } from './data/projects'
import { useHashProject } from './hooks/useHashProject'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Stack } from './sections/Stack'
import { Timeline } from './sections/Timeline'

export default function App() {
  const { slug, close } = useHashProject()
  const project = findProject(slug)

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a
          href="#conteudo"
          className="absolute -top-16 left-4 z-50 rounded-[10px] bg-violet px-4 py-2.5 font-bold text-on-violet no-underline focus:top-3 hover:text-on-violet"
        >
          Pular para o conteúdo
        </a>
        <Navbar />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Stack />
          <Projects />
          <Timeline />
          <Contact />
        </main>
        <Footer />
        <AnimatePresence>
          {project?.detail && (
            <ProjectModal key={project.slug} project={{ ...project, detail: project.detail }} onClose={close} />
          )}
        </AnimatePresence>
      </LazyMotion>
    </MotionConfig>
  )
}
