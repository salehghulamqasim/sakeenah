import { MoodEntry, Task, WorryEntry, BreathingSession, DailyReflection } from '@/types'

const STORAGE_KEYS = {
  MOOD: 'sakeenah_mood',
  TASKS: 'sakeenah_tasks', 
  WORRIES: 'sakeenah_worries',
  BREATHING: 'sakeenah_breathing',
  REFLECTIONS: 'sakeenah_reflections'
}

export class LocalStorage {
  static get<T>(key: string): T | null {
    if (typeof window === 'undefined') return null
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch {
      return null
    }
  }

  static set<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  }

  static clear(key: string): void {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.removeItem(key)
    } catch (error) {
      console.error('Failed to clear localStorage:', error)
    }
  }
}

export class DataManager {
  static getMood(): MoodEntry | null {
    const mood = LocalStorage.get<MoodEntry>(STORAGE_KEYS.MOOD)
    return mood ? { ...mood, timestamp: new Date(mood.timestamp) } : null
  }

  static saveMood(mood: MoodEntry): void {
    LocalStorage.set(STORAGE_KEYS.MOOD, mood)
  }

  static getTasks(): Task[] {
    const tasks = LocalStorage.get<Task[]>(STORAGE_KEYS.TASKS) || []
    return tasks.map(task => ({
      ...task,
      createdAt: new Date(task.createdAt),
      dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
      completedAt: task.completedAt ? new Date(task.completedAt) : undefined
    }))
  }

  static saveTasks(tasks: Task[]): void {
    LocalStorage.set(STORAGE_KEYS.TASKS, tasks)
  }

  static getWorries(): WorryEntry[] {
    const worries = LocalStorage.get<WorryEntry[]>(STORAGE_KEYS.WORRIES) || []
    return worries.map(worry => ({
      ...worry,
      timestamp: new Date(worry.timestamp)
    }))
  }

  static saveWorries(worries: WorryEntry[]): void {
    LocalStorage.set(STORAGE_KEYS.WORRIES, worries)
  }

  static getBreathingSessions(): BreathingSession[] {
    const sessions = LocalStorage.get<BreathingSession[]>(STORAGE_KEYS.BREATHING) || []
    return sessions.map(session => ({
      ...session,
      startTime: new Date(session.startTime),
      endTime: session.endTime ? new Date(session.endTime) : undefined
    }))
  }

  static saveBreathingSessions(sessions: BreathingSession[]): void {
    LocalStorage.set(STORAGE_KEYS.BREATHING, sessions)
  }

  static getReflections(): DailyReflection[] {
    const reflections = LocalStorage.get<DailyReflection[]>(STORAGE_KEYS.REFLECTIONS) || []
    return reflections.map(reflection => ({
      ...reflection,
      timestamp: new Date(reflection.timestamp)
    }))
  }

  static saveReflections(reflections: DailyReflection[]): void {
    LocalStorage.set(STORAGE_KEYS.REFLECTIONS, reflections)
  }

  static clearAllData(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      LocalStorage.clear(key)
    })
  }

  // Initialize with default data if empty
  static initializeDefaults(): void {
    if (!LocalStorage.get(STORAGE_KEYS.TASKS)) {
      const defaultTasks: Task[] = [
        {
          id: 'passport-check',
          title: 'Check passport validity',
          category: 'logistics',
          completed: false,
          priority: 'high',
          createdAt: new Date(),
        },
        {
          id: 'visa-application',
          title: 'Complete visa application',
          category: 'logistics', 
          completed: false,
          priority: 'high',
          createdAt: new Date(),
        },
        {
          id: 'flight-booking',
          title: 'Book flights to Madinah',
          category: 'travel',
          completed: false,
          priority: 'medium',
          createdAt: new Date(),
        }
      ]
      LocalStorage.set(STORAGE_KEYS.TASKS, defaultTasks)
    }

    if (!LocalStorage.get(STORAGE_KEYS.REFLECTIONS)) {
      const defaultReflections: DailyReflection[] = [
        {
          id: 'reflection-1',
          content: "This journey is a gift. Trust in divine wisdom and take each step with faith.",
          category: 'trust',
          timestamp: new Date(),
        }
      ]
      LocalStorage.set(STORAGE_KEYS.REFLECTIONS, defaultReflections)
    }
  }
}