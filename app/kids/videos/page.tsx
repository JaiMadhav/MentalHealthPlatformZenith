'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const videos = [
  { name: 'The Sleepy Rocket Ship', src: '/videos/sleepy-rocket-ship.mp4', emoji: '🚀' },
  { name: 'Freddy The Frog', src: '/videos/freddy-the-frog.mp4', emoji: '🐸' },
  { name: 'The Littlest Police Dog', src: '/videos/littlest-police-dog.mp4', emoji: '🐕' },
  { name: 'Benny The Sleepy Bulldozer', src: '/videos/benny-sleepy-bulldozer.mp4', emoji: '🚜' },
]

export default function CalmVideos() {
  const router = useRouter()
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [selectedVideoName, setSelectedVideoName] = useState<string>('')
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [volume, setVolume] = useState(1)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [isDragging, setIsDragging] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const videoContainerRef = useRef<HTMLDivElement>(null)
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const playVideo = (src: string, name: string) => {
    setSelectedVideo(src)
    setSelectedVideoName(name)
    setTimeout(() => {
      videoRef.current?.play().catch(() => {})
      setIsPlaying(true)
    }, 100)
  }

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
        setIsPlaying(true)
      } else {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current && !isDragging) {
      setCurrentTime(videoRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (progressRef.current && videoRef.current) {
      const rect = progressRef.current.getBoundingClientRect()
      const percent = (e.clientX - rect.left) / rect.width
      const newTime = percent * duration
      videoRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
      setIsMuted(newVolume === 0)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.muted = false
        videoRef.current.volume = volume || 0.5
        setIsMuted(false)
      } else {
        videoRef.current.muted = true
        setIsMuted(true)
      }
    }
  }

  const toggleFullscreen = () => {
    const container = videoContainerRef.current
    if (!container) return

    if (!isFullscreen) {
      // Enter fullscreen
      if (container.requestFullscreen) {
        container.requestFullscreen()
      } else if ((container as any).webkitRequestFullscreen) {
        ;(container as any).webkitRequestFullscreen()
      } else if ((container as any).webkitEnterFullscreen) {
        ;(container as any).webkitEnterFullscreen()
      } else if ((container as any).mozRequestFullScreen) {
        ;(container as any).mozRequestFullScreen()
      } else if ((container as any).msRequestFullscreen) {
        ;(container as any).msRequestFullscreen()
      }
    } else {
      // Exit fullscreen
      if (document.exitFullscreen) {
        document.exitFullscreen()
      } else if ((document as any).webkitExitFullscreen) {
        ;(document as any).webkitExitFullscreen()
      } else if ((document as any).mozCancelFullScreen) {
        ;(document as any).mozCancelFullScreen()
      } else if ((document as any).msExitFullscreen) {
        ;(document as any).msExitFullscreen()
      }
    }
  }

  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if ((document as any).webkitExitFullscreen) {
      ;(document as any).webkitExitFullscreen()
    } else if ((document as any).mozCancelFullScreen) {
      ;(document as any).mozCancelFullScreen()
    } else if ((document as any).msExitFullscreen) {
      ;(document as any).msExitFullscreen()
    }
  }

  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
    setSelectedVideo(null)
    setSelectedVideoName('')
    setIsPlaying(false)
    setCurrentTime(0)
  }

  const resetControlsTimeout = () => {
    setShowControls(true)
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current)
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false)
      }
    }, 3000)
  }

  useEffect(() => {
    if (selectedVideo && videoRef.current) {
      videoRef.current.addEventListener('timeupdate', handleTimeUpdate)
      videoRef.current.addEventListener('loadedmetadata', handleLoadedMetadata)
      videoRef.current.addEventListener('play', () => setIsPlaying(true))
      videoRef.current.addEventListener('pause', () => setIsPlaying(false))
      videoRef.current.addEventListener('ended', () => setIsPlaying(false))
    }

    return () => {
      if (videoRef.current) {
        videoRef.current.removeEventListener('timeupdate', handleTimeUpdate)
        videoRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata)
      }
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current)
      }
    }
  }, [selectedVideo, isDragging])

  useEffect(() => {
    if (isPlaying) {
      resetControlsTimeout()
    }
  }, [isPlaying])

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = !!(
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement ||
        (document as any).msFullscreenElement
      )
      setIsFullscreen(isCurrentlyFullscreen)
      if (isCurrentlyFullscreen) {
        setShowControls(true)
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
    document.addEventListener('mozfullscreenchange', handleFullscreenChange)
    document.addEventListener('MSFullscreenChange', handleFullscreenChange)

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center p-4 pb-24 md:pb-6 sm:p-6 bg-gradient-to-br from-lavender-100 via-purple-50 to-violet-50 relative overflow-hidden">
      {/* Gentle background */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-r from-purple-200/40 via-violet-200/40 to-pink-200/40 blur-3xl" />
      </motion.div>

      <div className="relative z-10 w-full max-w-4xl space-y-6 sm:space-y-8 px-2">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              🎥 Calm Videos
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium">
            Watch calming videos
          </p>
        </motion.div>

        {/* Video Player */}
        <AnimatePresence>
          {selectedVideo ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl shadow-xl border-2 border-purple-200/50 overflow-hidden"
              onMouseMove={resetControlsTimeout}
              onMouseLeave={() => {
                if (isPlaying) {
                  setTimeout(() => setShowControls(false), 2000)
                }
              }}
            >
              {/* Video Container */}
              <div 
                ref={videoContainerRef}
                className={`relative bg-black w-full aspect-video group ${isFullscreen ? 'fixed inset-0 z-[9999] w-screen h-screen aspect-auto' : ''}`}
              >
                <video
                  ref={videoRef}
                  src={selectedVideo}
                  className={`w-full h-full ${isFullscreen ? 'object-contain' : 'object-contain'}`}
                  muted={isMuted}
                  loop
                  playsInline
                  onClick={togglePlayPause}
                >
                  Your browser does not support the video tag.
                </video>

                {/* YouTube-style Controls Overlay */}
                <AnimatePresence>
                  {showControls && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end"
                    >
                      {/* Progress Bar */}
                      <div
                        ref={progressRef}
                        className="w-full h-1 bg-white/30 cursor-pointer group/progress"
                        onClick={handleProgressClick}
                        onMouseEnter={() => setIsDragging(false)}
                      >
                        <div
                          className="h-full bg-red-600 transition-all duration-150 group-hover/progress:h-1.5"
                          style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                        />
                      </div>

                      {/* Controls Bar */}
                      <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-3 sm:gap-4">
                        {/* Play/Pause Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            togglePlayPause()
                          }}
                          className="text-white hover:text-red-500 transition-colors text-2xl sm:text-3xl"
                        >
                          {isPlaying ? '⏸️' : '▶️'}
                        </button>

                        {/* Volume Control */}
                        <div className="flex items-center gap-2 flex-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleMute()
                            }}
                            className="text-white hover:text-red-500 transition-colors text-xl sm:text-2xl"
                          >
                            {isMuted || volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}
                          </button>
                          <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={isMuted ? 0 : volume}
                            onChange={handleVolumeChange}
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-red-600 max-w-[100px] sm:max-w-[120px]"
                          />
                        </div>

                        {/* Time Display */}
                        <div className="text-white text-sm sm:text-base font-mono">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </div>

                        {/* Fullscreen Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleFullscreen()
                          }}
                          className="text-white hover:text-red-500 transition-colors text-xl sm:text-2xl"
                        >
                          ⛶
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Video Title */}
                {showControls && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-4 left-4 right-4"
                  >
                    <h3 className="text-white text-lg sm:text-xl font-semibold drop-shadow-lg">
                      {selectedVideoName}
                    </h3>
                  </motion.div>
                )}

                {/* Fullscreen Back Button */}
                {isFullscreen && showControls && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute top-4 left-4 z-10"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        exitFullscreen()
                      }}
                      className="px-4 py-2 sm:px-6 sm:py-3 bg-black/70 hover:bg-black/90 text-white rounded-lg text-base sm:text-lg font-semibold flex items-center gap-2 backdrop-blur-sm transition-all"
                    >
                      <span>←</span>
                      <span>Back</span>
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Back Button */}
              <div className="p-4 sm:p-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={closeVideo}
                  className="w-full py-3 sm:py-4 px-6 sm:px-8 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-base sm:text-lg font-semibold shadow-md transition-colors"
                >
                  ← Back to Videos
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Video Selection Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                {videos.map((video, idx) => (
                  <motion.button
                    key={video.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => playVideo(video.src, video.name)}
                    className="py-6 sm:py-8 px-4 sm:px-6 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-sm text-gray-800 border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center gap-3 sm:gap-4 min-h-[140px] sm:min-h-[160px]"
                  >
                    <span className="text-5xl sm:text-6xl">{video.emoji}</span>
                    <span className="text-xl sm:text-2xl md:text-3xl font-bold text-center">
                      {video.name}
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Back Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push('/kids')}
                className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-sm text-gray-800 text-lg sm:text-xl md:text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-200"
              >
                ← Back
              </motion.button>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

