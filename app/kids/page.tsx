'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const menuItems = [
  { name: 'Magic Stars', emoji: '✨', path: '/kids/stars', bgColor: 'bg-gradient-to-br from-yellow-100 to-orange-100' },
  { name: 'Calm Drawing', emoji: '🎨', path: '/kids/drawing', bgColor: 'bg-gradient-to-br from-pink-100 to-rose-100' },
  { name: 'Soft Sounds', emoji: '🎵', path: '/kids/sounds', bgColor: 'bg-gradient-to-br from-green-100 to-emerald-100' },
  { name: 'Calm Videos', emoji: '🎥', path: '/kids/videos', bgColor: 'bg-gradient-to-br from-violet-100 to-purple-100' },
]

export default function KidsMode() {
  const router = useRouter()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gradient-to-br from-sky-100 via-lavender-50 to-peach-50 relative overflow-hidden">
      {/* Gentle background animation */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.3, 0.4, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-r from-pink-200/40 via-purple-200/40 to-blue-200/40 blur-3xl" />
      </motion.div>

      <div className="relative z-10 w-full max-w-3xl space-y-6 sm:space-y-8 px-2">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-3 sm:mb-4">
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Kids Comfort Zone
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium px-2">
            A safe and calm space just for you 🌈
          </p>
        </motion.div>

        {/* Menu Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          {menuItems.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link href={item.path}>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full ${item.bgColor} rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center gap-3 sm:gap-4 min-h-[120px] sm:min-h-[140px] border-2 border-white/50`}
                >
                  <span className="text-4xl sm:text-5xl md:text-6xl">{item.emoji}</span>
                  <span className="text-base sm:text-lg md:text-xl font-bold text-gray-800 text-center leading-tight">
                    {item.name}
                  </span>
                </motion.button>
              </Link>
            </motion.div>
          ))}
        </div>


        {/* Back Home Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-4 sm:mt-6"
        >
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push('/')}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-sm text-gray-700 shadow-lg hover:shadow-xl text-lg sm:text-xl md:text-2xl font-semibold transition-all duration-300 border-2 border-gray-200"
          >
            ⬅️ Back Home
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
