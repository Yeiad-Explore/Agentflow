'use client'

import { motion } from 'framer-motion'
import { AlertCircle, Zap, Eye, Hammer, Lock } from 'lucide-react'

export default function ProblemStatement() {
  const problems = [
    {
      icon: Hammer,
      title: 'Building agent-to-agent communication from scratch',
      description: 'Complex infrastructure setup required'
    },
    {
      icon: Zap,
      title: 'Managing complex workflows across multiple AI models',
      description: 'Orchestration becomes a nightmare at scale'
    },
    {
      icon: Eye,
      title: 'No visibility into multi-agent performance',
      description: 'Blind spots in your AI operations'
    },
    {
      icon: AlertCircle,
      title: 'Scaling agent systems without architectural nightmares',
      description: 'Growth brings unexpected complexities'
    },
    {
      icon: Lock,
      title: 'Enterprise security and compliance gaps',
      description: 'Risk exposure in production'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            AI Agents Are Powerful.
            <br />
            <span className="gradient-text">Coordinating Them Shouldn't Be Painful.</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Overcome the challenges holding back your multi-agent AI initiatives
          </p>
        </motion.div>

        {/* Problems Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {problems.map((problem, idx) => {
            const Icon = problem.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group card-glass hover:border-blue-300/50 dark:hover:border-blue-700/50"
              >
                <div className="mb-4 inline-flex">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {problem.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {problem.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
