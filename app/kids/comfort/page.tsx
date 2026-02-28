'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const affirmations = [
  { text: 'You are safe.', emoji: '🛡️' },
  { text: 'You are brave.', emoji: '💪' },
  { text: "It's okay to rest.", emoji: '😴' },
  { text: 'I am proud of you.', emoji: '⭐' },
  { text: 'You are loved.', emoji: '❤️' },
  { text: 'You are strong.', emoji: '🌱' },
  { text: 'It will be okay.', emoji: '🌈' },
  { text: 'Take your time.', emoji: '⏰' },
]

export default function ComfortWords() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextPhrase = () => {
    setCurrentIndex((prev) => (prev + 1) % affirmations.length)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gradient-to-br from-peach-100 via-yellow-50 to-pink-50 relative overflow-hidden">
      {/* Gentle background */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-r from-yellow-200/40 via-pink-200/40 to-orange-200/40 blur-3xl" />
      </motion.div>

      <div className="relative z-10 w-full max-w-3xl space-y-6 sm:space-y-8 px-2">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
              💬 Comfort Words
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium">
            Gentle words just for you
          </p>
        </motion.div>

        {/* Flip Card */}
        <div className="relative h-[300px] sm:h-[350px] md:h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.1)] border-2 border-orange-200/50 flex flex-col items-center justify-center cursor-pointer"
              onClick={nextPhrase}
            >
                <motion.div
                  className="text-6xl sm:text-7xl md:text-8xl mb-6 sm:mb-8"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {affirmations[currentIndex].emoji}
                </motion.div>
                <p className="text-3xl sm:text-4xl md:text-5xl text-gray-800 text-center leading-relaxed font-bold px-4">
                  {affirmations[currentIndex].text}
                </p>
                <p className="text-base sm:text-lg text-gray-500 mt-4 sm:mt-6">
                  Tap to see next
                </p>
              </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="space-y-3 sm:space-y-4">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={nextPhrase}
            className="w-full py-5 sm:py-6 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xl sm:text-2xl md:text-3xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            💬 Next Phrase
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push('/kids')}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-sm text-gray-800 text-lg sm:text-xl md:text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-200"
          >
            ← Back
          </motion.button>
        </div>
      </div>
    </div>
  )
}

