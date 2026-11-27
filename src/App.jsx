import Background from './components/Background.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Services from './components/Services.jsx'
import Pricing from './components/Pricing.jsx'
import WhyMe from './components/WhyMe.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Background />
      <CursorGlow />
      <Nav />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Services />
        <Pricing />
        <WhyMe />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
