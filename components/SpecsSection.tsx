'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const specGroups = [
  {
    title: 'Display',
    specs: [
      ['Panel', 'Micro-LED, Always-On'],
      ['Resolution', '502 ppi'],
      ['Refresh rate', '1 – 60 Hz adaptive'],
      ['Brightness', 'Up to 2,500 nits'],
      ['Glass', 'Sapphire Crystal'],
    ],
  },
  {
    title: 'Performance',
    specs: [
      ['Chip', 'AEVUM A1 (3 nm)'],
      ['RAM', '2 GB LPDDR5'],
      ['Storage', '32 GB'],
      ['Neural Engine', '16-core, on-device AI'],
      ['GPS', 'L1 + L5 Dual-band'],
    ],
  },
  {
    title: 'Health & Sensors',
    specs: [
      ['Heart rate', 'Optical + Electrical ECG'],
      ['Blood oxygen', 'SpO₂ sensor'],
      ['Temperature', 'Wrist & ambient'],
      ['Gyroscope', '6-axis IMU'],
      ['Crash detection', 'Yes'],
    ],
  },
  {
    title: 'Connectivity',
    specs: [
      ['Bluetooth', '5.3'],
      ['Wi-Fi', '802.11 a/b/g/n/ac'],
      ['Cellular', 'LTE (optional)'],
      ['NFC', 'Yes (payments)'],
      ['Ultra-Wideband', 'Yes'],
    ],
  },
  {
    title: 'Battery & Charging',
    specs: [
      ['Usage', 'Up to 7 days'],
      ['GPS tracking', 'Up to 24 hours'],
      ['Charger', 'Magnetic fast-charge'],
      ['Full charge', '75 min'],
      ['Low-power mode', 'Up to 21 days'],
    ],
  },
  {
    title: 'Materials & Build',
    specs: [
      ['Case', 'Grade 5 Titanium'],
      ['Finish', 'PVD Midnight / Polished'],
      ['Band', 'Fluoro-elastomer / Milanese'],
      ['Water resistance', '100 m (10 ATM)'],
      ['Operating temp', '-20 °C to 55 °C'],
    ],
  },
]

export default function SpecsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section ref={ref} id="specs" className="py-32 px-6 bg-aevum-dark border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 text-center"
        >
          <p className="text-[10px] tracking-[0.4em] text-aevum-muted uppercase mb-4">
            Technical Specifications
          </p>
          <h2 className="text-4xl md:text-6xl font-extralight text-gradient tracking-tight">
            Every detail,
            <br />
            accounted for.
          </h2>
        </motion.div>

        {/* Specs grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {specGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: gi * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <h3 className="text-xs tracking-[0.3em] text-aevum-muted uppercase mb-5 pb-3 border-b border-white/[0.06]">
                {group.title}
              </h3>
              <dl className="space-y-3.5">
                {group.specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between items-baseline gap-4">
                    <dt className="text-sm text-white/35 shrink-0">{label}</dt>
                    <dd className="text-sm text-white/80 text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          ))}
        </div>

        {/* Legal note */}
        <p className="mt-16 text-center text-[11px] text-white/20">
          Specifications are subject to change. Final production unit may vary.
        </p>
      </div>
    </section>
  )
}
