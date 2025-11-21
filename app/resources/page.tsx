'use client'

import { motion } from 'framer-motion'
import { BookOpen, FileText, Video, Users, Zap, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function ResourcesPage() {
  const resources = [
    {
      icon: BookOpen,
      title: 'Documentation',
      description: 'Complete guides and API reference for building with AgentFlow',
      items: ['Getting Started', 'API Reference', 'Best Practices', 'Troubleshooting'],
    },
    {
      icon: FileText,
      title: 'Whitepapers',
      description: 'In-depth analysis of multi-agent AI systems and enterprise adoption',
      items: ['Multi-Agent Architecture', 'ROI Studies', 'Industry Benchmarks', 'Case Studies'],
    },
    {
      icon: Video,
      title: 'Tutorials',
      description: 'Video guides and interactive tutorials for every use case',
      items: ['Video Tutorials', 'Webinars', 'Live Demos', 'Recording Library'],
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Connect with other builders and get support from the team',
      items: ['Discord Community', 'GitHub Forums', 'Developer Blog', 'Office Hours'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20 md:pt-0 px-4">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-slate-900 dark:text-white">
            Learning Resources
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Everything you need to master AgentFlow and build powerful multi-agent systems
          </p>
        </motion.div>
      </section>

      {/* Resources Grid */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {resources.map((resource, idx) => {
              const Icon = resource.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group card-glass hover:border-blue-300/50 dark:hover:border-blue-700/50 cursor-pointer transition-all"
                >
                  <div className="mb-4 inline-flex">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all">
                      <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {resource.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    {resource.description}
                  </p>

                  <ul className="space-y-3">
                    {resource.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center text-sm text-slate-600 dark:text-slate-400"
                      >
                        <Zap className="w-4 h-4 text-blue-500 mr-3 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button className="w-full mt-6 py-2 rounded-lg font-semibold text-blue-600 dark:text-blue-400 border border-blue-600/30 dark:border-blue-400/30 hover:bg-blue-600/10 transition-all flex items-center justify-center space-x-2 group/btn">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/20 dark:border-slate-800/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Featured
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card-glass p-8 md:p-12 border border-blue-200/30 dark:border-blue-900/30 text-center"
          >
            <Video className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Multi-Agent Systems Masterclass
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
              A comprehensive video course covering everything from basic concepts to advanced orchestration patterns
            </p>
            <Link
              href="#"
              className="group btn-primary inline-flex items-center space-x-2"
            >
              <span>Watch Now</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
