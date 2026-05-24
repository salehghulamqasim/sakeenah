'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useApp } from '@/components/AppContext'
import { getMoodColor, getMoodText, getMoodSuggestions } from '@/lib/utils'
import { MoodScale } from '@/types'
import { Heart, Brain, Leaf, Sun } from 'lucide-react'

export function MoodCheckin() {
  const { state, setMood } = useApp()
  const [selectedMood, setSelectedMood] = useState<MoodScale | null>(null)
  const [note, setNote] = useState('')

  const handleMoodSelect = (mood: MoodScale) => {
    setSelectedMood(mood)
  }

  const handleSaveMood = () => {
    if (selectedMood) {
      const moodEntry = {
        id: `mood-${Date.now()}`,
        mood: selectedMood,
        timestamp: new Date(),
        note: note || undefined
      }
      setMood(moodEntry)
      setSelectedMood(null)
      setNote('')
    }
  }

  const suggestions = state.mood ? getMoodSuggestions(state.mood.mood) : []

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="calm-card"
      >
        <h2 className="text-2xl font-semibold text-calm-800 mb-4 text-center">
          How are you feeling right now?
        </h2>
        
        {!state.mood ? (
          <div className="space-y-4">
            <div className="mood-scale">
              {[1, 2, 3, 4, 5].map((mood) => (
                <motion.button
                  key={mood}
                  className={`mood-option ${getMoodColor(mood)} border-2 ${
                    selectedMood === mood ? 'ring-4 ring-serenity-300' : ''
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleMoodSelect(mood as MoodScale)}
                >
                  <span className="text-lg font-bold text-calm-800">
                    {mood}
                  </span>
                </motion.button>
              ))}
            </div>
            
            {selectedMood && (
              <div className="space-y-4">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add a note about how you're feeling..."
                  className="w-full p-3 border border-calm-300 rounded-xl focus:ring-2 focus:ring-serenity-500 focus:border-transparent resize-none"
                  rows={3}
                />
                <button
                  onClick={handleSaveMood}
                  className="serene-button w-full"
                >
                  Save My Mood
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${getMoodColor(state.mood.mood)} border-4`}>
              <span className="text-2xl font-bold text-calm-800">
                {state.mood.mood}
              </span>
            </div>
            <p className="text-lg text-calm-700">
              {getMoodText(state.mood.mood)}
            </p>
            {state.mood.note && (
              <p className="text-calm-600 italic">
                "{state.mood.note}"
              </p>
            )}
            <p className="text-sm text-calm-500">
              Checked in at {state.mood.timestamp.toLocaleTimeString()}
            </p>
          </div>
        )}
      </motion.div>

      {suggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="calm-card"
        >
          <h3 className="text-lg font-semibold text-calm-800 mb-3 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-serenity-500" />
            Just for you
          </h3>
          <ul className="space-y-2">
            {suggestions.map((suggestion, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-start space-x-2"
              >
                <span className="text-serenity-500 mt-1">•</span>
                <span className="text-calm-600">{suggestion}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  )
}