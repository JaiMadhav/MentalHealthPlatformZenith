'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

interface JournalModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  prompt?: string
  placeholder?: string
}

export default function JournalModal({ isOpen, onClose, title, prompt, placeholder = 'Write your thoughts here...' }: JournalModalProps) {
  const [text, setText] = useState('')

  const handleSave = () => {
    // In a full implementation, this would save to localStorage or a backend
    if (text.trim()) {
      const savedEntries = JSON.parse(localStorage.getItem('journalEntries') || '[]')
      savedEntries.push({
        title,
        text,
        date: new Date().toISOString(),
      })
      localStorage.setItem('journalEntries', JSON.stringify(savedEntries))
      alert('Your entry has been saved.')
      setText('')
      onClose()
    }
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
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-lavender-400 to-mint-400 p-6 sm:p-8 rounded-t-3xl flex items-center justify-between">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                  {title}
                </h2>
                <button
                  onClick={onClose}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold"
                >
                  ×
                </button>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-10 space-y-6">
                {prompt && (
                  <div className="bg-lavender-50 rounded-xl p-4 sm:p-6 border border-lavender-200">
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
                      {prompt}
                    </p>
                  </div>
                )}

                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={placeholder}
                  className="w-full h-64 sm:h-80 md:h-96 p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 border-gray-200 focus:border-lavender-400 focus:outline-none text-base sm:text-lg md:text-xl text-gray-700 resize-none"
                />

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onClose}
                    className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-xl sm:rounded-2xl bg-gray-200 text-gray-700 text-lg sm:text-xl md:text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-xl sm:rounded-2xl bg-gradient-to-r from-lavender-400 to-mint-400 text-white text-lg sm:text-xl md:text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Save
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}


