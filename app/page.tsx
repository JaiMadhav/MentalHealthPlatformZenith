'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import EmotionModal from '@/components/EmotionModal'
import EmotionsGridModal from '@/components/EmotionsGridModal'
import ReliefModal from '@/components/ReliefModal'
import Mascot from '@/components/Mascot'
import { emotions, Emotion } from '@/data/emotions'
import { reliefCategories, ReliefCategory } from '@/data/reliefs'

export default function Home() {
  const router = useRouter()
  const [isClient, setIsClient] = useState(false)
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEmotionsGridOpen, setIsEmotionsGridOpen] = useState(false)
  const [selectedRelief, setSelectedRelief] = useState<ReliefCategory | null>(null)
  const [isReliefModalOpen, setIsReliefModalOpen] = useState(false)
  const [isResourceLoading, setIsResourceLoading] = useState(false)
  const [pressedButton, setPressedButton] = useState<string | null>(null)
  const [isScrolling, setIsScrolling] = useState(false)
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null)
  const categoryModalScrollRef = useRef<HTMLDivElement>(null)

  // Lock body scroll when relief modal is open
  useEffect(() => {
    if (isReliefModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isReliefModalOpen])

  // Reset scroll position when selectedRelief changes or modal opens
  useEffect(() => {
    if (isReliefModalOpen && categoryModalScrollRef.current) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        if (categoryModalScrollRef.current) {
          categoryModalScrollRef.current.scrollTop = 0
        }
      }, 100)
    }
  }, [isReliefModalOpen, selectedRelief])

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    setIsClient(true)
    
    // Always redirect to intro page on first visit
    const introSeen = localStorage.getItem('introSeen')
    if (!introSeen || introSeen !== 'true') {
      router.replace('/intro')
      return
    }
  }, [router])

  // Detect scrolling to prevent button highlighting during scroll (mobile optimized)
  useEffect(() => {
    let scrollTimer: NodeJS.Timeout | null = null
    let touchMoveTimer: NodeJS.Timeout | null = null
    
    const handleScroll = () => {
      setIsScrolling(true)
      
      // Clear existing timer
      if (scrollTimer) {
        clearTimeout(scrollTimer)
      }
      
      // Reset scrolling state after scroll ends
      scrollTimer = setTimeout(() => {
        setIsScrolling(false)
      }, 200)
    }
    
    const handleTouchStart = (e: TouchEvent) => {
      // Store initial touch position
      if (e.touches.length > 0) {
        touchStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          time: Date.now()
        }
      }
    }
    
    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartRef.current || e.touches.length === 0) return
      
      const touch = e.touches[0]
      const deltaX = Math.abs(touch.clientX - touchStartRef.current.x)
      const deltaY = Math.abs(touch.clientY - touchStartRef.current.y)
      
      // If movement is significant, it's likely a scroll
      if (deltaX > 5 || deltaY > 5) {
        setIsScrolling(true)
        
        // Clear existing timer
        if (touchMoveTimer) {
          clearTimeout(touchMoveTimer)
        }
        
        // Reset scrolling state after touch ends
        touchMoveTimer = setTimeout(() => {
          setIsScrolling(false)
        }, 300)
      }
    }
    
    const handleTouchEnd = () => {
      touchStartRef.current = null
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      if (scrollTimer) {
        clearTimeout(scrollTimer)
      }
      if (touchMoveTimer) {
        clearTimeout(touchMoveTimer)
      }
    }
  }, [])

  if (!isClient) return null

  const handleEmotionClick = (emotion: Emotion) => {
    setSelectedEmotion(emotion)
    setIsModalOpen(true)
  }

  const handleReliefClick = (category: ReliefCategory) => {
    setSelectedRelief(category)
    setIsReliefModalOpen(true)
  }

  const handleResourceClick = (path: string) => {
    if (path !== '#') {
      setIsResourceLoading(true)
      
      // Show loading for full 0.75 seconds before navigation
      setTimeout(() => {
        // Start navigation after loading animation completes
        router.push(path)
        // Hide loading after a small delay to ensure smooth transition
        setTimeout(() => {
          setIsResourceLoading(false)
        }, 100)
      }, 750)
    }
  }

  const handleReliefModalOpen = () => {
    // Show loading animation FIRST, then open modal after loading completes
    setIsResourceLoading(true)
    setSelectedRelief(null)
    // Don't open modal yet - wait for loading to complete
    
    // Open modal after loading animation completes (0.75 seconds)
    setTimeout(() => {
      setIsReliefModalOpen(true)
      setIsResourceLoading(false)
    }, 750)
  }

  const otherOptions = [
    { name: 'Kids Mode', path: '/kids', color: 'from-yellow-300 to-pink-300', icon: '👶' },
    { name: 'Hope Circle', path: '/hope-circle', color: 'from-emerald-300 to-teal-300', icon: '🤝' },
    { name: 'Self-Help Tools', path: '/tools', color: 'from-blue-300 to-cyan-300', icon: '🛠️' },
    { name: 'Physical First Aid', path: '/firstaid', color: 'from-red-300 to-orange-300', icon: '🩹' },
    { name: 'Emergency Help', path: '/emergency', color: 'from-red-400 to-orange-400', icon: '🚨' },
    { name: 'Impact of Reliefs', path: '#', color: 'from-purple-300 to-pink-300', icon: '🌍', isRelief: true },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 bg-gray-50 relative">
      {/* Resource Loading Overlay */}
      <AnimatePresence>
        {isResourceLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-50/95 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -180 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.5, opacity: 0, rotate: 180 }}
              transition={{ 
                duration: 0.75,
                type: "spring",
                stiffness: 80,
                damping: 15
              }}
              className="flex flex-col items-center gap-4"
            >
              <Mascot size={120} animation="pulse" />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-gray-600 text-lg font-medium"
              >
                Loading...
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6">
        {/* Header with Mascot */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 border-b border-gray-200 pb-8"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 mb-4">
            {/* Mascot - visible on all devices */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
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
            
            {/* ZENSAFE Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900">
              ZENSAFE
            </h1>
          </div>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal">
            Your safe space for emotional support
          </p>
        </motion.div>

        {/* How are you feeling today? Button */}
        <div className="space-y-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setIsEmotionsGridOpen(true)}
              className="w-full max-w-lg py-6 sm:py-7 px-8 sm:px-10 rounded-lg bg-blue-600 text-white shadow-md hover:shadow-lg hover:bg-blue-700 transition-all duration-200"
            >
              <div className="flex flex-col items-center gap-2 sm:gap-3">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">
                  How are you feeling today?
                </h2>
                <p className="text-sm sm:text-base text-blue-50">
                  Tap to explore your emotions
                </p>
              </div>
            </motion.button>
          </motion.div>
        </div>

        {/* Emotions Grid Modal */}
        <EmotionsGridModal
          isOpen={isEmotionsGridOpen}
          onClose={() => setIsEmotionsGridOpen(false)}
          onEmotionClick={handleEmotionClick}
          emotions={emotions}
        />

        {/* Emotion Detail Modal */}
        <EmotionModal
          emotion={selectedEmotion}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setTimeout(() => setSelectedEmotion(null), 300)
          }}
        />

        {/* Relief Detail Modal */}
        <ReliefModal
          category={selectedRelief}
          isOpen={isReliefModalOpen && selectedRelief !== null}
          onClose={() => {
            // Go back to category selection, don't close the modal
            setSelectedRelief(null)
          }}
        />

        {/* Resources Section */}
        <div className="space-y-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center border-b border-gray-200 pb-6 sm:pb-8"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 mb-2 sm:mb-3">
              Resources
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 font-normal">
              Tools and support for your wellbeing
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {otherOptions.map((option, idx) => (
              <motion.div
                key={option.name}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.1 + idx * 0.05, type: "spring", stiffness: 100 }}
              >
                {option.isRelief ? (
                  <motion.button
                    onClick={() => {
                      // Show relief categories selection modal with loading
                      handleReliefModalOpen()
                    }}
                    onTouchStart={(e) => {
                      if (isScrolling) return
                      e.stopPropagation()
                      setPressedButton(option.name)
                    }}
                    onTouchEnd={() => {
                      if (isScrolling) {
                        setPressedButton(null)
                        return
                      }
                      setTimeout(() => setPressedButton(null), 150)
                    }}
                    onMouseDown={(e) => {
                      if (isScrolling) return
                      e.stopPropagation()
                      setPressedButton(option.name)
                    }}
                    onMouseUp={() => {
                      if (isScrolling) {
                        setPressedButton(null)
                        return
                      }
                      setTimeout(() => setPressedButton(null), 150)
                    }}
                    onMouseLeave={() => {
                      setPressedButton(null)
                    }}
                    className={`h-full w-full rounded-xl bg-white p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 min-h-[140px] sm:min-h-[160px] flex flex-col items-center justify-center gap-3 sm:gap-4 border-2 border-gray-200 hover:border-purple-400 group relative overflow-hidden touch-manipulation ${
                      pressedButton === option.name ? 'shadow-2xl border-purple-500 bg-purple-50/30' : ''
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Animated background gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${option.color} transition-opacity duration-300 ${
                        pressedButton === option.name ? 'opacity-20' : 'opacity-0 group-hover:opacity-10'
                      }`}
                      animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                    
                    {/* Title */}
                    <h3 className={`relative z-10 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold transition-colors text-center leading-tight ${
                      pressedButton === option.name ? 'text-purple-700' : 'text-gray-900 group-hover:text-purple-600'
                    }`}>
                      {option.name}
                    </h3>
                    
                    {/* Subtitle */}
                    <p className={`relative z-10 text-xs sm:text-sm transition-colors text-center ${
                      pressedButton === option.name ? 'text-purple-600' : 'text-gray-500 group-hover:text-purple-500'
                    }`}>
                      Extending Care Beyond Ourselves
                    </p>
                    
                    {/* Shine effect on hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                      initial={{ x: '-100%' }}
                    />
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleResourceClick(option.path)
                    }}
                    onTouchStart={(e) => {
                      if (isScrolling) return
                      e.stopPropagation()
                      setPressedButton(option.name)
                    }}
                    onTouchEnd={(e) => {
                      if (isScrolling) {
                        setPressedButton(null)
                        return
                      }
                      e.stopPropagation()
                      setTimeout(() => setPressedButton(null), 150)
                    }}
                    onMouseDown={(e) => {
                      if (isScrolling) return
                      e.stopPropagation()
                      setPressedButton(option.name)
                    }}
                    onMouseUp={() => {
                      if (isScrolling) {
                        setPressedButton(null)
                        return
                      }
                      setTimeout(() => setPressedButton(null), 150)
                    }}
                    onMouseLeave={() => {
                      setPressedButton(null)
                    }}
                    className={`h-full w-full rounded-xl bg-white p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 min-h-[140px] sm:min-h-[160px] flex flex-col items-center justify-center gap-3 sm:gap-4 border-2 border-gray-200 hover:border-blue-400 group relative overflow-hidden touch-manipulation ${
                      pressedButton === option.name ? 'shadow-2xl border-blue-500 bg-blue-50/30' : ''
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                      {/* Animated background gradient */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${option.color} transition-opacity duration-300 ${
                          pressedButton === option.name ? 'opacity-20' : 'opacity-0 group-hover:opacity-10'
                        }`}
                      />
                      
                      {/* Title */}
                      <h3 className={`relative z-10 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold transition-colors text-center leading-tight ${
                        pressedButton === option.name ? 'text-blue-700' : 'text-gray-900 group-hover:text-blue-600'
                      }`}>
                        {option.name}
                      </h3>
                      
                      {/* Shine effect on hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                        initial={{ x: '-100%' }}
                      />
                  </motion.button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Relief Categories Selection Modal - Opens when Impact of Reliefs is clicked */}
        <AnimatePresence>
          {isReliefModalOpen && !selectedRelief && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsReliefModalOpen(false)}
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              >
                <div 
                  ref={categoryModalScrollRef}
                  className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-200 p-6 sm:p-8 relative overflow-hidden"
                >
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 opacity-30" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6 sm:mb-8 border-b border-gray-200 pb-4">
                      <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                          Impact of Reliefs
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600">
                          Extending Care Beyond Ourselves
                        </p>
                      </div>
                      <motion.button
                        onClick={() => setIsReliefModalOpen(false)}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-all flex items-center justify-center text-gray-700 text-2xl font-bold"
                        aria-label="Close"
                        whileHover={{ rotate: 90, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        ×
                      </motion.button>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      {reliefCategories.map((category, idx) => (
                        <motion.div
                          key={category.id}
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
                          whileHover={{ y: -4, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <motion.button
                            onClick={() => {
                              setSelectedRelief(category)
                              // Keep modal open to show detail
                            }}
                            className="w-full rounded-xl bg-white p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 min-h-[160px] sm:min-h-[180px] flex flex-col items-center justify-center gap-4 sm:gap-5 border-2 border-gray-200 hover:border-purple-400 group relative overflow-hidden"
                          >
                            {/* Animated gradient background */}
                            <motion.div
                              className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                            />
                            
                            {/* Icon with animation */}
                            <motion.div
                              className={`relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center text-4xl sm:text-5xl shadow-lg group-hover:shadow-xl transition-all`}
                              whileHover={{ rotate: 360, scale: 1.1 }}
                              transition={{ duration: 0.6 }}
                            >
                              {category.emoji}
                            </motion.div>
                            
                            {/* Title */}
                            <h3 className="relative z-10 text-lg sm:text-xl md:text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors text-center">
                              {category.title}
                            </h3>
                            
                            {/* Shine effect */}
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                            />
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}

