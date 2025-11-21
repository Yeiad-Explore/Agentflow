'use client'

import { motion } from 'framer-motion'
import { Headphones, TrendingUp, Pen, Users, Cog, AlertTriangle } from 'lucide-react'
import { useState } from 'react'

export default function UseCases() {
  const [expandedId, setExpandedId] = useState<number | null>(0)

  const useCases = [
    {
      icon: Headphones,
      title: 'Customer Support Automation',
      description: 'Multi-channel ticket routing and escalation management powered by AI agents',
      benefits: ['24/7 availability', 'Faster resolution', 'Cost reduction'],
    },
    {
      icon: TrendingUp,
      title: 'Financial Operations',
      description: 'Automate compliance reporting, risk assessment, and customer onboarding workflows',
      benefits: ['Regulatory compliance', 'Risk mitigation', 'Faster processing'],
    },
    {
      icon: Pen,
      title: 'Content & Marketing',
      description: 'AI-powered content generation, campaign optimization, and performance analytics',
      benefits: ['Faster content creation', 'Better targeting', 'ROI tracking'],
    },
    {
      icon: Users,
      title: 'Sales Enablement',
      description: 'Lead qualification, opportunity scoring, and customer journey automation',
      benefits: ['Higher conversion', 'Team productivity', 'Better pipeline'],
    },
    {
      icon: Cog,
      title: 'IT Operations',
      description: 'Infrastructure monitoring, incident response, and security threat detection',
      benefits: ['Faster response', 'Reduced downtime', 'Better visibility'],
    },
    {
      icon: AlertTriangle,
      title: 'Compliance & Risk',
      description: 'Automated monitoring, audit trail management, and regulatory filing',
      benefits: ['Full traceability', 'Audit ready', 'Risk visibility'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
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
            Powerful Use Cases
            <br />
            <span className="gradient-text">Across Every Function</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            See how organizations use AgentFlow to automate critical operations
          </p>
        </motion.div>

        {/* Use Cases Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {useCases.map((useCase, idx) => {
            const Icon = useCase.icon
            const isExpanded = expandedId === idx

            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                onClick={() => setExpandedId(isExpanded ? null : idx)}
                className="cursor-pointer group"
              >
                <motion.div
                  layout
                  className="card-glass group-hover:border-blue-300/50 dark:group-hover:border-blue-700/50 min-h-64 flex flex-col"
                >
                  <div className="mb-4 inline-flex">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                      <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {useCase.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 mb-4 flex-1">
                    {useCase.description}
                  </p>

                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="pt-4 border-t border-white/20 dark:border-slate-800/20"
                    >
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase">Key Benefits</p>
                        {useCase.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
