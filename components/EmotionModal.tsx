'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Emotion } from '@/data/emotions'
import JournalModal from './JournalModal'

interface EmotionModalProps {
  emotion: Emotion | null
  isOpen: boolean
  onClose: () => void
}

export default function EmotionModal({ emotion, isOpen, onClose }: EmotionModalProps) {
  const router = useRouter()
  const [showJournal, setShowJournal] = useState(false)
  const [journalTitle, setJournalTitle] = useState('')
  const [journalPrompt, setJournalPrompt] = useState('')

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

  if (!emotion) return null

  const handleActivityClick = () => {
    if (emotion.activity.action.type === 'route' && emotion.activity.action.path) {
      router.push(emotion.activity.action.path)
      onClose()
    } else if (emotion.activity.action.type === 'modal') {
      // Open journal modal with appropriate title and prompt
      setJournalTitle(emotion.activity.name)
      setJournalPrompt(emotion.activity.description)
      setShowJournal(true)
    }
  }

  const handleJournalClose = () => {
    setShowJournal(false)
  }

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
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
              {/* Header */}
              <div className={`sticky top-0 bg-gradient-to-r ${emotion.color} p-6 sm:p-8 rounded-t-3xl flex items-center justify-between`}>
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="text-4xl sm:text-5xl">{emotion.emoji}</span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                    {emotion.name}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-900/10 hover:bg-gray-900/20 transition-all duration-200 flex items-center justify-center text-gray-900 text-2xl sm:text-3xl font-bold"
                >
                  ×
                </button>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
                {/* About Section */}
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                    About
                  </h3>
                  <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
                    {emotion.about}
                  </p>
                </div>

                {/* Strategies Section */}
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                    Strategies to Overcome
                  </h3>
                  <ul className="space-y-3 sm:space-y-4">
                    {emotion.strategies.map((strategy, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-2xl sm:text-3xl flex-shrink-0">•</span>
                        <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
                          {strategy}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* One Powerful Activity Section */}
                <div className="bg-gradient-to-br from-lavender-50 to-mint-50 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-lavender-200">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                    One Powerful Activity
                  </h3>
                  <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <span className="text-3xl sm:text-4xl flex-shrink-0">{emotion.activity.emoji}</span>
                    <div>
                      <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2">
                        {emotion.activity.name}
                      </h4>
                      <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        {emotion.activity.description}
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleActivityClick}
                    className={`w-full py-4 sm:py-5 px-6 sm:px-8 rounded-xl sm:rounded-2xl bg-gradient-to-r ${emotion.color} text-gray-900 text-lg sm:text-xl md:text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-300/50`}
                  >
                    {emotion.activity.action.label}
                  </motion.button>
                </div>

                {/* Footer Message */}
                <div className="text-center pt-4 sm:pt-6 border-t border-gray-200">
                  <p className="text-base sm:text-lg md:text-xl text-gray-600 italic">
                    It's okay to feel this way. You're not alone.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
      <JournalModal
        isOpen={showJournal}
        onClose={handleJournalClose}
        title={journalTitle}
        prompt={journalPrompt}
      />
    </AnimatePresence>
  )
}

