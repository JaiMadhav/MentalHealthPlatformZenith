'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAudio } from '@/contexts/AudioContext'

interface Star {
  id: number
  x: number
  y: number
  size: number
}

export default function MagicStars() {
  const router = useRouter()
  const [stars, setStars] = useState<Star[]>([])
  const [soundEnabled, setSoundEnabled] = useState(false)
  const chimeAudioRef = useRef<HTMLAudioElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const lastClickTime = useRef<number>(0)
  const { playAudio } = useAudio()

  const addStar = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    
    // Prevent multiple stars on rapid clicks (debounce - 200ms)
    const now = Date.now()
    if (now - lastClickTime.current < 200) {
      return
    }
    lastClickTime.current = now
    
    // Prevent default and stop propagation to avoid multiple events
    e.preventDefault()
    e.stopPropagation()
    
    const rect = containerRef.current.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    
    // Calculate exact cursor position relative to container
    const x = clientX - rect.left
    const y = clientY - rect.top
    
    const newStar: Star = {
      id: Date.now() + Math.random(),
      x: x,
      y: y,
      size: Math.random() * 40 + 30,
    }

    setStars((prev) => [...prev, newStar])

    // Play chime if enabled
    if (soundEnabled && chimeAudioRef.current) {
      playAudio(chimeAudioRef.current)
      chimeAudioRef.current.currentTime = 0
      chimeAudioRef.current.play().catch(() => {})
    }

    // Remove star after 5 seconds
    setTimeout(() => {
      setStars((prev) => prev.filter((s) => s.id !== newStar.id))
    }, 5000)
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-4 pb-24 md:pb-6 sm:p-6 bg-gradient-to-b from-gray-950 via-purple-950 to-indigo-950 relative overflow-hidden">
      
      {/* Stars container */}
      <div className="relative z-10 w-full max-w-4xl flex-1 flex flex-col">
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2 sm:mb-3">
            ✨ Magic Stars ✨
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-purple-200 font-medium">
            Tap the stars to light the sky
          </p>
        </div>

        <motion.div
          ref={containerRef}
          onClick={addStar}
          onTouchStart={(e) => {
            e.preventDefault()
            addStar(e)
          }}
          className="flex-1 relative min-h-[400px] sm:min-h-[500px] md:min-h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer bg-gradient-to-b from-gray-950/50 to-black/50 border-2 border-purple-500/30"
          style={{ touchAction: 'manipulation' }}
        >
          <AnimatePresence>
            {stars.map((star) => (
              <motion.div
                key={star.id}
                className="absolute text-5xl sm:text-6xl md:text-7xl"
                style={{
                  left: `${star.x}px`,
                  top: `${star.y}px`,
                  transform: 'translate(-50%, -50%)',
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                }}
                initial={{ opacity: 0, scale: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 0.8, 1, 0.9, 1],
                  scale: [0, 1.2, 1, 1.1, 1],
                  rotate: [0, 180, 360],
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{
                  opacity: {
                    duration: 5,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  },
                  scale: {
                    duration: 2,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  },
                  rotate: {
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                }}
              >
                ⭐
              </motion.div>
            ))}
          </AnimatePresence>

          {stars.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-xl sm:text-2xl md:text-3xl text-purple-300/70 font-medium text-center px-4">
                Tap anywhere to create a star ✨
              </p>
            </div>
          )}
        </motion.div>

        {/* Controls */}
        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl sm:rounded-3xl text-lg sm:text-xl md:text-2xl font-bold shadow-lg transition-all duration-300 ${
              soundEnabled
                ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white'
                : 'bg-white/20 backdrop-blur-sm text-purple-200 border-2 border-purple-400/50'
            }`}
          >
            {soundEnabled ? '🔔 Sound ON' : '🔕 Sound OFF'}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push('/kids')}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-sm text-gray-800 text-lg sm:text-xl md:text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            ← Back
          </motion.button>
        </div>
      </div>

      <audio ref={chimeAudioRef} src="/audio/bell.mp3" preload="auto" />
    </div>
  )
}

