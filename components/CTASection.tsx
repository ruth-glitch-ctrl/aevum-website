'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function CTASection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    // Placeholder — wire up to your backend or email service later
    await new Promise((r) => setTimeout(r, 900))
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <section
      ref={ref}
      id="discover"
      className="relative py-40 px-6 overflow-hidden bg-black border-t border-white/[0.05]"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aevum-accent/40 to-transparent" />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, #3A6FF8 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[10px] tracking-[0.4em] text-aevum-muted uppercase mb-6"
        >
          Coming Soon
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl font-extralight text-gradient tracking-tight mb-6 leading-tight"
        >
          Be the first
          <br />
          to own one.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-base md:text-lg text-white/40 font-light leading-relaxed mb-12 max-w-lg mx-auto"
        >
          Reserve your AEVUM today. Early access members receive exclusive pricing and a
          personalised unboxing experience.
        </motion.p>

        {/* Email form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-aevum-accent/15 flex items-center justify-center mb-2">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M5 11.5l4.5 4.5 7.5-9" stroke="#3A6FF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-white font-medium">You&apos;re on the list.</p>
              <p className="text-sm text-white/40">We&apos;ll be in touch with early access details.</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/[0.05] border border-white/[0.10] text-white placeholder-white/25 rounded-full px-5 py-3 text-sm outline-none focus:border-aevum-accent/60 focus:bg-white/[0.07] transition-all duration-200"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-7 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 active:scale-95 transition-all duration-200 disabled:opacity-60 whitespace-nowrap"
              >
                {loading ? 'Joining…' : 'Get Early Access'}
              </button>
            </form>
          )}

          <p className="mt-5 text-[11px] text-white/20">
            No spam. No sharing. Just AEVUM.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
