'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Database, Share2, BarChart3, Shield, Zap } from 'lucide-react'
import Link from 'next/link'

export default function PlatformPage() {
  const components = [
    {
      icon: Database,
      title: 'Agent Registry & Management',
      features: [
        'Pre-built agent library (100+ agents)',
        'Custom agent deployment',
        'Version control & rollback',
        'Performance monitoring',
        'A/B testing for agents',
      ],
      tech: ['Docker', 'REST/GraphQL', 'Python, Node.js, Go', 'WebSocket'],
    },
    {
      icon: Zap,
      title: 'Workflow Engine',
      features: [
        'Visual workflow designer',
        'Conditional logic & branching',
        'Error handling & retries',
        'Parallel execution',
        'Event-driven triggers',
      ],
      tech: ['BPMN 2.0', 'Temporal', 'Custom DSL', 'Webhooks'],
    },
    {
      icon: Share2,
      title: 'Communication & Orchestration',
      features: [
        'Message queuing & routing',
        'Load balancing',
        'Circuit breakers',
        'Rate limiting',
        'Priority queues',
      ],
      tech: ['Apache Kafka', 'Redis', 'gRPC', 'OpenTelemetry'],
    },
    {
      icon: BarChart3,
      title: 'Monitoring & Analytics',
      features: [
        'Real-time agent performance',
        'Workflow success rates',
        'Cost tracking per agent',
        'SLA monitoring',
        'Custom dashboards',
      ],
      tech: ['Prometheus', 'Grafana', 'Custom alerts', 'Data export'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20 md:pt-0 px-4">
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
            <span className="gradient-text">The Operating System</span>
            <br />
            for Multi-Agent AI
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            A complete platform built for orchestrating, deploying, and scaling multi-agent AI systems at enterprise scale
          </p>
        </motion.div>
      </section>

      {/* Core Components */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Core Components
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Powerful, integrated tools for every aspect of agent orchestration
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {components.map((component, idx) => {
              const Icon = component.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group card-glass hover:border-blue-300/50 dark:hover:border-blue-700/50"
                >
                  <div className="mb-4 inline-flex">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all">
                      <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    {component.title}
                  </h3>

                  <div className="mb-6 space-y-3">
                    <h4 className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase">Features</h4>
                    <ul className="space-y-2">
                      {component.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-600 dark:text-slate-400">
                          <span className="w-2 h-2 bg-green-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-white/20 dark:border-slate-800/20">
                    <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase mb-3">
                      Technology
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {component.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-medium border border-blue-200/30 dark:border-blue-900/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Enterprise Architecture
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Built from the ground up for security, scalability, and performance
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="card-glass p-8 md:p-12 border border-blue-200/30 dark:border-blue-900/30"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Security</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  End-to-end encryption, SOC2 Type II certified, zero-knowledge architecture
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Performance</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  99.9% uptime SLA, millisecond latency, auto-scaling infrastructure
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Observability</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Real-time monitoring, custom dashboards, comprehensive audit logs
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              Ready to get started?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
              Explore the full capabilities of AgentFlow with a free 14-day trial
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
                View Documentation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
