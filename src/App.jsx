import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom'
import { Header } from './components/ui/header-3';
import { HeroGeometric } from './components/ui/shape-landing-hero';
import Hero from './components/ui/animated-hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/ui/footer-section';
import Login from './components/Login';
import { Demo } from './components/ui/demo';
import Loader from './components/Loader';
import './App.css';
import AssistantPopup from './components/ui/assistant-popup';
function App() {
  const [showLogin, setShowLogin] = useState(false)
  const [showSignDemo, setShowSignDemo] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const location = useLocation()
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    const path = location.pathname === '/' ? 'hero' : location.pathname.replace(/^\//, '')
    const el = document.getElementById(path)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location])
  return (
    <>
      {isLoading && <Loader />}
      <div className="w-full bg-[#0a0a0f] text-white">
        <Header onLoginClick={() => setShowLogin(true)} onDemoSignClick={() => setShowSignDemo(true)} />
        <HeroGeometric
          badge="Creative Designer"
          title1="Trevour T."
          title2="Chivhanga"
          description="Crafting beautiful digital experiences with code and design. Based in Bindura, Zimbabwe."
        />
        <section id="hero">
          <Hero />
        </section>
        <About />
        <Skills />
        <Projects />
        <Testimonials />
        <Contact />
        <Footer />
        {/* Ludo Game Demo Link */}
        <div className="flex justify-center my-8">
          <a
            href="https://trevourtchivhanga.sigmasystems.co.zw/projects/ludo-game-javascript/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center h-12 px-6 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform text-lg"
          >
            Play Ludo Game Demo
          </a>
        </div>
        {showLogin && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => setShowLogin(false)}
            >
              <div
                className="relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowLogin(false)}
                  className="absolute -top-10 right-0 text-white hover:text-red-400 transition text-2xl font-bold hover:scale-110"
                  title="Close"
                >
                  ✕
                </button>
                <Login />
              </div>
            </div>
          )}
          {}
        {showSignDemo && (
          <div
            >
              <div
                className="relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowLogin(false)}
                  className="absolute -top-10 right-0 text-white hover:text-red-400 transition text-2xl font-bold hover:scale-110"
                  title="Close"
                >
                  ✕
                </button>
                <Login />
              </div>
            </div>
        )}
        {showSignDemo && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => setShowSignDemo(false)}
          >
            <div
              className="relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowSignDemo(false)}
                className="absolute -top-10 right-0 text-white hover:text-red-400 transition text-2xl font-bold hover:scale-110"
                title="Close"
              >
                ✕
              </button>
              <Demo />
            </div>
          </div>
        )}
        <AssistantPopup />
      </div>
    </>
  )
}

export default App;