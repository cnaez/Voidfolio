'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MaterialDemo() {
  const [mode, setMode] = useState<'traditional' | 'ai'>('traditional')

  return (
    <div className="relative">
      {/* Toggle */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex bg-surface rounded-sm p-1 gap-1">
          <button
            onClick={() => setMode('traditional')}
            className={`px-4 py-2 text-sm font-mono transition-colors ${
              mode === 'traditional'
                ? 'bg-subtle text-bright'
                : 'text-muted hover:text-text'
            }`}
          >
            Traditional
          </button>
          <button
            onClick={() => setMode('ai')}
            className={`px-4 py-2 text-sm font-mono transition-colors ${
              mode === 'ai'
                ? 'bg-subtle text-bright'
                : 'text-muted hover:text-text'
            }`}
          >
            AI-Native
          </button>
        </div>
      </div>

      {/* Demo container */}
      <div className="bg-surface border border-subtle rounded-sm p-6 min-h-[300px]">
        <AnimatePresence mode="wait">
          {mode === 'traditional' ? (
            <motion.div
              key="traditional"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Traditional filter UI */}
              <div className="space-y-4">
                <div className="text-xs font-mono text-muted uppercase tracking-wider mb-4">
                  Filter Products
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted block mb-2">Category</label>
                    <select className="w-full bg-ground border border-subtle rounded px-3 py-2 text-text text-sm">
                      <option>All Categories</option>
                      <option>Electronics</option>
                      <option>Clothing</option>
                      <option>Home</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-muted block mb-2">Price Range</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        className="w-1/2 bg-ground border border-subtle rounded px-3 py-2 text-text text-sm"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        className="w-1/2 bg-ground border border-subtle rounded px-3 py-2 text-text text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-muted block mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          className="w-8 h-8 border border-subtle rounded text-muted hover:border-accent hover:text-accent text-sm"
                        >
                          {star}★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-muted block mb-2">Color</label>
                    <div className="flex gap-2 flex-wrap">
                      {['Red', 'Blue', 'Green', 'Black', 'White'].map((color) => (
                        <button
                          key={color}
                          className="px-3 py-1 border border-subtle rounded text-muted hover:border-accent text-xs"
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="w-full mt-4 bg-subtle text-text py-2 rounded text-sm hover:bg-accent hover:text-ground transition-colors">
                  Apply Filters (47 clicks later...)
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ai"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* AI-native interaction */}
              <div className="space-y-4">
                <div className="text-xs font-mono text-accent uppercase tracking-wider mb-4">
                  Just describe what you want
                </div>

                <div className="relative">
                  <input
                    type="text"
                    defaultValue="Wireless headphones under $200, good for working out"
                    className="w-full bg-ground border border-accent/30 rounded px-4 py-3 text-text text-base focus:border-accent focus:outline-none"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <span className="text-accent">↵</span>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="space-y-3 pt-4"
                >
                  <div className="text-xs font-mono text-muted">3 results matched</div>

                  {[
                    { name: 'Sony WF-SP800N', price: '$178', match: '94%' },
                    { name: 'Jabra Elite Active 75t', price: '$149', match: '91%' },
                    { name: 'Beats Fit Pro', price: '$199', match: '87%' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      className="flex items-center justify-between p-3 bg-ground border border-subtle rounded hover:border-accent/50 transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="text-text text-sm">{item.name}</div>
                        <div className="text-muted text-xs">{item.price}</div>
                      </div>
                      <div className="text-accent font-mono text-sm">{item.match}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Label */}
      <div className="text-center mt-4">
        <span className="font-mono text-xs text-muted">
          {mode === 'traditional'
            ? 'Click, select, scroll, repeat...'
            : 'Intent → Result'}
        </span>
      </div>
    </div>
  )
}
