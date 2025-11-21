'use client'

import { motion } from 'framer-motion'
import {
  Headphones,
  TrendingUp,
  ShoppingCart,
  Cog,
  Users,
  AlertTriangle,
  ArrowRight,
  Check,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState<'industry' | 'function'>('industry')

  const industries = [
    {
      icon: Headphones,
      name: 'Customer Support',
      headline: 'Scale Support Operations with Intelligent Agent Networks',
      useCases: [
        'Multi-channel ticket routing',
        'Escalation management',
        'Knowledge base automation',
        'Sentiment analysis workflows',
        'Customer feedback loops',
      ],
      benefits: [
        '70% reduction in response time',
        '24/7 availability',
        'Improved customer satisfaction',
      ],
      integrations: ['Zendesk', 'Intercom', 'Salesforce'],
    },
    {
      icon: TrendingUp,
      name: 'Financial Services',
      headline: 'Automate Complex Financial Operations with AI Agent Teams',
      useCases: [
        'Automated compliance reporting',
        'Risk assessment workflows',
        'Customer onboarding automation',
        'Fraud detection pipelines',
        'Regulatory filing automation',
      ],
      benefits: [
        '60% cost reduction in compliance',
        'Real-time risk monitoring',
        'Faster regulatory approval',
      ],
      integrations: ['Bloomberg', 'Reuters', 'Custom APIs'],
    },
    {
      icon: ShoppingCart,
      name: 'E-commerce',
      headline: 'Optimize Operations from Inventory to Customer Experience',
      useCases: [
        'Inventory management',
        'Price optimization',
        'Supply chain coordination',
        'Customer experience automation',
        'Marketing campaign orchestration',
      ],
      benefits: [
        '40% inventory cost reduction',
        '30% increase in conversion',
        'Real-time supply chain visibility',
      ],
      integrations: ['Shopify', 'WooCommerce', 'SAP'],
    },
  ]

  const functions = [
    {
      icon: Cog,
      name: 'IT Operations',
      description: 'Infrastructure monitoring, incident response, and security threat detection',
      features: [
        'Automated incident response',
        'Infrastructure monitoring',
        'Security threat detection',
        'Deployment automation',
        'Resource optimization',
      ],
    },
    {
      icon: Users,
      name: 'Sales & Marketing',
      description: 'Lead qualification, content generation, and campaign optimization',
      features: [
        'Lead qualification workflows',
        'Content generation pipelines',
        'Campaign optimization',
        'Customer journey automation',
        'Performance analytics',
      ],
    },
    {
      icon: AlertTriangle,
      name: 'Compliance & Risk',
      description: 'Automated monitoring, audit trail management, and regulatory filing',
      features: [
        'Regulatory monitoring',
        'Audit trail management',
        'Compliance reporting',
        'Risk assessment',
        'Evidence collection',
      ],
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
            Solutions for
            <br />
            <span className="gradient-text">Every Industry</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Discover how organizations across industries use AgentFlow to automate operations
          </p>
        </motion.div>
      </section>

      {/* Tabs */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-white/20 dark:border-slate-800/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center gap-8">
            <button
              onClick={() => setActiveTab('industry')}
              className={`px-6 py-3 font-semibold transition-all duration-300 ${
                activeTab === 'industry'
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              By Industry
            </button>
            <button
              onClick={() => setActiveTab('function')}
              className={`px-6 py-3 font-semibold transition-all duration-300 ${
                activeTab === 'function'
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              By Function
            </button>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      {activeTab === 'industry' && (
        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="space-y-20"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {industries.map((industry, idx) => {
                const Icon = industry.icon
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                      idx % 2 === 1 ? 'md:grid-flow-dense' : ''
                    }`}
                  >
                    <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
                      <div className="inline-flex mb-4">
                        <div className="p-3 rounded-lg bg-blue-500/20">
                          <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
                        {industry.name}
                      </h3>
                      <p className="text-xl text-slate-600 dark:text-slate-400 mb-6">
                        {industry.headline}
                      </p>

                      <div className="mb-8">
                        <h4 className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase mb-4">
                          Use Cases
                        </h4>
                        <ul className="space-y-3">
                          {industry.useCases.map((useCase, i) => (
                            <li
                              key={i}
                              className="flex items-center text-slate-600 dark:text-slate-400"
                            >
                              <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                              {useCase}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-8">
                        <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase mb-4">
                          Key Benefits
                        </h4>
                        <ul className="space-y-2">
                          {industry.benefits.map((benefit, i) => (
                            <li
                              key={i}
                              className="text-slate-600 dark:text-slate-400 flex items-center"
                            >
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase mb-3">
                          Integrations
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {industry.integrations.map((integration, i) => (
                            <span
                              key={i}
                              className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-sm font-medium"
                            >
                              {integration}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={idx % 2 === 1 ? 'md:order-1' : ''}>
                      <div className="card-glass p-8 border border-blue-200/30 dark:border-blue-900/30 h-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 mx-auto flex items-center justify-center mb-4">
                            <Icon className="w-16 h-16 text-blue-600 dark:text-blue-400" />
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 text-sm">
                            Visual demonstration of {industry.name} solution
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>
      )}

      {/* Functional Solutions */}
      {activeTab === 'function' && (
        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {functions.map((func, idx) => {
                const Icon = func.icon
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

                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      {func.name}
                    </h3>

                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                      {func.description}
                    </p>

                    <ul className="space-y-3">
                      {func.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center text-sm text-slate-600 dark:text-slate-400"
                        >
                          <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/20 dark:border-slate-800/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              See how AgentFlow works for your use case
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
              Schedule a personalized demo with our solutions team
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#"
                className="group px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-600/10 transition-colors inline-flex items-center space-x-2 justify-center"
              >
                <span>Schedule Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/trial" className="group btn-primary inline-flex items-center space-x-2 justify-center">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
