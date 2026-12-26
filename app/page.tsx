import Navigation from '@/components/new/Navigation'
import Hero from '@/components/new/Hero'
import About from '@/components/new/About'
import Skills from '@/components/new/Skills'
import Projects from '@/components/new/Projects'
import OpenSource from '@/components/new/OpenSource'
import Experience from '@/components/new/Experience'
import Achievements from '@/components/new/Achievements'
import Contact from '@/components/new/Contact'
import Footer from '@/components/new/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="w-full overflow-hidden">
        <Hero />
        <div className="relative z-10 bg-bg-primary">
          <About />
          <Skills />
          <Projects />
          <OpenSource />
          <Experience />
          <Achievements />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  )
}
