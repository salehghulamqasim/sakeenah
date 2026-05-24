'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useApp } from '@/components/AppContext'
import { BreathingSession } from '@/types'

export function BreathingExercise() {
  const { state, startBreathingSession, completeBreathingSession } = useApp()
  const [selectedType, setSelectedType] = useState<'4-7-8' | 'box'>('4-7-8')
  const [isActive, setIsActive] = useState(false)
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale')
  const [countdown, setCountdown] = useState(4)
  const [session, setSession] = useState<BreathingSession | null>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isActive && countdown > 0) {
      interval = setTimeout(() => setCountdown(countdown - 1), 1000)
    } else if (isActive) {
      // Move to next phase
      if (phase === 'inhale') {
        setPhase('hold')
        setCountdown(selectedType === '4-7-8' ? 7 : 4)
      } else if (phase === 'hold') {
        setPhase('exhale')
        setCountdown(selectedType === '4-7-8' ? 8 : 4)
      } else {
        // Cycle complete
        setPhase('inhale')
        setCountdown(4)
      }
    }

    return () => clearTimeout(interval)
  }, [isActive, countdown, phase, selectedType])

  const startSession = () => {
    const newSession: BreathingSession = {
      id: `breathing-${Date.now()}`,
      type: selectedType,
      startTime: new Date(),
      completed: false
    }
    setSession(newSession)
    startBreathingSession(newSession)
    setIsActive(true)
  }

  const stopSession = () => {
    if (session) {
      completeBreathingSession(session.id)
      setIsActive(false)
      setSession(null)
    }
  }

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In'
      case 'hold': return 'Hold'
      case 'exhale': return 'Breathe Out'
    }
  }

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale': return 'bg-serenity-400'
      case 'hold': return 'bg-serenity-500'
      case 'exhale': return 'bg-serenity-600'
    }
  }

  const getInstructions = () => {
    if (selectedType === '4-7-8') {
      return [
        "Inhale quietly through your nose for 4 seconds",
        "Hold your breath for 7 seconds", 
        "Exhale completely through your mouth for 8 seconds",
        "Repeat this cycle"
      ]
    } else {
      return [
        "Inhale for 4 seconds",
        "Hold for 4 seconds",
        "Exhale for 4 seconds",
        "Hold for 4 seconds",
        "Repeat this box breathing pattern"
      ]
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {!isActive ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="calm-card"
        >
          <h2 className="text-2xl font-semibold text-calm-800 mb-6 text-center">
            Guided Breathing
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-calm-700 mb-3">
                Choose your breathing technique:
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedType('4-7-8')}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    selectedType === '4-7-8'
                      ? 'border-serenity-500 bg-serenity-50'
                      : 'border-calm-200 hover:border-calm-300'
                  }`}
                >
                  <h4 className="font-medium text-calm-800">4-7-8 Breathing</h4>
                  <p className="text-sm text-calm-600 mt-1">
                    Calming stress relief technique
                  </p>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedType('box')}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    selectedType === 'box'
                      ? 'border-serenity-500 bg-serenity-50'
                      : 'border-calm-200 hover:border-calm-300'
                  }`}
                >
                  <h4 className="font-medium text-calm-800">Box Breathing</h4>
                  <p className="text-sm text-calm-600 mt-1">
                    Focus and relaxation balance
                  </p>
                </motion.button>
              </div>
            </div>

            <div className="bg-calm-50 rounded-lg p-4">
              <h4 className="font-medium text-calm-700 mb-2">How it works:</h4>
              <ul className="text-sm text-calm-600 space-y-1">
                {getInstructions().map((instruction, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-serenity-500 mr-2">•</span>
                    {instruction}
                  </li>
                ))}
              </ul>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startSession}
              className="serene-button w-full"
            >
              Start Breathing Exercise
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="calm-card text-center"
        >
          <h2 className="text-2xl font-semibold text-calm-800 mb-6">
            {getPhaseText()}
          </h2>
          
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              backgroundColor: phase === 'inhale' ? '#60a5fa' : 
                               phase === 'hold' ? '#3b82f6' : '#1d4ed8'
            }}
            transition={{
              duration: phase === 'inhale' ? 4 : phase === 'hold' ? 7 : 8,
              ease: "easeInOut"
            }}
            className={`breathing-circle ${getPhaseColor()}`}
          >
            <span className="text-2xl font-bold text-white">
              {countdown}
            </span>
          </motion.div>
          
          <p className="text-lg text-calm-600 mt-6">
            Breathe deeply and focus on the count
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={stopSession}
            className="peaceful-button mt-6"
          >
            Complete Session
          </motion.button>
        </motion.div>
      )}

      <AnimatePresence>
        {state.breathingSessions.length > 0 && !isActive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="calm-card"
          >
            <h3 className="text-lg font-medium text-calm-700 mb-3">
              Recent Sessions
            </h3>
            <div className="space-y-2">
              {state.breathingSessions
                .slice(-3)
                .map((session) => (
                  <div key={session.id} className="flex justify-between items-center p-3 bg-calm-50 rounded-lg">
                    <span className="text-calm-600">
                      {session.type} breathing
                    </span>
                    <span className="text-sm text-calm-500">
                      {new Date(session.startTime).toLocaleDateString()}
                    </span>
                  </div>
                ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}