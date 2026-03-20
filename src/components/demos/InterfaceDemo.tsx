'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function InterfaceDemo() {
  const [mode, setMode] = useState<'chat' | 'native'>('chat')

  const response = {
    revenue: '$847,392',
    growth: '+23.4%',
    topProduct: 'Premium Plan',
    trend: 'Accelerating',
    insight: 'Revenue growth is accelerating, driven primarily by the Premium Plan which saw 47% adoption increase. Consider expanding premium features.',
  }

  return (
    <div className="relative">
      {/* Toggle */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex bg-surface rounded-sm p-1 gap-1">
          <button
            onClick={() => setMode('chat')}
            className={`px-4 py-2 text-sm font-mono transition-colors ${
              mode === 'chat'
                ? 'bg-subtle text-bright'
                : 'text-muted hover:text-text'
            }`}
          >
            $200 Interface
          </button>
          <button
            onClick={() => setMode('native')}
            className={`px-4 py-2 text-sm font-mono transition-colors ${
              mode === 'native'
                ? 'bg-subtle text-bright'
                : 'text-muted hover:text-text'
            }`}
          >
            $2M Interface
          </button>
        </div>
      </div>

      {/* Demo container */}
      <div className="bg-surface border border-subtle rounded-sm min-h-[320px] overflow-hidden">
        <AnimatePresence mode="wait">
          {mode === 'chat' ? (
            <motion.div
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 space-y-4"
            >
              {/* Chat bubble interface */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-subtle flex items-center justify-center text-xs text-muted">
                  U
                </div>
                <div className="bg-ground border border-subtle rounded-lg rounded-tl-none px-4 py-2 max-w-[80%]">
                  <p className="text-sm text-text">
                    Show me revenue performance for last quarter
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-xs text-accent">
                  AI
                </div>
                <div className="bg-ground border border-subtle rounded-lg rounded-tl-none px-4 py-3 max-w-[85%]">
                  <p className="text-sm text-text leading-relaxed">
                    {response.insight}
                  </p>
                  <p className="text-xs text-muted mt-2">
                    Total Revenue: {response.revenue} | Growth: {response.growth}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-subtle">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="w-2 h-2 bg-muted rounded-full" />
                  Same data, wall of text
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="native"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6"
            >
              {/* Native intelligent interface */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-ground border border-subtle rounded-sm p-4"
                >
                  <div className="text-xs font-mono text-muted uppercase mb-2">
                    Revenue
                  </div>
                  <div className="text-2xl font-display text-bright">
                    {response.revenue}
                  </div>
                  <div className="text-sm text-accent mt-1">
                    {response.growth}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-ground border border-subtle rounded-sm p-4"
                >
                  <div className="text-xs font-mono text-muted uppercase mb-2">
                    Top Driver
                  </div>
                  <div className="text-xl font-display text-bright">
                    {response.topProduct}
                  </div>
                  <div className="text-sm text-text mt-1">+47% adoption</div>
                </motion.div>
              </div>

              {/* Trend visualization */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-ground border border-subtle rounded-sm p-4 mb-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-muted uppercase">
                    Trend
                  </span>
                  <span className="text-xs font-mono text-accent">
                    {response.trend}
                  </span>
                </div>
                <div className="flex items-end gap-1 h-12">
                  {[30, 35, 42, 48, 45, 52, 58, 62, 68, 75, 82, 88].map(
                    (height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: 0.4 + i * 0.05 }}
                        className="flex-1 bg-accent/30 rounded-t-sm"
                        style={{
                          background:
                            i >= 9
                              ? 'var(--color-accent)'
                              : 'rgba(200, 255, 62, 0.3)',
                        }}
                      />
                    )
                  )}
                </div>
              </motion.div>

              {/* AI insight */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex items-start gap-3 bg-accent/5 border border-accent/20 rounded-sm p-3"
              >
                <span className="text-accent text-lg">→</span>
                <p className="text-sm text-text leading-relaxed">
                  Consider expanding premium features — current trajectory suggests 35% revenue increase next quarter.
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Label */}
      <div className="text-center mt-4">
        <span className="font-mono text-xs text-muted">
          {mode === 'chat'
            ? 'Same intelligence, buried in text'
            : 'Intelligence made visible'}
        </span>
      </div>
    </div>
  )
}
