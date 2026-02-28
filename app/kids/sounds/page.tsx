'use client'

import { motion } from 'framer-motion'
import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAudio } from '@/contexts/AudioContext'

const sounds = [
  { name: 'Lullaby', emoji: '🎵', src: '/audio/lullaby.mp3' },
  { name: 'Forest Birds', emoji: '🐦', src: '/audio/birds.mp3' },
  { name: 'Soft Rain', emoji: '🌧️', src: '/audio/rain.mp3' },
]

export default function SoftSounds() {
  const router = useRouter()
  const { playAudio, stopAllAudio } = useAudio()
  const [playingSound, setPlayingSound] = useState<string | null>(null)
  const audioRefs = {
    lullaby: useRef<HTMLAudioElement>(null),
    birds: useRef<HTMLAudioElement>(null),
    rain: useRef<HTMLAudioElement>(null),
  }

  const toggleSound = (soundName: string, soundKey: keyof typeof audioRefs) => {
    const audio = audioRefs[soundKey].current
    if (!audio) return

    if (playingSound === soundName) {
      // Stop if already playing
      audio.pause()
      audio.currentTime = 0
      setPlayingSound(null)
      stopAllAudio()
    } else {
      // Stop other sounds
      stopAllAudio()
      Object.values(audioRefs).forEach((ref) => {
        if (ref.current) {
          ref.current.pause()
          ref.current.currentTime = 0
        }
      })

      // Play new sound
      playAudio(audio)
      audio.volume = 0.3
      audio.loop = true
      audio.play().catch(() => {})
      setPlayingSound(soundName)
    }
  }

  const stopAll = () => {
    stopAllAudio()
    Object.values(audioRefs).forEach((ref) => {
      if (ref.current) {
        ref.current.pause()
        ref.current.currentTime = 0
      }
    })
    setPlayingSound(null)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gradient-to-br from-mint-100 via-green-50 to-emerald-50 relative overflow-hidden">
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
        <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-r from-green-200/40 via-emerald-200/40 to-teal-200/40 blur-3xl" />
      </motion.div>

      <div className="relative z-10 w-full max-w-3xl space-y-6 sm:space-y-8 px-2">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              🎵 Soft Sounds
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium">
            Listen to calming sounds
          </p>
        </motion.div>

        {/* Sound Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {sounds.map((sound, idx) => {
            const soundKey = idx === 0 ? 'lullaby' : idx === 1 ? 'birds' : 'rain'
            const isPlaying = playingSound === sound.name

            return (
              <motion.button
                key={sound.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => toggleSound(sound.name, soundKey)}
                className={`py-6 sm:py-8 px-4 sm:px-6 rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center gap-3 sm:gap-4 min-h-[140px] sm:min-h-[160px] ${
                  isPlaying
                    ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white border-2 border-green-300'
                    : 'bg-white/90 backdrop-blur-sm text-gray-800 border-2 border-gray-200'
                }`}
              >
                <span className="text-5xl sm:text-6xl">{sound.emoji}</span>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">{sound.name}</span>
                {isPlaying && (
                  <span className="text-sm sm:text-base text-white/90">Playing...</span>
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Stop Button */}
        {playingSound && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={stopAll}
            className="w-full py-5 sm:py-6 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-red-400 to-orange-400 text-white text-xl sm:text-2xl md:text-3xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            ⏹️ Stop Sound
          </motion.button>
        )}

        {/* Back Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            stopAll()
            router.push('/kids')
          }}
          className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-sm text-gray-800 text-lg sm:text-xl md:text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-200"
        >
          ← Back
        </motion.button>
      </div>

      {/* Audio elements */}
      <audio ref={audioRefs.lullaby} src={sounds[0].src} preload="auto" loop />
      <audio ref={audioRefs.birds} src={sounds[1].src} preload="auto" loop />
      <audio ref={audioRefs.rain} src={sounds[2].src} preload="auto" loop />
    </div>
  )
}

