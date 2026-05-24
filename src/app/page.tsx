'use client'

import { motion } from 'framer-motion'
import { useApp } from '@/components/AppContext'
import { MoodCheckin } from '@/components/MoodCheckin'
import { SpiritualMessage, AnxietyTools, TripProgress } from '@/components/Dashboard'
import { BreathingExercise } from '@/components/BreathingExercise'
import { TaskManager } from '@/components/TaskManager'
import { WorryJournal } from '@/components/WorryJournal'
import { Reflections } from '@/components/Reflections'
import { Navigation } from '@/components/Navigation'

export default function Home() {
  const { state } = useApp()

  const renderContent = () => {
    switch (state.currentView) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <MoodCheckin />
                <SpiritualMessage />
              </div>
              <div className="space-y-6">
                <AnxietyTools />
                <TripProgress />
              </div>
            </div>
          </div>
        )
      case 'breathing':
        return <BreathingExercise />
      case 'tasks':
        return <TaskManager />
      case 'worries':
        return <WorryJournal />
      case 'reflections':
        return <Reflections />
      default:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <MoodCheckin />
                <SpiritualMessage />
              </div>
              <div className="space-y-6">
                <AnxietyTools />
                <TripProgress />
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-calm-50">
      <Navigation />
      
      <main className="lg:ml-64 min-h-screen pb-20 lg:pb-0">
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl lg:text-4xl font-bold text-calm-800 text-center lg:text-left">
              Welcome to Sakeenah
            </h1>
            <p className="text-lg text-calm-600 mt-2 text-center lg:text-left">
              Your peaceful companion for the journey to Madinah
            </p>
          </motion.div>
          
          {renderContent()}
        </div>
      </main>
    </div>
  )
}