'use client'

import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { useAudio } from '@/contexts/AudioContext'

const affirmations = {
  anxious: [
    'This feeling will pass.',
    'You are safe in this moment.',
    'Take one breath at a time.',
    'Your body is trying to help you.',
    'You have survived difficult moments before.',
    'Right now, you are okay.',
  ],
  scared: [
    'You are not alone.',
    'Fear is temporary.',
    'You are stronger than you feel.',
    'This moment is not forever.',
    'Your feelings are valid.',
    'You can find calm again.',
  ],
  sad: [
    'Your feelings matter.',
    'It is okay to feel this way.',
    'This sadness will ease.',
    'You deserve kindness.',
    'Healing takes time.',
    'You are worthy of care.',
  ],
  lonely: [
    'You are connected to others.',
    'Many people care about you.',
    'This loneliness will pass.',
    'You are never truly alone.',
    'Your presence matters.',
    'Connection is possible again.',
  ],
}

export default function EmotionPage() {
  const params = useParams()
  const router = useRouter()
  const emotion = params.emotion as string
  const [currentAffirmation, setCurrentAffirmation] = useState(0)
  const [showAffirmations, setShowAffirmations] = useState(false)
  const calmAudioRef = useRef<HTMLAudioElement>(null)
  const { playAudio } = useAudio()

  const messages = affirmations[emotion as keyof typeof affirmations] || affirmations.anxious

  // Auto-play calm nature audio when page loads
  useEffect(() => {
    if (calmAudioRef.current) {
      playAudio(calmAudioRef.current)
      calmAudioRef.current.play().catch(() => {})
    }

    return () => {
      if (calmAudioRef.current) {
        calmAudioRef.current.pause()
      }
    }
  }, [playAudio])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAffirmations(true)
    }, 2000)

    const affirmationTimer = setInterval(() => {
      setCurrentAffirmation((prev) => (prev + 1) % messages.length)
    }, 5000)

    return () => {
      clearTimeout(timer)
      clearInterval(affirmationTimer)
    }
  }, [messages.length])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50">
      <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center border-b border-gray-200 pb-6 sm:pb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-3 sm:mb-4">
            You feel {emotion}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal px-2">
            That's okay. Let's find calm together.
          </p>
        </motion.div>

        {/* Affirmations */}
        {showAffirmations && (
          <motion.div
            key={currentAffirmation}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-lg p-6 sm:p-8 md:p-10 shadow-sm min-h-[150px] sm:min-h-[180px] md:min-h-[200px] flex items-center justify-center border border-gray-200"
          >
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-800 text-center leading-relaxed font-normal px-2">
              {messages[currentAffirmation]}
            </p>
          </motion.div>
        )}

        {/* Hidden audio element - auto-plays */}
        <audio ref={calmAudioRef} src="/audio/calm-nature.mp3" preload="auto" loop className="hidden" />

        {/* Action Buttons */}
        <div className="space-y-4 sm:space-y-5 pt-4 sm:pt-6">
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => window.location.reload()}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white text-base sm:text-lg font-medium shadow-sm hover:shadow-md hover:bg-blue-700 transition-all"
          >
            Repeat Calming Exercise
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => router.push('/grounding')}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white text-gray-700 text-base sm:text-lg font-medium shadow-sm hover:shadow-md transition-all border border-gray-300 hover:border-gray-400"
          >
            Try Grounding Exercise
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => router.push('/')}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white text-gray-700 text-base sm:text-lg font-medium shadow-sm hover:shadow-md transition-all border border-gray-300 hover:border-gray-400"
          >
            Back to Home
          </motion.button>
        </div>
      </div>
    </div>
  )
}