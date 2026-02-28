'use client'

import { motion } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const colors = [
  { hex: '#87CEEB', label: '💙' },
  { hex: '#E6E6FA', label: '💜' },
  { hex: '#FFDAB9', label: '🧡' },
  { hex: '#B6F0E7', label: '💚' },
]

export default function CalmDrawing() {
  const router = useRouter()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [selectedColor, setSelectedColor] = useState(colors[0].hex)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
      ctx.strokeStyle = selectedColor
      ctx.lineWidth = 4
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [selectedColor])

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      }
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { x, y } = getCoordinates(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { x, y } = getCoordinates(e)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  const saveDrawing = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    try {
      const dataURL = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.download = 'my-drawing.png'
      link.href = dataURL
      link.click()
    } catch (err) {
      alert('Sorry, saving is not available right now.')
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-4 pb-24 md:pb-6 sm:p-6 bg-gradient-to-br from-sky-100 via-lavender-50 to-peach-50 relative overflow-hidden">
      <div className="relative z-10 w-full max-w-4xl space-y-4 sm:space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              🎨 Calm Drawing
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium">
            Draw how you feel. It's okay.
          </p>
        </motion.div>

        {/* Color Palette */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          {colors.map((color, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedColor(color.hex)}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 shadow-lg transition-all ${
                selectedColor === color.hex
                  ? 'border-gray-800 scale-110'
                  : 'border-white'
              }`}
              style={{ backgroundColor: color.hex }}
              aria-label={`Color ${idx + 1}`}
            >
              <span className="text-2xl sm:text-3xl">{color.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-xl border-2 border-gray-200"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-xl bg-white border-2 border-gray-200 touch-none"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
          />
        </motion.div>

        {/* Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={clearCanvas}
            className="py-4 sm:py-5 px-4 sm:px-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-400 to-cyan-400 text-white text-base sm:text-lg md:text-xl font-bold shadow-lg hover:shadow-xl transition-all"
          >
            🗑️ Clear
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={saveDrawing}
            className="py-4 sm:py-5 px-4 sm:px-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-green-400 to-emerald-400 text-white text-base sm:text-lg md:text-xl font-bold shadow-lg hover:shadow-xl transition-all"
          >
            💾 Save
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push('/kids')}
            className="col-span-2 sm:col-span-1 py-4 sm:py-5 px-4 sm:px-6 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-sm text-gray-800 text-base sm:text-lg md:text-xl font-bold shadow-lg hover:shadow-xl transition-all border-2 border-gray-200"
          >
            ← Back
          </motion.button>
        </div>
      </div>
    </div>
  )
}

