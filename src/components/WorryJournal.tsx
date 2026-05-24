'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useApp } from '@/components/AppContext'
import { WorryEntry } from '@/types'
import { Brain, Heart, Leaf, Sun } from 'lucide-react'

const worryPrompts = [
  "What's worrying you most about your trip?",
  "What fear keeps coming to your mind?",
  "What uncertainty feels overwhelming right now?",
  "What are you overthinking about?",
  "What makes you feel anxious about the journey?"
]

const worryResponses = {
  travel: [
    "Travel worries are normal. Focus on what you can control - your preparation and mindset.",
    "Many have made this journey safely before you. Trust in the process.",
    "Break travel into small, manageable steps. One step at a time.",
    "Your anxiety shows how much this matters to you. That's a good thing."
  ],
  health: [
    "Take care of your health, but don't let worry consume you.",
    "Focus on healthy habits rather than fearing problems.",
    "Your body is capable of handling this journey.",
    "Trust that you'll take care of yourself along the way."
  ],
  uncertainty: [
    "Uncertainty is part of every meaningful journey. Embrace it.",
    "Not knowing everything is okay. You'll figure things out as you go.",
    "Trust in your ability to adapt to whatever comes.",
    "The unknown holds possibilities, not just dangers."
  ],
  overthinking: [
    "Your mind is trying to protect you, but it's overworking.",
    "Take a deep breath and come back to the present moment.",
    "Not every thought needs your attention. Choose wisely.",
    "Let thoughts come and go like clouds in the sky."
  ]
}

const actionSteps = {
  travel: [
    "Make a checklist of travel essentials",
    "Review your travel documents",
    "Pack your bags gradually over several days"
  ],
  health: [
    "Stay hydrated and rested",
    "Bring any necessary medications",
    "Listen to your body's needs"
  ],
  uncertainty: [
    "Focus on what you can control",
    "Prepare for common scenarios",
    "Stay flexible and open-minded"
  ],
  overthinking: [
    "Set aside 'worry time' later",
    "Practice mindfulness meditation",
    "Talk to someone about your concerns"
  ]
}

export function WorryJournal() {
  const { state, addWorry, updateWorry } = useApp()
  const [newWorry, setNewWorry] = useState('')
  const [selectedPrompt, setSelectedPrompt] = useState('')
  const [isWriting, setIsWriting] = useState(false)

  const handleSubmitWorry = () => {
    if (newWorry.trim()) {
      const category = categorizeWorry(newWorry)
      const worry: WorryEntry = {
        id: `worry-${Date.now()}`,
        content: newWorry,
        category,
        timestamp: new Date(),
        resolved: false
      }
      addWorry(worry)
      setNewWorry('')
      setIsWriting(false)
    }
  }

  const categorizeWorry = (content: string): WorryEntry['category'] => {
    const lowerContent = content.toLowerCase()
    if (lowerContent.includes('travel') || lowerContent.includes('flight') || lowerContent.includes('passport') || lowerContent.includes('visa')) {
      return 'travel'
    } else if (lowerContent.includes('health') || lowerContent.includes('sick') || lowerContent.includes('medicine')) {
      return 'health'
    } else if (lowerContent.includes('what if') || lowerContent.includes('uncertain') || lowerContent.includes('unknown')) {
      return 'uncertainty'
    } else {
      return 'overthinking'
    }
  }

  const getResponseForWorry = (worry: WorryEntry) => {
    const responses = worryResponses[worry.category]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const getActionStep = (category: WorryEntry['category']) => {
    const steps = actionSteps[category]
    return steps[Math.floor(Math.random() * steps.length)]
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="calm-card"
      >
        <h2 className="text-2xl font-semibold text-calm-800 mb-4 text-center">
          Worry Journal
        </h2>
        
        {!isWriting ? (
          <div className="space-y-4">
            <p className="text-calm-600 text-center">
              Write down your worries to help process and reframe them
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {worryPrompts.map((prompt, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedPrompt(prompt)
                    setIsWriting(true)
                  }}
                  className="p-4 bg-calm-50 hover:bg-calm-100 rounded-xl border border-calm-200 text-left transition-all duration-300"
                >
                  <p className="text-calm-700">{prompt}</p>
                </motion.button>
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsWriting(true)}
              className="w-full bg-serenity-500 hover:bg-serenity-600 text-white px-4 py-3 rounded-xl transition-all duration-300"
            >
              Write my own worry
            </motion.button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-calm-700 font-medium">
              {selectedPrompt || "What's on your mind?"}
            </p>
            
            <textarea
              value={newWorry}
              onChange={(e) => setNewWorry(e.target.value)}
              placeholder="Write your worries here..."
              className="w-full p-4 border border-calm-300 rounded-xl focus:ring-2 focus:ring-serenity-500 focus:border-transparent resize-none"
              rows={4}
            />
            
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmitWorry}
                disabled={!newWorry.trim()}
                className={`flex-1 serene-button ${!newWorry.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Save Worry
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsWriting(false)}
                className="px-6 py-3 border border-calm-300 text-calm-700 rounded-xl hover:bg-calm-50 transition-all duration-300"
              >
                Cancel
              </motion.button>
            </div>
          </div>
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {state.worries.filter(w => !w.resolved).map((worry) => (
          <motion.div
            key={worry.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="calm-card"
          >
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className={`w-3 h-3 rounded-full mt-1 ${
                  worry.category === 'travel' ? 'bg-peaceful-500' :
                  worry.category === 'health' ? 'bg-nature-500' :
                  worry.category === 'uncertainty' ? 'bg-serenity-500' : 'bg-calm-500'
                }`} />
                <p className="text-calm-700 flex-1">{worry.content}</p>
              </div>
              
              <div className="bg-calm-50 rounded-lg p-3 space-y-2">
                <p className="text-sm text-calm-600">
                  <strong>Gentle perspective:</strong> {getResponseForWorry(worry)}
                </p>
                <p className="text-sm text-calm-600">
                  <strong>Small step:</strong> {getActionStep(worry.category)}
                </p>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateWorry(worry.id, { resolved: true })}
                className="text-sm text-serenity-600 hover:text-serenity-700 font-medium"
              >
                Mark as resolved
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {state.worries.filter(w => w.resolved).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="calm-card"
        >
          <h3 className="text-lg font-semibold text-calm-800 mb-3">
            Resolved Worries
          </h3>
          <div className="space-y-2">
            {state.worries.filter(w => w.resolved).map((worry) => (
              <div key={worry.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <p className="text-calm-600 line-through">{worry.content}</p>
                <span className="text-xs text-green-600">
                  Resolved {new Date(worry.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}