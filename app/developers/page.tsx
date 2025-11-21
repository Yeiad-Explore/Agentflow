'use client'

import { motion } from 'framer-motion'
import { Code, BookOpen, Github, MessageSquare, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function DevelopersPage() {
  const quickStart = [
    { step: 1, title: 'Sign up & get API keys', desc: 'Create your account in seconds' },
    { step: 2, title: 'Deploy your first agent', desc: 'Use our SDKs to get started' },
    { step: 3, title: 'Create a simple workflow', desc: 'Connect agents visually' },
    { step: 4, title: 'Monitor performance', desc: 'Track metrics in real-time' },
  ]

  const docSections = [
    {
      icon: BookOpen,
      title: 'Getting Started',
      items: ['Quick start guide', 'Basic concepts', 'First workflow tutorial'],
    },
    {
      icon: Code,
      title: 'Architecture',
      items: ['System design', 'Scalability patterns', 'Security model'],
    },
    {
      icon: Github,
      title: 'APIs & SDKs',
      items: ['REST API', 'GraphQL', 'Python/Node.js/Go SDKs', 'CLI tools'],
    },
    {
      icon: MessageSquare,
      title: 'Community',
      items: ['GitHub repos', 'Discord (2K+ members)', 'Developer blog', 'Webinars'],
    },
  ]

  const codeExample = `# Python SDK Example
from agentflow import AgentFlow, Workflow

# Initialize client
af = AgentFlow(api_key="your-api-key")

# Create workflow
workflow = Workflow()
workflow.add_agent("email-processor", "process_email")
workflow.add_agent("sentiment-analyzer", "analyze_sentiment")
workflow.add_agent("ticket-router", "route_ticket")

# Define connections
workflow.connect("email-processor", "sentiment-analyzer")
workflow.connect("sentiment-analyzer", "ticket-router")

# Deploy workflow
af.deploy_workflow(workflow, name="support-automation")`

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
            Build with
            <br />
            <span className="gradient-text">AgentFlow</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Complete documentation, SDKs, and tools for building powerful multi-agent AI systems
          </p>
        </motion.div>
      </section>

      {/* Quick Start */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Get Started in 15 Minutes
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Follow our quick start guide to deploy your first agent
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {quickStart.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative"
              >
                <div className="card-glass p-6 text-center h-full">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white font-bold flex items-center justify-center mx-auto mb-4 text-lg">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
                {idx < quickStart.length - 1 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-blue-400/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white/50 to-white/0 dark:from-slate-950/50 dark:to-slate-950/0">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Code Example
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              See how easy it is to build with AgentFlow
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card-glass border border-blue-200/30 dark:border-blue-900/30 overflow-hidden"
          >
            <div className="bg-slate-900 dark:bg-slate-950 p-6 md:p-8 rounded-lg font-mono text-sm overflow-x-auto">
              <pre className="text-green-400">
                {codeExample}
              </pre>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Documentation Sections */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Complete Documentation
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Everything you need to build, deploy, and scale
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {docSections.map((section, idx) => {
              const Icon = section.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group card-glass hover:border-blue-300/50 dark:hover:border-blue-700/50 cursor-pointer"
                >
                  <div className="mb-4 inline-flex">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all">
                      <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              Ready to build?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
              Start with your free developer account today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/trial" className="group btn-primary inline-flex items-center space-x-2">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#"
                className="px-8 py-3 rounded-lg font-semibold border-2 border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400 transition-colors"
              >
                View Full Docs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
