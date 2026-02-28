'use client'

import { motion } from 'framer-motion'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

const navItems = [
  { path: '/', label: 'Home', emoji: '🏠', shortLabel: 'Home' },
  { path: '/breathe', label: 'Breathe', emoji: '💨', shortLabel: 'Breathe' },
  { path: '/tools', label: 'Tools', emoji: '🛠️', shortLabel: 'Tools' },
]

export default function MobileNav() {
  const pathname = usePathname()
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [silentMode, setSilentMode] = useState(false)

  // Check for silent mode
  useEffect(() => {
    const checkSilentMode = () => {
      const silentModeElement = document.querySelector('[data-silent-mode="true"]')
      setSilentMode(!!silentModeElement)
    }
    
    checkSilentMode()
    const interval = setInterval(checkSilentMode, 100)
    
    return () => clearInterval(interval)
  }, [pathname])

  // Hide nav when scrolling down, show when scrolling up
  useEffect(() => {
    // Don't add scroll listener on intro page
    if (pathname === '/intro') {
      return
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY < 50) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY, pathname])

  // Hide nav on intro page - must be after all hooks
  if (pathname === '/intro') {
    return null
  }

  // Always show nav in silent mode so user can navigate back
  const shouldShow = silentMode ? true : isVisible

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: shouldShow ? 0 : 100 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed bottom-0 left-0 right-0 z-[70] md:hidden"
    >
      <div className={`backdrop-blur-xl border-t-2 shadow-[0_-4px_30px_rgba(0,0,0,0.15)] ${
        silentMode 
          ? 'bg-gray-800/95 border-gray-600/60' 
          : 'bg-gradient-to-t from-white via-white/95 to-white/90 border-gray-200/60'
      }`}>
        <div className="grid grid-cols-3 gap-2 px-2 py-3 safe-area-inset-bottom">
          {navItems.map((item) => {
            const isActive = pathname === item.path || 
              (item.path !== '/' && pathname.startsWith(item.path))
            
            return (
              <motion.button
                key={item.path}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push(item.path)}
                className={`
                  flex flex-col items-center justify-center gap-1.5 py-4 px-3 rounded-2xl
                  transition-all duration-300 relative w-full h-full
                  ${isActive 
                    ? silentMode
                      ? 'bg-gradient-to-b from-gray-700 to-gray-800 text-gray-100 shadow-lg shadow-gray-900/50'
                      : 'bg-gradient-to-b from-blue-500 via-blue-400 to-cyan-400 text-white shadow-lg shadow-blue-500/30'
                    : silentMode
                      ? 'text-gray-400 hover:bg-gray-700/60 active:bg-gray-700/80 hover:text-gray-200'
                      : 'text-gray-600 hover:bg-gradient-to-b hover:from-blue-50 hover:to-cyan-50 active:bg-blue-100/70 hover:text-blue-700'
                  }
                `}
                aria-label={item.label}
              >
                {isActive && !silentMode && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                      ease: "easeInOut"
                    }}
                  />
                )}
                <span className={`text-sm sm:text-base md:text-lg font-bold leading-tight relative z-10 ${
                  isActive 
                    ? silentMode ? 'text-gray-100' : 'text-white'
                    : silentMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {item.shortLabel}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}

