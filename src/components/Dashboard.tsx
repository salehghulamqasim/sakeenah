'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '@/components/AppContext'
import { generateSpiritualMessage } from '@/lib/utils'
import { Heart, Brain, Leaf, Sun } from 'lucide-react'

export function SpiritualMessage() {
  const message = generateSpiritualMessage()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="calm-card"
    >
      <div className="text-center space-y-4">
        <div className="w-12 h-12 bg-peaceful-100 rounded-full flex items-center justify-center mx-auto">
          <Sun className="w-6 h-6 text-peaceful-600" />
        </div>
        <blockquote className="spiritual-text text-lg leading-relaxed">
          "{message}"
        </blockquote>
        <p className="text-sm text-calm-500">— A message for your journey</p>
      </div>
    </motion.div>
  )
}

export function AnxietyTools() {
  const { setCurrentView } = useApp()

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="calm-card"
      >
        <h3 className="text-lg font-semibold text-calm-800 mb-3 flex items-center">
          <Brain className="w-5 h-5 mr-2 text-serenity-500" />
          Quick Anxiety Relief
        </h3>
        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setCurrentView('breathing')}
            className="w-full bg-serenity-500 hover:bg-serenity-600 text-white px-4 py-3 rounded-xl transition-all duration-300"
          >
            🧘 Guided Breathing
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setCurrentView('worries')}
            className="w-full bg-nature-500 hover:bg-nature-600 text-white px-4 py-3 rounded-xl transition-all duration-300"
          >
            🌿 Grounding Exercise
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="calm-card"
      >
        <h3 className="text-lg font-semibold text-calm-800 mb-3 flex items-center">
          <Heart className="w-5 h-5 mr-2 text-peaceful-500" />
          5 Senses Grounding
        </h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-calm-100 p-3 rounded-lg">
            <p className="font-medium text-calm-700">See:</p>
            <p className="text-calm-600">Name 5 things around you</p>
          </div>
          <div className="bg-calm-100 p-3 rounded-lg">
            <p className="font-medium text-calm-700">Touch:</p>
            <p className="text-calm-600">Feel 4 textures</p>
          </div>
          <div className="bg-calm-100 p-3 rounded-lg">
            <p className="font-medium text-calm-700">Hear:</p>
            <p className="text-calm-600">Listen to 3 sounds</p>
          </div>
          <div className="bg-calm-100 p-3 rounded-lg">
            <p className="font-medium text-calm-700">Smell:</p>
            <p className="text-calm-600">Notice 2 scents</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function TripProgress() {
  const { state } = useApp()
  
  const completedTasks = state.tasks.filter(task => task.completed).length
  const totalTasks = state.tasks.length
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0

  const highPriorityTasks = state.tasks.filter(task => 
    !task.completed && task.priority === 'high'
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="calm-card"
    >
      <h3 className="text-lg font-semibold text-calm-800 mb-3 flex items-center">
        <Leaf className="w-5 h-5 mr-2 text-nature-500" />
        Trip Progress
      </h3>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm text-calm-600 mb-2">
            <span>Preparation Progress</span>
            <span>{completedTasks}/{totalTasks}</span>
          </div>
          <div className="w-full bg-calm-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-nature-500 h-2 rounded-full"
            />
          </div>
        </div>

        {highPriorityTasks.length > 0 && (
          <div className="bg-peaceful-50 border border-peaceful-200 rounded-lg p-3">
            <p className="text-sm font-medium text-peaceful-700 mb-2">
              Needs attention:
            </p>
            <ul className="text-sm text-calm-600 space-y-1">
              {highPriorityTasks.slice(0, 2).map(task => (
                <li key={task.id} className="flex items-center">
                  <span className="w-1 h-1 bg-peaceful-500 rounded-full mr-2"></span>
                  {task.title}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  )
}