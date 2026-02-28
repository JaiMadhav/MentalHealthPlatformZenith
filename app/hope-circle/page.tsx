'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const sessionSteps = [
  {
    title: 'Sit Together',
    instruction: 'Find a comfortable space. Sit together in a circle or close to each other.',
    duration: null,
  },
  {
    title: 'Deep Breath Together',
    instruction: 'Take three deep breaths together. Breathe in... hold... breathe out.',
    duration: null,
  },
  {
    title: 'Silent Moment',
    instruction: 'Sit in silence together for 30 seconds. Feel the calm connection.',
    duration: 30,
  },
  {
    title: 'Share a Memory',
    instruction: 'Each person shares one positive memory or something they are grateful for.',
    duration: null,
  },
  {
    title: 'Words of Encouragement',
    instruction: 'Speak words of encouragement to each other. "You are strong." "We are together."',
    duration: null,
  },
  {
    title: 'Final Breath',
    instruction: 'Take one final deep breath together. You are not alone.',
    duration: null,
  },
]

export default function HopeCircle() {
  const router = useRouter()
  const [sessionStarted, setSessionStarted] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [timeLeft, setTimeLeft] = useState<number | null>(null)
  const [totalTime, setTotalTime] = useState(0)

  useEffect(() => {
    if (sessionStarted) {
      const interval = setInterval(() => {
        setTotalTime((prev) => prev + 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [sessionStarted])

  useEffect(() => {
    const step = sessionSteps[currentStep]
    if (step.duration) {
      setTimeLeft(step.duration)
      const interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === null || prev <= 1) {
            clearInterval(interval)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(interval)
    } else {
      setTimeLeft(null)
    }
  }, [currentStep])

  const handleNext = () => {
    if (currentStep < sessionSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setSessionStarted(false)
      setCurrentStep(0)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!sessionStarted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50">
        <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center border-b border-gray-200 pb-6 sm:pb-8"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-3 sm:mb-4">
              Hope Circle
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal">
              A community healing guide
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg p-6 sm:p-8 md:p-10 shadow-sm space-y-4 border border-gray-200"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 text-center mb-4">
              Welcome to Hope Circle
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed text-center">
              This is a guided session to bring people together for mutual support and healing.
              Gather with friends, family, or neighbors and follow along together.
            </p>
            <div className="mt-6 p-4 sm:p-6 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-base sm:text-lg md:text-xl text-gray-700 text-center font-medium">
                <strong>Duration:</strong> Approximately 5 minutes
              </p>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setSessionStarted(true)}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white shadow-sm hover:shadow-md hover:bg-blue-700 text-base sm:text-lg font-medium transition-all"
          >
            Start Session
          </motion.button>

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

  const currentStepData = sessionSteps[currentStep]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-gray-50">
      <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
        {/* Timer */}
        <div className="text-center">
          <p className="text-base sm:text-lg md:text-xl text-gray-700 font-medium">Session Time: {formatTime(totalTime)}</p>
        </div>

        {/* Progress */}
        <div className="flex justify-center gap-2 sm:gap-3">
          {sessionSteps.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 sm:h-3 rounded-full transition-all ${
                idx === currentStep
                  ? 'bg-blue-600 w-12 sm:w-16'
                  : idx < currentStep
                  ? 'bg-blue-400 opacity-60 w-6 sm:w-8'
                  : 'bg-gray-300 w-6 sm:w-8'
              }`}
            />
          ))}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-lg p-6 sm:p-8 md:p-12 shadow-sm min-h-[300px] sm:min-h-[350px] md:min-h-[400px] flex flex-col justify-center border border-gray-200"
          >
            <div className="text-center space-y-6 sm:space-y-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900">
                Step {currentStep + 1}: {currentStepData.title}
              </h2>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-normal px-2">
                {currentStepData.instruction}
              </p>
              {timeLeft !== null && timeLeft > 0 && (
                <motion.div
                  key={timeLeft}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="mt-6 sm:mt-8 text-4xl sm:text-5xl md:text-6xl font-bold text-blue-600"
                >
                  {timeLeft}
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {currentStep > 0 && (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white text-gray-700 shadow-sm hover:shadow-md text-base sm:text-lg font-medium transition-all border border-gray-300 hover:border-gray-400"
            >
              Previous
            </motion.button>
          )}
          {currentStep < sessionSteps.length - 1 ? (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleNext}
              className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white shadow-sm hover:shadow-md hover:bg-blue-700 text-base sm:text-lg font-medium transition-all"
            >
              Next Step
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleNext}
              className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white shadow-sm hover:shadow-md hover:bg-blue-700 text-base sm:text-lg font-medium transition-all"
            >
              Finish Session
            </motion.button>
          )}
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