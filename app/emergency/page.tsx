'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAudio } from '@/contexts/AudioContext'
import { governmentSchemes, ngos, serviceTypeFilters } from '@/data/emergencyHelpData'

// Type declaration for Web Bluetooth API
interface BluetoothDevice {
  name?: string
  id: string
}

interface BluetoothRequestDeviceOptions {
  filters: Array<{ services?: string[] }>
}

interface Bluetooth {
  requestDevice(options: BluetoothRequestDeviceOptions): Promise<BluetoothDevice>
}

interface NavigatorWithBluetooth extends Navigator {
  bluetooth?: Bluetooth
}

// Support screens content
const supportScreens = {
  overwhelmed: {
    messages: [
      'It is okay to feel overwhelmed right now.',
      'This feeling will pass.',
      'You are stronger than you know.',
    ],
    groundingAction: 'Touch something solid near you—a wall, a chair, your own hand.',
    safePhrase: 'This moment will pass.',
  },
  scared: {
    messages: [
      'You are safe in this moment.',
      'Fear is a feeling, not a fact.',
      'Help is available. You are not alone.',
    ],
    groundingAction: 'Look at an object near you. Name its color. Notice its shape.',
    safePhrase: 'This moment will pass.',
  },
  unsafe: {
    messages: [
      'Your safety matters.',
      'You have the right to seek help.',
      'Trust your instincts. Reach out if you can.',
    ],
    groundingAction: 'Find someone you trust nearby. Move to a well-lit area if possible.',
    safePhrase: 'This moment will pass.',
  },
  needsupport: {
    messages: [
      'You deserve support.',
      'Asking for help is strong.',
      'People care about you.',
    ],
    groundingAction: 'Reach out to someone you trust. You do not have to do this alone.',
    safePhrase: 'This moment will pass.',
  },
}


// Women & Child Safety content
const safetyGuides = {
  unsafe: {
    title: 'If You Feel Unsafe',
    steps: [
      'Trust your instincts. If something feels wrong, it probably is.',
      'Move to a public place or a location with other people.',
      'Call emergency services (112) if you are in immediate danger.',
      'Reach out to trusted family or friends if safe to do so.',
      'Look for shelters, community centers, or relief camps.',
    ],
  },
  seekhelp: {
    title: 'How to Seek Help Quietly',
    steps: [
      'If you cannot speak freely, send a text message to someone you trust.',
      'Use code words or phrases you have agreed upon with trusted contacts.',
      'Find a volunteer or official at a relief camp who can help.',
      'Contact women\'s helpline (1091) or child helpline (1098).',
      'Remember: You have the right to safety and support.',
    ],
  },
  comfortchild: {
    title: 'Comforting a Child',
    steps: [
      'Stay calm. Children sense your energy.',
      'Use simple, honest words. Avoid making promises you cannot keep.',
      'Hold them if they want. Physical comfort can be very calming.',
      'Offer reassurance: "I am here with you. We are safe right now."',
      'Distract gently with simple activities: counting, naming colors, or telling a story.',
      'If possible, find other children or families—togetherness helps.',
    ],
  },
}


// India Emergency Helplines
const helplines = [
  { label: 'Police / Emergency', number: '112', color: 'from-red-500 to-red-600' },
  { label: 'Ambulance', number: '108', color: 'from-red-600 to-orange-600' },
  { label: 'Women Helpline', number: '1091', color: 'from-pink-500 to-rose-600' },
  { label: 'Child Helpline', number: '1098', color: 'from-blue-500 to-blue-600' },
  { label: 'Mental Health Helpline', number: '14416', color: 'from-purple-500 to-purple-600' },
  { label: 'Senior Citizen Helpline', number: '14567', color: 'from-teal-500 to-teal-600' },
]

