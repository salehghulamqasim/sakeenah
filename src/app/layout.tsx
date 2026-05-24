import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AppProvider } from '@/components/AppContext'
import { DataManager } from '@/lib/storage'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sakeenah - Your Peaceful Journey Companion',
  description: 'A calming mental support companion for your spiritual journey to Madinah',
  keywords: ['mental health', 'anxiety relief', 'spiritual journey', 'meditation', 'peace'],
  authors: [{ name: 'Sakeenah Team' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor: '#0ea5e9',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Initialize default data on first load
  if (typeof window !== 'undefined') {
    DataManager.initializeDefaults()
  }

  return (
    <html lang="en" className={inter.className}>
      <body className="bg-calm-50 text-calm-800">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  )
}