'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AudioPlayer from '@/components/AudioPlayer'

const sounds = [
  { name: 'Rain', icon: '🌧️', src: '/audio/rain.mp3' },
  { name: 'River', icon: '🌊', src: '/audio/river.mp3' },
  { name: 'Birds', icon: '🐦', src: '/audio/birds.mp3' },
  { name: 'Wind', icon: '🍃', src: '/audio/wind.mp3' },
  { name: 'Ocean', icon: '🌊', src: '/audio/ocean.mp3' },
  { name: 'Forest', icon: '🌲', src: '/audio/forest.mp3' },
]

const comfortingMessages = [
  'You are safe. You are loved.',
  'This moment is temporary. Better days will come.',
  'You have strength within you.',
  'Take it one breath at a time.',
  'You are not alone in this.',
  'Peace is possible. Calm is possible.',
  'You deserve kindness and care.',
  'Your feelings are valid.',
]

export default function ComfortLibrary() {
  const router = useRouter()
  const [currentMessage, setCurrentMessage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % comfortingMessages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50">
      <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center border-b border-gray-200 pb-6 sm:pb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-3 sm:mb-4">
            Comfort Library
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal">Find peace and calm</p>
        </motion.div>

        {/* Comforting message */}
        <motion.div
          key={currentMessage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 sm:p-8 md:p-10 shadow-sm text-center border border-gray-200"
        >
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-800 leading-relaxed font-normal">
            {comfortingMessages[currentMessage]}
          </p>
        </motion.div>

        {/* Nature sounds */}
        <div className="space-y-5">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 text-center">
            Nature Sounds
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {sounds.map((sound, idx) => (
              <motion.div
                key={sound.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-200"
              >
                <AudioPlayer
                  src={sound.src}
                  label={sound.name}
                  icon={sound.icon}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => router.push('/')}
          className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white text-gray-700 shadow-sm hover:shadow-md text-base sm:text-lg font-medium transition-all border border-gray-300 hover:border-gray-400"
        >
          Back to Home
        </motion.button>
      </div>
    </div>
  )
}