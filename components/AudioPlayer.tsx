'use client'

import { useState, useRef, useEffect } from 'react'
import { useAudio } from '@/contexts/AudioContext'

interface AudioPlayerProps {
  src: string
  label: string
  icon?: string
}

export default function AudioPlayer({ src, label, icon = '🔊' }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [error, setError] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const { playAudio } = useAudio()

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        // Use global audio manager to stop other audio and play this one
        playAudio(audioRef.current)
        audioRef.current.play().catch(() => setError(true))
        setIsPlaying(true)
      }
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.loop = true
      audio.volume = 0.3
      const handleEnd = () => setIsPlaying(false)
      const handlePause = () => {
        // Only update state if we're not intentionally pausing
        if (audio.paused) {
          setIsPlaying(false)
        }
      }
      const handlePlay = () => setIsPlaying(true)
      audio.addEventListener('ended', handleEnd)
      audio.addEventListener('pause', handlePause)
      audio.addEventListener('play', handlePlay)
      return () => {
        audio.removeEventListener('ended', handleEnd)
        audio.removeEventListener('pause', handlePause)
        audio.removeEventListener('play', handlePlay)
      }
    }
  }, [])

  if (error) {
    return (
      <button
        className="py-3 px-6 rounded-xl bg-gray-200 text-gray-600 text-sm"
        disabled
      >
        Audio unavailable
      </button>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={togglePlay}
        className="py-3 px-6 rounded-xl bg-white shadow-md hover:shadow-lg flex items-center gap-2 text-gray-700 font-medium transition-all text-lg sm:text-xl md:text-2xl"
      >
        <span className="text-2xl sm:text-3xl md:text-4xl">{icon}</span>
        <span>{isPlaying ? 'Pause' : 'Play'} {label}</span>
      </button>
      <audio ref={audioRef} src={src} preload="auto" />
    </div>
  )
}
