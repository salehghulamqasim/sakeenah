'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useApp } from '@/components/AppContext'
import { Task } from '@/types'
import { Calendar, CheckCircle, Circle, AlertTriangle, Clock } from 'lucide-react'
import { isToday } from 'date-fns'

const taskTemplates = [
  {
    title: "Passport validity check",
    category: "logistics" as const,
    priority: "high" as const,
    description: "Ensure passport has 6+ months validity"
  },
  {
    title: "Visa application",
    category: "logistics" as const,
    priority: "high" as const,
    description: "Complete and submit visa application"
  },
  {
    title: "Flight booking",
    category: "travel" as const,
    priority: "medium" as const,
    description: "Book flights to Madinah"
  },
  {
    title: "Accommodation booking",
    category: "travel" as const,
    priority: "medium" as const,
    description: "Book hotel or accommodation"
  },
  {
    title: "Local transportation",
    category: "logistics" as const,
    priority: "low" as const,
    description: "Arrange transport from airport to hotel"
  },
  {
    title: "Health checkup",
    category: "health" as const,
    priority: "medium" as const,
    description: "Visit doctor for travel health advice"
  },
  {
    title: "Medication preparation",
    category: "health" as const,
    priority: "high" as const,
    description: "Pack necessary medications"
  },
  {
    title: "Travel insurance",
    category: "logistics" as const,
    priority: "medium" as const,
    description: "Purchase comprehensive travel insurance"
  },
  {
    title: "Currency exchange",
    category: "logistics" as const,
    priority: "low" as const,
    description: "Exchange money or notify bank"
  },
  {
    title: "Learn basic Arabic phrases",
    category: "spiritual" as const,
    priority: "low" as const,
    description: "Practice greetings and essential phrases"
  }
]

