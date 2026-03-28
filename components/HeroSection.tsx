'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { scrollState } from '@/lib/scrollState'

const WatchScene = dynamic(() => import('./WatchScene'), {
  ssr: false,
  loading: () => <div style={{ position: 'absolute', inset: 0, background: '#000' }} />,
})

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      scrollState.progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={sectionRef} className="relative h-[220vh]" id="design">
      <div className="sticky top-0 h-screen w-full" style={{ overflow: 'hidden' }}>

        {/* ── Full-screen 3D canvas ──────────────────────────────────────── */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <WatchScene />
        </div>

        {/* ── Top text: brand intro ──────────────────────────────────────── */}
        <div
          style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, pointerEvents: 'none' }}
          className="flex flex-col items-center pt-24"
        >
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[10px] tracking-[0.5em] text-white/40 uppercase mb-3"
          >
            Introducing
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl font-extralight tracking-[0.22em] text-white"
          >
            AEVUM
          </motion.h1>
        </div>

        {/* ── Bottom text: tagline + hint ────────────────────────────────── */}
        <div
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10, pointerEvents: 'none' }}
          className="flex flex-col items-center pb-12 gap-3"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-xl text-white/50 font-light tracking-[0.12em]"
          >
            Time, Reimagined.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="text-[11px] text-white/30 tracking-widest font-light"
          >
            Drag to rotate · Scroll to explore
          </motion.p>

          {/* Scroll arrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="flex flex-col items-center gap-1 mt-2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
            />
            <span className="text-[9px] tracking-[0.3em] text-white/25 uppercase">Scroll</span>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
