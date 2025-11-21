'use client'

import { motion } from 'framer-motion'
import { Zap, BarChart3, Database, Shield } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Visual Workflow Designer',
      description: 'Drag-and-drop interface to create complex agent workflows without code',
      details: ['No-code builder', 'Real-time preview', 'Workflow versioning']
    },
    {
      icon: Database,
      title: 'Agent Marketplace',
      description: 'Choose from 100+ pre-built agents or deploy your own custom agents',
      details: ['Pre-built integrations', 'Custom deployments', 'Version control']
    },
    {
      icon: BarChart3,
      title: 'Real-time Orchestration',
      description: 'Intelligent routing and load balancing across agent networks',
      details: ['Smart routing', 'Load balancing', 'Performance optimization']
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'SOC2 compliant with end-to-end encryption and comprehensive audit logs',
      details: ['End-to-end encryption', 'SOC2 Type II', 'Audit logging']
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
      </div>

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
            One Platform.
            <br />
            <span className="gradient-text">Endless Agent Possibilities.</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Everything you need to orchestrate, deploy, and scale multi-agent AI systems
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="group relative"
              >
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative card-glass group-hover:border-blue-300/50 dark:group-hover:border-blue-700/50">
                  <div className="mb-6 inline-flex">
                    <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                      <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 mb-6 text-lg">
                    {feature.description}
                  </p>

                  <ul className="space-y-2">
                    {feature.details.map((detail, i) => (
                      <li key={i} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                        <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
