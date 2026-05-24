'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useApp } from '@/components/AppContext'
import { AppState } from '@/types'
import { 
  Home, 
  Brain, 
  CheckSquare, 
  Heart, 
  BookOpen,
  Menu,
  X
} from 'lucide-react'

export function Navigation() {
  const { state, setCurrentView } = useApp()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigationItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'breathing', label: 'Breathing', icon: Brain },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'worries', label: 'Worries', icon: Heart },
    { id: 'reflections', label: 'Reflections', icon: BookOpen },
  ]

  const handleNavigate = (view: string) => {
    setCurrentView(view as AppState['currentView'])
    setIsMenuOpen(false)
  }

  const isActive = (view: typeof navigationItems[0]['id']) => {
    return state.currentView === view
  }

  return (
    <>
      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-calm-200 z-50">
        <div className="flex justify-around py-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <motion.button
                key={item.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleNavigate(item.id)}
                className={`flex flex-col items-center px-4 py-2 rounded-lg transition-all duration-300 ${
                  isActive(item.id)
                    ? 'bg-serenity-100 text-serenity-600'
                    : 'text-calm-500 hover:text-calm-700'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:bg-white lg:border-r lg:border-calm-200 lg:z-40">
        <div className="p-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-2xl font-bold text-calm-800 mb-1">Sakeenah</h1>
            <p className="text-sm text-calm-500">Your peaceful companion</p>
          </motion.div>
        </div>

        <nav className="flex-1 px-4 pb-6">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive(item.id)
                      ? 'bg-serenity-100 text-serenity-600 border border-serenity-200'
                      : 'text-calm-600 hover:bg-calm-50 hover:text-calm-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              )
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-calm-200">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-xs text-calm-500">
              Journey with peace
            </p>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border border-calm-200"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 text-calm-700" />
          ) : (
            <Menu className="w-6 h-6 text-calm-700" />
          )}
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl">
            <div className="p-6">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <h1 className="text-2xl font-bold text-calm-800 mb-1">Sakeenah</h1>
                <p className="text-sm text-calm-500">Your peaceful companion</p>
              </motion.div>
            </div>

            <nav className="flex-1 px-4 pb-6">
              <div className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <motion.button
                      key={item.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleNavigate(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        isActive(item.id)
                          ? 'bg-serenity-100 text-serenity-600 border border-serenity-200'
                          : 'text-calm-600 hover:bg-calm-50 hover:text-calm-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </motion.button>
                  )
                })}
              </div>
            </nav>
          </div>
        </motion.div>
      )}
    </>
  )
}