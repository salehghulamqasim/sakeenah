'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { AppState, MoodEntry, Task, WorryEntry, BreathingSession, DailyReflection } from '@/types'
import { DataManager } from '@/lib/storage'

interface AppContextType {
  state: AppState
  setMood: (mood: MoodEntry) => void
  addTask: (task: Task) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  addWorry: (worry: WorryEntry) => void
  updateWorry: (id: string, updates: Partial<WorryEntry>) => void
  deleteWorry: (id: string) => void
  startBreathingSession: (session: BreathingSession) => void
  completeBreathingSession: (id: string) => void
  addReflection: (reflection: DailyReflection) => void
  setCurrentView: (view: AppState['currentView']) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    mood: null,
    tasks: [],
    worries: [],
    breathingSessions: [],
    reflections: [],
    currentView: 'dashboard'
  })

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load all data from localStorage
    const mood = DataManager.getMood()
    const tasks = DataManager.getTasks()
    const worries = DataManager.getWorries()
    const breathingSessions = DataManager.getBreathingSessions()
    const reflections = DataManager.getReflections()

    setState({
      mood,
      tasks,
      worries,
      breathingSessions,
      reflections,
      currentView: 'dashboard'
    })

    setIsLoading(false)
  }, [])

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }))
  }

  const setMood = (mood: MoodEntry) => {
    DataManager.saveMood(mood)
    updateState({ mood })
  }

  const addTask = (task: Task) => {
    const newTasks = [...state.tasks, task]
    DataManager.saveTasks(newTasks)
    updateState({ tasks: newTasks })
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    const newTasks = state.tasks.map(task =>
      task.id === id ? { ...task, ...updates } : task
    )
    DataManager.saveTasks(newTasks)
    updateState({ tasks: newTasks })
  }

  const deleteTask = (id: string) => {
    const newTasks = state.tasks.filter(task => task.id !== id)
    DataManager.saveTasks(newTasks)
    updateState({ tasks: newTasks })
  }

  const addWorry = (worry: WorryEntry) => {
    const newWorries = [...state.worries, worry]
    DataManager.saveWorries(newWorries)
    updateState({ worries: newWorries })
  }

  const updateWorry = (id: string, updates: Partial<WorryEntry>) => {
    const newWorries = state.worries.map(worry =>
      worry.id === id ? { ...worry, ...updates } : worry
    )
    DataManager.saveWorries(newWorries)
    updateState({ worries: newWorries })
  }

  const deleteWorry = (id: string) => {
    const newWorries = state.worries.filter(worry => worry.id !== id)
    DataManager.saveWorries(newWorries)
    updateState({ worries: newWorries })
  }

  const startBreathingSession = (session: BreathingSession) => {
    const newSessions = [...state.breathingSessions, session]
    DataManager.saveBreathingSessions(newSessions)
    updateState({ breathingSessions: newSessions })
  }

  const completeBreathingSession = (id: string) => {
    const newSessions = state.breathingSessions.map(session =>
      session.id === id ? { ...session, completed: true, endTime: new Date() } : session
    )
    DataManager.saveBreathingSessions(newSessions)
    updateState({ breathingSessions: newSessions })
  }

  const addReflection = (reflection: DailyReflection) => {
    const newReflections = [...state.reflections, reflection]
    DataManager.saveReflections(newReflections)
    updateState({ reflections: newReflections })
  }

  const setCurrentView = (view: AppState['currentView']) => {
    updateState({ currentView: view })
  }

  const value: AppContextType = {
    state,
    setMood,
    addTask,
    updateTask,
    deleteTask,
    addWorry,
    updateWorry,
    deleteWorry,
    startBreathingSession,
    completeBreathingSession,
    addReflection,
    setCurrentView
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-calm-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-serenity-500 rounded-full animate-breath mx-auto mb-4"></div>
          <p className="text-calm-600">Preparing your peaceful space...</p>
        </div>
      </div>
    )
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}