'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'

interface MascotBubbleProps {
  message: string
  show?: boolean
  onClose?: () => void
}

export default function MascotBubble({ message, show = true, onClose }: MascotBubbleProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex items-start gap-4 p-4 bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg border border-white/50 max-w-sm"
        >
          <div className="flex-shrink-0">
            <Mascot size={60} animation="float" />
          </div>
          <div className="flex-1 pt-2">
            <p className="text-gray-700 text-base leading-relaxed font-medium">
              {message}
            </p>
            {onClose && (
              <button
                onClick={onClose}
                className="mt-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Got it
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