export default function EmergencyHelp() {
  const router = useRouter()
  const { playAudio, stopAllAudio } = useAudio()
  
  // Modal states
  const [showSupportScreen, setShowSupportScreen] = useState<string | null>(null)
  const [showSafetyGuide, setShowSafetyGuide] = useState<string | null>(null)
  
  // Feature states
  const [silentMode, setSilentMode] = useState(false)
  const [comfortSoundPlaying, setComfortSoundPlaying] = useState<string | null>(null)
  const [showSOSModal, setShowSOSModal] = useState(false)
  const [sosNumbers, setSosNumbers] = useState<string[]>([])
  const [newSOSNumber, setNewSOSNumber] = useState('')
  const [showGovernmentSchemes, setShowGovernmentSchemes] = useState(false)
  const [showNGOs, setShowNGOs] = useState(false)
  const [selectedServiceType, setSelectedServiceType] = useState<string>('all')
  
  // Audio refs
  const riverAudioRef = useRef<HTMLAudioElement>(null)
  const birdsAudioRef = useRef<HTMLAudioElement>(null)

  const callEmergency = (number: string) => {
    window.location.href = `tel:${number}`
  }

  const copySOSText = () => {
    const sosText = `I am safe but I need support.\nPlease check on me.\nLocation: ______\nPhone: ______`
    navigator.clipboard.writeText(sosText).then(() => {
      alert('SOS message copied!')
    }).catch(() => {
      // Fallback for older browsers
      const textarea = document.createElement('textarea')
      textarea.value = sosText
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      alert('SOS message copied!')
    })
  }

  const sendSOSMessage = async (number: string) => {
    const sosText = `I am safe but I need support. Please check on me. Location: ______ Phone: ______`
    try {
      // Try to send SMS
      window.location.href = `sms:${number}?body=${encodeURIComponent(sosText)}`
    } catch (error) {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${number}: ${sosText}`)
      alert(`SOS message copied for ${number}`)
    }
  }

  const callSOSNumber = (number: string) => {
    window.location.href = `tel:${number}`
  }

  const addSOSNumber = () => {
    if (newSOSNumber.trim()) {
      setSosNumbers([...sosNumbers, newSOSNumber.trim()])
      setNewSOSNumber('')
      localStorage.setItem('sosNumbers', JSON.stringify([...sosNumbers, newSOSNumber.trim()]))
    }
  }

  const removeSOSNumber = (index: number) => {
    const updated = sosNumbers.filter((_, i) => i !== index)
    setSosNumbers(updated)
    localStorage.setItem('sosNumbers', JSON.stringify(updated))
  }

  // Load saved SOS numbers on mount
  useEffect(() => {
    const saved = localStorage.getItem('sosNumbers')
    if (saved) {
      try {
        setSosNumbers(JSON.parse(saved))
      } catch (e) {
        // Ignore parse errors
      }
    }
  }, [])

  const playComfortSound = (soundType: string, audioRef: React.RefObject<HTMLAudioElement>) => {
    if (comfortSoundPlaying === soundType) {
      // Stop if already playing
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
      setComfortSoundPlaying(null)
      stopAllAudio()
    } else {
      // Stop other sounds
      stopAllAudio()
      setComfortSoundPlaying(null)
      
      // Play new sound
      if (audioRef.current) {
        playAudio(audioRef.current)
        audioRef.current.play().catch(() => {})
        setComfortSoundPlaying(soundType)
      }
    }
  }


  return (
    <div className={`min-h-screen flex flex-col items-center p-4 pb-24 md:pb-6 sm:p-6 relative overflow-hidden ${
      silentMode ? 'bg-gray-900' : 'bg-gray-50'
    }`} data-silent-mode={silentMode}>

      <div className="relative z-10 w-full max-w-4xl space-y-5 sm:space-y-6 md:space-y-8 px-2">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className={`text-4xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4 ${
            silentMode ? 'text-gray-300' : 'text-gray-900'
          }`}>
            <span className={silentMode ? 'text-gray-300' : 'text-gray-900'}>
              Emergency Support & Safety
            </span>
          </h1>
          {!silentMode && (
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 font-medium">
              You are not alone. Help is available.
            </p>
          )}
        </motion.div>

        {/* Silent Mode Content */}
        {silentMode ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 shadow-lg space-y-6 sm:space-y-8 border border-gray-700/50 text-center"
          >
            <p className="text-2xl sm:text-3xl md:text-4xl text-gray-300 font-medium mb-6">
              Quiet mode enabled.
            </p>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-400 leading-relaxed">
              Read slowly. You are safe.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSilentMode(false)}
              className="mt-8 px-8 py-4 rounded-2xl bg-gray-700 text-gray-200 text-xl sm:text-2xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              Exit Silent Mode
            </motion.button>
          </motion.div>
        ) : (
          <>
            {/* Section 1 — Stay Calm & Focus */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                Stay Calm & Focus
              </h2>
              <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                <p className="text-lg sm:text-xl md:text-2xl text-gray-700 text-center leading-relaxed">
                  You are safe right now.
                </p>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-700 text-center leading-relaxed">
                  Pause. Look around slowly.
                </p>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-700 text-center leading-relaxed">
                  Focus on what is around you.
                </p>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-700 text-center leading-relaxed font-semibold">
                  Help is possible. You are not alone.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {(['overwhelmed', 'scared', 'unsafe', 'needsupport'] as const).map((type) => (
                  <motion.button
                    key={type}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowSupportScreen(type)}
                    className="py-4 sm:py-5 px-4 sm:px-6 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 text-base sm:text-lg md:text-xl font-semibold shadow-sm hover:shadow-md transition-all text-left"
                  >
                    I feel {type === 'needsupport' ? 'I need support now' : type}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Section 2 — Verified Emergency Helplines */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                Verified Emergency Helplines (India)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {helplines.map((line) => (
                  <motion.button
                    key={line.number}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => callEmergency(line.number)}
                    className={`py-5 sm:py-6 px-4 sm:px-6 rounded-lg bg-white border-2 border-gray-300 hover:border-gray-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center gap-2`}
                  >
                    <span className="text-center font-bold text-gray-900">
                      {line.label}
                    </span>
                    <span className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600">
                      {line.number}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Section 4 — Safe Shelter & Relief Tips */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                Safe Shelter & Relief Tips
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {[
                  'Stay near familiar people or families',
                  'Keep essentials (ID, water, phone)',
                  'Avoid isolated spaces',
                  'Stay in well-lit areas',
                  'Follow official instructions',
                  'Ask volunteers if unsure where to go',
                ].map((tip, idx) => (
                  <div key={idx} className="flex items-start gap-3 sm:gap-4">
                    <span className="text-blue-600 text-xl sm:text-2xl">•</span>
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 flex-1 leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5 — Women & Child Safety */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                Women & Child Safety
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSafetyGuide('unsafe')}
                  className="py-4 sm:py-5 px-4 sm:px-6 rounded-lg bg-white border-2 border-gray-300 hover:border-pink-400 text-gray-900 text-base sm:text-lg md:text-xl font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  If you feel unsafe
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSafetyGuide('seekhelp')}
                  className="py-4 sm:py-5 px-4 sm:px-6 rounded-lg bg-white border-2 border-gray-300 hover:border-purple-400 text-gray-900 text-base sm:text-lg md:text-xl font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  How to seek help quietly
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSafetyGuide('comfortchild')}
                  className="py-4 sm:py-5 px-4 sm:px-6 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 text-base sm:text-lg md:text-xl font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  Comforting a child
                </motion.button>
              </div>
            </div>

            {/* Section 6 — Government Schemes & Programs */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                Government Relief Schemes
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 text-center mb-4 sm:mb-6">
                Information about government programs for disaster relief, financial aid, and rehabilitation.
              </p>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowGovernmentSchemes(true)}
                className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-amber-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all"
              >
                View Government Schemes
              </motion.button>
            </div>

            {/* Section 7 — NGOs & Local Support */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                NGOs & Local Support
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 text-center mb-4 sm:mb-6">
                Directory of trusted NGOs, volunteer groups, and clinics providing on-ground help and support.
              </p>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowNGOs(true)}
                className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all"
              >
                View NGOs & Support
              </motion.button>
            </div>

            {/* Section 8 — Stealth Safe Mode */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                Stealth Safe Mode
              </h2>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSilentMode(true)}
                className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-gray-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all"
              >
                Enable Silent Mode
              </motion.button>
            </div>

            {/* Section 9 — Comfort Corner */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                Comfort Corner
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => playComfortSound('river', riverAudioRef)}
                  className="py-4 sm:py-5 px-4 sm:px-6 rounded-lg bg-white border-2 border-gray-300 hover:border-cyan-400 text-gray-900 text-base sm:text-lg md:text-xl font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  {comfortSoundPlaying === 'river' ? 'Stop River Stream' : 'Play River Stream'}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => playComfortSound('birds', birdsAudioRef)}
                  className="py-4 sm:py-5 px-4 sm:px-6 rounded-lg bg-white border-2 border-gray-300 hover:border-green-400 text-gray-900 text-base sm:text-lg md:text-xl font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  {comfortSoundPlaying === 'birds' ? 'Stop Birds at Dawn' : 'Play Birds at Dawn'}
                </motion.button>
              </div>
              <audio ref={riverAudioRef} src="/audio/river.mp3" preload="auto" loop />
              <audio ref={birdsAudioRef} src="/audio/birds.mp3" preload="auto" loop />
            </div>

            {/* Section 10 — Quick SOS Message */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                Quick SOS Message
              </h2>
              <div className="space-y-3 sm:space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={copySOSText}
                  className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-red-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  Copy SOS Text
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSOSModal(true)}
                  className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  Call / Send SOS Message
                </motion.button>
              </div>
            </div>
          </>
        )}

        {/* Back to Home */}
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => router.push('/')}
          className={`w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl sm:rounded-3xl backdrop-blur-sm shadow-lg hover:shadow-xl text-lg sm:text-xl md:text-2xl font-semibold transition-all ${
            silentMode
              ? 'bg-gray-700/80 text-gray-200'
              : 'bg-white/80 text-gray-700'
          }`}
        >
          ← Back to Home
        </motion.button>
      </div>

      {/* Support Screen Modals */}
      <AnimatePresence>
        {showSupportScreen && supportScreens[showSupportScreen as keyof typeof supportScreens] && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSupportScreen(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 sm:p-8 rounded-t-3xl flex items-center justify-between">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                    Support for You
                  </h2>
                  <button
                    onClick={() => setShowSupportScreen(null)}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 flex items-center justify-center text-gray-900 text-2xl sm:text-3xl font-bold"
                  >
                    ×
                  </button>
                </div>
                <div className="p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
                  {supportScreens[showSupportScreen as keyof typeof supportScreens].messages.map((msg, idx) => (
                    <p key={idx} className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
                      {msg}
                    </p>
                  ))}
                  <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-6 sm:p-8 border border-blue-200/50">
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-800 font-semibold mb-3">
                      Grounding Action:
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                      {supportScreens[showSupportScreen as keyof typeof supportScreens].groundingAction}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl sm:text-2xl md:text-3xl text-gray-800 font-bold italic">
                      "{supportScreens[showSupportScreen as keyof typeof supportScreens].safePhrase}"
                    </p>
                  </div>
                </div>
                <div className="sticky bottom-0 bg-gray-50 p-6 sm:p-8 rounded-b-3xl border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowSupportScreen(null)}
                    className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    Back
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* SOS Modal */}
      <AnimatePresence>
        {showSOSModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSOSModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 sm:p-8 rounded-t-3xl flex items-center justify-between">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                    SOS Contacts
                  </h2>
                  <button
                    onClick={() => setShowSOSModal(false)}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 flex items-center justify-center text-gray-900 text-2xl sm:text-3xl font-bold"
                  >
                    ×
                  </button>
                </div>
                <div className="p-6 sm:p-8 md:p-10 space-y-4 sm:space-y-6">
                  {/* Add new number */}
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      value={newSOSNumber}
                      onChange={(e) => setNewSOSNumber(e.target.value)}
                      placeholder="Enter phone number"
                      className="flex-1 px-4 py-3 rounded-xl border border-gray-300 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={addSOSNumber}
                      className="px-6 py-3 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all"
                    >
                      Add
                    </motion.button>
                  </div>

                  {/* Saved numbers */}
                  {sosNumbers.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No SOS contacts saved. Add a number above.</p>
                  ) : (
                    <div className="space-y-3">
                      {sosNumbers.map((number, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                          <div className="flex-1">
                            <p className="text-lg sm:text-xl font-semibold text-gray-800">{number}</p>
                          </div>
                          <div className="flex gap-2">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => callSOSNumber(number)}
                              className="px-4 py-2 rounded-lg bg-white border-2 border-gray-300 hover:border-green-400 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all"
                            >
                              Call
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => sendSOSMessage(number)}
                              className="px-4 py-2 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all"
                            >
                              SMS
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => removeSOSNumber(idx)}
                              className="px-4 py-2 rounded-lg bg-white border-2 border-gray-300 hover:border-red-400 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all"
                            >
                              Remove
                            </motion.button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Bluetooth option */}
                  <div className="pt-4 border-t border-gray-200">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={async () => {
                        try {
                          const nav = navigator as NavigatorWithBluetooth
                          if (nav.bluetooth) {
                            const device = await nav.bluetooth.requestDevice({
                              filters: [{ services: ['battery_service'] }]
                            })
                            alert(`Bluetooth device connected: ${device.name || 'Unknown device'}`)
                          } else {
                            alert('Bluetooth not supported on this device')
                          }
                        } catch (error) {
                          alert('Bluetooth connection failed. Please use phone numbers instead.')
                        }
                      }}
                      className="w-full py-4 px-6 rounded-lg bg-white border-2 border-gray-300 hover:border-purple-400 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all"
                    >
                      Connect via Bluetooth
                    </motion.button>
                  </div>
                </div>
                <div className="sticky bottom-0 bg-gray-50 p-6 sm:p-8 rounded-b-3xl border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowSOSModal(false)}
                    className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Safety Guide Modals */}
      <AnimatePresence>
        {showSafetyGuide && safetyGuides[showSafetyGuide as keyof typeof safetyGuides] && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSafetyGuide(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 sm:p-8 rounded-t-3xl flex items-center justify-between">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                    {safetyGuides[showSafetyGuide as keyof typeof safetyGuides].title}
                  </h2>
                  <button
                    onClick={() => setShowSafetyGuide(null)}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 flex items-center justify-center text-gray-900 text-2xl sm:text-3xl font-bold"
                  >
                    ×
                  </button>
                </div>
                <div className="p-6 sm:p-8 md:p-10 space-y-4 sm:space-y-6">
                  {safetyGuides[showSafetyGuide as keyof typeof safetyGuides].steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 sm:gap-4">
                      <span className="text-pink-600 text-xl sm:text-2xl font-bold">{idx + 1}.</span>
                      <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed flex-1">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="sticky bottom-0 bg-gray-50 p-6 sm:p-8 rounded-b-3xl border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowSafetyGuide(null)}
                    className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-pink-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    Back
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Government Schemes Modal */}
      <AnimatePresence>
        {showGovernmentSchemes && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGovernmentSchemes(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 sm:p-8 rounded-t-3xl flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                      Government Relief Schemes
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-2">
                      Information about government programs for disaster relief and rehabilitation
                    </p>
                  </div>
                  <button
                    onClick={() => setShowGovernmentSchemes(false)}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 flex items-center justify-center text-gray-900 text-2xl sm:text-3xl font-bold"
                  >
                    ×
                  </button>
                </div>
                <div className="p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
                  {governmentSchemes.map((scheme, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-amber-200/50"
                    >
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                        {scheme.name}
                      </h3>
                      <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-4 leading-relaxed">
                        {scheme.description}
                      </p>
                      
                      <div className="mb-4">
                        <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2">
                          Type of Support:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {scheme.supportType.map((type, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-white rounded-lg text-sm sm:text-base text-gray-700 border border-amber-300"
                            >
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2">
                          Eligibility:
                        </p>
                        <ul className="space-y-1.5 sm:space-y-2 pl-0">
                          {scheme.eligibility.map((item, i) => (
                            <li key={i} className="flex items-baseline gap-1.5 sm:gap-2 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                              <span className="text-amber-600 flex-shrink-0 text-base sm:text-lg md:text-xl leading-none">•</span>
                              <span className="flex-1">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2">
                          How to Apply:
                        </p>
                        <ul className="space-y-1.5 sm:space-y-2 pl-0">
                          {scheme.applyThrough.map((method, i) => (
                            <li key={i} className="flex items-baseline gap-1.5 sm:gap-2 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                              <span className="text-amber-600 flex-shrink-0 text-base sm:text-lg md:text-xl leading-none">•</span>
                              <span className="flex-1">{method}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {scheme.website && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => window.open(`https://${scheme.website}`, '_blank')}
                            className="px-4 py-2 rounded-lg bg-white border-2 border-amber-400 hover:border-amber-500 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all text-sm sm:text-base"
                          >
                            Visit Website
                          </motion.button>
                        )}
                        {scheme.helpline && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => window.location.href = `tel:${scheme.helpline}`}
                            className="px-4 py-2 rounded-lg bg-white border-2 border-amber-400 hover:border-amber-500 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all text-sm sm:text-base"
                          >
                            Call {scheme.helpline}
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-amber-200/50 text-center">
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 italic leading-relaxed">
                      "Government and community support systems exist to help you rebuild safely — reach out when you can."
                    </p>
                  </div>
                </div>
                <div className="sticky bottom-0 bg-gray-50 p-6 sm:p-8 rounded-b-3xl border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowGovernmentSchemes(false)}
                    className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-amber-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    Back to Emergency Home
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* NGOs & Local Support Modal */}
      <AnimatePresence>
        {showNGOs && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNGOs(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-5 rounded-t-3xl z-10 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 pr-2">
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                        NGOs & Local Support
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1">
                        Directory of trusted organizations
                      </p>
                    </div>
                    <button
                      onClick={() => setShowNGOs(false)}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 flex items-center justify-center text-gray-900 text-xl sm:text-2xl font-bold flex-shrink-0"
                    >
                      ×
                    </button>
                  </div>
                  
                  {/* Filter Buttons - Compact */}
                  <div className="flex flex-wrap gap-1.5">
                    {serviceTypeFilters.map((filter) => (
                      <motion.button
                        key={filter.id}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedServiceType(filter.id)}
                        className={`px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all ${
                          selectedServiceType === filter.id
                            ? 'bg-blue-500 text-white shadow-sm'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {filter.icon} {filter.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
                
                <div className="p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
                  {ngos
                    .filter((ngo) => {
                      if (selectedServiceType === 'all') return true
                      const serviceTypeMap: { [key: string]: string[] } = {
                        mental: ['Mental Health', 'Local Mental Health', 'Clinical Support'],
                        medical: ['Health & Education'],
                        animal: ['Animal Relief', 'Animal Welfare'],
                        food: ['Relief & Rehabilitation'],
                      }
                      const allowedTypes = serviceTypeMap[selectedServiceType] || []
                      return ngo.serviceType.some((type) => allowedTypes.includes(type))
                    })
                    .map((ngo, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-blue-200/50"
                      >
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2">
                          {ngo.name}
                        </h3>
                        <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-3 leading-relaxed">
                          {ngo.description}
                        </p>
                        
                        <div className="mb-3">
                          <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-800 mb-1.5">
                            Service Type:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {ngo.serviceType.map((type, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 bg-white rounded-md text-xs sm:text-sm text-gray-700 border border-blue-300"
                              >
                                {type}
                              </span>
                            ))}
                          </div>
                        </div>

                        {ngo.location && (
                          <div className="mb-3">
                            <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-800 mb-1">
                              Location:
                            </p>
                            <p className="text-xs sm:text-sm md:text-base text-gray-700">
                              {ngo.location}
                            </p>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2 mt-4">
                          {ngo.contact && (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => {
                                if (ngo.contact.startsWith('+') || /^\d/.test(ngo.contact)) {
                                  window.location.href = `tel:${ngo.contact.replace(/\s/g, '')}`
                                }
                              }}
                              className="px-4 py-2 rounded-lg bg-white border-2 border-blue-400 hover:border-blue-500 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all text-sm sm:text-base"
                            >
                              Call {ngo.contact}
                            </motion.button>
                          )}
                          {ngo.website && (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => window.open(`https://${ngo.website}`, '_blank')}
                              className="px-4 py-2 rounded-lg bg-white border-2 border-blue-400 hover:border-blue-500 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all text-sm sm:text-base"
                            >
                              Visit Website
                            </motion.button>
                          )}
                          {ngo.whatsapp && (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => {
                                if (ngo.whatsapp) {
                                  window.open(`https://wa.me/${ngo.whatsapp.replace(/\D/g, '')}`, '_blank')
                                }
                              }}
                              className="px-4 py-2 rounded-lg bg-white border-2 border-blue-400 hover:border-blue-500 text-gray-900 font-semibold shadow-sm hover:shadow-md transition-all text-sm sm:text-base"
                            >
                              WhatsApp
                            </motion.button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-blue-200/50 text-center">
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 italic leading-relaxed">
                      "You are not alone — people and organizations are here to help you heal."
                    </p>
                  </div>
                </div>
                <div className="sticky bottom-0 bg-gray-50 p-6 sm:p-8 rounded-b-3xl border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowNGOs(false)}
                    className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white border-2 border-gray-300 hover:border-blue-400 text-gray-900 text-lg sm:text-xl md:text-2xl font-semibold shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    Back to Emergency Home
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
