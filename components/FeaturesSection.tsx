'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3C8 3 3 8 3 14s5 11 11 11 11-5 11-11S20 3 14 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M14 8v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Always-On Display',
    headline: 'See more, miss nothing.',
    body: 'A micro-LED panel that adapts from 1 Hz in ambient mode to 60 Hz during activity — consuming 40% less power than the competition.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 5a9 9 0 1 0 0 18A9 9 0 0 0 14 5Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 10v4m0 0 3 3m-3-3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Biometric Precision',
    headline: 'Health at a glance.',
    body: 'Continuous ECG, blood-oxygen saturation, skin temperature, and stress index — all measured simultaneously with clinical-grade accuracy.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="7" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 12l3 3 7-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Titanium Build',
    headline: 'Engineered for extremes.',
    body: 'Aerospace-grade Grade 5 Titanium case with sapphire crystal glass. Rated to 100m depth. Ready for anything your day demands.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4v4m0 12v4M4 14h4m12 0h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: '7-Day Battery',
    headline: 'Power that keeps up.',
    body: 'Adaptive charging paired with an intelligent power-management chip delivers 7 days of all-day use or 24 hours of GPS tracking.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 23c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'AI Companion',
    headline: 'Your wrist. Your AI.',
    body: 'An on-device model learns your rhythms, anticipates your needs, and surfaces insights without ever sending personal data to the cloud.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 14h18M5 9h18M5 19h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Open Ecosystem',
    headline: 'Works with everything.',
    body: 'Native integration with iOS, Android, and Windows. 200+ supported apps at launch. Our open SDK lets developers build directly on AEVUM.',
  },
]

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl bg-aevum-card border border-white/[0.06] p-8 flex flex-col gap-5 card-glow transition-all duration-500 cursor-default"
    >
      {/* Icon */}
      <div className="w-11 h-11 rounded-xl bg-aevum-accent/10 text-aevum-accent flex items-center justify-center">
        {feature.icon}
      </div>

      {/* Label */}
      <p className="text-[10px] tracking-[0.3em] text-aevum-muted uppercase">{feature.label}</p>

      {/* Headline */}
      <h3 className="text-xl font-semibold text-white leading-snug">{feature.headline}</h3>

      {/* Body */}
      <p className="text-sm text-white/45 leading-relaxed">{feature.body}</p>

      {/* Hover accent bar */}
      <div className="absolute bottom-0 left-8 right-8 h-[1px] bg-aevum-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
    </motion.div>
  )
}

export default function FeaturesSection() {
  const headRef = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-15% 0px' })

  return (
    <section id="features" className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div ref={headRef} className="mb-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[10px] tracking-[0.4em] text-aevum-muted uppercase mb-4"
          >
            Why AEVUM
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-extralight text-gradient tracking-tight"
          >
            Built different.
            <br />
            Built better.
          </motion.h2>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <FeatureCard key={f.label} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
