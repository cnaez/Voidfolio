'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp } from '@/lib/animations'

export default function Provocation() {
  const ref1 = useRef(null)
  const ref2 = useRef(null)
  const ref3 = useRef(null)

  const isInView1 = useInView(ref1, { once: true, amount: 0.5 })
  const isInView2 = useInView(ref2, { once: true, amount: 0.5 })
  const isInView3 = useInView(ref3, { once: true, amount: 0.5 })

  return (
    <>
      {/* Statement 1 */}
      <section
        ref={ref1}
        className="min-h-screen flex items-center justify-center px-6"
      >
        <motion.blockquote
          variants={fadeUp}
          initial="hidden"
          animate={isInView1 ? 'visible' : 'hidden'}
          className="max-w-5xl"
        >
          <p className="font-display text-[clamp(2rem,6vw,5rem)] leading-[1.1] text-bright text-balance">
            Every company added AI to their product last year.
          </p>
        </motion.blockquote>
      </section>

      {/* Statement 2 */}
      <section
        ref={ref2}
        className="min-h-screen flex items-center justify-center px-6"
      >
        <motion.blockquote
          variants={fadeUp}
          initial="hidden"
          animate={isInView2 ? 'visible' : 'hidden'}
          className="max-w-5xl"
        >
          <p className="font-display text-[clamp(2rem,6vw,5rem)] leading-[1.1] text-bright text-balance">
            Almost all of them{' '}
            <span className="text-muted line-through decoration-accent decoration-2">
              just added a chatbot
            </span>
            .
          </p>
        </motion.blockquote>
      </section>

      {/* Statement 3 - The transition */}
      <section
        ref={ref3}
        className="min-h-screen flex items-center justify-center px-6 relative"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView3 ? 'visible' : 'hidden'}
          className="max-w-4xl text-center"
        >
          <p className="font-display text-[clamp(1.5rem,4vw,3rem)] leading-[1.3] text-text text-balance mb-8">
            We build what comes after that.
          </p>
          <p className="font-body text-lg md:text-xl text-muted max-w-2xl mx-auto">
            AI shouldn&apos;t be a chatbot in a sidebar. AI should be the interface itself.
          </p>
        </motion.div>
      </section>
    </>
  )
}
