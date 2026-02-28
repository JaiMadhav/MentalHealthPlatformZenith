'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { firstAidTopics, FirstAidTopic } from '@/data/firstAid'

export default function FirstAidTopicPage() {
  const params = useParams()
  const router = useRouter()
  const topicId = params.topic as string
  const [currentStep, setCurrentStep] = useState(0)
  const [topic, setTopic] = useState<FirstAidTopic | null>(null)

  useEffect(() => {
    const foundTopic = firstAidTopics.find((t) => t.id === topicId)
    if (foundTopic) {
      setTopic(foundTopic)
      // Load saved progress from localStorage
      const savedStep = localStorage.getItem(`firstaid-${topicId}-step`)
      if (savedStep) {
        const stepNum = parseInt(savedStep, 10)
        if (stepNum >= 0 && stepNum < foundTopic.steps.length) {
          setCurrentStep(stepNum)
        }
      }
    }
  }, [topicId])

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-700">Topic not found</p>
      </div>
    )
  }

  const totalSteps = topic.steps.length
  const currentStepData = topic.steps[currentStep]

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      const nextStep = currentStep + 1
      setCurrentStep(nextStep)
      // Save progress to localStorage
      localStorage.setItem(`firstaid-${topicId}-step`, nextStep.toString())
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1
      setCurrentStep(prevStep)
      localStorage.setItem(`firstaid-${topicId}-step`, prevStep.toString())
    }
  }


  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50 relative">
      <div className="relative z-10 w-full max-w-4xl space-y-6 sm:space-y-8 px-2">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center border-b border-gray-200 pb-4 sm:pb-6"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-2">
            {topic.title}
          </h1>
        </motion.div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-2">
          <p className="text-base sm:text-lg md:text-xl text-gray-600 font-medium">
            Step {currentStep + 1} of {totalSteps}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-blue-600 rounded-full"
          />
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-lg shadow-md p-6 sm:p-8 md:p-10 border border-gray-200"
          >
            {/* Step Number and Instruction */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                    {currentStepData.number}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight">
                  {currentStepData.instruction}
                </h2>
              </div>
            </div>

            {/* Image - Dynamic for 1080x1440 portrait images */}
            <div className="w-full mb-6 sm:mb-8 rounded-lg overflow-hidden bg-gray-100 border border-gray-300">
              <div className="flex items-center justify-center bg-gray-50" style={{ aspectRatio: '1080/1440', minHeight: '300px', maxHeight: '600px' }}>
                <img
                  src={currentStepData.imagePath}
                  alt={`Step ${currentStepData.number}: ${currentStepData.instruction}`}
                  className="w-full h-full object-contain"
                  style={{ maxWidth: '100%', maxHeight: '100%' }}
                  onError={(e) => {
                    // Show placeholder if image doesn't exist
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.innerHTML = `
                        <div class="flex flex-col items-center justify-center p-8 text-gray-400 w-full h-full">
                          <svg class="w-12 h-12 sm:w-16 sm:h-16 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                          </svg>
                          <p class="text-xs sm:text-sm text-center text-gray-400">Image placeholder<br/><span class="text-gray-500">${currentStepData.imagePath}</span></p>
                        </div>
                      `
                    }
                  }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-center gap-6 sm:gap-8 md:gap-10">
          {/* Left Arrow - Previous */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center transition-all duration-200 ${
              currentStep === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300 shadow-sm hover:shadow'
            }`}
          >
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </motion.button>

          {/* Right Arrow - Next */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            disabled={currentStep === totalSteps - 1}
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center transition-all duration-200 ${
              currentStep === totalSteps - 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow'
            }`}
          >
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.button>
        </div>

        {/* Emergency Helpline Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => router.push('/emergency')}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-red-600 text-white text-base sm:text-lg md:text-xl font-semibold shadow-sm hover:shadow-md hover:bg-red-700 transition-all duration-200"
          >
            Emergency Helpline
          </motion.button>
        </motion.div>

        {/* Safety Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-amber-50 rounded-lg p-5 sm:p-6 md:p-8 shadow-sm border-l-4 border-amber-400"
        >
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
            <span className="font-semibold text-amber-800">Safety Notice:</span> If condition worsens or victim becomes unresponsive, seek immediate medical help.
          </p>
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => router.push('/firstaid')}
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-lg bg-white text-gray-700 shadow-sm hover:shadow-md text-base sm:text-lg font-medium transition-all duration-200 border border-gray-300 hover:border-gray-400"
          >
            Back to First Aid
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

