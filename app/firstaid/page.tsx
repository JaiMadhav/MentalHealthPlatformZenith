'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { firstAidTopics } from '@/data/firstAid'

export default function FirstAidPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50 relative">
      <div className="relative z-10 w-full max-w-6xl space-y-8 sm:space-y-10 px-2">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center border-b border-gray-200 pb-6 sm:pb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-3 sm:mb-4">
            Physical First Aid
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal px-2">
            Step-by-step guidance for common medical emergencies
          </p>
        </motion.div>

        {/* Emergency Topics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {firstAidTopics.map((topic, idx) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -2 }}
            >
              <button
                onClick={() => router.push(`/firstaid/${topic.id}`)}
                className="w-full rounded-lg bg-white p-4 sm:p-5 md:p-6 shadow-md hover:shadow-lg transition-all duration-200 min-h-[100px] sm:min-h-[110px] md:min-h-[120px] flex flex-col items-start justify-center border border-gray-200 hover:border-gray-300 text-left group"
              >
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight transition-colors text-gray-900 group-hover:text-blue-600" style={{ color: '#111827' }}>
                  {topic.title}
                </h3>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Safety Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-amber-50 rounded-lg p-5 sm:p-6 md:p-8 shadow-sm border-l-4 border-amber-400 mt-8 sm:mt-10"
        >
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
            <span className="font-semibold text-amber-800">Important:</span> This information is for educational purposes only and does not replace professional medical help. Always call emergency services when possible.
          </p>
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-6 sm:mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => router.push('/')}
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-lg bg-white text-gray-700 shadow-sm hover:shadow-md text-base sm:text-lg font-medium transition-all duration-200 border border-gray-300 hover:border-gray-400"
          >
            Back to Home
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

