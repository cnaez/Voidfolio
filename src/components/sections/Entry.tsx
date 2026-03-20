'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, lineReveal } from '@/lib/animations'

export default function Entry() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Architectural grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-subtle/30" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-subtle/30" />
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-subtle/20 hidden lg:block" />
        <div className="absolute right-1/4 top-0 bottom-0 w-px bg-subtle/20 hidden lg:block" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="text-center relative z-10"
      >
        {/* Wordmark */}
        <motion.h1
          variants={fadeUp}
          className="font-display text-[clamp(3rem,14vw,12rem)] tracking-[-0.04em] text-bright leading-[0.9]"
        >
          COMPOUND
        </motion.h1>

        {/* Accent line */}
        <motion.div
          variants={lineReveal}
          className="mx-auto mt-6 md:mt-8 mb-8 md:mb-10 h-px w-24 md:w-32 origin-center"
          style={{ background: 'var(--color-accent)' }}
        />

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="font-body text-base md:text-lg lg:text-xl text-muted tracking-wide max-w-md mx-auto"
        >
          Models deprecate. Architecture compounds.
        </motion.p>

        {/* One-liner */}
        <motion.p
          variants={fadeUp}
          className="font-body text-sm md:text-base text-text/60 mt-6 max-w-lg mx-auto"
        >
          AI Product Studio — Cologne, Germany
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-accent/60 via-accent/30 to-transparent"
        />
      </motion.div>

      {/* Corner accent */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute top-6 right-6 md:top-8 md:right-8"
      >
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
      </motion.div>
    </section>
  )
}
