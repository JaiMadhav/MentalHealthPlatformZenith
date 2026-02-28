'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      transition={{ duration: 0.3 }}
      className={`bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/50 ${className}`}
    >
      {children}
    </motion.div>
  )
}

