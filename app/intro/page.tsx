'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import Button from '@/components/ui/Button'
import Mascot from '@/components/Mascot'

const introScreen = {
  id: 1,
  title: 'Welcome to ZENSAFE',
  text: [
    "You're safe here.",
    'This space is designed for calm, support, and healing.',
    "Take your time. There's no rush.",
    'No login required. No tracking. Everything stays on your device.',
  ],
  buttonText: 'Get Started',
}

export default function IntroFlow() {
  const [isExiting, setIsExiting] = useState(false)

  const handleNext = () => {
    // Redirect to home page
    setIsExiting(true)
    if (typeof window !== 'undefined') {
      localStorage.setItem('introSeen', 'true')
      sessionStorage.setItem('justCompletedIntro', 'true')
      document.cookie = 'introSeen=true; path=/; max-age=31536000'
    }
    // Redirect to home page after intro completion
    setTimeout(() => {
      // Use window.location.href to force full page reload and ensure cookie is read
      window.location.href = '/'
    }, 500)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 pb-24 md:pb-6 relative overflow-hidden bg-gray-50">

      <AnimatePresence mode="wait">
        {!isExiting && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl space-y-8"
          >
            {/* Title with Mascot */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center border-b border-gray-200 pb-8 mb-8"
            >
              <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 mb-4">
                {/* Mascot - visible on all devices */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
                  className="flex-shrink-0"
                >
                  {/* Responsive Mascot - different sizes for different breakpoints */}
                  <div className="block sm:hidden">
                    <Mascot size={60} animation="float" />
                  </div>
                  <div className="hidden sm:block md:hidden">
                    <Mascot size={70} animation="float" />
                  </div>
                  <div className="hidden md:block">
                    <Mascot size={90} animation="float" />
                  </div>
                </motion.div>
                
                {/* Title */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 tracking-wide">
                  {introScreen.title}
                </h1>
              </div>
            </motion.div>

            {/* Text content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-6 text-center"
            >
              {introScreen.text.map((line, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-800 font-medium leading-relaxed"
                >
                  {line}
                </motion.p>
              ))}
            </motion.div>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="pt-6"
            >
              <div className="flex justify-center">
                <Button onClick={handleNext} size="lg" className="w-full max-w-xs">
                  {introScreen.buttonText}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
