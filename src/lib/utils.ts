import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, isToday, isTomorrow, isYesterday } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date) {
  if (isToday(date)) return 'Today'
  if (isTomorrow(date)) return 'Tomorrow'
  if (isYesterday(date)) return 'Yesterday'
  return format(date, 'MMM dd')
}

export function formatDateTime(date: Date) {
  return format(date, 'MMM dd, yyyy • h:mm a')
}

export function getMoodColor(mood: number) {
  const colors = [
    'bg-red-200 border-red-300',      // 1 - Very anxious
    'bg-orange-200 border-orange-300', // 2 - Anxious  
    'bg-yellow-200 border-yellow-300', // 3 - Neutral
    'bg-green-200 border-green-300',   // 4 - Calm
    'bg-blue-200 border-blue-300',     // 5 - Very calm
  ]
  return colors[mood - 1] || colors[2]
}

export function getMoodText(mood: number) {
  const texts = [
    'Feeling overwhelmed',
    'Quite anxious', 
    'Feeling neutral',
    'Feeling calm',
    'Very peaceful'
  ]
  return texts[mood - 1] || texts[2]
}

export function getMoodSuggestions(mood: number) {
  const suggestions = {
    1: [
      'Take 5 deep breaths right now',
      'Focus on one small task',
      'Write down what\'s worrying you'
    ],
    2: [
      'Try a 4-7-8 breathing exercise',
      'Take a short walk',
      'Listen to calming music'
    ],
    3: [
      'Take a moment to check in with yourself',
      'Do something you enjoy',
      'Connect with someone supportive'
    ],
    4: [
      'Continue your good practices',
      'Help someone else feel calm',
      'Practice gratitude'
    ],
    5: [
      'Enjoy this peaceful moment',
      'Share your calm energy',
      'Reflect on what\'s working well'
    ]
  }
  return suggestions[mood as keyof typeof suggestions] || suggestions[3]
}

export function generateSpiritualMessage() {
  const messages = [
    "Patience is the key to peace. Every step forward is progress.",
    "Trust in divine timing. Your journey is unfolding perfectly.",
    "Breathe in calm, breathe out worry. You are exactly where you need to be.",
    "Anxiety cannot exist in the present moment. Focus here, now.",
    "Every difficulty is an opportunity for growth and patience.",
    "You are stronger than your worries. Trust in your ability to cope.",
    "The journey matters more than the destination. Find peace in each step.",
    "Let go of what you cannot control. Embrace what you can."
  ]
  return messages[Math.floor(Math.random() * messages.length)]
}