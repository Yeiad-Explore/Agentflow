'use client'

import { motion } from 'framer-motion'
import { Check, ArrowRight, Zap } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)

  const plans = [
    {
      name: 'Developer',
      price: 0,
      description: 'Perfect for learning, prototyping, and small projects',
      features: [
        'Up to 3 agents',
        '1,000 workflow executions/month',
        'Basic monitoring',
        'Community support',
        'Public cloud only',
      ],
      cta: 'Start Free',
      featured: false,
    },
    {
      name: 'Startup',
      price: annual ? 990 : 99,
      period: annual ? '/year' : '/month',
      description: 'For growing startups and medium-scale workflows',
      features: [
        'Up to 25 agents',
        '50,000 workflow executions/month',
        'Advanced monitoring & analytics',
        'Email & chat support',
        'Custom integrations',
        'SOC2 compliance',
        'Priority support',
      ],
      cta: 'Start Trial',
      featured: true,
    },
    {
      name: 'Enterprise',
      price: null,
      description: 'For large enterprises with mission-critical workflows',
      features: [
        'Unlimited agents',
        'Unlimited executions',
        'On-premise deployment',
        'Dedicated support team',
        'SLA guarantees',
        'Custom development',
        'Advanced security features',
        'Compliance certifications',
      ],
      cta: 'Contact Sales',
      featured: false,
    },
  ]

  const addOns = [
    {
      name: 'Additional Executions',
      price: '$0.001',
      description: 'per execution',
    },
    {
      name: 'Premium Agents',
      price: '$10-50',
      description: 'per month per agent',
    },
    {
      name: 'Advanced Analytics',
      price: '$199',
      description: 'per month',
    },
    {
      name: 'Priority Support',
      price: '$500',
      description: 'per month',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
            Simple,
            <br />
            <span className="gradient-text">Transparent Pricing</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Choose the plan that fits your needs. Scale as you grow.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!annual ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                annual ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  annual ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${annual ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
              Annual
              <span className="ml-2 inline-block px-2 py-1 rounded-full bg-green-500/20 text-green-700 dark:text-green-400 text-xs">
                Save 20%
              </span>
            </span>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {plans.map((plan, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`relative group transition-all duration-300 ${
                  plan.featured ? 'md:scale-105' : ''
                }`}
              >
                {/* Featured Badge */}
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="inline-flex items-center px-4 py-1 rounded-full bg-blue-600 text-white text-sm font-semibold">
                      <Zap className="w-4 h-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div
                  className={`h-full card-glass border-2 transition-all duration-300 ${
                    plan.featured
                      ? 'border-blue-500/50 dark:border-blue-600/50 shadow-2xl shadow-blue-500/20'
                      : 'border-white/20 dark:border-slate-800/20 group-hover:border-blue-300/50 dark:group-hover:border-blue-700/50'
                  }`}
                >
                  <div className="flex flex-col h-full">
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                        {plan.name}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        {plan.description}
                      </p>
                    </div>

                    <div className="mb-8">
                      {plan.price !== null ? (
                        <>
                          <div className="flex items-baseline">
                            <span className="text-5xl font-bold text-slate-900 dark:text-white">
                              ${plan.price}
                            </span>
                            {plan.period && (
                              <span className="text-slate-600 dark:text-slate-400 ml-2">
                                {plan.period}
                              </span>
                            )}
                          </div>
                        </>
                      ) : (
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">
                          Custom Pricing
                        </p>
                      )}
                    </div>

                    <button
                      className={`w-full py-3 rounded-lg font-semibold mb-8 transition-all duration-300 ${
                        plan.featured
                          ? 'btn-primary'
                          : 'border-2 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white hover:border-blue-600 dark:hover:border-blue-400'
                      }`}
                    >
                      {plan.cta}
                    </button>

                    <ul className="space-y-4 flex-1">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-600 dark:text-slate-400">
                          <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white/50 to-white/0 dark:from-slate-950/50 dark:to-slate-950/0">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Usage-Based Add-ons
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Scale your features as you grow
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {addOns.map((addon, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="card-glass border border-blue-200/30 dark:border-blue-900/30 text-center"
              >
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {addon.price}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                  {addon.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {addon.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ROI Calculator CTA */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              Calculate your ROI
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
              See how much you can save with AgentFlow compared to manual processes
            </p>
            <Link
              href="#"
              className="group btn-primary inline-flex items-center space-x-2"
            >
              <span>Try ROI Calculator</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/20 dark:border-slate-800/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
              Questions about pricing?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              We're here to help. Contact our sales team for custom plans and volume discounts.
            </p>
            <Link
              href="#"
              className="px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-600/10 transition-colors"
            >
              Contact Sales
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
