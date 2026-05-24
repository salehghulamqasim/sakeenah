export interface MoodEntry {
  id: string
  mood: number // 1-5 scale
  timestamp: Date
  note?: string
}

export interface Task {
  id: string
  title: string
  description?: string
  category: 'travel' | 'health' | 'spiritual' | 'logistics'
  completed: boolean
  priority: 'high' | 'medium' | 'low'
  dueDate?: Date
  createdAt: Date
  completedAt?: Date
}

export interface WorryEntry {
  id: string
  content: string
  category: 'travel' | 'health' | 'uncertainty' | 'overthinking'
  timestamp: Date
  response?: string
  actionStep?: string
  resolved: boolean
}

export interface BreathingSession {
  id: string
  type: '4-7-8' | 'box' | 'custom'
  startTime: Date
  endTime?: Date
  completed: boolean
}

export interface DailyReflection {
  id: string
  content: string
  category: 'patience' | 'gratitude' | 'trust' | 'peace'
  timestamp: Date
}

export type MoodScale = 1 | 2 | 3 | 4 | 5

export interface AppState {
  mood: MoodEntry | null
  tasks: Task[]
  worries: WorryEntry[]
  breathingSessions: BreathingSession[]
  reflections: DailyReflection[]
  currentView: 'dashboard' | 'breathing' | 'tasks' | 'worries' | 'reflections'
}