'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useApp } from '@/components/AppContext'
import { Heart, Brain, Leaf, Sun, Star, Clock } from 'lucide-react'

const reflectionCategories = {
  patience: [
    "Patience is not passive waiting. It is active trust in divine timing.",
    "Every delay is a test of your faith and trust in Allah's plan.",
    "In patience, you find strength that you never knew you possessed.",
    "The most beautiful journeys often teach us the most valuable lessons about patience.",
    "When you feel rushed, remember that Allah is with you in every moment."
  ],
  gratitude: [
    "Gratitude turns what we have into enough, and more.",
    "Even small moments deserve our thanks and appreciation.",
    "Counting blessings is like sunlight to the soul.",
    "Gratitude opens the door to more blessings in your life.",
    "Thank Allah for the journey, not just the destination."
  ],
  trust: [
    "Trust in Allah's wisdom even when you cannot see the path ahead.",
    "He who trusts in Allah, Allah suffices.",
    "Your trust is your greatest companion on this journey.",
    "Let go of the need to control and trust in divine guidance.",
    "Trust that every experience, whether easy or difficult, serves a purpose."
  ],
  peace: [
    "True peace comes from within, not from external circumstances.",
    "In the remembrance of Allah, hearts find rest.",
    "Peace is not the absence of problems, but the ability to cope with them.",
    "Breathe in peace, breathe out worry.",
    "The journey to Madinah begins with a peaceful heart."
  ]
}

const newReflectionPrompt = () => {
  const categories = Object.keys(reflectionCategories) as Array<keyof typeof reflectionCategories>
  const randomCategory = categories[Math.floor(Math.random() * categories.length)]
  const reflections = reflectionCategories[randomCategory]
  const randomReflection = reflections[Math.floor(Math.random() * reflections.length)]
  
  return {
    category: randomCategory,
    content: randomReflection
  }
}

export function Reflections() {
  const { state, addReflection } = useApp()
  const [showNewReflection, setShowNewReflection] = useState(false)
  const [newReflection, setNewReflection] = useState('')

  const handleAddReflection = () => {
    if (newReflection.trim()) {
      const reflection = {
        id: `reflection-${Date.now()}`,
        content: newReflection,
        category: 'patience' as const, // Default category
        timestamp: new Date()
      }
      addReflection(reflection)
      setNewReflection('')
      setShowNewReflection(false)
    }
  }

  const handleAddRandomReflection = () => {
    const random = newReflectionPrompt()
    const reflection = {
      id: `reflection-${Date.now()}`,
      content: random.content,
      category: random.category,
      timestamp: new Date()
    }
    addReflection(reflection)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'patience': return <Clock className="w-5 h-5 text-peaceful-500" />
      case 'gratitude': return <Heart className="w-5 h-5 text-nature-500" />
      case 'trust': return <Star className="w-5 h-5 text-serenity-500" />
      case 'peace': return <Leaf className="w-5 h-5 text-calm-500" />
      default: return <Sun className="w-5 h-5 text-calm-500" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'patience': return 'border-peaceful-200 bg-peaceful-50'
      case 'gratitude': return 'border-nature-200 bg-nature-50'
      case 'trust': return 'border-serenity-200 bg-serenity-50'
      case 'peace': return 'border-calm-200 bg-calm-50'
      default: return 'border-calm-200 bg-calm-50'
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-calm-800">Reflections</h2>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowNewReflection(!showNewReflection)}
          className="px-4 py-2 bg-serenity-500 hover:bg-serenity-600 text-white rounded-lg transition-all duration-300"
        >
          + New Reflection
        </motion.button>
      </div>

      {showNewReflection && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="calm-card"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-calm-700 mb-1">
                Your Reflection
              </label>
              <textarea
                value={newReflection}
                onChange={(e) => setNewReflection(e.target.value)}
                placeholder="Write your thoughts, feelings, or insights..."
                className="w-full p-3 border border-calm-300 rounded-lg focus:ring-2 focus:ring-serenity-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>
            
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddReflection}
                disabled={!newReflection.trim()}
                className={`flex-1 serene-button ${!newReflection.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Save Reflection
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddRandomReflection}
                className="px-6 py-2 bg-peaceful-500 hover:bg-peaceful-600 text-white rounded-lg transition-all duration-300"
              >
                Random Wisdom
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowNewReflection(false)}
                className="px-6 py-2 border border-calm-300 text-calm-700 rounded-lg hover:bg-calm-50 transition-all duration-300"
              >
                Cancel
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {state.reflections.map((reflection) => (
          <motion.div
            key={reflection.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`calm-card ${getCategoryColor(reflection.category)}`}
          >
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                {getCategoryIcon(reflection.category)}
                <div className="flex-1">
                  <p className="text-calm-700 leading-relaxed">
                    "{reflection.content}"
                  </p>
                  <p className="text-xs text-calm-500 mt-2">
                    {new Date(reflection.timestamp).toLocaleDateString()} • {reflection.category}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {state.reflections.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="calm-card"
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-serenity-100 rounded-full flex items-center justify-center mx-auto">
              <Star className="w-8 h-8 text-serenity-500" />
            </div>
            <h3 className="text-lg font-medium text-calm-700">
              Begin Your Journey of Reflection
            </h3>
            <p className="text-calm-600">
              Start by writing your thoughts or adding a random reflection to find peace and guidance.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddRandomReflection}
              className="px-6 py-2 bg-serenity-500 hover:bg-serenity-600 text-white rounded-lg transition-all duration-300"
            >
              Add Random Reflection
            </motion.button>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="calm-card"
      >
        <h3 className="text-lg font-medium text-calm-700 mb-3">Daily Reflection Prompt</h3>
        <div className="bg-calm-50 rounded-lg p-4">
          <p className="text-calm-700 mb-3">
            "What aspect of your journey are you most grateful for today?"
          </p>
          <p className="text-sm text-calm-600">
            Take a moment to reflect on the blessings that have brought you to this point in your preparation.
          </p>
        </div>
      </motion.div>
    </div>
  )
}