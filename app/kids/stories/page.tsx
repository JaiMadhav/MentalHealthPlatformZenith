'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const stories = [
  {
    text: 'A little bird was scared in the rain. The tree said, "I am here with you." Soon the sun came back.',
    emoji: '🌿',
  },
  {
    text: 'A small rabbit found a cozy burrow. Inside, it was warm and safe. The rabbit felt calm.',
    emoji: '🐰',
  },
  {
    text: 'A butterfly was lost. A kind flower showed the way home. Together, they felt happy.',
    emoji: '🦋',
  },
  {
    text: 'A baby bear hugged its mother. "You are safe," she whispered. The bear smiled.',
    emoji: '🐻',
  },
  {
    text: 'A gentle deer found friends in the forest. They played together under the stars.',
    emoji: '🦌',
  },
  {
    text: 'A little fish swam near a big rock. "I will protect you," the rock said softly.',
    emoji: '🐠',
  },
  {
    text: 'A tiny seed grew into a flower. The sun and rain helped it grow strong and beautiful.',
    emoji: '🌺',
  },
]

export default function StoryTime() {
  const router = useRouter()
  const [currentStory, setCurrentStory] = useState(0)

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % stories.length)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gradient-to-br from-lavender-100 via-purple-50 to-pink-50 relative overflow-hidden">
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
        <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-r from-purple-200/40 via-pink-200/40 to-blue-200/40 blur-3xl" />
      </motion.div>

      <div className="relative z-10 w-full max-w-3xl space-y-6 sm:space-y-8 px-2">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              📖 Story Time
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium">
            Listen to a calming story
          </p>
        </motion.div>

        {/* Story Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStory}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.1)] border-2 border-purple-200/50 min-h-[300px] sm:min-h-[350px] flex flex-col items-center justify-center"
          >
            <div className="text-6xl sm:text-7xl md:text-8xl mb-6 sm:mb-8">
              {stories[currentStory].emoji}
            </div>
            <p className="text-2xl sm:text-3xl md:text-4xl text-gray-800 text-center leading-relaxed font-medium px-4">
              {stories[currentStory].text}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="space-y-3 sm:space-y-4">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={nextStory}
            className="w-full py-5 sm:py-6 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl sm:text-2xl md:text-3xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            📖 Next Story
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

