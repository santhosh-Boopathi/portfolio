import { useState } from 'react'
import LoadingScreen from './components/LoadingScreen.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Terminal from './components/Terminal.jsx'
import GithubSection from './components/GithubSection.jsx'
import WhyHireMe from './components/WhyHireMe.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />
      {loaded && <ScrollProgress />}
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Terminal />
        <GithubSection />
        <WhyHireMe />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
