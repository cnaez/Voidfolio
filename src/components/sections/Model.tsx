'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

interface Sprint {
  name: string
  duration: string
  description: string
  deliverable: string
}

const sprints: Sprint[] = [
  {
    name: 'Discovery Sprint',
    duration: '1 week',
    description: 'From problem to working prototype. We go deep on the problem space, prototype solutions, and validate with real users.',
    deliverable: 'Working prototype + validated direction',
  },
  {
    name: 'Build Sprint',
    duration: '3–6 weeks',
    description: 'From prototype to shipped product. We design, build, and launch a production-ready AI product.',
    deliverable: 'Live product in production',
  },
  {
    name: 'Residency',
    duration: 'Ongoing',
    description: 'Embedded as fractional CTO or Creative Technologist. Strategic guidance paired with hands-on execution.',
    deliverable: 'Continuous product evolution',
  },
]

export default function Model() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="max-w-5xl w-full"
      >
        <motion.div variants={fadeUp} className="mb-16">
          <span className="font-mono text-sm text-accent tracking-widest uppercase block mb-4">
            How We Work
          </span>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.2] text-bright mb-6">
            We work in sprints because clarity compounds faster than planning.
          </h2>
          <p className="font-body text-lg text-muted max-w-2xl">
            No endless discovery phases. No death by committee. Each engagement has a clear scope, timeline, and deliverable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sprints.map((sprint, index) => (
            <motion.div
              key={sprint.name}
              variants={fadeUp}
              className="group relative bg-surface border border-subtle rounded-sm p-6 md:p-8 hover:border-accent/30 transition-colors"
            >
              {/* Sprint number */}
              <div className="font-mono text-xs text-accent mb-6">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Name & duration */}
              <h3 className="font-display text-xl md:text-2xl text-bright mb-2">
                {sprint.name}
              </h3>
              <div className="font-mono text-sm text-muted mb-4">
                {sprint.duration}
              </div>

              {/* Description */}
              <p className="font-body text-sm text-text leading-relaxed mb-6">
                {sprint.description}
              </p>

              {/* Deliverable */}
              <div className="pt-4 border-t border-subtle">
                <div className="font-mono text-xs text-muted uppercase tracking-wider mb-2">
                  Deliverable
                </div>
                <div className="font-body text-sm text-bright">
                  {sprint.deliverable}
                </div>
              </div>

              {/* Hover accent */}
              <div className="absolute top-0 left-0 w-px h-0 bg-accent group-hover:h-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* No prices note */}
        <motion.p
          variants={fadeUp}
          className="mt-12 text-center font-body text-sm text-muted italic"
        >
          If you need to ask the price, you&apos;re comparing us to the wrong thing.
        </motion.p>
      </motion.div>
    </section>
  )
}