export function TaskManager() {
  const { state, addTask, updateTask, deleteTask } = useApp()
  const [showTemplates, setShowTemplates] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTask, setNewTask] = useState({
    title: '',
    category: 'logistics' as Task['category'],
    priority: 'medium' as Task['priority'],
    description: ''
  })

  const handleAddTemplate = (template: typeof taskTemplates[0]) => {
    const task: Task = {
      id: `task-${Date.now()}`,
      title: template.title,
      category: template.category,
      completed: false,
      priority: template.priority,
      createdAt: new Date(),
    }
    addTask(task)
  }

  const handleAddCustomTask = () => {
    if (newTask.title.trim()) {
      const task: Task = {
        id: `task-${Date.now()}`,
        title: newTask.title,
        category: newTask.category,
        completed: false,
        priority: newTask.priority,
        description: newTask.description,
        createdAt: new Date(),
      }
      addTask(task)
      setNewTask({
        title: '',
        category: 'logistics',
        priority: 'medium',
        description: ''
      })
      setShowAddForm(false)
    }
  }

  const getCategoryColor = (category: Task['category']) => {
    switch (category) {
      case 'logistics': return 'bg-peaceful-100 text-peaceful-700'
      case 'travel': return 'bg-serenity-100 text-serenity-700'
      case 'health': return 'bg-nature-100 text-nature-700'
      case 'spiritual': return 'bg-calm-100 text-calm-700'
    }
  }

  const getPriorityIcon = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return <AlertTriangle className="w-4 h-4 text-peaceful-500" />
      case 'medium': return <Clock className="w-4 h-4 text-calm-500" />
      case 'low': return <Circle className="w-4 h-4 text-calm-400" />
    }
  }

  const pendingTasks = state.tasks.filter(task => !task.completed)
  const completedTasks = state.tasks.filter(task => task.completed)
  const todayTasks = pendingTasks.filter(task => 
    task.dueDate && isToday(task.dueDate)
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-calm-800">Trip Preparation</h2>
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowTemplates(!showTemplates)}
            className="px-4 py-2 bg-calm-100 hover:bg-calm-200 text-calm-700 rounded-lg transition-all duration-300"
          >
            Quick Add
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-serenity-500 hover:bg-serenity-600 text-white rounded-lg transition-all duration-300"
          >
            + Add Task
          </motion.button>
        </div>
      </div>

      {showTemplates && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="calm-card"
        >
          <h3 className="text-lg font-medium text-calm-700 mb-3">Quick Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {taskTemplates.map((template, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAddTemplate(template)}
                className="p-3 bg-calm-50 hover:bg-calm-100 rounded-lg border border-calm-200 text-left transition-all duration-300"
              >
                <div className="flex items-start space-x-2">
                  {getPriorityIcon(template.priority)}
                  <div className="flex-1">
                    <h4 className="font-medium text-calm-800">{template.title}</h4>
                    <p className="text-sm text-calm-600 mt-1">{template.description}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="calm-card"
        >
          <h3 className="text-lg font-medium text-calm-700 mb-3">Add Custom Task</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-calm-700 mb-1">
                Task Title
              </label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                className="w-full p-3 border border-calm-300 rounded-lg focus:ring-2 focus:ring-serenity-500 focus:border-transparent"
                placeholder="What needs to be done?"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-calm-700 mb-1">
                  Category
                </label>
                <select
                  value={newTask.category}
                  onChange={(e) => setNewTask({...newTask, category: e.target.value as Task['category']})}
                  className="w-full p-3 border border-calm-300 rounded-lg focus:ring-2 focus:ring-serenity-500 focus:border-transparent"
                >
                  <option value="logistics">Logistics</option>
                  <option value="travel">Travel</option>
                  <option value="health">Health</option>
                  <option value="spiritual">Spiritual</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-calm-700 mb-1">
                  Priority
                </label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({...newTask, priority: e.target.value as Task['priority']})}
                  className="w-full p-3 border border-calm-300 rounded-lg focus:ring-2 focus:ring-serenity-500 focus:border-transparent"
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>
            
            {newTask.description && (
              <div>
                <label className="block text-sm font-medium text-calm-700 mb-1">
                  Description (optional)
                </label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  className="w-full p-3 border border-calm-300 rounded-lg focus:ring-2 focus:ring-serenity-500 focus:border-transparent resize-none"
                  rows={2}
                />
              </div>
            )}
            
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddCustomTask}
                disabled={!newTask.title.trim()}
                className={`flex-1 serene-button ${!newTask.title.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Add Task
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowAddForm(false)}
                className="px-6 py-3 border border-calm-300 text-calm-700 rounded-lg hover:bg-calm-50 transition-all duration-300"
              >
                Cancel
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="calm-card">
            <h3 className="text-lg font-medium text-calm-700 mb-3">What's Pending</h3>
            {pendingTasks.length === 0 ? (
              <p className="text-calm-500 text-center py-8">
                All tasks completed! 🎉
              </p>
            ) : (
              <div className="space-y-3">
                {pendingTasks.map((task) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center space-x-3 p-3 bg-calm-50 rounded-lg"
                  >
                    <button
                      onClick={() => updateTask(task.id, { completed: !task.completed })}
                      className="flex-shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-calm-400" />
                      )}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                      <p className={`font-medium ${task.completed ? 'text-calm-400 line-through' : 'text-calm-800'}`}>
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-sm text-calm-600 mt-1">{task.description}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(task.category)}`}>
                        {task.category}
                      </span>
                      {getPriorityIcon(task.priority)}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="calm-card">
            <h3 className="text-lg font-medium text-calm-700 mb-3">Progress</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-calm-600">Completed</span>
                <span className="font-medium text-calm-800">
                  {completedTasks.length}/{state.tasks.length}
                </span>
              </div>
              <div className="w-full bg-calm-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedTasks.length / state.tasks.length) * 100 || 0}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="bg-nature-500 h-2 rounded-full"
                />
              </div>
              
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-calm-600">High Priority</span>
                  <span className="font-medium text-peaceful-700">
                    {pendingTasks.filter(t => t.priority === 'high').length}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-calm-600">Due Today</span>
                  <span className="font-medium text-serenity-700">
                    {todayTasks.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {completedTasks.length > 0 && (
            <div className="calm-card">
              <h3 className="text-lg font-medium text-calm-700 mb-3">Recently Completed</h3>
              <div className="space-y-2">
                {completedTasks.slice(-3).map((task) => (
                  <div key={task.id} className="flex items-center space-x-2 p-2 bg-green-50 rounded">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <p className="text-sm text-calm-600 line-through">{task.title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}