'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TimelineItem {
  week: number
  consultancy: string
  compound: string
  consultancyType: 'doc' | 'meeting' | null
  compoundType: 'ship' | 'iterate' | null
}

const timeline: TimelineItem[] = [
  { week: 1, consultancy: 'Kickoff meeting', consultancyType: 'meeting', compound: 'Discovery complete', compoundType: 'ship' },
  { week: 2, consultancy: 'Stakeholder interviews', consultancyType: 'meeting', compound: 'Working prototype', compoundType: 'ship' },
  { week: 3, consultancy: 'Research synthesis', consultancyType: 'doc', compound: 'User testing live', compoundType: 'iterate' },
  { week: 4, consultancy: 'Workshop #1', consultancyType: 'meeting', compound: 'Product shipped', compoundType: 'ship' },
  { week: 6, consultancy: 'Strategy deck draft', consultancyType: 'doc', compound: 'V2 in production', compoundType: 'iterate' },
  { week: 8, consultancy: 'Revisions round 1', consultancyType: 'doc', compound: 'Scaling users', compoundType: 'iterate' },
  { week: 10, consultancy: 'Workshop #2', consultancyType: 'meeting', compound: 'Revenue generated', compoundType: 'ship' },
  { week: 12, consultancy: 'Final PDF delivered', consultancyType: 'doc', compound: 'V3 features live', compoundType: 'iterate' },
]

export default function ShipDemo() {
  const [currentWeek, setCurrentWeek] = useState(1)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentWeek((prev) => {
        if (prev >= 12) {
          setIsPlaying(false)
          return 12
        }
        return prev + 1
      })
    }, 400)

    return () => clearInterval(interval)
  }, [isPlaying])

  const currentConsultancy = timeline.filter((t) => t.week <= currentWeek).slice(-1)[0]
  const currentCompound = timeline.filter((t) => t.week <= currentWeek).slice(-1)[0]

  const consultancyShipped = currentWeek >= 12
  const compoundShipped = currentWeek >= 4

  return (
    <div className="relative">
      {/* Timeline scrubber */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs text-muted">Week 1</span>
          <span className="font-mono text-xs text-muted">Week 12</span>
        </div>
        <div className="relative h-2 bg-surface rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-accent"
            style={{ width: `${(currentWeek / 12) * 100}%` }}
          />
          <input
            type="range"
            min="1"
            max="12"
            value={currentWeek}
            onChange={(e) => {
              setIsPlaying(false)
              setCurrentWeek(parseInt(e.target.value))
            }}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          />
        </div>
        <div className="flex justify-center mt-4">
          <button
            onClick={() => {
              if (currentWeek >= 12) setCurrentWeek(1)
              setIsPlaying(!isPlaying)
            }}
            className="px-4 py-2 bg-surface border border-subtle rounded-sm text-sm font-mono text-text hover:border-accent transition-colors"
          >
            {isPlaying ? 'Pause' : currentWeek >= 12 ? 'Replay' : 'Play'}
          </button>
        </div>
      </div>

      {/* Comparison */}
      <div className="grid grid-cols-2 gap-4">
        {/* Consultancy */}
        <div className="bg-surface border border-subtle rounded-sm p-4">
          <div className="text-xs font-mono text-muted uppercase tracking-wider mb-4">
            Typical Consultancy
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentConsultancy?.week}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="min-h-[80px] flex flex-col justify-center"
            >
              {currentConsultancy && (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    {currentConsultancy.consultancyType === 'doc' ? (
                      <span className="text-muted">📄</span>
                    ) : (
                      <span className="text-muted">📅</span>
                    )}
                    <span className="text-text text-sm">
                      {currentConsultancy.consultancy}
                    </span>
                  </div>
                  {consultancyShipped ? (
                    <div className="text-xs text-muted italic">
                      Finally shipped a PDF
                    </div>
                  ) : (
                    <div className="text-xs text-muted">
                      Week {currentWeek} of 12...
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Progress bar */}
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Deliverable</span>
              <span className={consultancyShipped ? 'text-muted' : 'text-muted'}>
                {consultancyShipped ? 'PDF' : 'Pending...'}
              </span>
            </div>
            <div className="h-1 bg-ground rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-muted"
                initial={{ width: 0 }}
                animate={{ width: consultancyShipped ? '100%' : `${(currentWeek / 12) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* COMPOUND */}
        <div className={`bg-surface border rounded-sm p-4 transition-colors ${
          compoundShipped ? 'border-accent/50' : 'border-subtle'
        }`}>
          <div className="text-xs font-mono text-accent uppercase tracking-wider mb-4">
            COMPOUND
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCompound?.week}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="min-h-[80px] flex flex-col justify-center"
            >
              {currentCompound && (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    {currentCompound.compoundType === 'ship' ? (
                      <span className="text-accent">🚀</span>
                    ) : (
                      <span className="text-accent">⚡</span>
                    )}
                    <span className="text-bright text-sm">
                      {currentCompound.compound}
                    </span>
                  </div>
                  {compoundShipped && (
                    <div className="text-xs text-accent">
                      Product live since week 4
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Progress bar */}
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Deliverable</span>
              <span className={compoundShipped ? 'text-accent' : 'text-muted'}>
                {compoundShipped ? 'Live Product' : 'Building...'}
              </span>
            </div>
            <div className="h-1 bg-ground rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: compoundShipped ? '100%' : `${(currentWeek / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Punchline */}
      <AnimatePresence>
        {currentWeek >= 12 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center mt-6 p-4 bg-accent/5 border border-accent/20 rounded-sm"
          >
            <span className="text-sm text-text">
              One delivered a PDF. One delivered a business.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
