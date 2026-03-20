'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer, lineReveal } from '@/lib/animations'

export default function Close() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <footer
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="text-center max-w-3xl"
      >
        {/* Wordmark */}
        <motion.h2
          variants={fadeUp}
          className="font-display text-[clamp(2.5rem,10vw,7rem)] tracking-[-0.03em] text-bright leading-none mb-8"
        >
          COMPOUND
        </motion.h2>

        {/* Accent line */}
        <motion.div
          variants={lineReveal}
          className="mx-auto mb-10 h-px w-24 origin-center"
          style={{ background: 'var(--color-accent)' }}
        />

        {/* Contact */}
        <motion.div variants={fadeUp} className="space-y-4 mb-12">
          <a
            href="mailto:hello@compound.studio"
            className="inline-block font-body text-lg text-text hover:text-accent transition-colors"
          >
            hello@compound.studio
          </a>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="font-body text-sm text-muted"
        >
          Models deprecate. Architecture compounds.
        </motion.p>

        {/* Location */}
        <motion.p
          variants={fadeUp}
          className="font-mono text-xs text-muted mt-8"
        >
          Cologne, Germany
        </motion.p>

        {/* Pulse dot - the heartbeat */}
        <motion.div
          variants={fadeUp}
          className="mt-12 flex justify-center"
        >
          <motion.div
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-2 h-2 rounded-full"
            style={{ background: 'var(--color-accent)' }}
          />
        </motion.div>
      </motion.div>

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-8 left-0 right-0 text-center"
      >
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} COMPOUND. All rights reserved.
        </p>
      </motion.div>
    </footer>
  )
}
