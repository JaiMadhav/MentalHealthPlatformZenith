"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAudio } from "@/contexts/AudioContext";

export default function BreathePage() {
  const router = useRouter();
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "pause">("inhale");
  const [timeLeft, setTimeLeft] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
  const calmAudioRef = useRef<HTMLAudioElement>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const { playAudio } = useAudio();

  const durations = {
    inhale: 4000,
    hold: 7000,
    exhale: 8000,
    pause: 1000,
  };

  // Audio breathing syncing
  useEffect(() => {
    if (!isActive || !calmAudioRef.current) return;

    const audio = calmAudioRef.current;

    if (phase === "inhale") {
      const volumeInterval = setInterval(() => {
        if (audio.volume < 0.5) {
          audio.volume = Math.min(audio.volume + 0.05, 0.5);
        }
      }, 200);
      return () => clearInterval(volumeInterval);
    } else if (phase === "hold") {
      audio.volume = 0.5;
    } else if (phase === "exhale") {
      const volumeInterval = setInterval(() => {
        if (audio.volume > 0.2) {
          audio.volume = Math.max(audio.volume - 0.05, 0.2);
        }
      }, 200);
      return () => clearInterval(volumeInterval);
    }
  }, [phase, isActive]);

  // Auto-play calm background audio
  useEffect(() => {
    if (isActive && calmAudioRef.current) {
      playAudio(calmAudioRef.current);
      calmAudioRef.current.volume = 0.3;
      calmAudioRef.current.play().catch(() => {});
    } else if (!isActive && calmAudioRef.current) {
      calmAudioRef.current.pause();
      calmAudioRef.current.volume = 0.3;
    }
  }, [isActive, playAudio]);

  // Countdown timer
  useEffect(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    if (!isActive || phase === "pause") {
      return;
    }

    const getMaxTime = () => {
      if (phase === "inhale") return 4;
      if (phase === "hold") return 7;
      if (phase === "exhale") return 8;
      return 4;
    };

    const maxTime = getMaxTime();
    setTimeLeft(maxTime);

    const startCountdown = () => {
      countdownIntervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          const newTime = prev - 1;
          if (newTime <= 0) {
            if (countdownIntervalRef.current) {
              clearInterval(countdownIntervalRef.current);
              countdownIntervalRef.current = null;
            }
            return 0;
          }
          return newTime;
        });
      }, 1000);
    };

    const timeout = setTimeout(startCountdown, 50);

    return () => {
      clearTimeout(timeout);
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
    };
  }, [phase, isActive]);

  // Breathing cycle logic
  useEffect(() => {
    if (!isActive) {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
      return;
    }

    let timeouts: NodeJS.Timeout[] = [];

    const cycle = () => {
      setPhase("inhale");
      setTimeLeft(4);

      timeouts.push(
        setTimeout(() => {
          setPhase("hold");
          setTimeLeft(7);
        }, durations.inhale)
      );

      timeouts.push(
        setTimeout(() => {
          setPhase("exhale");
          setTimeLeft(8);
        }, durations.inhale + durations.hold)
      );

      timeouts.push(
        setTimeout(() => {
          setPhase("pause");
          setTimeLeft(0);
          setCycleCount((c) => c + 1);
          setTimeout(() => {
            if (isActive) cycle();
          }, durations.pause);
        }, durations.inhale + durations.hold + durations.exhale)
      );
    };

    cycle();

    return () => timeouts.forEach(clearTimeout);
  }, [isActive]);

  const getInstruction = () => {
    if (phase === "inhale") return "Breathe In";
    if (phase === "hold") return "Hold";
    if (phase === "exhale") return "Breathe Out";
    return "Ready";
  };

  const getPhaseColor = () => {
    if (phase === "inhale") return "bg-blue-600";
    if (phase === "hold") return "bg-purple-600";
    if (phase === "exhale") return "bg-teal-600";
    return "bg-gray-600";
  };

  const getAnimationScale = () => {
    if (!isActive) return 1;
    if (phase === "inhale" || phase === "hold") return 1.2;
    return 1;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pb-24 md:pb-6 sm:p-6 bg-gray-50">
      <div className="relative z-10 w-full max-w-3xl space-y-8 sm:space-y-10 md:space-y-12 px-2">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center border-b border-gray-200 pb-6 sm:pb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-3 sm:mb-4 tracking-tight px-2">
            {isActive ? (
              <span className="text-blue-600">
                {getInstruction()}
              </span>
            ) : (
              <span className="text-gray-900">
                Guided Breathing
              </span>
            )}
          </h1>
          {isActive ? (
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-normal px-2">
                4-7-8 Breathing Technique
              </p>
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowInfo(true)}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center border border-gray-300 hover:border-blue-400"
                aria-label="Learn about 4-7-8 breathing"
              >
                <span className="text-xs sm:text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors">i</span>
              </motion.button>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <p className="text-base sm:text-lg md:text-xl text-gray-600 font-normal leading-relaxed px-2">
                Breathe in for 4 seconds, hold for 7, breathe out for 8
              </p>
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowInfo(true)}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center border border-gray-300 hover:border-blue-400"
                aria-label="Learn about 4-7-8 breathing"
              >
                <span className="text-xs sm:text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors">i</span>
              </motion.button>
            </div>
          )}
        </motion.div>

        {/* Circle with enhanced design - responsive size */}
        <div className="flex flex-col items-center justify-center py-4 sm:py-6 md:py-8">
          <motion.div
            className={`relative rounded-full ${getPhaseColor()} shadow-lg flex items-center justify-center`}
            style={{ width: 'min(250px, 60vw)', height: 'min(250px, 60vw)', maxWidth: '300px', maxHeight: '300px' }}
            animate={{ scale: getAnimationScale() }}
            transition={{ duration: phase === "inhale" ? 4 : phase === "hold" ? 0 : 8, ease: "easeInOut" }}
          >
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-white/30"
              animate={{
                scale: isActive && (phase === "inhale" || phase === "hold") ? 1.15 : 1,
              }}
              transition={{ duration: phase === "inhale" ? 4 : phase === "hold" ? 0 : 8, ease: "easeInOut" }}
            />

            {/* Inner content */}
            {isActive && phase !== "pause" ? (
              <motion.div
                key={`${phase}-${timeLeft}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center relative z-10"
              >
                <div className="text-[100px] sm:text-[120px] md:text-[140px] lg:text-[160px] font-black text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.3)] leading-none">
                  {timeLeft}
                </div>
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white/95 mt-2 sm:mt-4 font-semibold drop-shadow-lg">
                  seconds
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <p className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-2 sm:mb-3 drop-shadow-2xl">Ready</p>
                <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-medium drop-shadow-lg">
                  {isActive ? "Paused" : "Tap Start to Begin"}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Cycle counter */}
        {isActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-6 sm:mt-8 md:mt-10"
          >
            <div className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
              <p className="text-xl sm:text-2xl md:text-3xl text-gray-800 font-bold">
                Cycle {cycleCount + 1}
              </p>
            </div>
          </motion.div>
        )}

        {/* Enhanced Buttons - mobile responsive */}
        <div className="space-y-3 sm:space-y-4 pt-4 sm:pt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setIsActive(!isActive);
              if (!isActive) {
                setPhase("inhale");
                setCycleCount(0);
                setTimeLeft(4);
              } else {
                if (countdownIntervalRef.current) {
                  clearInterval(countdownIntervalRef.current);
                  countdownIntervalRef.current = null;
                }
              }
            }}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-blue-600 text-white text-base sm:text-lg font-medium shadow-sm hover:shadow-md hover:bg-blue-700 transition-all"
          >
            {isActive ? "Pause Breathing" : "Start Breathing"}
          </motion.button>

          {isActive && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setIsActive(false);
                setCycleCount(0);
                setPhase("inhale");
                setTimeLeft(4);
                if (countdownIntervalRef.current) {
                  clearInterval(countdownIntervalRef.current);
                  countdownIntervalRef.current = null;
                }
                if (calmAudioRef.current) {
                  calmAudioRef.current.pause();
                  calmAudioRef.current.volume = 0.3;
                }
              }}
              className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white text-gray-700 text-base sm:text-lg font-medium shadow-sm hover:shadow-md transition-all border border-gray-300 hover:border-gray-400"
            >
              Reset
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push("/")}
            className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-white text-gray-700 text-base sm:text-lg font-medium shadow-sm hover:shadow-md transition-all border border-gray-300 hover:border-gray-400"
          >
            Back to Home
          </motion.button>
        </div>

        <audio ref={calmAudioRef} src="/audio/calm-nature.mp3" preload="auto" loop />
      </div>

      {/* Info Modal */}
      <AnimatePresence>
        {showInfo && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInfo(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pb-24 md:pb-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[85vh] md:max-h-[90vh] overflow-y-auto border border-gray-200">
                {/* Header */}
                <div className="sticky top-0 bg-blue-600 p-6 sm:p-8 rounded-t-lg flex items-center justify-between">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                    About 4-7-8 Breathing
                  </h2>
                  <button
                    onClick={() => setShowInfo(false)}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
                  {/* Introduction */}
                  <div className="space-y-4">
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
                      The <strong className="text-blue-600">4-7-8 breathing technique</strong> is a powerful relaxation method based on an ancient yogic practice called <em>pranayama</em>. It involves:
                    </p>
                    <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-6 sm:p-8 border border-blue-200/50">
                      <ul className="space-y-3 sm:space-y-4">
                        <li className="flex items-start gap-3 sm:gap-4">
                          <span className="text-2xl sm:text-3xl">🫁</span>
                          <span className="text-lg sm:text-xl md:text-2xl text-gray-700">
                            <strong>Inhale</strong> for 4 seconds through your nose
                          </span>
                        </li>
                        <li className="flex items-start gap-3 sm:gap-4">
                          <span className="text-2xl sm:text-3xl">⏸️</span>
                          <span className="text-lg sm:text-xl md:text-2xl text-gray-700">
                            <strong>Hold</strong> your breath for 7 seconds
                          </span>
                        </li>
                        <li className="flex items-start gap-3 sm:gap-4">
                          <span className="text-2xl sm:text-3xl">💨</span>
                          <span className="text-lg sm:text-xl md:text-2xl text-gray-700">
                            <strong>Exhale</strong> for 8 seconds through your mouth
                          </span>
                        </li>
                      </ul>
                    </div>
                    <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
                      Repeat this cycle for at least 4 full breaths to experience the benefits.
                    </p>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-4">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                      Benefits
                    </h3>
                    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-5 sm:p-6 border border-blue-200/50">
                        <div className="text-3xl sm:text-4xl mb-3">💤</div>
                        <h4 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Better Sleep</h4>
                        <p className="text-base sm:text-lg text-gray-700">
                          Helps you fall asleep faster by calming your nervous system
                        </p>
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-xl p-5 sm:p-6 border border-purple-200/50">
                        <div className="text-3xl sm:text-4xl mb-3">😌</div>
                        <h4 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Reduces Anxiety</h4>
                        <p className="text-base sm:text-lg text-gray-700">
                          Calms racing thoughts and helps manage anxiety symptoms
                        </p>
                      </div>
                      <div className="bg-gradient-to-br from-teal-50 to-teal-100/50 rounded-xl p-5 sm:p-6 border border-teal-200/50">
                        <div className="text-3xl sm:text-4xl mb-3">❤️</div>
                        <h4 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Heart Health</h4>
                        <p className="text-base sm:text-lg text-gray-700">
                          Improves heart rate variability and blood pressure
                        </p>
                      </div>
                      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-xl p-5 sm:p-6 border border-emerald-200/50">
                        <div className="text-3xl sm:text-4xl mb-3">🧘</div>
                        <h4 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Stress Relief</h4>
                        <p className="text-base sm:text-lg text-gray-700">
                          Brings your body into a state of deep relaxation
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* How It Works */}
                  <div className="space-y-4">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                      How It Works
                    </h3>
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                      The 4-7-8 technique forces your mind and body to focus on regulating your breath, rather than on worries or stress. This practice:
                    </p>
                    <ul className="list-disc list-inside space-y-2 sm:space-y-3 text-base sm:text-lg md:text-xl text-gray-700 ml-4">
                      <li>Replenishes oxygen in your body and tissues</li>
                      <li>Regulates your fight-or-flight response</li>
                      <li>Brings your body into a balanced state</li>
                      <li>Helps you notice and regulate your emotions better</li>
                    </ul>
                  </div>

                  {/* Tips */}
                  <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-6 sm:p-8 border border-amber-200/50">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                      💡 Tips for Practice
                    </h3>
                    <ul className="space-y-2 sm:space-y-3 text-base sm:text-lg text-gray-700">
                      <li>• Find a comfortable position (sitting or lying down)</li>
                      <li>• Rest the tip of your tongue against the roof of your mouth</li>
                      <li>• Start with 4 cycles and gradually increase</li>
                      <li>• If you feel lightheaded, take a break and drink water</li>
                      <li>• Practice regularly for best results</li>
                    </ul>
                  </div>

                </div>

                {/* Close Button */}
                <div className="sticky bottom-0 bg-gray-50 p-6 sm:p-8 pb-20 md:pb-6 rounded-b-3xl border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowInfo(false)}
                    className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl bg-gradient-to-r from-blue-500 to-teal-600 text-white text-lg sm:text-xl md:text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Got It, Thanks!
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}