'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { Emotion } from '@/data/emotions'

interface EmotionsGridModalProps {
  isOpen: boolean
  onClose: () => void
  onEmotionClick: (emotion: Emotion) => void
  emotions: Emotion[]
}

export default function EmotionsGridModal({ isOpen, onClose, onEmotionClick, emotions }: EmotionsGridModalProps) {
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
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 sm:p-8 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    How are you feeling today?
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600">
                    Select an emotion to explore support resources
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 flex items-center justify-center text-gray-700 text-2xl sm:text-3xl font-bold"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              {/* Emotion Cards Grid */}
              <div className="p-6 sm:p-8 pb-8 sm:pb-10">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
                  {emotions.map((emotion, idx) => (
                    <motion.div
                      key={emotion.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <button
                        onClick={() => {
                          onEmotionClick(emotion)
                          onClose()
                        }}
                        className="w-full rounded-lg bg-white border-2 border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-md transition-all duration-300 min-h-[120px] sm:min-h-[140px] md:min-h-[160px] flex flex-col items-center justify-center gap-3 sm:gap-4 p-4 sm:p-5 group"
                      >
                        <span className="text-4xl sm:text-5xl md:text-6xl">{emotion.emoji}</span>
                        <span className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 text-center leading-tight group-hover:text-blue-600 transition-colors">
                          {emotion.name}
                        </span>
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

