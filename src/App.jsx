import React, { Suspense, lazy } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'

// Code splitting: lazy-load below-the-fold sections
const About      = lazy(() => import('./components/About.jsx'))
const Skills     = lazy(() => import('./components/Skills.jsx'))
const Projects   = lazy(() => import('./components/Projects.jsx'))
const Education  = lazy(() => import('./components/Education.jsx'))
const Contact    = lazy(() => import('./components/Contact.jsx'))
const Footer     = lazy(() => import('./components/Footer.jsx'))

function SectionFallback() {
  return (
    <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="loader" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
