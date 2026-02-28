'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const modules = [
  {
    title: 'Comfort Someone in Panic',
    steps: [
      {
        title: 'Stay Calm',
        content: 'Your calm presence helps them. Take deep breaths yourself.',
      },
      {
        title: 'Speak Gently',
        content: 'Use a soft, steady voice. Say: "I am here with you. You are safe."',
      },
      {
        title: 'Ground Them',
        content: 'Help them notice their surroundings. "Can you feel your feet on the ground? Can you see something blue?"',
      },
      {
        title: 'Breathe Together',
        content: 'Invite them to breathe with you. "Breathe in with me... and out."',
      },
      {
        title: 'Be Patient',
        content: 'Panic takes time to pass. Stay with them. You don\'t need to fix everything.',
      },
    ],
  },
  {
    title: 'Support a Scared Child',
    steps: [
      {
        title: 'Get on Their Level',
        content: 'Kneel or sit so you are eye-to-eye. This makes you less intimidating.',
      },
      {
        title: 'Validate Their Feelings',
        content: 'Say: "It\'s okay to feel scared. I feel scared sometimes too."',
      },
      {
        title: 'Use Simple Words',
        content: 'Explain things in simple, honest ways. Avoid making promises you can\'t keep.',
      },
      {
        title: 'Offer Comfort',
        content: 'A hug, holding hands, or sitting together can be very calming.',
      },
      {
        title: 'Distract Gently',
        content: 'Sometimes a game, story, or drawing can help shift their focus.',
      },
    ],
  },
  {
    title: 'Listen with Kindness',
    steps: [
      {
        title: 'Be Present',
        content: 'Put away distractions. Give them your full attention.',
      },
      {
        title: 'Listen Without Judging',
        content: 'You don\'t need to agree or disagree. Just hear what they are saying.',
      },
      {
        title: 'Reflect Back',
        content: 'Repeat what you heard: "It sounds like you\'re feeling..." This shows you understand.',
      },
      {
        title: 'Ask Open Questions',
        content: 'Ask: "What do you need right now?" or "How can I help?"',
      },
      {
        title: 'Don\'t Try to Fix',
        content: 'Sometimes people just need to be heard. You don\'t need to solve everything.',
      },
    ],
  },
]

export default function HopeHelperTraining() {
  const router = useRouter()
  const [selectedModule, setSelectedModule] = useState<number | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [completedModules, setCompletedModules] = useState<boolean[]>([])

  const handleModuleSelect = (index: number) => {
    setSelectedModule(index)
    setCurrentStep(0)
  }

  const handleNext = () => {
    if (selectedModule !== null) {
      const module = modules[selectedModule]
      if (currentStep < module.steps.length - 1) {
        setCurrentStep(currentStep + 1)
      } else {
        const newCompleted = [...completedModules]
        newCompleted[selectedModule] = true
        setCompletedModules(newCompleted)
        setSelectedModule(null)
        setCurrentStep(0)
      }
    }
  }

  const handleBack = () => {
    if (selectedModule !== null && currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else {
      setSelectedModule(null)
      setCurrentStep(0)
    }
  }

  const allModulesCompleted = completedModules.length === modules.length && completedModules.every((c) => c)

  if (allModulesCompleted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50">
        <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 sm:p-8 md:p-10 shadow-sm text-center border border-gray-200"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              You are now a Hope Helper!
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-normal">
              You have learned valuable skills to support others during difficult times.
              Remember: your presence, kindness, and listening ear can make a world of difference.
            </p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setCompletedModules([])}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white shadow-sm hover:shadow-md hover:bg-blue-700 text-base sm:text-lg font-medium transition-all"
          >
            Review Training Again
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

  if (selectedModule === null) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50">
        <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center border-b border-gray-200 pb-6 sm:pb-8"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-3 sm:mb-4">
              Hope Helper Training
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal">
              Learn how to support others with kindness
            </p>
          </motion.div>

          <div className="space-y-4 sm:space-y-5">
            {modules.map((module, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => handleModuleSelect(idx)}
                className={`w-full py-5 sm:py-6 px-6 sm:px-8 rounded-lg shadow-sm hover:shadow-md text-left transition-all ${
                  completedModules[idx]
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-900 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-2">{module.title}</h2>
                    <p className="text-base sm:text-lg opacity-80">
                      {module.steps.length} steps
                    </p>
                  </div>
                  {completedModules[idx] && (
                    <span className="text-2xl sm:text-3xl">✓</span>
                  )}
                </div>
              </motion.button>
            ))}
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

  const module = modules[selectedModule]
  const step = module.steps[currentStep]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-gray-50">
      <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
        <div className="text-center border-b border-gray-200 pb-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900">{module.title}</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mt-2">
            Step {currentStep + 1} of {module.steps.length}
          </p>
        </div>

        {/* Progress */}
        <div className="flex justify-center gap-2 sm:gap-3">
          {module.steps.map((_, idx) => (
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
            <div className="space-y-6 sm:space-y-8">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 text-center">
                {step.title}
              </h3>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed text-center font-normal px-2">
                {step.content}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={handleBack}
            className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white text-gray-700 shadow-sm hover:shadow-md text-base sm:text-lg font-medium transition-all border border-gray-300 hover:border-gray-400"
          >
            Back
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={handleNext}
            className="flex-1 py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white shadow-sm hover:shadow-md hover:bg-blue-700 text-base sm:text-lg font-medium transition-all"
          >
            {currentStep < module.steps.length - 1 ? 'Next' : 'Complete'}
          </motion.button>
        </div>
      </div>
    </div>
  )
}