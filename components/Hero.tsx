'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Gauge } from 'lucide-react'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-0">
      {/* Background Gradients */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="inline-flex items-center px-4 py-2 rounded-full glass border border-blue-200/30 dark:border-blue-900/30">
            <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Introducing AgentFlow v1.0
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="gradient-text">Build, Deploy & Scale</span>
          <br />
          <span className="text-slate-900 dark:text-white">Multi-Agent AI Systems</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          The enterprise platform that orchestrates AI agents to work together seamlessly. From proof-of-concept to production-scale automation.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Link
            href="/trial"
            className="group btn-primary inline-flex items-center space-x-2 text-lg"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#"
            className="group px-8 py-4 rounded-lg font-semibold text-lg text-slate-900 dark:text-white border-2 border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400 hover:bg-white/50 dark:hover:bg-slate-900/50 transition-all duration-300"
          >
            Book Demo
          </Link>
          <Link
            href="#"
            className="group px-8 py-4 rounded-lg font-semibold text-lg text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300 inline-flex items-center space-x-2"
          >
            <span>View Documentation</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Hero Visual - Interactive Demo Representation */}
        <motion.div
          variants={itemVariants}
          className="relative mx-auto max-w-4xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 card-glass">
            {/* Agent Nodes */}
            {[
              { icon: '📧', label: 'Email', desc: 'Process' },
              { icon: '📊', label: 'Analytics', desc: 'Analyze' },
              { icon: '📄', label: 'Report', desc: 'Generate' },
              { icon: '✉️', label: 'Notify', desc: 'Automate' },
            ].map((agent, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-4 rounded-xl glass border border-blue-200/30 dark:border-blue-900/30 text-center cursor-pointer group"
              >
                <div className="text-4xl mb-2 group-hover:animate-bounce">{agent.icon}</div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{agent.label}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{agent.desc}</p>
                {idx < 3 && (
                  <div className="hidden md:block absolute -right-6 top-1/2 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-blue-400/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Social Proof */}
        <motion.div variants={itemVariants} className="mt-16 flex flex-col items-center">
          <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-4">
            Trusted by 500+ companies
          </p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {['TechCorp', 'FinanceHub', 'CloudScale', 'DataFlow'].map((company) => (
              <div
                key={company}
                className="px-6 py-3 glass rounded-lg border border-white/20 dark:border-slate-800/20"
              >
                <p className="text-slate-700 dark:text-slate-300 font-semibold text-sm">
                  {company}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
