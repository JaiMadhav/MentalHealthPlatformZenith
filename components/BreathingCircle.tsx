'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface BreathingCircleProps {
  size?: number
  showText?: boolean
  text?: string
}

export default function BreathingCircle({
  size = 200,
  showText = true,
  text,
}: BreathingCircleProps) {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale')

  const inhaleDuration = 4000
  const holdDuration = 7000
  const exhaleDuration = 8000
  const totalDuration = inhaleDuration + holdDuration + exhaleDuration

  useEffect(() => {
    const cycle = () => {
      setPhase('inhale')
      setTimeout(() => setPhase('hold'), inhaleDuration)
      setTimeout(() => setPhase('exhale'), inhaleDuration + holdDuration)
      setTimeout(() => cycle(), totalDuration)
    }
    cycle()
  }, [])

  const getScale = () => {
    if (phase === 'inhale' || phase === 'hold') return 1.2
    return 1
  }

  const getDuration = () => {
    if (phase === 'inhale') return 4
    if (phase === 'hold') return 7
    return 8
  }

  const getText = () => {
    if (text) return text
    if (phase === 'inhale') return 'Breathe in...'
    if (phase === 'hold') return 'Hold...'
    return 'Breathe out...'
  }

  const getPhaseColor = () => {
    if (phase === 'inhale') return 'from-blue-400 to-blue-600'
    if (phase === 'hold') return 'from-purple-400 to-purple-600'
    return 'from-teal-400 to-teal-600'
  }

  return (
    <div className="flex flex-col items-center justify-center">
      {showText && (
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
          {getText()}
        </h2>
      )}

      <motion.div
        className={`relative rounded-full bg-gradient-to-br ${getPhaseColor()} shadow-[0_0_40px_rgba(59,130,246,0.4)] flex items-center justify-center`}
        style={{ width: size, height: size }}
        animate={{
          scale: getScale(),
        }}
        transition={{
          duration: getDuration(),
          ease: 'easeInOut',
          repeat: Infinity,
        }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-white/30"
          animate={{
            scale: getScale(),
          }}
          transition={{
            duration: getDuration(),
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
        <div className="text-5xl sm:text-6xl md:text-7xl font-black text-white drop-shadow-2xl relative z-10">
          {phase === 'inhale' ? '4' : phase === 'hold' ? '7' : '8'}
        </div>
      </motion.div>
    </div>
  )
}