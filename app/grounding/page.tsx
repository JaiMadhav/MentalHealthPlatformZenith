'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const steps = [
  {
    number: 5,
    sense: 'See',
    instruction: 'Name 5 things you can see around you',
    placeholder: 'Look around and notice the details...',
  },
  {
    number: 4,
    sense: 'Touch',
    instruction: 'Name 4 things you can touch',
    placeholder: 'Feel your surroundings...',
  },
  {
    number: 3,
    sense: 'Hear',
    instruction: 'Name 3 things you can hear',
    placeholder: 'Listen carefully to the sounds around you...',
  },
  {
    number: 2,
    sense: 'Smell/Remember',
    instruction: 'Name 2 things you can smell or 2 positive memories',
    placeholder: 'Recall pleasant scents or happy moments...',
  },
  {
    number: 1,
    sense: 'Breathe',
    instruction: 'Take a deep breath. Relax your shoulders.',
    placeholder: 'Breathe in... breathe out... feel the calm...',
  },
]

export default function GroundingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFinish = () => {
    router.push('/')
  }

  const current = steps[currentStep]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50">
      <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center border-b border-gray-200 pb-6 sm:pb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-3 sm:mb-4">
            5-4-3-2-1 Grounding
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal px-2">
            A technique to help you feel present and calm
          </p>
        </motion.div>

        {/* Progress indicator */}
        <div className="flex justify-center gap-2 sm:gap-3">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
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
              <div className="text-6xl sm:text-7xl md:text-8xl font-bold text-blue-600 mb-4 sm:mb-6">
                {current.number}
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900">
                {current.sense}
              </h2>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-normal px-2">
                {current.instruction}
              </p>
              <div className="mt-6 sm:mt-8 p-5 sm:p-6 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-base sm:text-lg md:text-xl text-gray-600 italic font-normal">
                  {current.placeholder}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {currentStep > 0 && (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleBack}
              className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white text-gray-700 shadow-sm hover:shadow-md text-base sm:text-lg font-medium transition-all border border-gray-300 hover:border-gray-400"
            >
              Back
            </motion.button>
          )}
          {currentStep < steps.length - 1 ? (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleNext}
              className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white shadow-sm hover:shadow-md hover:bg-blue-700 text-base sm:text-lg font-medium transition-all"
            >
              Next
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleFinish}
              className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white shadow-sm hover:shadow-md hover:bg-blue-700 text-base sm:text-lg font-medium transition-all"
            >
              Finish & Return Home
            </motion.button>
          )}
        </div>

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
  )
}