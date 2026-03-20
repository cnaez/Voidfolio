'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer, slideInLeft, slideInRight } from '@/lib/animations'
import MaterialDemo from '@/components/demos/MaterialDemo'
import InterfaceDemo from '@/components/demos/InterfaceDemo'
import ShipDemo from '@/components/demos/ShipDemo'

interface PrincipleProps {
  number: string
  headline: string
  body: string
  children?: React.ReactNode
  reverse?: boolean
}

function Principle({ number, headline, body, children, reverse = false }: PrincipleProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className={`max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
          reverse ? 'lg:flex lg:flex-row-reverse' : ''
        }`}
      >
        {/* Text content */}
        <div className={reverse ? 'lg:pl-8' : 'lg:pr-8'}>
          <motion.span
            variants={fadeUp}
            className="font-mono text-sm text-accent tracking-widest uppercase mb-6 block"
          >
            Principle {number}
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-display text-[clamp(2rem,5vw,4rem)] leading-[1.1] text-bright mb-8"
          >
            {headline}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-body text-lg md:text-xl text-text leading-relaxed"
          >
            {body}
          </motion.p>
        </div>

        {/* Demo area */}
        <motion.div
          variants={reverse ? slideInLeft : slideInRight}
          className="relative"
        >
          {children}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default function Principles() {
  return (
    <>
      <Principle
        number="01"
        headline="AI is not a feature. It's a material."
        body="You don't bolt AI onto an existing product. You reshape the product around what AI makes possible. Like how steel didn't just replace wood in buildings — it made skyscrapers possible."
      >
        <MaterialDemo />
      </Principle>

      <Principle
        number="02"
        headline="The interface should be as intelligent as the model behind it."
        body="Most AI products have a $2M model behind a $200 interface. The presentation layer matters. Design is not decoration — it's how intelligence becomes usable."
        reverse
      >
        <InterfaceDemo />
      </Principle>

      <Principle
        number="03"
        headline="Ship the product, not the pitch deck."
        body="Strategy without execution is a PDF. We deliver working products, not recommendations. The prototype IS the strategy — it proves the idea by existing."
      >
        <ShipDemo />
      </Principle>
    </>
  )
}
