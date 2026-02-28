'use client'

import { createContext, useContext, useRef, ReactNode } from 'react'

interface AudioContextType {
  playAudio: (audioElement: HTMLAudioElement) => void
  stopAllAudio: () => void
  currentlyPlaying: HTMLAudioElement | null
}

const AudioContext = createContext<AudioContextType | undefined>(undefined)

export function AudioProvider({ children }: { children: ReactNode }) {
  const currentlyPlayingRef = useRef<HTMLAudioElement | null>(null)

  const playAudio = (audioElement: HTMLAudioElement) => {
    // Stop currently playing audio if any
    if (currentlyPlayingRef.current && currentlyPlayingRef.current !== audioElement) {
      currentlyPlayingRef.current.pause()
      currentlyPlayingRef.current.currentTime = 0
    }
    
    // Set new audio as currently playing
    currentlyPlayingRef.current = audioElement
  }

  const stopAllAudio = () => {
    if (currentlyPlayingRef.current) {
      currentlyPlayingRef.current.pause()
      currentlyPlayingRef.current.currentTime = 0
      currentlyPlayingRef.current = null
    }
  }

  return (
    <AudioContext.Provider
      value={{
        playAudio,
        stopAllAudio,
        currentlyPlaying: currentlyPlayingRef.current,
      }}
    >
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return context
}
