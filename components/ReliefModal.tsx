'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { ReliefCategory } from '@/data/reliefs'

interface ReliefModalProps {
  category: ReliefCategory | null
  isOpen: boolean
  onClose: () => void
}

export default function ReliefModal({ category, isOpen, onClose }: ReliefModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Reset scroll position when category changes
  useEffect(() => {
    if (category && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0
    }
  }, [category])

  if (!category) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pb-24 md:pb-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div 
              ref={scrollContainerRef}
              className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-200 relative overflow-hidden"
            >
              {/* Subtle background pattern - removed to prevent visual glitches */}
              
              {/* Header */}
              <div className={`sticky top-0 bg-gradient-to-r ${category.color} p-6 sm:p-8 rounded-t-xl flex items-center justify-between z-10 shadow-lg`}>
                <motion.div 
                  className="flex items-center gap-3 sm:gap-4"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.span 
                    className="text-4xl sm:text-5xl"
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  >
                    {category.emoji}
                  </motion.span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                    {category.title}
                  </h2>
                </motion.div>
                <motion.button
                  onClick={onClose}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white transition-all duration-200 flex items-center justify-center text-gray-700 text-2xl sm:text-3xl font-bold shadow-md hover:shadow-lg"
                  aria-label="Close"
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ×
                </motion.button>
              </div>

              {/* Content */}
              <div className="relative z-10 bg-white p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
                {/* About */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-xl p-5 sm:p-6 border border-gray-200 shadow-sm"
                >
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                    <span className={`w-2 h-8 rounded-full bg-gradient-to-b ${category.color}`} />
                    About
                  </h3>
                  <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                    {category.about}
                  </p>
                </motion.div>

                {/* Impact Highlights */}
                {category.impactHighlights && category.impactHighlights.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="bg-white rounded-xl p-5 sm:p-6 border border-gray-200 shadow-sm"
                  >
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-5 flex items-center gap-2">
                      <span className={`w-2 h-8 rounded-full bg-gradient-to-b ${category.color}`} />
                      Impact Highlights
                    </h3>
                    <div className="space-y-3 sm:space-y-4">
                      {category.impactHighlights.map((highlight, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + idx * 0.05 }}
                          className="flex items-start gap-3 sm:gap-4 group"
                        >
                          <span className="text-xl sm:text-2xl mt-1">•</span>
                          <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed flex-1 group-hover:text-gray-900 transition-colors">
                            {highlight}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Subcategories (for Birds and Animals) */}
                {category.subcategories && category.subcategories.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="bg-white rounded-xl p-5 sm:p-6 border border-gray-200 shadow-sm"
                  >
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-5 flex items-center gap-2">
                      <span className={`w-2 h-8 rounded-full bg-gradient-to-b ${category.color}`} />
                      Species & Impact
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      {category.subcategories.map((subcat, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.05 }}
                          className={`bg-gradient-to-br ${category.color} bg-opacity-10 rounded-lg p-4 sm:p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all group`}
                        >
                          <div className="flex items-center gap-2 sm:gap-3 mb-3">
                            <span className="text-2xl sm:text-3xl">{subcat.emoji}</span>
                            <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                              {subcat.name}
                            </h4>
                          </div>
                          <ul className="space-y-2">
                            {subcat.data.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-2 text-sm sm:text-base text-gray-700">
                                <span className="text-blue-600 mt-1">•</span>
                                <span className="flex-1">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Aggregate Summary (for Birds and Animals) */}
                {category.aggregateSummary && category.aggregateSummary.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-xl p-5 sm:p-6 border border-gray-200 shadow-sm"
                  >
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-5 flex items-center gap-2">
                      <span className={`w-2 h-8 rounded-full bg-gradient-to-b ${category.color}`} />
                      Aggregate Impact Summary
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {category.aggregateSummary.map((summary, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.45 + idx * 0.05 }}
                          className={`bg-gradient-to-br ${category.color} bg-opacity-20 rounded-lg p-4 sm:p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all`}
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-3xl sm:text-4xl">{summary.icon}</span>
                            <div>
                              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                                {summary.total}
                              </div>
                              <div className="text-xs sm:text-sm text-gray-600 font-medium">
                                {summary.label}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Ways to Help */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-xl p-5 sm:p-6 border border-gray-200 shadow-sm"
                >
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-5 flex items-center gap-2">
                    <span className={`w-2 h-8 rounded-full bg-gradient-to-b ${category.color}`} />
                    Ways to Help
                  </h3>
                  <ul className="space-y-3 sm:space-y-4">
                    {category.waysToHelp.map((way, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.55 + idx * 0.1 }}
                        className="flex items-start gap-3 sm:gap-4 group"
                      >
                        <motion.span
                          className={`text-2xl sm:text-3xl mt-1 bg-gradient-to-r ${category.color} bg-clip-text text-transparent font-bold`}
                          whileHover={{ scale: 1.2, rotate: 180 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          ✓
                        </motion.span>
                        <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed flex-1 group-hover:text-gray-900 transition-colors">
                          {way}
                        </p>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Quote */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className={`bg-gradient-to-br ${category.color} bg-opacity-10 rounded-xl p-5 sm:p-6 md:p-8 border-2 border-gray-200 shadow-md relative overflow-hidden`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 blur-xl" />
                  <div className="relative z-10">
                    <motion.p
                      className="text-lg sm:text-xl md:text-2xl text-gray-800 italic leading-relaxed font-semibold text-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      "{category.quote}"
                    </motion.p>
                  </div>
                </motion.div>

                {/* Reflection Prompt */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 }}
                  className="bg-gray-50 rounded-xl p-5 sm:p-6 border border-gray-200"
                >
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                    <span className="text-2xl">💭</span>
                    Reflection Prompt
                  </h3>
                  <p className="text-base sm:text-lg md:text-xl text-gray-700 italic leading-relaxed font-medium">
                    "{category.reflectionPrompt}"
                  </p>
                </motion.div>

                {/* Footer Line */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="pt-4 sm:pt-6 border-t border-gray-200"
                >
                  <p className="text-sm sm:text-base md:text-lg text-gray-600 text-center italic font-medium">
                    Healing spreads through kindness — to every living being around us.
                  </p>
                </motion.div>
              </div>

              {/* Back Button */}
              <div className="sticky bottom-0 bg-gradient-to-t from-white via-white to-transparent p-4 sm:p-6 rounded-b-xl border-t border-gray-200 z-10">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className={`w-full py-3 sm:py-4 px-6 sm:px-8 rounded-lg bg-gradient-to-r ${category.color} text-white text-base sm:text-lg font-bold shadow-md hover:shadow-lg transition-all relative overflow-hidden group`}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

