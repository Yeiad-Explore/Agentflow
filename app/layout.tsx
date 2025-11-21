import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AgentFlow - Multi-Agent Orchestration Platform',
  description: 'Orchestrate Intelligence. Amplify Results. The enterprise platform that orchestrates AI agents to work together seamlessly.',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
          :root {
            --background: 0 0% 100%;
            --foreground: 0 0% 3.6%;
          }
          html.dark {
            --background: 0 0% 3.6%;
            --foreground: 0 0% 98%;
          }
        `}</style>
      </head>
      <body className={`${inter.className} bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
