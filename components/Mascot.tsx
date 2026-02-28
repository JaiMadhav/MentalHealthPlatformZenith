'use client'

import { motion } from 'framer-motion'

interface MascotProps {
  size?: number
  animation?: 'idle' | 'float' | 'blink' | 'pulse' | 'bounce'
  className?: string
}

export default function Mascot({ size = 120, animation = 'idle', className = '' }: MascotProps) {
  const animations = {
    idle: {
      scale: [1, 1.05, 1],
      y: [0, -3, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
    float: {
      y: [0, -8, 0],
      rotate: [0, 2, -2, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
    blink: {
      scale: [1, 0.95, 1],
      transition: {
        duration: 0.4,
        repeat: 2,
      },
    },
    pulse: {
      scale: [1, 1.1, 1],
      opacity: [1, 0.8, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
    bounce: {
      y: [0, -10, 0],
      transition: {
        duration: 0.6,
        repeat: Infinity,
        ease: 'easeOut',
      },
    },
  }

  return (
    <motion.div
      className={`relative ${className}`}
      animate={animations[animation]}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Outer glow */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="url(#glowGradient)"
          opacity="0.3"
        />
        
        {/* Main body - soft cloud/star shape */}
        <path
          d="M100 30 C120 20, 140 25, 150 45 C170 40, 180 60, 175 75 C185 80, 190 95, 180 110 C190 120, 185 140, 170 150 C175 165, 160 175, 145 170 C140 185, 120 190, 100 180 C80 190, 60 185, 55 170 C40 175, 25 165, 20 150 C10 140, 15 120, 25 110 C15 95, 20 80, 30 75 C25 60, 35 40, 55 45 C60 25, 80 20, 100 30 Z"
          fill="url(#bodyGradient)"
          stroke="url(#strokeGradient)"
          strokeWidth="2"
        />
        
        {/* Soft inner glow */}
        <ellipse
          cx="100"
          cy="100"
          rx="50"
          ry="60"
          fill="url(#innerGlow)"
          opacity="0.4"
        />
        
        {/* Eyes - gentle and warm */}
        <circle
          cx="85"
          cy="90"
          r="8"
          fill="url(#eyeGradient)"
        />
        <circle
          cx="115"
          cy="90"
          r="8"
          fill="url(#eyeGradient)"
        />
        
        {/* Eye highlights */}
        <circle
          cx="88"
          cy="87"
          r="3"
          fill="white"
          opacity="0.8"
        />
        <circle
          cx="118"
          cy="87"
          r="3"
          fill="white"
          opacity="0.8"
        />
        
        {/* Soft smile */}
        <path
          d="M 85 120 Q 100 130, 115 120"
          stroke="url(#smileGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        
        {/* Floating particles */}
        <circle cx="50" cy="50" r="3" fill="url(#particleGradient)" opacity="0.6">
          <animate
            attributeName="opacity"
            values="0.3;0.8;0.3"
            dur="3s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="150" cy="60" r="2.5" fill="url(#particleGradient)" opacity="0.5">
          <animate
            attributeName="opacity"
            values="0.2;0.7;0.2"
            dur="4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="160" cy="140" r="2" fill="url(#particleGradient)" opacity="0.4">
          <animate
            attributeName="opacity"
            values="0.1;0.6;0.1"
            dur="5s"
            repeatCount="indefinite"
          />
        </circle>
        
        {/* Gradients */}
        <defs>
          <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a8d5ba" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#b8d4f0" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#e8d4f0" stopOpacity="0.4" />
          </linearGradient>
          
          <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b8d4f0" />
            <stop offset="50%" stopColor="#a8d5ba" />
            <stop offset="100%" stopColor="#e8d4f0" />
          </linearGradient>
          
          <linearGradient id="strokeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#98c4d0" />
            <stop offset="100%" stopColor="#d8c4e0" />
          </linearGradient>
          
          <radialGradient id="innerGlow" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="eyeGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#5a7a8a" />
            <stop offset="100%" stopColor="#3a5a6a" />
          </radialGradient>
          
          <linearGradient id="smileGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7a9a8a" />
            <stop offset="100%" stopColor="#8a9aaa" />
          </linearGradient>
          
          <radialGradient id="particleGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  )
}

