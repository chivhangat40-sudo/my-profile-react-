import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FeatureCarousel } from './ui/animated-feature-carousel'
import PremiumToggle from './ui/bouncy-toggle'
import { SignIn1 } from './ui/modern-stunning-sign-in'
import aboutImage from '@/assets/images/IMG-20250831-WA0015.jpg'
import journeyImg from '@/assets/images/thug.jpg'
export default function About() {
  function LazySceneOverlay() {
    const [SceneComp, setSceneComp] = useState(null)
    useEffect(() => {
      let cancelled = false
      import('./ui/hero-section')
        .then((mod) => {
          if (cancelled) return
          const Comp = mod?.default || mod?.Scene || null
          setSceneComp(() => Comp)
        })
        .catch(() => {
          if (cancelled) return
          setSceneComp(() => null)
        })
      return () => {
        cancelled = true
      }
    }, [])
    if (!SceneComp) return null
    const Comp = SceneComp
    return (
      <div className="absolute inset-0 opacity-90 pointer-events-none">
        <Comp />
      </div>
    )
  }
  const [showCaptions, setShowCaptions] = useState(true)
  const [showSignUp, setShowSignUp] = useState(false)
  return (
    <section id="about" className="relative py-16 md:py-20 overflow-hidden bg-black text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto rounded-2xl p-8 mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="pr-2">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-cyan-300 to-violet-400">
                About Me — Trevour T. Chivhanga
              </h2>
              <p className="text-lg text-neutral-300 leading-relaxed mb-4">
                I craft accessible, high-performance interfaces using React and Tailwind. My journey began with curiosity — building small
                websites and growing into real client work where design and engineering meet. I focus on clarity, usability, and
                shipping polished products.
              </p>
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="inline-block rounded-full bg-white/6 px-3 py-1 text-sm text-white/90">Creative Designer</span>
                <span className="inline-block rounded-full bg-white/6 px-3 py-1 text-sm text-white/90">Frontend Engineer</span>
                <span className="inline-block rounded-full bg-white/6 px-3 py-1 text-sm text-white/90">Accessible UI</span>
                <span className="inline-block rounded-full bg-white/6 px-3 py-1 text-sm text-white/90">Mentor</span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="p-4 rounded-lg bg-white/3 border border-white/6">
                  <h4 className="text-sm text-white/90 font-semibold">Role</h4>
                  <p className="text-sm text-neutral-300 mt-1">Creative Designer & Frontend Engineer</p>
                </div>
                <div className="p-4 rounded-lg bg-white/3 border border-white/6">
                  <h4 className="text-sm text-white/90 font-semibold">Location</h4>
                  <p className="text-sm text-neutral-300 mt-1">Bindura, Zimbabwe</p>
                </div>
                <div className="p-4 rounded-lg bg-white/3 border border-white/6">
                  <h4 className="text-sm text-white/90 font-semibold">Expertise</h4>
                  <p className="text-sm text-neutral-300 mt-1">React, Tailwind, Design Systems</p>
                </div>
                <div className="p-4 rounded-lg bg-white/3 border border-white/6">
                  <h4 className="text-sm text-white/90 font-semibold">Contact</h4>
                  <p className="text-sm text-neutral-300 mt-1">chivhangat40@gmail.com</p>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <a href="#projects" className="inline-block rounded-lg bg-violet-500/80 px-4 py-2 text-sm text-black font-semibold hover:opacity-95">See projects</a>
                <a href="#contact" className="inline-block rounded-lg border border-white/8 px-4 py-2 text-sm text-white hover:bg-white/5">Get in touch</a>
              </div>
            </div>
            <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden border border-white/6 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
              <img
                src={aboutImage}
                alt="Trevour Chivhanga - Profile" 
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
          </div>
        </motion.div>
        {}
        <div className="max-w-4xl mx-auto mt-8">
          <div className="p-6 rounded-2xl bg-gradient-to-b from-[#050508]/70 to-[#081014]/60 border border-white/6">
            <h3 className="text-xl font-semibold mb-4">My Journey</h3>
            <FeatureCarousel
              image={{
                step1img1: journeyImg,
                step1img2: aboutImage,
                step2img1: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
                step2img2: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
                step3img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981d?auto=format&fit=crop&w=1200&q=80',
                step4img: 'https://images.unsplash.com/photo-1529676468690-1b51a24d07a8?auto=format&fit=crop&w=1200&q=80',
                alt: "Trevour's journey",
              }}
              showCaptions={showCaptions}
            />
          </div>
        </div>
        <div className="relative mt-12 pt-8 border-t border-white/10">
          <div className="text-center mb-6">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">Based in Africa</h3>
            <p className="text-neutral-400">Working with clients and teams from around the world, rooted in Zimbabwe</p>
          </div>
          <div className="flex items-center justify-center gap-6 flex-wrap text-neutral-400">
            <div className="text-center">
              <p className="text-violet-300 font-semibold">Region</p>
              <p className="text-slate-400 text-sm">Southern Africa</p>
            </div>
            <div className="text-center">
              <p className="text-violet-300 font-semibold">Worldwide</p>
              <p className="text-slate-400 text-sm">Clients across the globe</p>
            </div>
          </div>
        </div>
      </div>
      <div className="fixed right-6 bottom-6 z-50">
        <div className="bg-black/60 border border-white/8 rounded-full p-3 shadow-lg backdrop-blur-sm">
          <PremiumToggle checked={showCaptions} onChange={(v) => setShowCaptions(!!v)} label="Timeline" />
        </div>
      </div>
      {}
      <div className="fixed left-6 bottom-6 z-50">
        <button
          onClick={() => setShowSignUp(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg hover:brightness-105 transition"
        >
          Sign up
        </button>
      </div>
      {}
      {showSignUp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setShowSignUp(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md p-4" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowSignUp(false)}
              className="absolute -top-3 -right-3 bg-white/10 text-white rounded-full w-8 h-8 flex items-center justify-center"
              aria-label="Close sign up"
            >
              ×
            </button>
            <div className="rounded-xl overflow-hidden">
              <SignIn1 />
            </div>
          </div>
        </div>
      )}
      {}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-40 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-t from-violet-600/5 to-transparent blur-3xl pointer-events-none"></div>
      </div>
    </section>
  )
}