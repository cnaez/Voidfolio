'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

interface CaseStudy {
  id: string
  status: 'live' | 'coming'
  title: string
  transformation: string
  metric?: string
  tags: string[]
}

const caseStudies: CaseStudy[] = [
  {
    id: '01',
    status: 'coming',
    title: 'Case Study 01',
    transformation: 'From spec sheet to conversation',
    metric: '30MB PDF → 2-second answers',
    tags: ['AI', 'Conversational UI', 'Automotive'],
  },
  {
    id: '02',
    status: 'coming',
    title: 'Case Study 02',
    transformation: 'In Production',
    tags: ['Strategy', 'Product Design', 'AI'],
  },
]

export default function Work() {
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
            Selected Work
          </span>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] text-bright">
            The proof is in the product.
          </h2>
        </motion.div>

        <div className="space-y-8">
          {caseStudies.map((study) => (
            <motion.article
              key={study.id}
              variants={fadeUp}
              className={`group relative border border-subtle rounded-sm p-8 md:p-12 transition-colors hover:border-accent/30 ${
                study.status === 'coming' ? 'overflow-hidden' : ''
              }`}
            >
              {/* Coming soon overlay */}
              {study.status === 'coming' && (
                <div className="absolute inset-0 bg-surface/80 backdrop-blur-sm flex items-center justify-center z-10">
                  <div className="text-center">
                    <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
                      In Production
                    </div>
                    <div className="font-display text-xl text-bright">
                      Coming Soon
                    </div>
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  <div className="font-mono text-xs text-muted mb-4">
                    {study.id}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl text-bright mb-3">
                    {study.transformation}
                  </h3>
                  {study.metric && (
                    <p className="font-mono text-sm text-accent mb-4">
                      {study.metric}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-subtle text-muted text-xs font-mono rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Preview area */}
                <div className="md:w-1/3 aspect-video bg-ground border border-subtle rounded-sm flex items-center justify-center">
                  <span className="text-muted text-sm">Preview</span>
                </div>
              </div>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-accent group-hover:w-full transition-all duration-500" />
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
