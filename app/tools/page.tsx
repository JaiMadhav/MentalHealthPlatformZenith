'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const tools = [
  { name: 'Guided Breathing', path: '/breathe', description: 'Follow a calming breathing exercise' },
  { name: 'Grounding Exercise', path: '/grounding', description: '5-4-3-2-1 technique to feel present' },
  { name: 'Comfort Library', path: '/comfort', description: 'Nature sounds and calming messages' },
  { name: 'Hope Helper Training', path: '/hope-helper', description: 'Learn to support others with kindness' },
]

export default function SelfHelpTools() {
  const router = useRouter()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50">
      <div className="relative z-10 w-full max-w-4xl space-y-8 sm:space-y-10 px-2">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center border-b border-gray-200 pb-6 sm:pb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-3 sm:mb-4">
            Self-Help Tools
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal">
            Tools to help you find calm and peace
          </p>
        </motion.div>

        <div className="space-y-4 sm:space-y-5">
          {tools.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link 
                href={tool.path} 
                className="block no-underline text-inherit visited:text-inherit"
                style={{ color: 'inherit' }}
              >
                <div className="w-full py-5 sm:py-6 px-6 sm:px-8 rounded-lg bg-white shadow-sm text-left transition-all border border-gray-200 active:shadow-md active:border-blue-400 active:bg-blue-50/30">
                  <div className="flex items-center gap-4 sm:gap-5">
                    <div className="flex-1">
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-2 active:text-blue-600 transition-colors" style={{ color: '#111827' }}>
                        {tool.name}
                      </h2>
                      <p className="text-base sm:text-lg text-gray-600">
                        {tool.description}
                      </p>
                    </div>
                    <svg className="w-6 h-6 text-gray-400 active:text-blue-600 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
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